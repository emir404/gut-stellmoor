"use client";

import { useEffect, useState } from "react";
import { SAISONS, produkteFuerSaison, type Saison } from "@/lib/products";
import { useCurrentSeason } from "@/components/current-season";
import { ProductRow } from "@/components/product-row";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const MON = [
  "",
  "Jan",
  "Feb",
  "Mär",
  "Apr",
  "Mai",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Okt",
  "Nov",
  "Dez",
];

function monthRange(monate: number[]) {
  return `${MON[monate[0]]} – ${MON[monate[monate.length - 1]]}`;
}

function EmptyField() {
  return (
    <div className="mt-6 flex flex-col items-start gap-4 rounded-lg border border-dashed border-border-strong bg-card/60 p-6 sm:flex-row sm:items-center sm:justify-between">
      <p className="text-muted">
        Im Winter ruht das Feld. Der Hofladen bleibt täglich frisch mit Eiern,
        Nudeln, Honig und Kartoffeln.
      </p>
      <Button href="/#hofladen" variant="outline" size="sm">
        Zum Hofladen
      </Button>
    </div>
  );
}

function Board({ items }: { items: ReturnType<typeof produkteFuerSaison> }) {
  if (items.length === 0) return <EmptyField />;
  return (
    <ul className="mt-2 divide-y divide-border border-t border-border-strong">
      {items.map((p) => (
        <li key={p.slug}>
          <ProductRow p={p} />
        </li>
      ))}
    </ul>
  );
}

/* ---------- Homepage: segmented control, defaults to the current season ---------- */
export function SeasonsRail() {
  const current = useCurrentSeason();
  const [active, setActive] = useState<Saison>("fruehling");
  const [userPicked, setUserPicked] = useState(false);

  useEffect(() => {
    if (current && !userPicked) setActive(current);
  }, [current, userPicked]);

  const pick = (k: Saison) => {
    setUserPicked(true);
    setActive(k);
  };

  const idx = SAISONS.findIndex((s) => s.key === active);
  const items = produkteFuerSaison(active);
  const activeSeason = SAISONS[idx];

  return (
    <div>
      <div
        role="tablist"
        aria-label="Jahreszeiten"
        className="relative grid w-full max-w-lg grid-cols-4 rounded-lg border border-border bg-card p-1 shadow-sm"
      >
        <span
          aria-hidden="true"
          className="absolute inset-y-1 left-1 w-[calc((100%-0.5rem)/4)] rounded-md bg-primary shadow-sm transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none"
          style={{ transform: `translateX(calc(${idx} * 100%))` }}
        />
        {SAISONS.map((s) => {
          const selected = s.key === active;
          const isNow = s.key === current;
          return (
            <button
              key={s.key}
              type="button"
              role="tab"
              aria-selected={selected}
              onClick={() => pick(s.key)}
              className={cn(
                "relative z-10 flex items-center justify-center gap-1.5 rounded-md py-2.5 text-sm font-medium transition-colors duration-200 active:scale-[0.97]",
                selected ? "text-on-primary" : "text-muted hover:text-foreground",
              )}
            >
              {s.label}
              {isNow && (
                <span
                  className={cn(
                    "h-1.5 w-1.5 rounded-full",
                    selected ? "bg-on-primary/70" : "bg-accent",
                  )}
                  aria-label="aktuelle Jahreszeit"
                />
              )}
            </button>
          );
        })}
      </div>

      <div className="mt-8">
        <div key={active} className="animate-rise">
          <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <span className="label text-accent-hover">
              {monthRange(activeSeason.monate)}
            </span>
            <span className="text-lg leading-relaxed text-muted">
              {activeSeason.blurb}
            </span>
          </div>
          <Board items={items} />
        </div>
      </div>
    </div>
  );
}

/* ---------- /saisonales: full four-season board, current one flagged ---------- */
export function SeasonsBoard() {
  const current = useCurrentSeason();

  return (
    <div className="space-y-12">
      {SAISONS.map((s) => {
        const items = produkteFuerSaison(s.key);
        const isNow = s.key === current;
        return (
          <section key={s.key} aria-label={s.label} className="scroll-mt-24">
            <div className="flex flex-wrap items-baseline gap-x-4 gap-y-2 border-b border-border-strong pb-4">
              <span className="label text-muted">{monthRange(s.monate)}</span>
              <h2
                className={cn(
                  "font-heading text-3xl font-medium sm:text-4xl",
                  isNow ? "text-primary" : "text-foreground",
                )}
              >
                {s.label}
              </h2>
              {isNow && (
                <Badge tone="accent" dot>
                  Jetzt
                </Badge>
              )}
              <span className="ml-auto max-w-sm text-sm text-muted">
                {s.blurb}
              </span>
            </div>
            {items.length > 0 ? (
              <ul className="divide-y divide-border">
                {items.map((p) => (
                  <li key={p.slug}>
                    <ProductRow p={p} onDark={false} />
                  </li>
                ))}
              </ul>
            ) : (
              <EmptyField />
            )}
          </section>
        );
      })}
    </div>
  );
}
