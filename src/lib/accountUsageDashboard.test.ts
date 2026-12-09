import { describe, expect, it } from 'vitest';
import {
  manufacturingOrderUsage,
  summarizeCoroastUsage,
  summarizeManufacturingUsage,
  type UsageOrder,
} from './accountUsageDashboard';

const NOW = new Date('2026-12-09T20:56:00Z');

function order(id: string, createdAt: string, overrides: Partial<UsageOrder> = {}): UsageOrder {
  return {
    id,
    created_at: createdAt,
    status: 'SUBMITTED',
    lines: [],
    ...overrides,
  };
}

function line(overrides: Partial<UsageOrder['lines'][number]> = {}): UsageOrder['lines'][number] {
  return {
    quantity_units: 1,
    unit_price_locked: 10,
    grams_per_unit: 250,
    ...overrides,
  };
}

describe('manufacturing usage dashboard', () => {
  it('uses full ordered coffee units and excludes shipping, extras and taxes', () => {
    const orderWithOtherCharges = {
      ...order('a', '2026-11-15T12:00:00Z'),
      lines: [{ ...line({ quantity_units: 10, grams_per_unit: 250, unit_price_locked: 10 }), shipped_quantity: 8, tax_code: 'GST5' }],
      extras: [{ quantity: 2, unit_price: 5, tax_code: 'NONE' }],
      shipping_cost_cad: 20,
      shipping_tax_code: 'GST5',
    };

    const usage = manufacturingOrderUsage(orderWithOtherCharges);
    expect(usage.volumeKg).toBe(2.5);
    expect(usage.totalCost).toBe(100);
  });

  it('summarizes active orders in the exact 8, 13, 26 and 52 week rolling windows', () => {
    const recent = order('recent', '2026-11-11T20:56:00Z', {
      lines: [line({ quantity_units: 8, grams_per_unit: 250 })],
    });
    const tenWeeks = order('ten', '2026-09-30T20:56:00Z', {
      status: 'IN_PRODUCTION',
      lines: [line({ quantity_units: 2, grams_per_unit: 1000, unit_price_locked: 20 })],
    });
    const thirtyWeeks = order('thirty', '2026-05-06T20:56:00Z', {
      status: 'SHIPPED',
      lines: [line({ quantity_units: 1, grams_per_unit: 500, unit_price_locked: 10 })],
    });
    const cancelled = order('cancelled', '2026-12-01T20:56:00Z', {
      status: 'CANCELLED',
      lines: [line({ quantity_units: 100, grams_per_unit: 1000 })],
    });
    const tooOld = order('old', '2025-11-01T20:56:00Z', {
      lines: [line({ quantity_units: 100, grams_per_unit: 1000 })],
    });

    expect(summarizeManufacturingUsage([recent, tenWeeks, thirtyWeeks, cancelled, tooOld], NOW)).toEqual([
      { weeks: 8, volumeKg: 2, totalCost: 80 },
      { weeks: 13, volumeKg: 4, totalCost: 120 },
      { weeks: 26, volumeKg: 4, totalCost: 120 },
      { weeks: 52, volumeKg: 4.5, totalCost: 130 },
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
