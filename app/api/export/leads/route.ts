import { NextResponse } from "next/server";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/features/auth/authOptions";
import { buildLeadsCsv } from "@/features/leads/server/leadExport";
import type { LeadPriority, LeadStatus } from "@/lib/generated/prisma/client";

export async function GET(request: Request) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.email) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { searchParams } = new URL(request.url);
  const status = searchParams.get("status") as LeadStatus | null;
  const priority = searchParams.get("priority") as LeadPriority | null;
  const search = searchParams.get("search") ?? undefined;

  const validStatus = status && status.length ? status : undefined;
  const validPriority = priority && priority.length ? priority : undefined;

  const csv = await buildLeadsCsv({
    status: validStatus,
    priority: validPriority,
    search,
  });

  return new NextResponse(csv, {
    status: 200,
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="leads-export.csv"`,
    },
  });
}
