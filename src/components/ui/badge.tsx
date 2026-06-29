import { cn } from "@/lib/utils";

type Tone = "neutral" | "accent" | "primary" | "muted" | "live";

const tones: Record<Tone, string> = {
  neutral: "bg-card text-foreground border border-border",
  accent: "bg-accent-soft text-on-accent border border-accent/45",
  primary: "bg-primary/10 text-primary border border-primary/25",
  muted: "bg-foreground/[0.04] text-muted border border-transparent",
  live: "bg-card text-foreground border border-border-strong",
};

/** Small status chip. `dot` adds a gold lead indicator (e.g. "live" availability). */
export function Badge({
  tone = "neutral",
  dot = false,
  className,
  children,
}: {
  tone?: Tone;
  dot?: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <span
      className={cn(
        "label inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[0.7rem]",
        tones[tone],
        className,
      )}
    >
      {dot && (
        <span
          aria-hidden="true"
          className="relative grid h-1.5 w-1.5 place-items-center"
        >
          <span className="absolute inset-0 rounded-full bg-accent motion-safe:animate-ping" />
          <span className="h-1.5 w-1.5 rounded-full bg-accent" />
        </span>
      )}
      {children}
    </span>
  );
}
