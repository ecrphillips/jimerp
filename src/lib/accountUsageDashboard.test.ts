import { describe, expect, it } from 'vitest';
import {
  manufacturingOrderUsage,
  summarizeCoroastUsage,
  summarizeManufacturingUsage,
  type UsageOrder,
} from './accountUsageDashboard';

const NOW = new Date('2026-12-09T20:56:00Z');

function order(id: string, shippedAt: string, overrides: Partial<UsageOrder> = {}): UsageOrder {
  return {
    id,
    shipped_at: shippedAt,
    shipping_cost_cad: null,
    shipping_tax_code: null,
    location_address: null,
    billing_address: null,
    shipment: null,
    lines: [],
    extras: [],
    ...overrides,
  };
}

function line(overrides: Partial<UsageOrder['lines'][number]> = {}): UsageOrder['lines'][number] {
  return {
    quantity_units: 1,
    shipped_quantity: null,
    unit_price_locked: 10,
    tax_code: 'NONE',
    product_tax_code: null,
    grams_per_unit: 250,
    ...overrides,
  };
}

describe('manufacturing usage dashboard', () => {
  it('uses actual shipped units and includes shipping, extras and taxes', () => {
    const usage = manufacturingOrderUsage(order('a', '2026-11-15T12:00:00Z', {
      lines: [line({ quantity_units: 10, shipped_quantity: 8, grams_per_unit: 250, unit_price_locked: 10 })],
      extras: [{ quantity: 2, unit_price: 5, tax_code: 'NONE' }],
      shipping_cost_cad: 20,
      shipping_tax_code: 'GST5',
    }));

    expect(usage.volumeKg).toBe(2);
    // 8 × $10 + $10 extras + $20 shipping + $1 shipping tax.
    expect(usage.totalCost).toBe(111);
  });

  it('resolves province-based product tax from the shipment', () => {
    const usage = manufacturingOrderUsage(order('on', '2026-11-15T12:00:00Z', {
      shipment: { ship_to_region: 'ON', ship_to_country: 'CA', ship_to_address_line1: null, ship_to_city: null },
      lines: [line({ quantity_units: 1, unit_price_locked: 100, tax_code: 'BY_PROVINCE' })],
    }));
    expect(usage.totalCost).toBe(113);
  });

  it('summarizes the exact 8, 13, 26 and 52 week rolling windows', () => {
    const recent = order('recent', '2026-11-11T20:56:00Z', {
      lines: [line({ quantity_units: 8, grams_per_unit: 250 })],
      shipping_cost_cad: 20,
      shipping_tax_code: 'GST5',
      extras: [{ quantity: 2, unit_price: 5, tax_code: 'NONE' }],
    });
    const tenWeeks = order('ten', '2026-09-30T20:56:00Z', {
      lines: [line({ quantity_units: 2, grams_per_unit: 1000, unit_price_locked: 20 })],
    });
    const thirtyWeeks = order('thirty', '2026-05-06T20:56:00Z', {
      lines: [line({ quantity_units: 1, grams_per_unit: 500, unit_price_locked: 10, tax_code: 'GST5' })],
    });
    const tooOld = order('old', '2025-11-01T20:56:00Z', {
      lines: [line({ quantity_units: 100, grams_per_unit: 1000 })],
    });

    expect(summarizeManufacturingUsage([recent, tenWeeks, thirtyWeeks, tooOld], NOW)).toEqual([
      { weeks: 8, volumeKg: 2, totalCost: 111 },
      { weeks: 13, volumeKg: 4, totalCost: 151 },
      { weeks: 26, volumeKg: 4, totalCost: 151 },
      { weeks: 52, volumeKg: 4.5, totalCost: 161.5 },
    ]);
  });
});

describe('co-roasting usage dashboard', () => {
  const base = {
    fallback_included_hours: 3,
    billing_periods: [],
    coroast_invoices: [],
  };

  it('calculates overage separately each month instead of pooling allowances', () => {
    const rows = summarizeCoroastUsage({
      ...base,
      coroast_bookings: [
        { booking_date: '2026-10-02', start_time: '08:00', end_time: '12:00', duration_hours: 4, status: 'COMPLETED' },
        { booking_date: '2026-11-02', start_time: '08:00', end_time: '13:00', duration_hours: 5, status: 'COMPLETED' },
        { booking_date: '2026-12-02', start_time: '08:00', end_time: '10:00', duration_hours: 2, status: 'CONFIRMED' },
      ],
    }, NOW);

    expect(rows[0]).toEqual({ months: 1, totalHours: 2, includedHours: 2, overageHours: 0 });
    expect(rows[1]).toEqual({ months: 3, totalHours: 11, includedHours: 8, overageHours: 3 });
    expect(rows[2]).toEqual({ months: 6, totalHours: 11, includedHours: 8, overageHours: 3 });
    expect(rows[3]).toEqual({ months: 12, totalHours: 11, includedHours: 8, overageHours: 3 });
  });

  it('uses each billing period allowance and falls back to start/end times', () => {
    const rows = summarizeCoroastUsage({
      ...base,
      billing_periods: [{
        id: 'dec', period_start: '2026-12-01', period_end: '2026-12-31', included_hours: 1.5, is_closed: false,
      }],
      coroast_bookings: [
        { booking_date: '2026-12-03', start_time: '08:00', end_time: '10:00', duration_hours: null, status: 'COMPLETED' },
      ],
    }, NOW);
    expect(rows[0]).toEqual({ months: 1, totalHours: 2, includedHours: 1.5, overageHours: 0.5 });
  });

  it('prefers a closed invoice snapshot over later booking changes', () => {
    const rows = summarizeCoroastUsage({
      ...base,
      billing_periods: [{
        id: 'dec', period_start: '2026-12-01', period_end: '2026-12-31', included_hours: 3, is_closed: true,
      }],
      coroast_invoices: [{ billing_period_id: 'dec', used_hours: 6, overage_hours: 2.5 }],
      coroast_bookings: [
        { booking_date: '2026-12-03', start_time: '08:00', end_time: '18:00', duration_hours: 10, status: 'COMPLETED' },
      ],
    }, NOW);
    expect(rows[0]).toEqual({ months: 1, totalHours: 6, includedHours: 3.5, overageHours: 2.5 });
  });
});
