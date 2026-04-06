"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import type { LeadPriority, LeadStatus } from "@/lib/generated/prisma/client";
import { getCurrentAdmin } from "@/features/auth/session";
import { prisma } from "@/lib/prisma";

const updateLeadSchema = z.object({
  id: z.string().cuid(),
  status: z.enum([
    "NEW",
    "QUALIFIED",
    "IN_PROGRESS",
    "CLOSED_WON",
    "CLOSED_LOST",
  ]),
  priority: z.enum(["LOW", "MEDIUM", "HIGH", "VIP"]),
  notesInternal: z.string().optional(),
});

export async function updateLeadFields(input: z.infer<typeof updateLeadSchema>) {
  const admin = await getCurrentAdmin();
  if (!admin) {
    return { ok: false as const, error: "Non autorisé" };
  }
  const parsed = updateLeadSchema.safeParse(input);
  if (!parsed.success) {
    return { ok: false as const, error: "Données invalides" };
  }
  await prisma.lead.update({
    where: { id: parsed.data.id },
    data: {
      status: parsed.data.status as LeadStatus,
      priority: parsed.data.priority as LeadPriority,
      ...(parsed.data.notesInternal !== undefined
        ? { notesInternal: parsed.data.notesInternal }
        : {}),
    },
  });
  revalidatePath(`/admin/leads/${parsed.data.id}`);
  revalidatePath("/admin/leads");
  revalidatePath("/admin");
  return { ok: true as const };
}

export async function addLeadNote(leadId: string, content: string) {
  const admin = await getCurrentAdmin();
  if (!admin) {
    return { ok: false as const, error: "Non autorisé" };
  }
  const trimmed = content.trim();
  if (trimmed.length < 2) {
    return { ok: false as const, error: "Note trop courte" };
  }
  await prisma.leadNote.create({
    data: {
      leadId,
      adminUserId: admin.id,
      content: trimmed,
    },
  });
  revalidatePath(`/admin/leads/${leadId}`);
  return { ok: true as const };
}
