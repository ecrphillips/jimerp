// Pull unfulfilled orders from Shopify and create one batched JIM order per source.
//
// Called two ways:
//  - pg_cron (daily, 6am PDT) with the service_role key — trigger_type 'scheduled'
//  - Admin/Ops UI with a user JWT (ADMIN or OPS role required) — trigger_type 'manual'
//
// Per active shopify_source:
//  1. Fetch open, unfulfilled orders from the Shopify Admin GraphQL API.
//  2. Skip orders already linked in shopify_bundle_source_orders (dedupe across runs).
//  3. Resolve EACH line item to a JIM product:
//       a. shopify_product_mappings override keyed on shopify_variant_id wins —
//          jim_product_id maps it, do_not_produce silently drops it. The mapped
//          quantity is shopify quantity × units_per_shopify_unit (a "4 x 250g"
//          box variant mapped with multiplier 4 creates 4 units per box).
//       b. otherwise derive: parse bag size (grams) from the variant title, parse
//          the 5-letter SKU family from the line SKU, and match the one JIM product
//          for this source's client with equal bag_size_g and the same family
//          segment in its SKU. Origin segments (BLD/ETH/XXX) are ignored.
//  4. LINE-LEVEL quarantine: lines that resolve flow into ONE bundle order (status
//     SUBMITTED, aggregated by product + grind). Lines that don't resolve are parked
//     in shopify_quarantined_lines — the rest of their order still bundles normally.
//  5. Record the attempt in shopify_pull_log.

import { createClient, SupabaseClient } from 'https://esm.sh/@supabase/supabase-js@2';
import { corsHeadersFor } from '../_shared/cors.ts';
import { decryptSecret, looksEncrypted } from '../_shared/crypto.ts';
import {
  buildProductIndex,
  deriveProduct,
  normProductName,
  parseGrams,
} from '../_shared/shopifyDerive.ts';
import {
  buildGrindSummaryLine,
  mergeGrindSummary,
  parseGrindSignal,
} from '../_shared/grind.ts';
import { isPickupPrepared, type PickupState } from '../_shared/pickupReady.ts';

const SHOPIFY_API_VERSION = '2025-01';
// Bump on schema-affecting changes; echoed in responses/logs to verify deploys.
const FUNCTION_VERSION = '3.9-review-preview';

interface ShopifyLineItem {
  sku: string | null;
  title: string;
  variantTitle: string | null; // e.g. "250 G / Whole Bean"
  quantity: number;
  unfulfilledQuantity: number;
  productId: string | null; // legacy numeric id as text
  variantId: string | null; // legacy numeric id as text
}

interface ShopifyOrder {
  id: string; // legacy numeric id as text
  name: string; // e.g. #1001
  createdAt: string | null;
  customerName: string | null; // null when Protected Customer Data access not granted
  lineItems: ShopifyLineItem[];
}

interface ShopifyOrdersConnection {
  nodes?: Array<{
    id: string;
    name: string;
    createdAt?: string | null;
    customer?: { displayName?: string | null } | null;
    lineItems?: { nodes?: Array<Record<string, unknown>> } | null;
  }>;
  pageInfo: { hasNextPage?: boolean; endCursor: string | null };
}

// Optional extra order details for the review page. Read in a separate call so a
// missing permission can never break the pull itself (fail-open).
async function fetchOrderExtras(
  storeUrl: string,
  accessToken: string,
  orders: ShopifyOrder[],
): Promise<{ extras: Map<string, Record<string, unknown>>; note: string | null }> {
  const endpoint = `https://${shopHost(storeUrl)}/admin/api/${SHOPIFY_API_VERSION}/graphql.json`;
  const extras = new Map<string, Record<string, unknown>>();
  try {
    for (let i = 0; i < orders.length; i += 50) {
      const ids = orders.slice(i, i + 50).map((o) => `gid://shopify/Order/${o.id}`);
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'X-Shopify-Access-Token': accessToken },
        body: JSON.stringify({
          query: `query Extras($ids: [ID!]!) { nodes(ids: $ids) { ... on Order { id note tags displayFinancialStatus displayFulfillmentStatus shippingLine { title } } } }`,
          variables: { ids },
        }),
      });
      if (!res.ok) throw new Error(`Shopify API ${res.status}`);
      const payload = await res.json();
      if (payload.errors?.length && !payload.data) throw new Error(JSON.stringify(payload.errors).slice(0, 200));
      for (const node of payload.data?.nodes ?? []) {
        const id = legacyId(node?.id as string | undefined);
        if (!id) continue;
        extras.set(id, {
          note: node.note ?? null,
          tags: node.tags ?? [],
          financialStatus: node.displayFinancialStatus ?? null,
          fulfillmentStatus: node.displayFulfillmentStatus ?? null,
          shippingTitle: node.shippingLine?.title ?? null,
        });
      }
    }
    return { extras, note: null };
  } catch (e) {
    return { extras, note: `extra details not read: ${e instanceof Error ? e.message : String(e)}` };
  }
}

function json(body: unknown, status: number, headers: Record<string, string>) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...headers, 'Content-Type': 'application/json' },
  });
}

