import { useEffect, useMemo, useState } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { Check, ChevronsUpDown, Loader2, Plus, Trash2 } from 'lucide-react';
import { toast } from 'sonner';
import { useAuth } from '@/contexts/AuthContext';
import { supabase } from '@/integrations/supabase/client';
import {
  canAddDirectBatches,
  createBatchDraft,
  prepareBatchDrafts,
  roastGroupDisplayName,
  sortRoastGroupsForPicker,
  totalDraftBatches,
  validateBatchDrafts,
  type AddBatchDraft,
  type AddBatchMode,
  type AddBatchRoastGroup,
  type NewPlannedBatch,
} from '@/lib/addBatchPlanning';
import { createOrReuseRoastGroup } from '@/lib/roastGroupCreation';
import { evaluateMultiRoastGroupImpacts, type MultiRgImpact } from '@/hooks/useGreenLotDepletion';
import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from '@/components/ui/command';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { DepletionWarningModal, executeDepletionSwaps, type DepletionSwap } from './DepletionWarningModal';
import { PlanBlendBatchesModal } from './PlanBlendBatchesModal';

interface AddBatchesModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  roastGroups: AddBatchRoastGroup[];
  today: string;
  initialRoastGroup?: string;
  blendDemands: Record<string, { demandKg: number; netDemandKg: number }>;
}

interface PendingWarning {
  roastGroupKey: string;
  roastGroupDisplayName: string;
  impacts: MultiRgImpact[];
  pctByLinkId: Record<string, number | null>;
}

interface PendingPlan {
  batches: NewPlannedBatch[];
  warnings: PendingWarning[];
  warningIndex: number;
  swaps: DepletionSwap[];
}

