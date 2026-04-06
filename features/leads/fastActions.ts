"use server";

import { LeadPriority, LeadStatus } from "@/lib/generated/prisma/client";
import { prisma } from "@/lib/prisma";
import { fastLeadSchema } from "@/features/leads/fastSchemas";

export async function submitFastLead(input: unknown) {
  const parsed = fastLeadSchema.safeParse(input);
  if (!parsed.success) {
    return { ok: false as const, error: parsed.error.flatten() };
  }

  const { fullName, phone, companyName, interest } = parsed.data;
  const priority =
    interest === "yes" ? LeadPriority.HIGH : LeadPriority.MEDIUM;
  const notesInternal = `[GITEX fast capture] WhatsApp automation interest: ${
    interest === "yes" ? "Yes — actively interested" : "Just exploring"
  }`;

  await prisma.lead.create({
    data: {
      fullName: fullName.trim(),
      phone: phone.trim(),
      companyName: companyName?.trim() || null,
      email: null,
      status: LeadStatus.NEW,
      priority,
      notesInternal,
    },
  });

  return { ok: true as const };
}