function shopHost(storeUrl: string): string {
  return storeUrl.replace(/^https?:\/\//, '').replace(/\/.*$/, '');
}

// Dev Dashboard apps don't have permanent shpat_ tokens — exchange client
// credentials for a short-lived (24h) Admin API access token at pull time.
// Legacy admin-created custom apps still pass a permanent shpat_ token through.
async function resolveAccessToken(source: {
  store_url: string;
  api_access_token: string | null;
  oauth_client_id: string | null;
  oauth_client_secret: string | null;
}): Promise<string> {
  if (source.oauth_client_id && source.oauth_client_secret) {
    const res = await fetch(`https://${shopHost(source.store_url)}/admin/oauth/access_token`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        grant_type: 'client_credentials',
        client_id: source.oauth_client_id,
        client_secret: source.oauth_client_secret,
      }),
    });
    if (!res.ok) {
      const text = await res.text();
      throw new Error(`token exchange failed (${res.status}): ${text.slice(0, 300)}`);
    }
    const payload = await res.json();
    if (!payload.access_token) throw new Error('token exchange returned no access_token');
    return payload.access_token as string;
  }
  if (source.api_access_token) {
    const raw = source.api_access_token;
    // Tokens from the OAuth install flow are AES-256-GCM encrypted with the
    // bare shop host as AAD; legacy custom-app shpat_ tokens are plaintext.
    if (looksEncrypted(raw)) {
      return await decryptSecret(raw, shopHost(source.store_url));
    }
    return raw;
  }
  throw new Error('No credentials: set oauth_client_id/oauth_client_secret or api_access_token');
}

function legacyId(gid: string | null | undefined): string | null {
  if (!gid) return null;
  const m = String(gid).match(/\/(\d+)$/);
  return m ? m[1] : String(gid);
}

// Build the Shopify order search string. The base filter is always open +
// unfulfilled; a manual run may narrow it to a created-at window so old orders
// (e.g. early-June) are guaranteed to fall inside the 1000-order page cap.
function buildOrderSearch(opts?: { createdAtMin?: string; createdAtMax?: string }): string {
  const parts = ['status:open', 'fulfillment_status:unfulfilled'];
  if (opts?.createdAtMin) parts.push(`created_at:>=${opts.createdAtMin}`);
  if (opts?.createdAtMax) parts.push(`created_at:<=${opts.createdAtMax}`);
  return parts.join(' AND ');
}

async function fetchUnfulfilledOrders(
  storeUrl: string,
  accessToken: string,
  opts?: { createdAtMin?: string; createdAtMax?: string },
): Promise<ShopifyOrder[]> {
  const endpoint = `https://${shopHost(storeUrl)}/admin/api/${SHOPIFY_API_VERSION}/graphql.json`;
  const search = buildOrderSearch(opts);

  const orders: ShopifyOrder[] = [];
  let cursor: string | null = null;

  for (let page = 0; page < 10; page++) {
    const query = `
      query PullUnfulfilled($cursor: String, $search: String!) {
        orders(first: 100, after: $cursor, query: $search) {
          pageInfo { hasNextPage endCursor }
          nodes {
            id
            name
            createdAt
            customer { displayName }  # requires read_customers scope
            lineItems(first: 100) {
              nodes {
                sku
                title
                quantity
                unfulfilledQuantity
                product { id }
                variant { id title }
              }
            }
          }
        }
      }`;

    const res: Response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-Shopify-Access-Token': accessToken,
      },
      body: JSON.stringify({ query, variables: { cursor, search } }),
    });

    if (!res.ok) {
      const text = await res.text();
      throw new Error(`Shopify API ${res.status}: ${text.slice(0, 300)}`);
    }

    const payload: {
      errors?: unknown[];
      data?: { orders?: ShopifyOrdersConnection | null } | null;
    } = await res.json();
    if (payload.errors?.length) {
      throw new Error(`Shopify GraphQL error: ${JSON.stringify(payload.errors).slice(0, 300)}`);
    }

    const conn: ShopifyOrdersConnection | null | undefined = payload.data?.orders;
    for (const node of conn?.nodes ?? []) {
      orders.push({
        id: legacyId(node.id)!,
        name: node.name,
        createdAt: node.createdAt ?? null,
        customerName: node.customer?.displayName ?? null,
        lineItems: (node.lineItems?.nodes ?? []).map((li: Record<string, unknown>) => ({
          sku: (li.sku as string) || null,
          title: (li.title as string) ?? '',
          variantTitle: (li.variant as { title?: string } | null)?.title ?? null,
          quantity: (li.quantity as number) ?? 0,
          unfulfilledQuantity: (li.unfulfilledQuantity as number) ?? (li.quantity as number) ?? 0,
          productId: legacyId((li.product as { id?: string } | null)?.id),
          variantId: legacyId((li.variant as { id?: string } | null)?.id),
        })),
      });
    }

    if (!conn?.pageInfo?.hasNextPage) break;
    cursor = conn.pageInfo.endCursor;
  }

  return orders;
}

