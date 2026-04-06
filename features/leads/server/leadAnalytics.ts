import { prisma } from "@/lib/prisma";

export async function getDashboardSummary() {
  const now = new Date();
  const start7 = new Date(now);
  start7.setDate(start7.getDate() - 7);
  const start30 = new Date(now);
  start30.setDate(start30.getDate() - 30);

  const [
    totalLeads,
    last7,
    last30,
    byStatus,
    byPriority,
    byCompanySize,
    byVolume,
    leadsOverTime,
  ] = await Promise.all([
    prisma.lead.count(),
    prisma.lead.count({ where: { createdAt: { gte: start7 } } }),
    prisma.lead.count({ where: { createdAt: { gte: start30 } } }),
    prisma.lead.groupBy({
      by: ["status"],
      _count: { _all: true },
    }),
    prisma.lead.groupBy({
      by: ["priority"],
      _count: { _all: true },
    }),
    prisma.lead.groupBy({
      by: ["companySize"],
      _count: { _all: true },
    }),
    prisma.lead.groupBy({
      by: ["whatsAppVolume"],
      _count: { _all: true },
    }),
    prisma.lead.findMany({
      where: { createdAt: { gte: start30 } },
      select: { createdAt: true },
      orderBy: { createdAt: "asc" },
    }),
  ]);

  const dayBuckets = new Map<string, number>();
  for (const row of leadsOverTime) {
    const d = row.createdAt.toISOString().slice(0, 10);
    dayBuckets.set(d, (dayBuckets.get(d) ?? 0) + 1);
  }
  const timeSeries = Array.from(dayBuckets.entries()).map(([date, count]) => ({
    date,
    count,
  }));

  const interestRows = await prisma.automationInterestOnLead.groupBy({
    by: ["automationInterestId"],
    _count: { _all: true },
  });
  const interestIds = interestRows.map((r) => r.automationInterestId);
  const interests = await prisma.automationInterest.findMany({
    where: { id: { in: interestIds } },
  });
  const labelById = new Map(interests.map((i) => [i.id, i.label]));
  const byInterest = interestRows.map((r) => ({
    label: labelById.get(r.automationInterestId) ?? r.automationInterestId,
    count: r._count._all,
  }));

  return {
    totalLeads,
    last7,
    last30,
    byStatus,
    byPriority,
    byCompanySize,
    byVolume,
    timeSeries,
    byInterest,
  };
}
