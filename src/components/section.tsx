import { Container } from "@/components/ui/container";
import { cn } from "@/lib/utils";

type Tone = "paper" | "surface" | "card" | "ink";
type Size = "tight" | "default" | "loose" | "none";

const tones: Record<Tone, string> = {
  paper: "bg-background",
  surface: "bg-surface paper-grain",
  card: "bg-card",
  ink: "bg-secondary text-on-secondary",
};

const sizes: Record<Size, string> = {
  none: "",
  tight: "py-14 sm:py-20",
  default: "py-20 sm:py-28",
  loose: "py-24 sm:py-32",
};

/**
 * The one section shell — every band on the site runs through here so tone,
 * vertical rhythm, hairline transitions, and the grid gutter stay consistent.
 * That shared scaffold is what makes the page read as one seamless piece
 * rather than a stack of unrelated blocks.
 */
export function Section({
  id,
  tone = "paper",
  size = "default",
  divide = false,
  bleed = false,
  className,
  innerClassName,
  children,
}: {
  id?: string;
  tone?: Tone;
  size?: Size;
  /** Hairline rule on the top edge — for seamless joins between like-toned bands. */
  divide?: boolean;
  /** Skip the centered container (full-bleed sections). */
  bleed?: boolean;
  className?: string;
  innerClassName?: string;
  children: React.ReactNode;
}) {
  return (
    <section
      id={id}
      className={cn(
        tones[tone],
        sizes[size],
        divide && "border-t border-border",
        id && "scroll-mt-24",
        className,
      )}
    >
      {bleed ? (
        children
      ) : (
        <Container className={innerClassName}>{children}</Container>
      )}
    </section>
  );
}
