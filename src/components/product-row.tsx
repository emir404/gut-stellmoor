import { cn } from "@/lib/utils";
import type { Produkt } from "@/lib/products";

/**
 * One product as a big typographic board row — the farm-shop "menu" treatment
 * that replaces the old placeholder icon-cards. Reads on cream or deep green.
 */
export function ProductRow({
  p,
  index,
  onDark = false,
  live = false,
}: {
  p: Produkt;
  index?: string;
  onDark?: boolean;
  live?: boolean;
}) {
  return (
    <div className="group flex items-baseline justify-between gap-6 py-5 sm:py-7">
      <div className="flex min-w-0 items-baseline gap-4 sm:gap-6">
        {index && (
          <span
            className={cn(
              "nums hidden shrink-0 pt-2 text-sm sm:block",
              onDark ? "text-accent" : "text-accent-hover",
            )}
          >
            {index}
          </span>
        )}
        <div className="min-w-0">
          <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <h3
              className={cn(
                "font-heading text-[1.7rem] font-medium leading-[1.05] tracking-[-0.01em] transition-colors duration-200 sm:text-[2.1rem]",
                onDark
                  ? "text-on-secondary group-hover:text-accent"
                  : "text-foreground group-hover:text-primary",
              )}
            >
              {p.name}
            </h3>
            {p.selbstpfluecke && (
              <span className="label text-accent">Selbst pflücken</span>
            )}
          </div>
          <p
            className={cn(
              "mt-2 max-w-md text-[0.95rem] leading-relaxed",
              onDark ? "text-on-secondary/55" : "text-muted",
            )}
          >
            {p.short}
          </p>
        </div>
      </div>

      <div className="shrink-0 text-right">
        {live && (
          <span className="mb-1.5 flex items-center justify-end gap-1.5">
            <span className="relative grid h-1.5 w-1.5 place-items-center">
              <span className="absolute inset-0 rounded-full bg-accent motion-safe:animate-ping" />
              <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            </span>
            <span className="label text-accent">Frisch da</span>
          </span>
        )}
        {p.preis ? (
          <span
            className={cn(
              "nums text-lg font-medium",
              onDark ? "text-on-secondary" : "text-foreground",
            )}
          >
            {p.preis}
          </span>
        ) : (
          <span
            className={cn(
              "text-sm",
              onDark ? "text-on-secondary/50" : "text-muted",
            )}
          >
            im Hofladen
          </span>
        )}
      </div>
    </div>
  );
}
