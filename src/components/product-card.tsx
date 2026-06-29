import { Plate } from "@/components/ui/plate";
import { Badge } from "@/components/ui/badge";
import type { Produkt, Kategorie } from "@/lib/products";
import { cn } from "@/lib/utils";

const KATEGORIE_LABEL: Record<Kategorie, string> = {
  eier: "Eier & Hühner",
  hofladen: "Hofladen",
  saisonal: "Vom Feld",
};

export function ProductCard({
  p,
  live = false,
  className,
}: {
  p: Produkt;
  /** Show the gold "frisch da" live indicator (availability strip). */
  live?: boolean;
  className?: string;
}) {
  return (
    <article
      className={cn(
        "group relative flex h-full flex-col overflow-hidden rounded-lg border border-border bg-card shadow-sm",
        "transition-[transform,box-shadow,border-color] duration-200 ease-out",
        "hover:-translate-y-0.5 hover:border-border-strong hover:shadow-md",
        className,
      )}
    >
      {/* gold top-rule wipes in on hover — the signature accent */}
      <span
        aria-hidden="true"
        className="absolute inset-x-0 top-0 z-10 h-[3px] origin-left scale-x-0 bg-accent transition-transform duration-300 ease-out group-hover:scale-x-100"
      />

      <Plate
        src={p.bild}
        alt={p.bild ? p.name : undefined}
        motif={p.motiv}
        aspect="16 / 10"
        rounded="none"
        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 320px"
        className="border-b border-border"
      />

      <div className="flex flex-1 flex-col p-5">
        <div className="flex flex-wrap items-center gap-1.5">
          {live && (
            <Badge tone="live" dot>
              Frisch da
            </Badge>
          )}
          {p.selbstpfluecke && <Badge tone="accent">Selberpflücken</Badge>}
        </div>

        <h3 className="mt-3 font-heading text-xl font-medium leading-snug">
          {p.name}
        </h3>
        <p className="mt-1.5 flex-1 text-[0.95rem] leading-relaxed text-muted">
          {p.short}
        </p>

        <div className="mt-4 flex items-center justify-between gap-3 border-t border-border pt-3">
          <span className="label text-muted">{KATEGORIE_LABEL[p.kategorie]}</span>
          {p.preis ? (
            <span className="nums text-sm font-medium text-foreground">
              {p.preis}
            </span>
          ) : (
            <span className="text-sm text-muted">Preis im Hofladen</span>
          )}
        </div>
      </div>
    </article>
  );
}
