import Image from "next/image";
import { Motif } from "@/components/motif";
import type { Motiv } from "@/lib/products";
import { cn } from "@/lib/utils";

type Rounded = "md" | "lg" | "xl" | "2xl" | "none";

const radius: Record<Rounded, string> = {
  none: "",
  md: "rounded-md",
  lg: "rounded-lg",
  xl: "rounded-xl",
  "2xl": "rounded-2xl",
};

/**
 * A framed image "plate" — the single way photography enters the site, so
 * every photo gets the same crisp 1px ring + radius. When no `src` is given
 * it renders a tinted motif tile instead, so a photoless product still has a
 * considered slot the owner can later drop a real photo into.
 */
export function Plate({
  src,
  alt = "",
  motif,
  aspect = "4 / 3",
  sizes = "(max-width: 1024px) 100vw, 50vw",
  priority = false,
  animate = false,
  rounded = "lg",
  motifTone = "surface",
  className,
}: {
  src?: string;
  alt?: string;
  motif?: Motiv;
  aspect?: string;
  sizes?: string;
  priority?: boolean;
  animate?: boolean;
  rounded?: Rounded;
  motifTone?: "surface" | "accent" | "ink";
  className?: string;
}) {
  const frame = cn(
    "relative isolate overflow-hidden img-ring bg-surface",
    radius[rounded],
    className,
  );

  if (src) {
    return (
      <div className={frame} style={{ aspectRatio: aspect }}>
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          priority={priority}
          className={cn("object-cover", animate && "animate-plate")}
        />
      </div>
    );
  }

  // Motif fallback — a tinted tile with a large, centered mark.
  const toneCls =
    motifTone === "accent"
      ? "bg-accent-soft text-primary"
      : motifTone === "ink"
        ? "bg-secondary text-on-secondary/80"
        : "bg-surface text-primary";

  return (
    <div
      className={cn(frame, "grid place-items-center", toneCls)}
      style={{ aspectRatio: aspect }}
    >
      {motif && <Motif name={motif} className="h-1/3 w-1/3 opacity-80" />}
    </div>
  );
}
