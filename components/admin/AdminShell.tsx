import Link from "next/link";
import { LogoWordmark } from "@/components/brand/LogoWordmark";
import { AdminTopBar } from "@/components/admin/AdminTopBar";
import { AdminSidebar } from "@/components/admin/AdminSidebar";

export function AdminShell({
  children,
  userEmail,
}: {
  children: React.ReactNode;
  userEmail: string;
}) {
  return (
    <div className="flex min-h-screen flex-col md:flex-row">
      <AdminSidebar />
      <div className="flex min-h-screen flex-1 flex-col">
        <AdminTopBar userEmail={userEmail} />
        <main className="flex-1 p-6 md:p-8">
          <div className="mb-6 md:hidden">
            <Link href="/admin" className="inline-block">
              <LogoWordmark size="sm" showTagline={false} />
            </Link>
          </div>
          {children}
        </main>
      </div>
    </div>
  );
}
