import { cn } from "@/lib/utils";
import { Reveal } from "@/components/reveal";

/**
 * The crisp label/kicker that opens a section — a tracked Hanken cap line with
 * an optional numbered index and a gold hairline. Gold appears only as the rule
 * (decorative), never as small text, so contrast always holds.
 */
export function Kicker({
  index,
  children,
  onDark = false,
  className,
}: {
  index?: string;
  children: React.ReactNode;
  onDark?: boolean;
  className?: string;
}) {
  return (
    <p className={cn("label inline-flex items-center gap-2.5", className)}>
      {index && (
        <span
          className={cn(
            "label-index",
            onDark ? "text-on-secondary" : "text-foreground",
          )}
        >
          Nº&nbsp;{index}
        </span>
      )}
      <span aria-hidden="true" className="h-px w-5 bg-accent-line" />
      <span className={onDark ? "text-on-secondary/70" : "text-muted"}>
        {children}
      </span>
    </p>
  );
}

export function SectionHeading({
  eyebrow,
  index,
  title,
  lead,
  align = "left",
  className,
}: {
  eyebrow?: string;
  index?: string;
  title: React.ReactNode;
  lead?: React.ReactNode;
  align?: "left" | "center";
  className?: string;
}) {
  return (
    <div
      className={cn(
        "max-w-2xl",
        align === "center" && "mx-auto text-center",
        className,
      )}
    >
      {eyebrow && (
        <Reveal>
          <Kicker
            index={index}
            className={align === "center" ? "justify-center" : undefined}
          >
            {eyebrow}
          </Kicker>
        </Reveal>
      )}
      <Reveal delay={70}>
        <h2 className="mt-4 font-heading text-[clamp(2rem,4.2vw,3.1rem)] font-medium leading-[1.06]">
          {title}
        </h2>
      </Reveal>
      {lead && (
        <Reveal delay={140}>
          <p className="mt-4 text-lg leading-relaxed text-muted">{lead}</p>
        </Reveal>
      )}
    </div>
  );
}