export function AddBatchesModal({ open, onOpenChange, roastGroups, today, initialRoastGroup, blendDemands }: AddBatchesModalProps) {
  const { user } = useAuth();
  const queryClient = useQueryClient();
  const [mode, setMode] = useState<AddBatchMode>('existing');
  const [rows, setRows] = useState<AddBatchDraft[]>([]);
  const [saving, setSaving] = useState(false);
  const [validationError, setValidationError] = useState<string | null>(null);
  const [pendingPlan, setPendingPlan] = useState<PendingPlan | null>(null);
  const [depletionProceeding, setDepletionProceeding] = useState(false);
  const [blendPlan, setBlendPlan] = useState<{
    roastGroup: string;
    displayName: string;
    demandKg: number;
    netDemandKg: number;
  } | null>(null);

  const sortedGroups = useMemo(() => sortRoastGroupsForPicker(roastGroups), [roastGroups]);
  const configByKey = useMemo(
    () => new Map(roastGroups.map((group) => [group.roast_group, group])),
    [roastGroups],
  );
  const configuredRows = rows.filter((row) => mode === 'existing' ? !!row.roastGroup : !!row.newName.trim());
  const totalBatches = totalDraftBatches(configuredRows);
  const totalGreenKg = configuredRows.reduce((sum, row) => {
    const count = Number(row.batchCount);
    const inputKg = Number(row.inputKg);
    return sum + (Number.isInteger(count) && count > 0 && Number.isFinite(inputKg) && inputKg > 0 ? count * inputKg : 0);
  }, 0);
  const selectedGroupCount = new Set(
    rows.map((row) => mode === 'existing' ? row.roastGroup : row.newName.trim()).filter(Boolean),
  ).size;

  useEffect(() => {
    if (!open) return;
    const initialGroup = initialRoastGroup ? configByKey.get(initialRoastGroup) : undefined;
    setMode('existing');
    setRows([createBatchDraft(initialGroup && canAddDirectBatches(initialGroup) ? initialGroup : undefined)]);
    setSaving(false);
    setValidationError(null);
    setPendingPlan(null);
    setDepletionProceeding(false);
    setBlendPlan(null);
    // Initialize only on open; live query updates must not erase in-progress edits.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, initialRoastGroup]);

  function close() {
    if (saving || pendingPlan) return;
    onOpenChange(false);
  }

  function changeMode(nextMode: AddBatchMode) {
    if (nextMode === mode) return;
    setMode(nextMode);
    setRows([createBatchDraft(undefined, nextMode)]);
    setValidationError(null);
  }

  function updateRow(id: string, updates: Partial<AddBatchDraft>) {
    setRows((current) => current.map((row) => row.id === id ? { ...row, ...updates } : row));
    setValidationError(null);
  }

  function selectGroup(rowId: string, roastGroup: string) {
    const config = configByKey.get(roastGroup);
    if (!config) return;
    if (!canAddDirectBatches(config)) {
      const demand = blendDemands[roastGroup] ?? { demandKg: 0, netDemandKg: 0 };
      setBlendPlan({
        roastGroup,
        displayName: roastGroupDisplayName(config),
        ...demand,
      });
      setValidationError(null);
      return;
    }
    setRows((current) => current.map((row) =>
      row.id === rowId ? { ...createBatchDraft(config), id: row.id } : row,
    ));
    setValidationError(null);
  }

  async function persistBatches(batches: NewPlannedBatch[], swaps: DepletionSwap[]) {
    const { error } = await supabase.from('roasted_batches').insert(batches);
    if (error) throw error;

    if (swaps.length > 0) {
      await executeDepletionSwaps(swaps);
      for (const roastGroup of new Set(swaps.map((swap) => swap.roast_group))) {
        queryClient.invalidateQueries({ queryKey: ['roast-group-lot-links', roastGroup] });
        queryClient.invalidateQueries({ queryKey: ['depletion-links', roastGroup] });
      }
    }

    const groupCount = new Set(batches.map((batch) => batch.roast_group)).size;
    toast.success(
      `Added ${batches.length} batch${batches.length === 1 ? '' : 'es'} across ${groupCount} roast group${groupCount === 1 ? '' : 's'}${swaps.length ? ` — ${swaps.length} successor swap${swaps.length === 1 ? '' : 's'} applied` : ''}`,
    );
    queryClient.invalidateQueries({ queryKey: ['roasted-batches'] });
    queryClient.invalidateQueries({ queryKey: ['depletion-planned-batches'] });
    setPendingPlan(null);
    onOpenChange(false);
  }

  async function handleSubmit() {
    const draftError = validateBatchDrafts(rows, mode);
    if (draftError) {
      setValidationError(draftError);
      return;
    }

    if (mode === 'existing') {
      for (const row of rows) {
        const config = configByKey.get(row.roastGroup);
        if (!config) {
          setValidationError('One roast group selection is no longer available. Please choose it again.');
          return;
        }
        if (!canAddDirectBatches(config)) {
          setValidationError(`${roastGroupDisplayName(config)} is a post-roast blend. Use Plan batches for its component coffees.`);
          return;
        }
      }
    }

    setSaving(true);
    setValidationError(null);
    try {
      const newGroupKeys: Record<string, string> = {};
      const newlyCreatedGroups = new Set<string>();

      if (mode === 'new') {
        for (const row of rows) {
          const result = await createOrReuseRoastGroup({
            displayName: row.newName.trim(),
            isBlend: false,
            origin: null,
          });
          if (result.error) {
            setValidationError(result.error);
            return;
          }
          const matchedConfig = configByKey.get(result.roastGroupKey);
          if (matchedConfig && !canAddDirectBatches(matchedConfig)) {
            setValidationError(`${roastGroupDisplayName(matchedConfig)} is a post-roast blend. Use Plan batches for its component coffees.`);
            return;
          }
          newGroupKeys[row.id] = result.roastGroupKey;
          if (result.created) newlyCreatedGroups.add(result.roastGroupKey);
        }
        queryClient.invalidateQueries({ queryKey: ['roast-groups-config'] });
      }

      const prepared = prepareBatchDrafts({
        drafts: rows,
        mode,
        newGroupKeys,
        today,
        userId: user?.id,
      });
      if (prepared.error) {
        setValidationError(prepared.error);
        return;
      }

      const newGreenByGroup = new Map<string, number>();
      for (const batch of prepared.batches) {
        if (newlyCreatedGroups.has(batch.roast_group)) continue;
        newGreenByGroup.set(
          batch.roast_group,
          (newGreenByGroup.get(batch.roast_group) ?? 0) + batch.planned_output_kg,
        );
      }

      const { impacts, pctByLinkId } = await evaluateMultiRoastGroupImpacts(
        Array.from(newGreenByGroup, ([roastGroup, newPlannedOutputKg]) => ({ roastGroup, newPlannedOutputKg })),
      );

      if (impacts.length > 0) {
        const warnings = Array.from(new Set(impacts.map((impact) => impact.roast_group))).map((roastGroupKey) => {
          const config = configByKey.get(roastGroupKey);
          return {
            roastGroupKey,
            roastGroupDisplayName: config ? roastGroupDisplayName(config) : roastGroupKey.replace(/_/g, ' '),
            impacts: impacts.filter((impact) => impact.roast_group === roastGroupKey),
            pctByLinkId,
          };
        });
        setPendingPlan({ batches: prepared.batches, warnings, warningIndex: 0, swaps: [] });
        return;
      }

      await persistBatches(prepared.batches, []);
    } catch (error: unknown) {
      console.error(error);
      const message = error instanceof Error && error.message ? error.message : 'Failed to add batches. Please try again.';
      setValidationError(message);
      toast.error(message);
    } finally {
      setSaving(false);
    }
  }

  const currentWarning = pendingPlan?.warnings[pendingPlan.warningIndex] ?? null;

  return (
    <>
      <Dialog open={open} onOpenChange={(nextOpen) => { if (!nextOpen) close(); }}>
        <DialogContent className="max-w-4xl max-h-[90vh] w-[calc(100vw-2rem)] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Add batches to today’s roast plan</DialogTitle>
            <DialogDescription>
              Search all roast groups, then set the batch count, size and machine for each one.
            </DialogDescription>
          </DialogHeader>

          <div className="grid grid-cols-2 gap-2" aria-label="Roast group source">
            {([
              { key: 'existing' as const, label: 'Existing roast groups' },
              { key: 'new' as const, label: 'New roast group' },
            ]).map(({ key, label }) => (
              <button
                key={key}
                type="button"
                aria-pressed={mode === key}
                onClick={() => changeMode(key)}
                className={cn(
                  'rounded-lg border p-3 text-left text-sm transition-colors',
                  mode === key ? 'border-primary bg-accent' : 'border-border hover:bg-accent/30',
                )}
              >
                {label}
              </button>
            ))}
          </div>

          <div className="space-y-3">
            {rows.map((row, index) => {
              const count = Number(row.batchCount);
              const inputKg = Number(row.inputKg);
              const yieldLoss = Number(row.yieldLoss);
              const validOutput = Number.isFinite(inputKg) && inputKg > 0 && Number.isFinite(yieldLoss) && yieldLoss >= 0 && yieldLoss < 100;
              const expectedOutput = validOutput ? inputKg * (1 - yieldLoss / 100) : null;
              const selectedConfig = configByKey.get(row.roastGroup);

              return (
                <section key={row.id} className="rounded-lg border bg-muted/20 p-4 space-y-4" aria-label={`Batch setup ${index + 1}`}>
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="text-sm font-medium">Roast group {index + 1}</h3>
                    {rows.length > 1 && (
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8"
                        aria-label={`Remove roast group ${index + 1}`}
                        onClick={() => {
                          setRows((current) => current.filter((item) => item.id !== row.id));
                          setValidationError(null);
                        }}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    )}
                  </div>

                  {mode === 'existing' ? (
                    <div className="space-y-2">
                      <Label htmlFor={`roast-group-${row.id}`}>Roast group</Label>
                      <RoastGroupPicker
                        rowId={row.id}
                        rowNumber={index + 1}
                        value={row.roastGroup}
                        groups={sortedGroups}
                        onSelect={(roastGroup) => selectGroup(row.id, roastGroup)}
                      />
                      {selectedConfig && !selectedConfig.is_active && (
                        <p className="text-xs text-muted-foreground">This group is inactive, but you can still plan a batch for it.</p>
                      )}
                    </div>
                  ) : (
                    <div className="space-y-2">
                      <Label htmlFor={`new-roast-group-${row.id}`}>Roast group name</Label>
                      <Input
                        id={`new-roast-group-${row.id}`}
                        value={row.newName}
                        onChange={(event) => updateRow(row.id, { newName: event.target.value })}
                        placeholder="e.g. Colombia Huila"
                      />
                    </div>
                  )}

                  <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    <div className="space-y-2">
                      <Label htmlFor={`batch-count-${row.id}`}>Batches</Label>
                      <Input
                        id={`batch-count-${row.id}`}
                        type="number"
                        min={1}
                        step={1}
                        value={row.batchCount}
                        onChange={(event) => updateRow(row.id, {
                          batchCount: event.target.value,
                          cropster: Number(event.target.value) > 1 ? '' : row.cropster,
                        })}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor={`input-kg-${row.id}`}>Green kg per batch</Label>
                      <Input
                        id={`input-kg-${row.id}`}
                        type="number"
                        min={0}
                        step="0.1"
                        value={row.inputKg}
                        onChange={(event) => updateRow(row.id, { inputKg: event.target.value })}
                        placeholder="20"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor={`yield-loss-${row.id}`}>Yield loss (%)</Label>
                      <Input
                        id={`yield-loss-${row.id}`}
                        type="number"
                        min={0}
                        max={99}
                        step="0.1"
                        value={row.yieldLoss}
                        onChange={(event) => updateRow(row.id, { yieldLoss: event.target.value })}
                        placeholder="16"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor={`roaster-${row.id}`}>Roaster</Label>
                      <Select
                        value={row.roaster || 'EITHER'}
                        onValueChange={(value) => updateRow(row.id, { roaster: value === 'EITHER' ? '' : value as 'SAMIAC' | 'LORING' })}
                      >
                        <SelectTrigger id={`roaster-${row.id}`}>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="EITHER">Either</SelectItem>
                          <SelectItem value="SAMIAC">Samiac</SelectItem>
                          <SelectItem value="LORING">Loring</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="grid gap-3 sm:grid-cols-[1fr_auto] sm:items-end">
                    <div className="space-y-2">
                      <Label htmlFor={`cropster-${row.id}`}>Cropster batch ID <span className="font-normal text-muted-foreground">(optional, one batch only)</span></Label>
                      <Input
                        id={`cropster-${row.id}`}
                        value={row.cropster}
                        disabled={count > 1}
                        onChange={(event) => updateRow(row.id, { cropster: event.target.value })}
                        placeholder={count > 1 ? 'Set Batches to 1 to use this' : 'Optional'}
                      />
                    </div>
                    <div className="rounded-md bg-background px-3 py-2 text-sm text-muted-foreground sm:text-right">
                      {expectedOutput !== null ? (
                        <>
                          <span className="font-medium text-foreground">{expectedOutput.toFixed(2)} kg</span> expected per batch
                          {Number.isInteger(count) && count > 1 && (
                            <div>{(expectedOutput * count).toFixed(2)} kg across {count} batches</div>
                          )}
                        </>
                      ) : 'Enter batch size and yield loss'}
                    </div>
                  </div>
                </section>
              );
            })}
          </div>

          {mode === 'existing' && (
            <Button
              type="button"
              variant="outline"
              className="w-full border-dashed"
              onClick={() => {
                setRows((current) => [...current, createBatchDraft()]);
                setValidationError(null);
              }}
            >
              <Plus className="mr-2 h-4 w-4" />
              Add another roast group
            </Button>
          )}

          <p className="text-xs text-muted-foreground">
            Choosing a post-roast blend opens its recipe and component-batch planner.
          </p>

          {validationError && (
            <div role="alert" className="rounded-md border border-destructive/30 bg-destructive/10 px-3 py-2 text-sm text-destructive">
              {validationError}
            </div>
          )}

          <DialogFooter className="items-center gap-3 border-t pt-4 sm:justify-between">
            <div className="text-sm text-muted-foreground">
              {totalBatches > 0 ? (
                <><strong className="text-foreground">{totalBatches}</strong> batch{totalBatches === 1 ? '' : 'es'} · {totalGreenKg.toFixed(1)} kg green{selectedGroupCount > 0 ? ` · ${selectedGroupCount} group${selectedGroupCount === 1 ? '' : 's'}` : ''}</>
              ) : 'No batches configured'}
            </div>
            <div className="flex gap-2">
              <Button type="button" variant="outline" onClick={close} disabled={saving}>Cancel</Button>
              <Button type="button" onClick={handleSubmit} disabled={saving || !!pendingPlan}>
                {saving && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                {saving ? 'Checking…' : `Add ${totalBatches || ''} batch${totalBatches === 1 ? '' : 'es'}`}
              </Button>
            </div>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {currentWarning && pendingPlan && (
        <DepletionWarningModal
          open={!!currentWarning}
          onOpenChange={(nextOpen) => { if (!nextOpen) setPendingPlan(null); }}
          roastGroupKey={currentWarning.roastGroupKey}
          roastGroupDisplayName={currentWarning.roastGroupDisplayName}
          impacts={currentWarning.impacts}
          pctByLinkId={currentWarning.pctByLinkId}
          isProceeding={depletionProceeding}
          onCancel={() => setPendingPlan(null)}
          onProceed={async (swaps) => {
            setDepletionProceeding(true);
            try {
              const allSwaps = [...pendingPlan.swaps, ...swaps];
              const nextIndex = pendingPlan.warningIndex + 1;
              if (nextIndex < pendingPlan.warnings.length) {
                setPendingPlan({ ...pendingPlan, warningIndex: nextIndex, swaps: allSwaps });
              } else {
                await persistBatches(pendingPlan.batches, allSwaps);
              }
            } catch (error: unknown) {
              console.error(error);
              toast.error(error instanceof Error && error.message ? error.message : 'Failed to add batches');
            } finally {
              setDepletionProceeding(false);
            }
          }}
        />
      )}

      {blendPlan && (
        <PlanBlendBatchesModal
          open={!!blendPlan}
          onOpenChange={(nextOpen) => { if (!nextOpen) setBlendPlan(null); }}
          blendRoastGroup={blendPlan.roastGroup}
          blendDisplayName={blendPlan.displayName}
          blendDemandKg={blendPlan.demandKg}
          blendNetDemandKg={blendPlan.netDemandKg}
          today={today}
        />
      )}
    </>
  );
}

function RoastGroupPicker({
  rowId,
  rowNumber,
  value,
  groups,
  onSelect,
}: {
  rowId: string;
  rowNumber: number;
  value: string;
  groups: AddBatchRoastGroup[];
  onSelect: (roastGroup: string) => void;
}) {
  const [open, setOpen] = useState(false);
  const selected = groups.find((group) => group.roast_group === value);

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          id={`roast-group-${rowId}`}
          type="button"
          variant="outline"
          role="combobox"
          aria-expanded={open}
          aria-label={`Select roast group for row ${rowNumber}`}
          className="w-full justify-between bg-background font-normal"
        >
          <span className="truncate">{selected ? roastGroupDisplayName(selected) : 'Search and select a roast group…'}</span>
          <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-[--radix-popover-trigger-width] min-w-[320px] p-0" align="start">
        <Command>
          <CommandInput placeholder="Search every roast group…" autoFocus />
          <CommandList className="max-h-80">
            <CommandEmpty>No roast groups match your search.</CommandEmpty>
            <CommandGroup heading={`All roast groups A–Z (${groups.length})`}>
              {groups.map((group) => {
                const direct = canAddDirectBatches(group);
                return (
                  <CommandItem
                    key={group.roast_group}
                    value={`${roastGroupDisplayName(group)} ${group.roast_group}`}
                    keywords={[group.origin ?? '', group.roast_group]}
                    onSelect={() => {
                      onSelect(group.roast_group);
                      setOpen(false);
                    }}
                    className="py-2"
                  >
                    <Check className={cn('mr-2 h-4 w-4 shrink-0', value === group.roast_group ? 'opacity-100' : 'opacity-0')} />
                    <div className="min-w-0 flex-1">
                      <div className="truncate">{roastGroupDisplayName(group)}</div>
                      {!direct ? (
                        <div className="truncate text-xs text-muted-foreground">Post-roast blend · opens recipe planner</div>
                      ) : group.origin ? (
                        <div className="truncate text-xs text-muted-foreground">{group.origin}</div>
                      ) : null}
                    </div>
                    <div className="ml-2 flex shrink-0 gap-1">
                      {!group.is_active && <Badge variant="secondary">Inactive</Badge>}
                      {!direct && <Badge variant="outline">Open planner</Badge>}
                    </div>
                  </CommandItem>
                );
              })}
            </CommandGroup>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  );
}
