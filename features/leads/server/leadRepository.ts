import type { LeadPriority, LeadStatus } from "@/lib/generated/prisma/client";
import { prisma } from "@/lib/prisma";

export type LeadListFilters = {
  search?: string;
  status?: LeadStatus;
  priority?: LeadPriority;
  page?: number;
  pageSize?: number;
};

export async function listLeads(filters: LeadListFilters = {}) {
  const page = Math.max(1, filters.page ?? 1);
  const pageSize = Math.min(50, Math.max(5, filters.pageSize ?? 15));
  const skip = (page - 1) * pageSize;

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

  const [items, total] = await Promise.all([
    prisma.lead.findMany({
      where,
      orderBy: { createdAt: "desc" },
      skip,
      take: pageSize,
      include: {
        automationInterests: {
          include: { automationInterest: true },
        },
      },
    }),
    prisma.lead.count({ where }),
  ]);

  return { items, total, page, pageSize };
}

export async function getLeadById(id: string) {
  return prisma.lead.findUnique({
    where: { id },
    include: {
      automationInterests: {
        include: { automationInterest: true },
      },
      notes: {
        orderBy: { createdAt: "desc" },
        include: { adminUser: { select: { name: true, email: true } } },
      },
    },
  });
}
