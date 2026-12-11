import { describe, expect, it } from 'vitest';
import {
  canAddDirectBatches,
  createBatchDraft,
  prepareBatchDrafts,
  sortRoastGroupsForPicker,
  validateBatchDrafts,
  type AddBatchRoastGroup,
} from './addBatchPlanning';

const group = (overrides: Partial<AddBatchRoastGroup>): AddBatchRoastGroup => ({
  roast_group: 'GROUP',
  display_name: 'Group',
  origin: null,
  is_active: true,
  is_blend: false,
  blend_type: null,
  standard_batch_kg: 20,
  expected_yield_loss_pct: 16,
  default_roaster: 'EITHER',
  display_order: null,
  ...overrides,
});

describe('roast group picker', () => {
  it('lists every group alphabetically by display name, ignoring manual plan order', () => {
    const groups = [
      group({ roast_group: 'ZULU', display_name: 'Zulu', display_order: 1, is_active: false }),
      group({ roast_group: 'ALPHA', display_name: 'Alpha', display_order: 99, is_blend: true, blend_type: 'POST_ROAST' }),
      group({ roast_group: 'MIDDLE', display_name: 'Middle', display_order: 2 }),
    ];

    const sorted = sortRoastGroupsForPicker(groups);

    expect(sorted).toHaveLength(3);
    expect(sorted.map((item) => item.roast_group)).toEqual(['ALPHA', 'MIDDLE', 'ZULU']);
  });

  it('allows single origins and pre-roast blends but not direct post-roast blend batches', () => {
    expect(canAddDirectBatches(group({}))).toBe(true);
    expect(canAddDirectBatches(group({ is_blend: true, blend_type: 'PRE_ROAST' }))).toBe(true);
    expect(canAddDirectBatches(group({ is_blend: true, blend_type: 'POST_ROAST' }))).toBe(false);
  });
});

describe('multi-group batch preparation', () => {
  it('prefills each row from its own roast group configuration', () => {
    const draft = createBatchDraft(group({
      standard_batch_kg: 8,
      expected_yield_loss_pct: 14,
      default_roaster: 'LORING',
    }));

    expect(draft.inputKg).toBe('8');
    expect(draft.yieldLoss).toBe('14');
    expect(draft.roaster).toBe('LORING');
  });

  it('creates the requested number of batches with each group’s own size and machine', () => {
    const first = {
      ...createBatchDraft(group({ roast_group: 'MELLOW', display_name: 'Mellow' })),
      batchCount: '2',
      inputKg: '15',
      roaster: 'LORING' as const,
    };
    const second = {
      ...createBatchDraft(group({ roast_group: 'CONDITIONS', display_name: 'Conditions Wild' })),
      batchCount: '3',
      inputKg: '30',
      roaster: 'SAMIAC' as const,
    };

    const result = prepareBatchDrafts({
      drafts: [first, second],
      mode: 'existing',
      today: '2026-12-11',
      userId: 'staff-user',
    });

    expect(result.error).toBeNull();
    expect(result.batches).toHaveLength(5);
    expect(result.batches.slice(0, 2).every((batch) =>
      batch.roast_group === 'MELLOW' && batch.planned_output_kg === 15 && batch.assigned_roaster === 'LORING'
    )).toBe(true);
    expect(result.batches.slice(2).every((batch) =>
      batch.roast_group === 'CONDITIONS' && batch.planned_output_kg === 30 && batch.assigned_roaster === 'SAMIAC'
    )).toBe(true);
    expect(result.batches.every((batch) => batch.target_date === '2026-12-11' && batch.status === 'PLANNED')).toBe(true);
  });

  it('requires a positive whole-number batch count', () => {
    const draft = { ...createBatchDraft(group({})), batchCount: '1.5' };
    expect(validateBatchDrafts([draft], 'existing')).toBe('Roast group 1: batches must be a whole number of at least 1.');
  });

  it('does not copy one Cropster ID onto several new batches', () => {
    const draft = { ...createBatchDraft(group({})), batchCount: '2', cropster: 'CROP-123' };
    expect(validateBatchDrafts([draft], 'existing')).toContain('Cropster batch ID only when adding one batch');
  });
});