// Read the "already collected / ready for pickup" state for candidate orders.
//
// Split into two calls on purpose: `fulfillments` needs only read_orders, while
// `fulfillmentOrders` needs read_merchant_managed_fulfillment_orders, which a
// store may not have granted yet. Both halves fail open — an unreadable pickup
// state must never block a pull; it just means nothing gets excluded on pickup
// grounds and the pull log records why.
async function fetchPickupStates(
  storeUrl: string,
  accessToken: string,
  orders: ShopifyOrder[],
): Promise<{ states: Map<string, PickupState>; note: string | null }> {
  const endpoint = `https://${shopHost(storeUrl)}/admin/api/${SHOPIFY_API_VERSION}/graphql.json`;
  const states = new Map<string, PickupState>();
  const notes: string[] = [];
  if (orders.length === 0) return { states, note: null };

  const ensure = (id: string): PickupState => {
    let s = states.get(id);
    if (!s) {
      s = { fulfillments: [], fulfillmentOrders: [] };
      states.set(id, s);
    }
    return s;
  };

  const run = async (label: string, selection: string) => {
    for (let i = 0; i < orders.length; i += 50) {
      const ids = orders.slice(i, i + 50).map((o) => `gid://shopify/Order/${o.id}`);
      try {
        const res = await fetch(endpoint, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'X-Shopify-Access-Token': accessToken,
          },
          body: JSON.stringify({
            query: `query PickupState($ids: [ID!]!) { nodes(ids: $ids) { ... on Order { id ${selection} } } }`,
            variables: { ids },
          }),
        });
        if (!res.ok) throw new Error(`Shopify API ${res.status}`);
        const payload = await res.json();
        if (payload.errors?.length) throw new Error(JSON.stringify(payload.errors).slice(0, 200));
        for (const node of payload.data?.nodes ?? []) {
          const id = legacyId(node?.id as string | undefined);
          if (!id) continue;
          const s = ensure(id);
          if (label === 'fulfillments') {
            s.fulfillments = (node.fulfillments ?? []).map((f: Record<string, unknown>) => ({
              status: (f.status as string) ?? null,
              displayStatus: (f.displayStatus as string) ?? null,
            }));
          } else {
            const conn = node.fulfillmentOrders as { nodes?: unknown[] } | null;
            s.fulfillmentOrders = (conn?.nodes ?? []).map((raw) => {
              const fo = raw as Record<string, unknown>;
              const dm = fo.deliveryMethod as Record<string, unknown> | null;
              return {
                status: (fo.status as string) ?? null,
                deliveryMethod: { methodType: (dm?.methodType as string) ?? null },
              };
            });
          }
        }
      } catch (e) {
        notes.push(`${label} not read: ${e instanceof Error ? e.message : String(e)}`);
        return;
      }
    }
  };

  await run('fulfillments', 'fulfillments { status displayStatus }');
  await run(
    'fulfillmentOrders',
    'fulfillmentOrders(first: 10) { nodes { status deliveryMethod { methodType } } }',
  );

  return { states, note: notes.length ? notes.join(' | ').slice(0, 500) : null };
}

// parseGrams / skuFamily / normProductName / deriveProduct live in
// ../_shared/shopifyDerive.ts so the pull and the re-derive action share one matcher.

// Map a Shopify grind option to the JIM grind_option enum.
function parseGrind(variantTitle: string | null): 'WHOLE_BEAN' | 'ESPRESSO' | 'FILTER' | null {
  if (!variantTitle) return null;
  const t = variantTitle.toUpperCase();
  if (t.includes('WHOLE BEAN')) return 'WHOLE_BEAN';
  if (t.includes('ESPRESSO')) return 'ESPRESSO';
  if (t.includes('DRIP') || t.includes('FRENCH PRESS') || t.includes('FILTER') || t.includes('POUR OVER')) {
    return 'FILTER';
  }
  return null;
}

interface PullResult {
  source_id: string;
  store_slug: string;
  result: 'success' | 'partial' | 'error';
  orders_retrieved: number;
  orders_included: number;
  orders_quarantined: number;
  orders_skipped?: number;
  lines_quarantined?: number;
  order_id?: string;
  order_number?: string;
  error?: string;
  preview?: unknown;
}

