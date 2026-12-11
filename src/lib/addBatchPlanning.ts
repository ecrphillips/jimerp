export type AddBatchRoaster = 'SAMIAC' | 'LORING' | '';
export type AddBatchMode = 'existing' | 'new';

export interface AddBatchRoastGroup {
  roast_group: string;
  display_name: string | null;
  origin: string | null;
  is_active: boolean;
  is_blend: boolean;
  blend_type: string | null;
  standard_batch_kg: number;
  expected_yield_loss_pct: number;
  default_roaster: 'SAMIAC' | 'LORING' | 'EITHER';
  display_order?: number | null;
}

export interface AddBatchDraft {
  id: string;
  roastGroup: string;
  newName: string;
  batchCount: string;
  inputKg: string;
  yieldLoss: string;
  roaster: AddBatchRoaster;
  cropster: string;
}

export interface NewPlannedBatch {
  roast_group: string;
  target_date: string;
  planned_output_kg: number;
  actual_output_kg: number;
  status: 'PLANNED';
  assigned_roaster: 'SAMIAC' | 'LORING' | null;
  cropster_batch_id: string | null;
  created_by: string | undefined;
}

let nextDraftId = 0;

export function roastGroupDisplayName(group: AddBatchRoastGroup) {
  return group.display_name?.trim() || group.roast_group.replace(/_/g, ' ');
}

export function canAddDirectBatches(group: AddBatchRoastGroup) {
  return !(group.is_blend && group.blend_type !== 'PRE_ROAST');
}

export function sortRoastGroupsForPicker(groups: AddBatchRoastGroup[]) {
  return [...groups].sort((a, b) => {
    const byName = roastGroupDisplayName(a).localeCompare(roastGroupDisplayName(b), undefined, {
      sensitivity: 'base',
      numeric: true,
    });
    return byName || a.roast_group.localeCompare(b.roast_group);
  });
}

export function createBatchDraft(
  group?: AddBatchRoastGroup,
  mode: AddBatchMode = 'existing',
): AddBatchDraft {
  nextDraftId += 1;
  return {
    id: `batch-draft-${nextDraftId}`,
    roastGroup: group?.roast_group ?? '',
    newName: '',
    batchCount: '1',
    inputKg: group ? String(group.standard_batch_kg ?? 20) : mode === 'new' ? '20' : '',
    yieldLoss: group ? String(group.expected_yield_loss_pct ?? 16) : mode === 'new' ? '16' : '',
    roaster: group?.default_roaster === 'SAMIAC' || group?.default_roaster === 'LORING'
      ? group.default_roaster
      : '',
    cropster: '',
  };
}

export function validateBatchDrafts(drafts: AddBatchDraft[], mode: AddBatchMode) {
  if (drafts.length === 0) return 'Add at least one roast group.';

  for (let index = 0; index < drafts.length; index += 1) {
    const draft = drafts[index];
    const rowLabel = `Roast group ${index + 1}`;
    if (mode === 'existing' && !draft.roastGroup) return `Choose a roast group for row ${index + 1}.`;
    if (mode === 'new' && !draft.newName.trim()) return 'Enter a name for the new roast group.';

    const count = Number(draft.batchCount);
    if (!Number.isInteger(count) || count < 1) return `${rowLabel}: batches must be a whole number of at least 1.`;

    const inputKg = Number(draft.inputKg);
    if (!Number.isFinite(inputKg) || inputKg <= 0) return `${rowLabel}: green kg per batch must be greater than 0.`;

    const yieldLoss = Number(draft.yieldLoss);
    if (!Number.isFinite(yieldLoss) || yieldLoss < 0 || yieldLoss >= 100) {
      return `${rowLabel}: expected yield loss must be between 0 and less than 100.`;
    }

    if (count > 1 && draft.cropster.trim()) {
      return `${rowLabel}: use a Cropster batch ID only when adding one batch from that row.`;
    }
  }

  return null;
}

export function prepareBatchDrafts({
  drafts,
  mode,
  newGroupKeys = {},
  today,
  userId,
}: {
  drafts: AddBatchDraft[];
  mode: AddBatchMode;
  newGroupKeys?: Record<string, string>;
  today: string;
  userId?: string;
}): { error: string | null; batches: NewPlannedBatch[] } {
  const error = validateBatchDrafts(drafts, mode);
  if (error) return { error, batches: [] };

  const batches: NewPlannedBatch[] = [];
  for (const draft of drafts) {
    const roastGroup = mode === 'existing' ? draft.roastGroup : newGroupKeys[draft.id];
    if (!roastGroup) return { error: 'The new roast group could not be resolved. Please try again.', batches: [] };

    const count = Number(draft.batchCount);
    for (let index = 0; index < count; index += 1) {
      batches.push({
        roast_group: roastGroup,
        target_date: today,
        planned_output_kg: Number(draft.inputKg),
        actual_output_kg: 0,
        status: 'PLANNED',
        assigned_roaster: draft.roaster || null,
        cropster_batch_id: draft.cropster.trim() || null,
        created_by: userId,
      });
    }
  }

  return { error: null, batches };
}

export function totalDraftBatches(drafts: AddBatchDraft[]) {
  return drafts.reduce((total, draft) => {
    const count = Number(draft.batchCount);
    return total + (Number.isInteger(count) && count > 0 ? count : 0);
  }, 0);
}
