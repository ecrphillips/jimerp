import { describe, expect, it } from 'vitest';
import { shippingWeight } from './shippingWeight';

describe('shippingWeight', () => {
  it('sums all ordered units across variants, including whole-case weights', () => {
    expect(shippingWeight([
      { quantity_units: 8, product: { grams_per_unit: 250 } },
      { quantity_units: 2, product: { grams_per_unit: 3000, bag_size_g: 250 } },
      { quantity_units: 4, product: { bag_size_g: 500 } },
    ])).toEqual({ kg: 10, missingWeightLines: 0 });
  });
  it('flags missing weights rather than presenting an incomplete total as complete', () => {
    expect(shippingWeight([
      { quantity_units: 2, product: { grams_per_unit: 250 } },
      { quantity_units: 1, product: null },
      { quantity_units: 3, product: { grams_per_unit: 0 } },
      { quantity_units: 0, product: null },
    ])).toEqual({ kg: 0.5, missingWeightLines: 2 });
  });
});