import { describe, it, expect } from 'vitest';
import { latestPriceByProduct } from './latestPrice';

describe('latestPriceByProduct', () => {
  it('uses the most recently saved price when two share a date', () => {
    const rows = [
      { product_id: 'a', unit_price: 65.75, effective_date: '2026-11-23', created_at: '2026-11-23T18:27:47Z' },
      { product_id: 'a', unit_price: 0, effective_date: '2026-11-23', created_at: '2026-11-23T18:26:58Z' },
    ];
    expect(latestPriceByProduct(rows).a).toBe(65.75);
    expect(latestPriceByProduct([...rows].reverse()).a).toBe(65.75);
  });

  it('editing one variant never changes another variant', () => {
    const rows = [
      { product_id: 'small', unit_price: 0, effective_date: '2026-11-23', created_at: '2026-11-23T18:26:58Z' },
      { product_id: 'big', unit_price: 0, effective_date: '2026-11-23', created_at: '2026-11-23T18:26:58Z' },
      { product_id: 'big', unit_price: 65.75, effective_date: '2026-11-23', created_at: '2026-11-23T18:27:47Z' },
      { product_id: 'small', unit_price: 6.75, effective_date: '2026-11-23', created_at: '2026-11-23T18:27:57Z' },
    ];
    expect(latestPriceByProduct(rows)).toEqual({ small: 6.75, big: 65.75 });
  });

  it('a later effective date beats an earlier one regardless of save time', () => {
    const rows = [
      { product_id: 'a', unit_price: 10, effective_date: '2026-11-20', created_at: '2026-11-23T00:00:00Z' },
      { product_id: 'a', unit_price: 12, effective_date: '2026-11-22', created_at: '2026-11-21T00:00:00Z' },
    ];
    expect(latestPriceByProduct(rows).a).toBe(12);
  });

  it('keeps a real $0.00 price', () => {
    expect(latestPriceByProduct([{ product_id: 'a', unit_price: 0, effective_date: '2026-11-23' }]).a).toBe(0);
  });
});
