import { cn } from "@/lib/utils";

export function BoothBadge({
  boothId,
  className,
}: {
  boothId: string;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "inline-flex items-stretch overflow-hidden rounded-md border border-white/20 text-sm font-semibold",
        className,
      )}
    >
      <span className="bg-white px-3 py-1.5 text-slate-900">Booth</span>
      <span className="bg-brand-gold px-3 py-1.5 text-slate-950">{boothId}</span>
    </div>
  );
}
