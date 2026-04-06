import Link from "next/link";
import { notFound } from "next/navigation";
import { LeadDetailForms } from "@/components/admin/LeadDetailForms";
import { getLeadById } from "@/features/leads/server/leadRepository";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default async function LeadDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const lead = await getLeadById(id);
  if (!lead) notFound();

  return (
    <div className="space-y-8">
      <div>
        <Link
          href="/admin/leads"
          className="text-sm text-muted-foreground hover:text-foreground"
        >
          ← Retour aux leads
        </Link>
        <h1 className="mt-2 text-2xl font-bold text-brand-gold">
          {lead.companyName ?? lead.fullName}
        </h1>
        <div className="mt-2 flex flex-wrap gap-2">
          <Badge variant="outline">{lead.status}</Badge>
          <Badge variant="gold">{lead.priority}</Badge>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="border-border bg-card/40">
          <CardHeader>
            <CardTitle className="text-lg">Contact</CardTitle>
          </CardHeader>
          <CardContent className="space-y-1 text-sm text-muted-foreground">
            <p>
              <span className="text-foreground">{lead.fullName}</span>
            </p>
            <p>{lead.email ?? "—"}</p>
            <p>{lead.phone ?? "—"}</p>
            <p>{lead.country ?? "—"}</p>
          </CardContent>
        </Card>
        <Card className="border-border bg-card/40">
          <CardHeader>
            <CardTitle className="text-lg">Qualification</CardTitle>
          </CardHeader>
          <CardContent className="space-y-1 text-sm text-muted-foreground">
            {lead.notesInternal?.includes("[GITEX fast capture]") ? (
              <p className="mb-2 rounded-md bg-brand-green/10 px-2 py-1 text-foreground">
                {lead.notesInternal}
              </p>
            ) : null}
            <p>Industrie : {lead.industry ?? "—"}</p>
            <p>Rôle : {lead.role ?? "—"}</p>
            <p>Taille : {lead.companySize ?? "—"}</p>
            <p>Volume WA : {lead.whatsAppVolume ?? "—"}</p>
            <p>Timeline : {lead.buyingTimeline ?? "—"}</p>
            <p>Budget : {lead.budgetRange ?? "—"}</p>
          </CardContent>
        </Card>
      </div>

      <Card className="border-border bg-card/40">
        <CardHeader>
          <CardTitle className="text-lg">Intérêts</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-wrap gap-2">
          {lead.automationInterests.length === 0 ? (
            <span className="text-sm text-muted-foreground">—</span>
          ) : (
            lead.automationInterests.map((x) => (
              <Badge key={x.automationInterestId} variant="secondary">
                {x.automationInterest.label}
              </Badge>
            ))
          )}
        </CardContent>
      </Card>

      <LeadDetailForms
        lead={{
          id: lead.id,
          status: lead.status,
          priority: lead.priority,
          notesInternal: lead.notesInternal,
        }}
      />

      <Card className="border-border bg-card/40">
        <CardHeader>
          <CardTitle className="text-lg">Historique des notes</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {lead.notes.length === 0 ? (
            <p className="text-sm text-muted-foreground">Aucune note.</p>
          ) : (
            lead.notes.map((n) => (
              <div
                key={n.id}
                className="border-b border-border/60 pb-3 text-sm last:border-0"
              >
                <p className="text-xs text-muted-foreground">
                  {n.createdAt.toLocaleString("fr-FR")} ·{" "}
                  {n.adminUser.name ?? n.adminUser.email}
                </p>
                <p className="mt-1 whitespace-pre-wrap">{n.content}</p>
              </div>
            ))
          )}
        </CardContent>
      </Card>
    </div>
  );
}
