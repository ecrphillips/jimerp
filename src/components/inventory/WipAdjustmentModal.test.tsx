import { fireEvent, render, screen, waitFor, cleanup } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { WipAdjustmentModal } from './WipAdjustmentModal';
import { saveWipAdjustment } from '@/lib/wipAdjustments';

vi.mock('@/contexts/AuthContext', () => ({ useAuth: () => ({ authUser: { id: 'staff' } }) }));
vi.mock('@/lib/wipAdjustments', () => ({ saveWipAdjustment: vi.fn().mockResolvedValue(undefined), WIP_ADJUSTMENT_QUERY_KEYS: [] }));
vi.mock('sonner', () => ({ toast: { success: vi.fn(), error: vi.fn() } }));

afterEach(() => { cleanup(); vi.clearAllMocks(); });

function open(balance: number) {
  const close = vi.fn();
  render(<QueryClientProvider client={new QueryClient({ defaultOptions: { mutations: { retry: false } } })}>
    <WipAdjustmentModal open onOpenChange={close} roastGroup="MELLOW" roastGroupDisplayName="Mellow" currentBalanceKg={balance} mode="zero" />
  </QueryClientProvider>);
  return close;
}

describe('WIP zero out shortcut', () => {
  it.each([12.3456, -3.5])('balances %s kg to zero after confirmation with an audited adjustment', async (balance) => {
    const close = open(balance);
    expect(screen.queryByLabelText('New WIP balance (kg)')).not.toBeInTheDocument();
    expect(saveWipAdjustment).not.toHaveBeenCalled();
    fireEvent.click(screen.getByRole('button', { name: 'Zero out' }));
    await waitFor(() => expect(saveWipAdjustment).toHaveBeenCalledWith(expect.objectContaining({
      roastGroup: 'MELLOW', kgDelta: -balance, reason: 'COUNT_ADJUSTMENT', createdBy: 'staff',
    })));
    await waitFor(() => expect(close).toHaveBeenCalledWith(false));
  });

  it('does not change inventory when cancelled', () => {
    const close = open(8);
    fireEvent.click(screen.getByRole('button', { name: 'Cancel' }));
    expect(close).toHaveBeenCalledWith(false);
    expect(saveWipAdjustment).not.toHaveBeenCalled();
  });

  it('does not create an adjustment for an already-zero balance', () => {
    open(0);
    expect(screen.getByRole('button', { name: 'Zero out' })).toBeDisabled();
    expect(saveWipAdjustment).not.toHaveBeenCalled();
  });
});