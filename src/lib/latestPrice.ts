/**
 * Pick each product's current price from price_list rows.
 *
 * Several prices can share one effective_date (e.g. a $0.00 placeholder and
 * the real price entered the same day), so the latest effective_date wins and
 * ties go to the most recently saved row (created_at). Never rely on query
 * order alone: Postgres returns same-date rows in arbitrary order.
 */
export interface PriceRow {
  product_id: string;
  unit_price: number;
  effective_date: string;
  created_at?: string | null;
}

export function isNewerPrice(a: PriceRow, b: PriceRow): boolean {
  if (a.effective_date !== b.effective_date) return a.effective_date > b.effective_date;
  return (a.created_at ?? '') > (b.created_at ?? '');
}

export function latestPriceByProduct(rows: readonly PriceRow[] | null | undefined): Record<string, number> {
  const best: Record<string, PriceRow> = {};
  for (const row of rows ?? []) {
    const current = best[row.product_id];
    if (!current || isNewerPrice(row, current)) best[row.product_id] = row;
  }
  const out: Record<string, number> = {};
  for (const [id, row] of Object.entries(best)) out[id] = Number(row.unit_price);
  return out;
}

/** Sort a product's price history newest first (same rule as latestPriceByProduct). */
export function sortPricesNewestFirst<T extends PriceRow>(rows: T[]): T[] {
  return [...rows].sort((a, b) => (isNewerPrice(a, b) ? -1 : isNewerPrice(b, a) ? 1 : 0));
}
