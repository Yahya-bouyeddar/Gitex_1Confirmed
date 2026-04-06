import { DashboardCharts } from "@/components/admin/DashboardCharts";
import { ExportCsvButton } from "@/components/admin/ExportCsvButton";
import { getDashboardSummary } from "@/features/leads/server/leadAnalytics";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default async function AdminDashboardPage() {
  const data = await getDashboardSummary();

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <h1 className="text-2xl font-bold text-brand-gold">Dashboard</h1>
        <ExportCsvButton />
      </div>
      <div className="grid gap-4 sm:grid-cols-3">
        <Card className="border-border bg-card/40">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Total leads
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-brand-green">
              {data.totalLeads}
            </p>
          </CardContent>
        </Card>
        <Card className="border-border bg-card/40">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              7 derniers jours
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold">{data.last7}</p>
          </CardContent>
        </Card>
        <Card className="border-border bg-card/40">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              30 derniers jours
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold">{data.last30}</p>
          </CardContent>
        </Card>
      </div>
      <DashboardCharts
        byStatus={data.byStatus}
        timeSeries={data.timeSeries}
      />
    </div>
  );
}
