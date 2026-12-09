import { useMemo } from 'react';
import { useQuery } from '@tanstack/react-query';
import { BarChart3, Clock3, Coffee, RefreshCw } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useWeightUnit } from '@/hooks/useWeightUnit';
import {
  summarizeCoroastUsage,
  summarizeManufacturingUsage,
  type AccountUsageData,
} from '@/lib/accountUsageDashboard';

export function AccountUsageDashboard({ accountId, standalone = false }: { accountId: string; standalone?: boolean }) {
  const { suffix, weightToDisplay } = useWeightUnit();
  const { data, isLoading, error, refetch, isFetching } = useQuery({
    queryKey: ['account-usage-dashboard', accountId],
    enabled: !!accountId,
    staleTime: 60_000,
    queryFn: async () => {
      const { data, error } = await supabase.rpc('get_account_usage_dashboard', {
        p_account_id: accountId,
      });
      if (error) throw error;
      return data as unknown as AccountUsageData;
    },
  });

  const manufacturing = useMemo(
    () => data ? summarizeManufacturingUsage(data.manufacturing_orders) : [],
    [data],
  );
  const coroasting = useMemo(() => data ? summarizeCoroastUsage(data) : [], [data]);

  const showManufacturing = data?.programs.includes('MANUFACTURING') ?? false;
  const showCoroasting = data?.programs.includes('COROASTING') ?? false;

  return (
    <section className={standalone ? 'space-y-4' : 'mt-8 space-y-4 border-t pt-8'} aria-labelledby="useful-data-heading">
      <div className="flex items-start gap-3">
        <div className="rounded-lg bg-primary/10 p-2 text-primary">
          <BarChart3 className="h-5 w-5" />
        </div>
        <div>
          <h2 id="useful-data-heading" className="text-xl font-bold">Useful data</h2>
          <p className="text-sm text-muted-foreground">A quick view of your activity with Home Island.</p>
        </div>
      </div>

      {isLoading ? (
        <Card><CardContent className="p-6 text-sm text-muted-foreground">Loading your usage…</CardContent></Card>
      ) : error ? (
        <Card>
          <CardContent className="flex flex-col items-start gap-3 p-6">
            <p className="text-sm text-destructive">We couldn't load your usage data.</p>
            <Button variant="outline" size="sm" onClick={() => refetch()} disabled={isFetching}>
              <RefreshCw className={`mr-2 h-4 w-4 ${isFetching ? 'animate-spin' : ''}`} /> Try again
            </Button>
          </CardContent>
        </Card>
      ) : data && (showManufacturing || showCoroasting) ? (
        <div className="space-y-4">
          {showManufacturing && (
            <Card>
              <CardHeader className="pb-4">
                <div className="flex items-center gap-2">
                  <Coffee className="h-5 w-5 text-primary" />
                  <CardTitle className="text-lg">Manufacturing</CardTitle>
                </div>
                <CardDescription>Ordered coffee volume and product cost for active orders.</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b text-xs text-muted-foreground">
                        <th className="py-2 text-left font-medium">Period</th>
                        <th className="py-2 text-right font-medium">Total volume</th>
                        <th className="py-2 text-right font-medium">Total cost</th>
                      </tr>
                    </thead>
                    <tbody className="tabular-nums">
                      {manufacturing.map((row) => (
                        <tr key={row.weeks} className="border-b last:border-0">
                          <td className="py-3 font-medium">Last {row.weeks} weeks</td>
                          <td className="py-3 text-right font-semibold">
                            {weightToDisplay(row.volumeKg).toLocaleString('en-CA', { maximumFractionDigits: 2 })} {suffix}
                          </td>
                          <td className="py-3 text-right font-semibold">
                            ${row.totalCost.toLocaleString('en-CA', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <p className="mt-4 text-xs leading-relaxed text-muted-foreground">
                  Rolling windows end today and use order dates. Includes submitted, in-progress and shipped orders. Volume uses ordered quantities; cost covers coffee products only, before shipping, additional items and taxes.
                </p>
              </CardContent>
            </Card>
          )}

          {showCoroasting && (
            <Card>
              <CardHeader className="pb-4">
                <div className="flex items-center gap-2">
                  <Clock3 className="h-5 w-5 text-primary" />
                  <CardTitle className="text-lg">Co-roasting</CardTitle>
                </div>
                <CardDescription>Booked roaster hours, with monthly overage highlighted.</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[560px] text-sm">
                    <thead>
                      <tr className="border-b text-xs text-muted-foreground">
                        <th className="py-2 text-left font-medium">Period</th>
                        <th className="py-2 text-right font-medium">Total hours</th>
                        <th className="py-2 text-right font-medium">Within allowance</th>
                        <th className="py-2 text-right font-medium">Overage</th>
                        <th className="w-[28%] py-2 pl-6 text-left font-medium">Overage share</th>
                      </tr>
                    </thead>
                    <tbody className="tabular-nums">
                      {coroasting.map((row) => {
                        const overagePct = row.totalHours > 0 ? (row.overageHours / row.totalHours) * 100 : 0;
                        return (
                          <tr key={row.months} className="border-b last:border-0">
                            <td className="py-3 font-medium">{row.months === 1 ? 'Last month' : `Last ${row.months} months`}</td>
                            <td className="py-3 text-right font-semibold">{row.totalHours.toFixed(1)}h</td>
                            <td className="py-3 text-right">{row.includedHours.toFixed(1)}h</td>
                            <td className="py-3 text-right">
                              {row.overageHours > 0 ? (
                                <Badge variant="outline" className="border-destructive/30 bg-destructive/10 text-destructive">
                                  +{row.overageHours.toFixed(1)}h
                                </Badge>
                              ) : <span className="text-muted-foreground">0.0h</span>}
                            </td>
                            <td className="py-3 pl-6">
                              <div className="h-2 overflow-hidden rounded-full bg-muted" aria-label={`${overagePct.toFixed(0)}% overage`}>
                                {row.totalHours > 0 && (
                                  <div className="flex h-full w-full">
                                    <div className="bg-primary/60" style={{ width: `${100 - overagePct}%` }} />
                                    {overagePct > 0 && <div className="bg-destructive" style={{ width: `${overagePct}%` }} />}
                                  </div>
                                )}
                              </div>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
                <p className="mt-4 text-xs leading-relaxed text-muted-foreground">
                  Includes the current month to date plus previous calendar months. Included hours reset monthly; overage is each month's hours above its own allowance.
                </p>
              </CardContent>
            </Card>
          )}
        </div>
      ) : null}
    </section>
  );
}