async function pullSource(
  admin: SupabaseClient,
  source: {
    id: string;
    store_slug: string;
    store_name: string;
    store_url: string;
    linked_account_id: string;
    api_access_token: string | null;
    oauth_client_id: string | null;
    oauth_client_secret: string | null;
  },
  triggerType: 'manual' | 'scheduled',
  opts?: { createdAtMin?: string; createdAtMax?: string },
  review?: { mode: 'preview' | 'commit'; excludeIds: string[]; userId: string | null },
): Promise<PullResult> {
  const isPreview = review?.mode === 'preview';
  const base: PullResult = {
    source_id: source.id,
    store_slug: source.store_slug,
    result: 'success',
    orders_retrieved: 0,
    orders_included: 0,
    orders_quarantined: 0,
  };

  // Pull-log row first so the created order and quarantine rows can reference it.
  // Preview runs write nothing, so they get no log row.
  let pullLogId: string | null = null;
  if (!isPreview) {
    const { data: logRow, error: logErr } = await admin
      .from('shopify_pull_log')
      .insert({
        source_id: source.id,
        result: 'success',
        trigger_type: triggerType,
      })
      .select('id')
      .single();
    if (logErr || !logRow) {
      return { ...base, result: 'error', error: `pull_log insert failed: ${logErr?.message}` };
    }
    pullLogId = logRow.id as string;
  }

  const finalize = async (patch: Partial<PullResult>, details?: unknown): Promise<PullResult> => {
    const out = { ...base, ...patch };
    if (!pullLogId) return out;
    const { error: updErr } = await admin
      .from('shopify_pull_log')
      .update({
        result: out.result,
        orders_retrieved: out.orders_retrieved,
        orders_included: out.orders_included,
        orders_quarantined: out.orders_quarantined,
        orders_skipped: out.orders_skipped ?? 0,
        error_message: out.error ?? null,
        generated_order_id: out.order_id ?? null,
        completed_at: new Date().toISOString(),
        ...(details !== undefined ? { details } : {}),
      })
      .eq('id', pullLogId);
    if (updErr) console.error(`pull_log finalize update failed: ${updErr.message}`);
    return out;
  };

  try {
    const accessToken = await resolveAccessToken(source);
    const shopifyOrders = await fetchUnfulfilledOrders(source.store_url, accessToken, opts);

    // Dedupe against orders already bundled in prior runs, and orders a user
    // chose to skip on the review page.
    // Look up only the ids we just fetched, in chunks: an unbounded select is
    // capped at 1000 rows by the API, which silently let old orders re-import.
    const fetchedIds = [...new Set(shopifyOrders.map((o) => o.id))];
    const seen = new Set<string>();
    for (let i = 0; i < fetchedIds.length; i += 200) {
      const chunk = fetchedIds.slice(i, i + 200);
      const { data: existing, error: existErr } = await admin
        .from('shopify_bundle_source_orders')
        .select('shopify_order_id')
        .eq('source_id', source.id)
        .in('shopify_order_id', chunk);
      if (existErr) throw new Error(`bundle lookup failed: ${existErr.message}`);
      const { data: skippedRows, error: skipErr } = await admin
        .from('shopify_skipped_orders')
        .select('shopify_order_id')
        .eq('source_id', source.id)
        .in('shopify_order_id', chunk);
      if (skipErr) throw new Error(`skipped lookup failed: ${skipErr.message}`);
      for (const r of [...(existing ?? []), ...(skippedRows ?? [])]) seen.add(String(r.shopify_order_id));
    }
    const candidates = shopifyOrders.filter((o) => !seen.has(String(o.id)));

    if (candidates.length === 0) {
      return await finalize({
        orders_retrieved: shopifyOrders.length,
        ...(isPreview ? { preview: { orders: [], pickup_ready_skipped: [], notes: [] } } : {}),
      });
    }

    // Orders the bar has already prepared for collection are not new work. A
    // local-pickup order marked "Ready for pickup" is still open + unfulfilled
    // in Shopify, so the search above cannot tell it apart — see
    // ../_shared/pickupReady.ts for the states that do.
    const pickup = await fetchPickupStates(source.store_url, accessToken, candidates);
    const pickupReadyNames: string[] = [];
    let newOrders = candidates.filter((o) => {
      if (!isPickupPrepared(pickup.states.get(o.id))) return true;
      pickupReadyNames.push(o.name);
      return false;
    });

    // Review-page omissions: remember them so later pulls (incl. cron) skip them.
    const excludeSet = new Set(review?.mode === 'commit' ? review.excludeIds : []);
    if (excludeSet.size > 0) {
      const omitted = newOrders.filter((o) => excludeSet.has(o.id));
      if (omitted.length > 0) {
        const { error: omitErr } = await admin.from('shopify_skipped_orders').upsert(
          omitted.map((o) => ({
            source_id: source.id,
            shopify_order_id: o.id,
            shopify_order_number: o.name,
            customer_name: o.customerName,
            shopify_created_at: o.createdAt,
            skipped_by: review?.userId ?? null,
            line_items: o.lineItems
              .filter((li) => li.unfulfilledQuantity > 0)
              .map((li) => ({ title: li.title, variant_title: li.variantTitle, sku: li.sku, quantity: li.unfulfilledQuantity })),
          })),
          { onConflict: 'source_id,shopify_order_id' },
        );
        if (omitErr) throw new Error(`skip record failed: ${omitErr.message}`);
      }
      newOrders = newOrders.filter((o) => !excludeSet.has(o.id));
    }

    // Variant-keyed overrides: jim_product_id maps a line; do_not_produce drops it.
    // Product-level (variant-null) and SKU matching are intentionally NOT used —
    // derivation handles those deterministically.
    const { data: mappings, error: mapErr } = await admin
      .from('shopify_product_mappings')
      .select(
        'shopify_variant_id, jim_product_id, do_not_produce, units_per_shopify_unit, grind_rule, grind_override_label',
      )
      .eq('source_id', source.id);
    if (mapErr) throw new Error(`mapping lookup failed: ${mapErr.message}`);
    // units_per_shopify_unit: one Shopify unit = N JIM units (e.g. a "4 x 250g"
    // box variant mapped to a 250g product carries 4). Null/0/negative → 1.
    const byVariant = new Map<string, { productId: string; unitsPerShopifyUnit: number }>();
    const doNotProduce = new Set<string>();
    // Per-mapping grind rule: FOLLOW_SHOPIFY (default) | NEVER | ALWAYS.
    const grindRuleByVariant = new Map<string, { rule: string; label: string | null }>();
    for (const m of mappings ?? []) {
      if (!m.shopify_variant_id) continue;
      const rule = String(m.grind_rule ?? 'FOLLOW_SHOPIFY');
      if (rule === 'NEVER' || rule === 'ALWAYS') {
        grindRuleByVariant.set(m.shopify_variant_id, {
          rule,
          label: (m.grind_override_label ?? '').trim() || null,
        });
      }
      if (m.do_not_produce) {
        doNotProduce.add(m.shopify_variant_id);
        continue;
      }
      if (m.jim_product_id) {
        const raw = Number(m.units_per_shopify_unit);
        const unitsPerShopifyUnit = Number.isFinite(raw) && raw >= 1 ? Math.floor(raw) : 1;
        byVariant.set(m.shopify_variant_id, {
          productId: m.jim_product_id,
          unitsPerShopifyUnit,
        });
      }
    }

    // Account products, indexed for derivation. Keyed on account_id (NOT client_id —
    // these products carry a null client_id, so a client_id filter would find none).
    // Two indexes: normalised product name + bag size (primary, title-based), and SKU
    // family + bag size (secondary, only usable when the Shopify line carries a SKU).
    const { data: acctProducts, error: prodErr } = await admin
      .from('products')
      .select('id, sku, product_name, bag_size_g')
      .eq('account_id', source.linked_account_id);
    if (prodErr) throw new Error(`product lookup failed: ${prodErr.message}`);
    const productIndex = buildProductIndex(acctProducts ?? []);

    type LineFate =
      | { kind: 'product'; productId: string; derived: boolean; unitsPerShopifyUnit: number }
      | { kind: 'skip' }
      | { kind: 'quarantine'; reason: string };

    const classify = (li: ShopifyLineItem): LineFate => {
      // Overrides win, keyed on the variant id; they carry the unit multiplier.
      if (li.variantId) {
        if (doNotProduce.has(li.variantId)) return { kind: 'skip' };
        const mapped = byVariant.get(li.variantId);
        if (mapped) {
          return {
            kind: 'product',
            productId: mapped.productId,
            derived: false,
            unitsPerShopifyUnit: mapped.unitsPerShopifyUnit,
          };
        }
      }
      // Derive via the shared matcher (title + bag size, SKU family secondary).
      // Derived matches are always 1:1 — only explicit mappings can multiply.
      const dr = deriveProduct(li, productIndex);
      if (dr.ok) {
        return { kind: 'product', productId: dr.productId, derived: true, unitsPerShopifyUnit: 1 };
      }
      return { kind: 'quarantine', reason: dr.reason };
    };

    // Partition every producible line: resolved → bundle aggregate; unresolved →
    // quarantine; do-not-produce → dropped. An order is "included" once any of its
    // lines resolves; its quarantined lines then reference the shared bundle order.
    // Derived (non-override) matches also queue a variant mapping so the variant
    // resolves instantly on the next pull.
    const bundleLines = new Map<
      string,
      { productId: string; grind: string | null; needsGrind: boolean; grindLabel: string | null; qty: number }
    >();
    const includedOrders: ShopifyOrder[] = [];
    const orderHasResolved = new Map<string, boolean>();
    const quarantineByOrder = new Map<string, ShopifyLineItem[]>();
    const derivedMappings: Record<string, unknown>[] = [];
    const derivedSeen = new Set<string>();
    const derivationFailures: Record<string, unknown>[] = [];
    let derivedCount = 0;

    for (const o of newOrders) {
      let resolvedAny = false;
      const qLines: ShopifyLineItem[] = [];
      for (const li of o.lineItems) {
        if (li.unfulfilledQuantity <= 0) continue;
        const fate = classify(li);
        if (fate.kind === 'skip') continue;
        if (fate.kind === 'product') {
          resolvedAny = true;
          if (fate.derived) {
            derivedCount++;
            // Queue a variant mapping (once per variant) for instant future resolves.
            if (li.variantId && li.productId && !derivedSeen.has(li.variantId)) {
              derivedSeen.add(li.variantId);
              derivedMappings.push({
                source_id: source.id,
                shopify_product_id: li.productId,
                shopify_variant_id: li.variantId,
                jim_product_id: fate.productId,
                // Derivation is always 1:1; only a human can set a multiplier.
                units_per_shopify_unit: 1,
                shopify_product_title: li.title,
                shopify_sku: li.sku,
                mapped_at: new Date().toISOString(),
                notes: 'auto-derived by title + bag size',
              });
            }
          }
          const grind = parseGrind(li.variantTitle);
          // Grind alarm: parse the VARIANT TITLE only — never the product title.
          // Retail variants carry the grind as the last segment after a "/", e.g.
          // "250G / Whole Bean" or "250G / French Press". Wholesale variants have a
          // single Size axis with no "/" ("2LB", "250G"), so parseGrindSignal returns
          // no grind for them. Joining the product title in with a " / " (as this once
          // did) manufactured a separator that made every wholesale size read as a
          // grind label — every "(Wholesale) / 2LB" falsely flagged GRIND "2LB".
          const parsed = parseGrindSignal(li.variantTitle);
          // A per-mapping grind rule (set on the mapped-products screen) wins over the
          // title parse: NEVER kills false positives, ALWAYS flags variants whose grind
          // isn't in the title.
          const gRule = li.variantId ? grindRuleByVariant.get(li.variantId) : undefined;
          let needsGrind = parsed.needsGrind;
          let grindLabel = parsed.grindLabel;
          if (gRule?.rule === 'NEVER') {
            needsGrind = false;
            grindLabel = null;
          } else if (gRule?.rule === 'ALWAYS') {
            needsGrind = true;
            grindLabel = gRule.label ?? parsed.grindLabel;
          }
          // Key by grind_label so distinct grinds split into their own lines while
          // whole-bean lines (label null) aggregate together.
          const key = `${fate.productId}|${grindLabel ?? ''}`;
          const entry =
            bundleLines.get(key) ?? { productId: fate.productId, grind, needsGrind, grindLabel, qty: 0 };
          // Mapping overrides can expand one Shopify unit into N JIM units.
          entry.qty += li.unfulfilledQuantity * fate.unitsPerShopifyUnit;
          bundleLines.set(key, entry);
        } else {
          qLines.push(li);
          if (derivationFailures.length < 50) {
            derivationFailures.push({
              order: o.name,
              title: li.title,
              variant_title: li.variantTitle,
              grams: parseGrams(li.variantTitle),
              normalized: normProductName(li.title),
              reason: fate.reason,
            });
          }
        }
      }
      orderHasResolved.set(o.id, resolvedAny);
      if (resolvedAny) includedOrders.push(o);
      if (qLines.length > 0) quarantineByOrder.set(o.id, qLines);
    }

    // Preview: describe what each order would do, then stop — no writes.
    if (isPreview) {
      const extras = await fetchOrderExtras(source.store_url, accessToken, newOrders);
      const prodById = new Map((acctProducts ?? []).map((p) => [p.id as string, p]));
      const orders = newOrders.map((o) => ({
        id: o.id,
        name: o.name,
        createdAt: o.createdAt,
        customerName: o.customerName,
        ...(extras.extras.get(o.id) ?? {}),
        lines: o.lineItems
          .filter((li) => li.unfulfilledQuantity > 0)
          .map((li) => {
            const fate = classify(li);
            const parsed = parseGrindSignal(li.variantTitle);
            const gRule = li.variantId ? grindRuleByVariant.get(li.variantId) : undefined;
            let grindLabel = parsed.needsGrind ? parsed.grindLabel : null;
            if (gRule?.rule === 'NEVER') grindLabel = null;
            else if (gRule?.rule === 'ALWAYS') grindLabel = gRule.label ?? parsed.grindLabel ?? 'Grind';
            const p = fate.kind === 'product' ? prodById.get(fate.productId) : undefined;
            return {
              title: li.title,
              variantTitle: li.variantTitle,
              sku: li.sku,
              quantity: li.unfulfilledQuantity,
              fate: fate.kind,
              reason: fate.kind === 'quarantine' ? fate.reason : null,
              productId: fate.kind === 'product' ? fate.productId : null,
              productName: p?.product_name ?? null,
              bagSizeG: p?.bag_size_g ?? null,
              units: fate.kind === 'product' ? li.unfulfilledQuantity * fate.unitsPerShopifyUnit : 0,
              grindLabel: fate.kind === 'product' ? grindLabel : null,
            };
          }),
      }));
      return {
        ...base,
        orders_retrieved: shopifyOrders.length,
        orders_included: includedOrders.length,
        orders_quarantined: quarantineByOrder.size,
        orders_skipped: pickupReadyNames.length,
        preview: {
          orders,
          pickup_ready_skipped: pickupReadyNames,
          notes: [pickup.note, extras.note].filter(Boolean),
        },
      };
    }

    // Persist derived variant mappings (non-fatal: a mapping failure must not block
    // the bundle or quarantine writes, and must be visible in details).
    let mappingError: string | null = null;
    if (derivedMappings.length > 0) {
      const { error: mapInsErr } = await admin
        .from('shopify_product_mappings')
        .insert(derivedMappings);
      if (mapInsErr) {
        mappingError = mapInsErr.message;
        console.error(`[${source.store_slug}] derived mapping insert failed: ${mappingError}`);
      }
    }

    // Create the bundle order from all resolved lines (if any).
    let bundleOrderId: string | null = null;
    let bundleOrderNumber: string | undefined;
    if (bundleLines.size > 0) {
      const productIds = [...new Set([...bundleLines.values()].map((e) => e.productId))];
      const { data: prices, error: priceErr } = await admin
        .from('price_list')
        .select('product_id, unit_price, effective_date, created_at')
        .in('product_id', productIds)
        .lte('effective_date', new Date().toISOString().slice(0, 10))
        .order('effective_date', { ascending: false })
        // Same-day prices: the most recently saved wins.
        .order('created_at', { ascending: false });
      if (priceErr) throw new Error(`price lookup failed: ${priceErr.message}`);
      const priceByProduct = new Map<string, number>();
      for (const p of prices ?? []) {
        if (!priceByProduct.has(p.product_id)) priceByProduct.set(p.product_id, Number(p.unit_price));
      }

      const summarizeItems = (o: ShopifyOrder): string =>
        o.lineItems
          .filter((li) => (li.unfulfilledQuantity ?? li.quantity) > 0)
          .map((li) => {
            const qty = li.unfulfilledQuantity ?? li.quantity;
            const label = [li.title, li.variantTitle].filter(Boolean).join(' / ');
            return `${qty}× ${label}`;
          })
          .join(', ');
      const orderLines = includedOrders
        .map((o) => {
          const who = o.customerName ? ` - ${o.customerName}` : '';
          const items = summarizeItems(o);
          return `${o.name}${who}${items ? `: ${items}` : ''}`;
        })
        .join('\n');
      const quarantinedLineCount = [...quarantineByOrder.values()].reduce((n, l) => n + l.length, 0);
      const notes =
        `Shopify daily pull (${source.store_name})\n${includedOrders.length} unfulfilled order(s)\n${orderLines}` +
        (quarantinedLineCount > 0
          ? `\n\n${quarantinedLineCount} line(s) quarantined (unmatched variant) — resolve in the Shopify quarantine screen.`
          : '');

      // Grind alarm: build an ops-notes summary line of every line that needs grinding.
      const grindEntries = [...bundleLines.values()].filter((e) => e.needsGrind && e.grindLabel);
      let grindSummaryLine: string | null = null;
      if (grindEntries.length > 0) {
        const gIds = [...new Set(grindEntries.map((e) => e.productId))];
        const { data: gProducts } = await admin
          .from('products')
          .select('id, product_name, bag_size_g')
          .in('id', gIds);
        const sizeLabel = (g: number) => (g >= 1000 && g % 1000 === 0 ? `${g / 1000}KG` : `${g}G`);
        const nameById = new Map(
          (gProducts ?? []).map((p) => [
            p.id as string,
            `${p.product_name}${p.bag_size_g ? ` ${sizeLabel(p.bag_size_g)}` : ''}`,
          ]),
        );
        grindSummaryLine = buildGrindSummaryLine(
          grindEntries.map((e) => ({
            productName: nameById.get(e.productId) ?? 'Unknown',
            grindLabel: e.grindLabel,
            qty: e.qty,
          })),
        );
      }
      // Fresh bundle order each pull, so this is idempotent by construction; mergeGrindSummary
      // keeps it safe if this order is ever rebuilt/updated in place later.
      const opsNotes = mergeGrindSummary(null, grindSummaryLine) || null;

      const { data: order, error: orderErr } = await admin
        .from('orders')
        .insert({
          order_number: '',
          account_id: source.linked_account_id,
          status: 'SUBMITTED',
          delivery_method: 'PICKUP',
          source_channel: 'shopify_auto',
          shopify_source_id: source.id,
          shopify_pull_log_id: pullLogId,
          client_notes: notes,
          internal_ops_notes: opsNotes,
          created_by_admin: true,
        })
        .select('id, order_number')
        .single();
      if (orderErr || !order) throw new Error(`order insert failed: ${orderErr?.message}`);
      bundleOrderId = order.id;
      bundleOrderNumber = order.order_number;

      const { data: shipment, error: shipErr } = await admin
        .from('order_shipments')
        .insert({ order_id: order.id, shipment_number: 1, delivery_method: 'PICKUP' })
        .select('id')
        .single();
      if (shipErr) throw new Error(`shipment insert failed: ${shipErr.message}`);

      const lineItems = [...bundleLines.values()].map((entry) => ({
        order_id: order.id,
        product_id: entry.productId,
        quantity_units: entry.qty,
        unit_price_locked: priceByProduct.get(entry.productId) ?? 0,
        grind: entry.grind,
        needs_grind: entry.needsGrind,
        grind_label: entry.grindLabel,
        shipment_id: shipment?.id ?? null,
      }));
      const { error: liErr } = await admin.from('order_line_items').insert(lineItems);
      if (liErr) throw new Error(`line item insert failed: ${liErr.message}`);

      const { error: bundleErr } = await admin.from('shopify_bundle_source_orders').insert(
        includedOrders.map((o) => ({
          source_id: source.id,
          shopify_order_id: o.id,
          shopify_order_number: o.name,
          shopify_created_at: o.createdAt,
          customer_name: o.customerName,
          bundle_order_id: order.id,
          pull_log_id: pullLogId,
          line_items: o.lineItems
            .filter((li) => li.unfulfilledQuantity > 0)
            .map((li) => ({
              sku: li.sku,
              title: li.title,
              variant_title: li.variantTitle,
              quantity: li.unfulfilledQuantity,
              shopify_product_id: li.productId,
              shopify_variant_id: li.variantId,
            })),
        })),
      );
      if (bundleErr) throw new Error(`bundle link insert failed: ${bundleErr.message}`);
    }

    // Insert quarantine rows for unresolved lines, skipping any already-open row for
    // the same (order, variant). bundle_order_id is the shared bundle iff this order
    // contributed resolved lines, else null.
    //
    // This is deliberately NON-fatal: a quarantine failure must not throw away the
    // bundle order that was just created, and the failure must be visible. Any error
    // is captured into pull_log.details (and error_message) rather than swallowed.
    let linesAttempted = 0;
    let linesQuarantined = 0;
    let quarantineError: string | null = null;
    if (quarantineByOrder.size > 0) {
      try {
        const orderIds = [...quarantineByOrder.keys()];
        const { data: openRows, error: openErr } = await admin
          .from('shopify_quarantined_lines')
          .select('shopify_order_id, shopify_variant_id')
          .eq('source_id', source.id)
          .eq('status', 'open')
          .in('shopify_order_id', orderIds);
        if (openErr) throw new Error(`lookup failed: ${openErr.message}`);
        const openKey = new Set(
          (openRows ?? []).map((r) => `${r.shopify_order_id}|${r.shopify_variant_id ?? ''}`),
        );

        const qRows: Record<string, unknown>[] = [];
        for (const o of newOrders) {
          const lines = quarantineByOrder.get(o.id);
          if (!lines) continue;
          const bId = orderHasResolved.get(o.id) ? bundleOrderId : null;
          for (const li of lines) {
            const key = `${o.id}|${li.variantId ?? ''}`;
            if (openKey.has(key)) continue;
            openKey.add(key);
            qRows.push({
              source_id: source.id,
              pull_log_id: pullLogId,
              bundle_order_id: bId,
              shopify_order_id: o.id,
              shopify_order_number: o.name,
              customer_name: o.customerName,
              shopify_product_id: li.productId,
              shopify_variant_id: li.variantId,
              shopify_product_title: li.title,
              shopify_variant_title: li.variantTitle,
              shopify_sku: li.sku,
              quantity: li.unfulfilledQuantity,
              reason: 'no_match',
              status: 'open',
            });
          }
        }
        linesAttempted = qRows.length;
        // Insert one row at a time so a single bad row (e.g. a transient unique-index
        // race) can't drop the whole batch, and so the failing row is identifiable.
        for (const row of qRows) {
          const { error: qErr } = await admin.from('shopify_quarantined_lines').insert(row);
          if (qErr) {
            // 23505 = unique_violation: an open row already exists, treat as written.
            if (qErr.code === '23505') {
              linesQuarantined++;
              continue;
            }
            throw new Error(
              `insert failed for ${row.shopify_order_number}/${row.shopify_variant_id}: ${qErr.message}`,
            );
          }
          linesQuarantined++;
        }
      } catch (e) {
        quarantineError = e instanceof Error ? e.message : String(e);
        console.error(`[${source.store_slug}] quarantine write failed: ${quarantineError}`);
      }
    }

    // orders_quarantined = orders still carrying ≥1 open quarantined line this run.
    const ordersQuarantined = quarantineByOrder.size;

    const summaryError = quarantineError
      ? `Quarantine write FAILED: ${quarantineError}`
      : ordersQuarantined > 0
        ? `${linesQuarantined} quarantined line(s) across ${ordersQuarantined} order(s)`
        : undefined;

    return await finalize(
      {
        orders_retrieved: shopifyOrders.length,
        orders_included: includedOrders.length,
        orders_quarantined: ordersQuarantined,
        orders_skipped: pickupReadyNames.length,
        lines_quarantined: linesQuarantined,
        result: quarantineError ? 'error' : ordersQuarantined > 0 ? 'partial' : 'success',
        order_id: bundleOrderId ?? undefined,
        order_number: bundleOrderNumber,
        error: summaryError,
      },
      {
        quarantined_orders: ordersQuarantined,
        quarantined_lines_attempted: linesAttempted,
        quarantined_lines_written: linesQuarantined,
        quarantine_error: quarantineError,
        derived_matched: derivedCount,
        derived_mappings_written: mappingError ? 0 : derivedMappings.length,
        mapping_error: mappingError,
        derivation_failures: derivationFailures,
        pickup_ready_skipped: pickupReadyNames,
        pickup_state_note: pickup.note,
      },
    );
  } catch (e) {
    const message = e instanceof Error ? e.message : String(e);
    return await finalize({ result: 'error', error: message.slice(0, 1000) });
  }
}

