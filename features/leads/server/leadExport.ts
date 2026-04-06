import type { LeadPriority, LeadStatus } from "@/lib/generated/prisma/client";
import { prisma } from "@/lib/prisma";
import { toCsv } from "@/lib/csv";

export type ExportFilters = {
  status?: LeadStatus;
  priority?: LeadPriority;
  search?: string;
};

export async function buildLeadsCsv(filters: ExportFilters = {}) {
  const where = {
    AND: [
      filters.status ? { status: filters.status } : {},
      filters.priority ? { priority: filters.priority } : {},
      filters.search
        ? {
            OR: [
              { fullName: { contains: filters.search, mode: "insensitive" as const } },
              { email: { contains: filters.search, mode: "insensitive" as const } },
              { companyName: { contains: filters.search, mode: "insensitive" as const } },
              { phone: { contains: filters.search, mode: "insensitive" as const } },
            ],
          }
        : {},
    ],
  };

  const leads = await prisma.lead.findMany({
    where,
    orderBy: { createdAt: "desc" },
    include: {
      automationInterests: {
        include: { automationInterest: true },
      },
    },
  });

  const headers = [
    "id",
    "createdAt",
    "fullName",
    "email",
    "phone",
    "companyName",
    "country",
    "industry",
    "companySize",
    "role",
    "whatsAppVolume",
    "currentTools",
    "painPoints",
    "buyingTimeline",
    "budgetRange",
    "isDecisionMaker",
    "status",
    "priority",
    "interests",
    "notesInternal",
  ];

  const rows = leads.map((l) => [
    l.id,
    l.createdAt.toISOString(),
    l.fullName,
    l.email ?? "",
    l.phone ?? "",
    l.companyName ?? "",
    l.country ?? "",
    l.industry ?? "",
    l.companySize ?? "",
    l.role ?? "",
    l.whatsAppVolume ?? "",
    l.currentTools ?? "",
    l.painPoints ?? "",
    l.buyingTimeline ?? "",
    l.budgetRange ?? "",
    l.isDecisionMaker == null ? "" : String(l.isDecisionMaker),
    l.status,
    l.priority,
    l.automationInterests.map((x) => x.automationInterest.label).join("; "),
    l.notesInternal ?? "",
  ]);

  return toCsv(headers, rows);
}
