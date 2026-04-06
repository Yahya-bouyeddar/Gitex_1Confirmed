import { AnalyticsCharts } from "@/components/admin/AnalyticsCharts";
import { ExportCsvButton } from "@/components/admin/ExportCsvButton";
import { getDashboardSummary } from "@/features/leads/server/leadAnalytics";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default async function AnalyticsPage() {
  const data = await getDashboardSummary();

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <h1 className="text-2xl font-bold text-brand-gold">Analytics</h1>
        <ExportCsvButton />
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {data.byPriority.map((row) => (
          <Card key={row.priority} className="border-border bg-card/40">
            <CardHeader className="pb-2">
              <CardTitle className="text-xs font-medium text-muted-foreground">
                {row.priority}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold">{row._count._all}</p>
            </CardContent>
          </Card>
        ))}
      </div>
      <AnalyticsCharts
        byInterest={data.byInterest}
        byVolume={data.byVolume}
      />
    </div>
  );
}
