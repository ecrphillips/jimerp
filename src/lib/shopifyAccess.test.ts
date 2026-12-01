import { describe, expect, it } from 'vitest';
import { SHOPIFY_DEBUG_ROLES } from './shopifyAccess';

describe('Shopify Debug access', () => {
  it('allows OPS to repair shipping-desk mappings', () => {
    expect(SHOPIFY_DEBUG_ROLES.includes('OPS')).toBe(true);
  });
  it('retains ADMIN access', () => {
    expect(SHOPIFY_DEBUG_ROLES.includes('ADMIN')).toBe(true);
  });
  it('does not give clients access', () => {
    expect(SHOPIFY_DEBUG_ROLES.includes('CLIENT')).toBe(false);
  });
});