console.log(`shopify-pull-orders boot, version ${FUNCTION_VERSION}`);

Deno.serve(async (req) => {
  const corsHeaders = corsHeadersFor(req);
  if (req.method === 'OPTIONS') return new Response(null, { headers: corsHeaders });
  if (req.method !== 'POST') return json({ error: 'Method not allowed' }, 405, corsHeaders);

  const supabaseUrl = Deno.env.get('SUPABASE_URL')!;
  const serviceRoleKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
  const admin = createClient(supabaseUrl, serviceRoleKey, {
    auth: { persistSession: false },
  });

  // Auth: service_role key (cron) or ADMIN/OPS user JWT (manual trigger).
  const authHeader = req.headers.get('Authorization') ?? '';
  const token = authHeader.replace('Bearer ', '');
  let triggerType: 'manual' | 'scheduled' = 'manual';
  let userId: string | null = null;

  if (token === serviceRoleKey) {
    triggerType = 'scheduled';
  } else {
    const { data: { user }, error: authError } = await admin.auth.getUser(token);
    if (authError || !user) return json({ error: 'Unauthorized' }, 401, corsHeaders);
    userId = user.id;
    const { data: roleData } = await admin
      .from('user_roles')
      .select('role')
      .eq('user_id', user.id)
      .maybeSingle();
    if (roleData?.role !== 'ADMIN' && roleData?.role !== 'OPS') {
      return json({ error: 'Forbidden: ADMIN or OPS only' }, 403, corsHeaders);
    }
  }

  let body: {
    source_id?: string;
    trigger?: string;
    created_at_min?: string;
    created_at_max?: string;
    mode?: string;
    exclude_order_ids?: unknown;
  } = {};
  try {
    body = await req.json();
  } catch {
    // empty body is fine
  }
  if (body.trigger === 'scheduled' && token === serviceRoleKey) triggerType = 'scheduled';

  const mode: 'preview' | 'commit' | null =
    body.mode === 'preview' || body.mode === 'commit' ? body.mode : null;
  const excludeIds = Array.isArray(body.exclude_order_ids)
    ? body.exclude_order_ids.filter((x): x is string => typeof x === 'string').slice(0, 2000)
    : [];
  const review = mode ? { mode, excludeIds, userId } : undefined;

  // Created-at window is a MANUAL-only override (for one-off back-fill / testing).
  // The scheduled cron always runs the unbounded open+unfulfilled query.
  const pullOpts =
    triggerType === 'manual' && (body.created_at_min || body.created_at_max)
      ? { createdAtMin: body.created_at_min, createdAtMax: body.created_at_max }
      : undefined;

  let query = admin
    .from('shopify_sources')
    .select(
      'id, store_slug, store_name, store_url, linked_account_id, api_access_token, oauth_client_id, oauth_client_secret, is_active',
    )
    .eq('is_active', true);
  if (body.source_id) query = query.eq('id', body.source_id);

  const { data: sources, error: srcErr } = await query;
  if (srcErr) return json({ error: srcErr.message }, 500, corsHeaders);
  if (!sources || sources.length === 0) {
    return json(
      { message: 'No active Shopify sources', version: FUNCTION_VERSION, results: [] },
      200,
      corsHeaders,
    );
  }

  const results: PullResult[] = [];
  for (const source of sources) {
    if (!source.api_access_token && !(source.oauth_client_id && source.oauth_client_secret)) {
      results.push({
        source_id: source.id,
        store_slug: source.store_slug,
        result: 'error',
        orders_retrieved: 0,
        orders_included: 0,
        orders_quarantined: 0,
        error: 'No credentials: set oauth_client_id/oauth_client_secret or api_access_token',
      });
      continue;
    }
    results.push(
      await pullSource(admin, source as Parameters<typeof pullSource>[1], triggerType, pullOpts, review),
    );
  }

  const anyError = results.some((r) => r.result === 'error');
  return json({ version: FUNCTION_VERSION, results }, anyError ? 207 : 200, corsHeaders);
});
