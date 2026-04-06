import Link from "next/link";
import { LogoWordmark } from "@/components/brand/LogoWordmark";
import { BoothBadge } from "@/components/booth/BoothBadge";

const boothId = process.env.NEXT_PUBLIC_BOOTH_ID ?? "GITEX";

export default function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-full flex-col">
      <header className="flex items-center justify-between gap-4 border-b border-border/60 bg-card/20 px-6 py-4 backdrop-blur-sm">
        <Link href="/" className="shrink-0">
          <LogoWordmark size="sm" />
        </Link>
        <BoothBadge boothId={boothId} className="hidden sm:inline-flex" />
      </header>
      <div className="flex-1">{children}</div>
      <footer className="border-t border-border/40 px-6 py-4 text-center text-xs text-muted-foreground">
        <p>Meta Business Partner · 1Confirmed — WhatsApp automations</p>
        <p className="mt-2">
          <Link
            href="/admin/login"
            className="text-muted-foreground/70 underline-offset-4 transition-colors hover:text-brand-gold hover:underline"
          >
            Espace équipe
          </Link>
        </p>
      </footer>
    </div>
  );
}
