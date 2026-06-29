"use client";

import { useEffect, useState } from "react";
import { getCurrentSeason, saisonLabel, type Saison } from "@/lib/products";
import { Badge } from "@/components/ui/badge";

/** Aktuelle Jahreszeit aus dem Datum des Besuchers (clientseitig, immer aktuell). */
export function useCurrentSeason(): Saison | null {
  const [season, setSeason] = useState<Saison | null>(null);
  useEffect(() => setSeason(getCurrentSeason()), []);
  return season;
}

export function CurrentSeasonBadge({ className }: { className?: string }) {
  const season = useCurrentSeason();
  if (!season) return null;
  return (
    <Badge tone="accent" className={className}>
      Gerade: {saisonLabel(season)}
    </Badge>
  );
}

/** Live "as of today" stamp for the daily board (deep-green section). */
export function TodayStamp() {
  const [date, setDate] = useState<string | null>(null);
  useEffect(() => {
    setDate(
      new Date().toLocaleDateString("de-DE", { day: "numeric", month: "long" }),
    );
  }, []);
  return (
    <span className="label inline-flex items-center gap-2 rounded-full border border-on-secondary/25 px-3 py-1.5 text-on-secondary/80">
      <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-accent" />
      {date ? `Stand · ${date}` : "Täglich frisch"}
    </span>
  );
}
