import Link from "next/link";
import { ExportCsvButton } from "@/components/admin/ExportCsvButton";
import { listLeads } from "@/features/leads/server/leadRepository";
import type { LeadPriority, LeadStatus } from "@/lib/generated/prisma/client";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

type SearchParams = Promise<{
  q?: string;
  status?: string;
  priority?: string;
  page?: string;
}>;

function buildLeadsHref(
  sp: {
    q?: string;
    status?: string;
    priority?: string;
    page?: string;
  },
  page: number,
) {
  const params = new URLSearchParams();
  if (sp.q) params.set("q", sp.q);
  if (sp.status) params.set("status", sp.status);
  if (sp.priority) params.set("priority", sp.priority);
  if (page > 1) params.set("page", String(page));
  const q = params.toString();
  return q ? `/admin/leads?${q}` : "/admin/leads";
}

export default async function AdminLeadsPage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const sp = await searchParams;
  const page = Number(sp.page) || 1;
  const { items, total, pageSize } = await listLeads({
    search: sp.q,
    status: sp.status as LeadStatus | undefined,
    priority: sp.priority as LeadPriority | undefined,
    page,
  });

  const totalPages = Math.max(1, Math.ceil(total / pageSize));

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <h1 className="text-2xl font-bold text-brand-gold">Leads</h1>
        <ExportCsvButton
          search={sp.q}
          status={sp.status}
          priority={sp.priority}
        />
      </div>

      <form
        className="flex flex-wrap gap-2"
        method="get"
        action="/admin/leads"
      >
        <input
          name="q"
          placeholder="Recherche…"
          defaultValue={sp.q}
          className="h-10 min-w-[200px] flex-1 rounded-lg border border-input bg-card px-3 text-sm"
        />
        <select
          name="status"
          defaultValue={sp.status ?? ""}
          className="h-10 rounded-lg border border-input bg-card px-3 text-sm"
        >
          <option value="">Tous statuts</option>
          <option value="NEW">NEW</option>
          <option value="QUALIFIED">QUALIFIED</option>
          <option value="IN_PROGRESS">IN_PROGRESS</option>
          <option value="CLOSED_WON">CLOSED_WON</option>
          <option value="CLOSED_LOST">CLOSED_LOST</option>
        </select>
        <select
          name="priority"
          defaultValue={sp.priority ?? ""}
          className="h-10 rounded-lg border border-input bg-card px-3 text-sm"
        >
          <option value="">Toutes priorités</option>
          <option value="LOW">LOW</option>
          <option value="MEDIUM">MEDIUM</option>
          <option value="HIGH">HIGH</option>
          <option value="VIP">VIP</option>
        </select>
        <Button type="submit" size="sm">
          Filtrer
        </Button>
      </form>

      <div className="rounded-xl border border-border bg-card/30">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Entreprise</TableHead>
              <TableHead>Contact</TableHead>
              <TableHead>Statut</TableHead>
              <TableHead>Priorité</TableHead>
              <TableHead>Date</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {items.map((lead) => (
              <TableRow key={lead.id}>
                <TableCell>
                  <Link
                    href={`/admin/leads/${lead.id}`}
                    className="font-medium text-brand-green hover:underline"
                  >
                    {lead.companyName ?? "—"}
                  </Link>
                </TableCell>
                <TableCell>
                  <div className="text-sm">{lead.fullName}</div>
                  <div className="text-xs text-muted-foreground">
                    {lead.phone ?? lead.email ?? "—"}
                  </div>
                </TableCell>
                <TableCell>
                  <Badge variant="outline">{lead.status}</Badge>
                </TableCell>
                <TableCell>
                  <Badge variant="gold">{lead.priority}</Badge>
                </TableCell>
                <TableCell className="text-muted-foreground text-xs">
                  {lead.createdAt.toLocaleDateString("fr-FR")}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      <div className="flex items-center justify-between text-sm">
        <span className="text-muted-foreground">
          {total} lead(s) · page {page} / {totalPages}
        </span>
        <div className="flex gap-2">
          {page > 1 ? (
            <Button asChild variant="outline" size="sm">
              <Link href={buildLeadsHref(sp, page - 1)}>Précédent</Link>
            </Button>
          ) : null}
          {page < totalPages ? (
            <Button asChild variant="outline" size="sm">
              <Link href={buildLeadsHref(sp, page + 1)}>Suivant</Link>
            </Button>
          ) : null}
        </div>
      </div>
    </div>
  );
}
