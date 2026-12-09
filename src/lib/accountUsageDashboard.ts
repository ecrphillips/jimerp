import { isoDateInTz } from '@/lib/timezone';

export const MANUFACTURING_WINDOWS_WEEKS = [8, 13, 26, 52] as const;
export const COROAST_WINDOWS_MONTHS = [1, 3, 6, 12] as const;

export interface UsageOrderLine {
  quantity_units: number;
  unit_price_locked: number;
  grams_per_unit: number | null;
}

export interface UsageOrder {
  id: string;
  created_at: string;
  status: string;
  lines: UsageOrderLine[];
}

export interface UsageBooking {
  booking_date: string;
  start_time: string;
  end_time: string;
  duration_hours: number | null;
  status: string;
}

export interface UsageBillingPeriod {
  id: string;
  period_start: string;
  period_end: string;
  included_hours: number;
  is_closed: boolean;
}

export interface UsageInvoice {
  billing_period_id: string | null;
  used_hours: number;
  overage_hours: number;
}

export interface AccountUsageData {
  programs: string[];
  fallback_included_hours: number;
  manufacturing_orders: UsageOrder[];
  coroast_bookings: UsageBooking[];
  billing_periods: UsageBillingPeriod[];
  coroast_invoices: UsageInvoice[];
}

export interface ManufacturingUsageRow {
  weeks: number;
  volumeKg: number;
  totalCost: number;
}

export interface CoroastUsageRow {
  months: number;
  totalHours: number;
  includedHours: number;
  overageHours: number;
}

const finite = (value: number | null | undefined) => {
  const n = Number(value);
  return Number.isFinite(n) ? n : 0;
};

const round = (value: number, decimals: number) => {
  const factor = 10 ** decimals;
  return Math.round((value + Number.EPSILON) * factor) / factor;
};

/** Ordered coffee weight and product-line charges for one active order. */
export function manufacturingOrderUsage(order: UsageOrder): { volumeKg: number; totalCost: number } {
  return order.lines.reduce((usage, line) => {
    const units = Math.max(0, finite(line.quantity_units));
    usage.volumeKg += units * Math.max(0, finite(line.grams_per_unit)) / 1000;
    usage.totalCost += units * finite(line.unit_price_locked);
    return usage;
  }, { volumeKg: 0, totalCost: 0 });
}

export function summarizeManufacturingUsage(
  orders: UsageOrder[],
  now = new Date(),
): ManufacturingUsageRow[] {
  const withUsage = orders
    .filter((order) => order.status !== 'CANCELLED')
    .map((order) => ({
      orderedAt: new Date(order.created_at).getTime(),
      ...manufacturingOrderUsage(order),
    }));

  return MANUFACTURING_WINDOWS_WEEKS.map((weeks) => {
    const start = now.getTime() - weeks * 7 * 24 * 60 * 60 * 1000;
    const end = now.getTime();
    const inWindow = withUsage.filter((order) =>
      Number.isFinite(order.orderedAt) && order.orderedAt >= start && order.orderedAt <= end,
    );
    return {
      weeks,
      volumeKg: round(inWindow.reduce((sum, order) => sum + order.volumeKg, 0), 4),
      totalCost: round(inWindow.reduce((sum, order) => sum + order.totalCost, 0), 2),
    };
  });
}

function bookingHours(booking: UsageBooking): number {
  const saved = finite(booking.duration_hours);
  if (saved > 0) return saved;
  const minutes = (value: string) => {
    const [hours, mins] = value.split(':').map(Number);
    return (hours || 0) * 60 + (mins || 0);
  };
  return Math.max(0, (minutes(booking.end_time) - minutes(booking.start_time)) / 60);
}

function monthKey(year: number, zeroBasedMonth: number): string {
  return new Date(Date.UTC(year, zeroBasedMonth, 1)).toISOString().slice(0, 7);
}

function recentMonthKeys(now: Date): string[] {
  const today = isoDateInTz(now);
  const year = Number(today.slice(0, 4));
  const month = Number(today.slice(5, 7)) - 1;
  return Array.from({ length: 12 }, (_, index) => monthKey(year, month - (11 - index)));
}

/**
 * Monthly totals include the current Vancouver month to date. Closed invoice
 * snapshots win; otherwise live billable bookings are compared with that
 * month's own included-hour allowance, never an allowance pooled across months.
 */
export function summarizeCoroastUsage(
  data: Pick<AccountUsageData, 'coroast_bookings' | 'billing_periods' | 'coroast_invoices' | 'fallback_included_hours'>,
  now = new Date(),
): CoroastUsageRow[] {
  const keys = recentMonthKeys(now);
  const monthly = keys.map((key) => {
    const period = data.billing_periods.find((row) => row.period_start.slice(0, 7) === key);
    const invoice = period?.is_closed
      ? data.coroast_invoices.find((row) => row.billing_period_id === period.id)
      : undefined;

    if (invoice) {
      const totalHours = finite(invoice.used_hours);
      const overageHours = Math.max(0, finite(invoice.overage_hours));
      return { key, totalHours, overageHours };
    }

    const totalHours = data.coroast_bookings
      .filter((booking) => booking.booking_date.slice(0, 7) === key)
      .reduce((sum, booking) => sum + bookingHours(booking), 0);
    const allowance = period ? finite(period.included_hours) : finite(data.fallback_included_hours);
    return { key, totalHours, overageHours: Math.max(0, totalHours - allowance) };
  });

  return COROAST_WINDOWS_MONTHS.map((months) => {
    const selected = monthly.slice(-months);
    const totalHours = selected.reduce((sum, month) => sum + month.totalHours, 0);
    const overageHours = selected.reduce((sum, month) => sum + month.overageHours, 0);
    return {
      months,
      totalHours: round(totalHours, 2),
      includedHours: round(Math.max(0, totalHours - overageHours), 2),
      overageHours: round(overageHours, 2),
    };
  });
}
