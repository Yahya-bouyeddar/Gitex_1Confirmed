import { AdminShell } from "@/components/admin/AdminShell";
import { requireAdmin } from "@/features/auth/session";

export const dynamic = "force-dynamic";

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const admin = await requireAdmin();

  return <AdminShell userEmail={admin.email}>{children}</AdminShell>;
}
