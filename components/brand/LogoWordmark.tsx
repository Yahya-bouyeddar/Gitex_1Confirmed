import { cn } from "@/lib/utils";

type LogoWordmarkProps = {
  className?: string;
  size?: "sm" | "md" | "lg";
  showTagline?: boolean;
};

const sizes = {
  sm: { line: "text-lg", tag: "text-[10px]" },
  md: { line: "text-2xl", tag: "text-xs" },
  lg: { line: "text-3xl md:text-4xl", tag: "text-sm" },
};

export function LogoWordmark({
  className,
  size = "md",
  showTagline = true,
}: LogoWordmarkProps) {
  const s = sizes[size];
  return (
    <div className={cn("flex flex-col gap-1", className)}>
      <p
        className={cn(
          "font-bold tracking-tight text-foreground",
          s.line,
        )}
      >
        <span className="text-brand-gold">1</span>
        <span className="text-brand-green">C</span>
        <span className="text-foreground">ONFIRMED</span>
      </p>
      {showTagline ? (
        <p
          className={cn(
            "font-medium uppercase tracking-[0.2em] text-muted-foreground",
            s.tag,
          )}
        >
          WhatsApp &amp; AI automations
        </p>
      ) : null}
    </div>
  );
}
