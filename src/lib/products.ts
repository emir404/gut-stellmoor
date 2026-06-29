/* ============================================================
   PRODUKTE & SAISON — die Datei, die Johannes selbst pflegt.
   ------------------------------------------------------------
   So fügst du ein Produkt hinzu:
     1. Kopiere einen Block unten.
     2. Passe name, short, description an.
     3. saison: "ganzjaehrig"  ODER  eine Liste, z. B. ["herbst"]
        Mögliche Jahreszeiten: "fruehling" | "sommer" | "herbst" | "winter"
     4. jetztImHofladen: true  → erscheint oben unter „Jetzt frisch".
        Einfach auf false setzen, wenn etwas gerade aus ist.
     5. selbstpfluecke: true   → Hinweis „zum Selberpflücken auf dem Feld".
     6. preis: null lassen, solange kein fester Preis online stehen soll.
   Mehr musst du nicht tun – die Website ordnet alles automatisch ein.
   ============================================================ */

export type Saison = "fruehling" | "sommer" | "herbst" | "winter";
export type Verfuegbarkeit = "ganzjaehrig" | Saison[];
export type Kategorie = "eier" | "hofladen" | "saisonal";

/** Bildmotiv (Inline-SVG, siehe components/motif.tsx) — kein Emoji. */
export type Motiv =
  | "ei"
  | "huhn"
  | "nudeln"
  | "honig"
  | "kartoffel"
  | "mais"
  | "kuerbis"
  | "blume";

export interface Produkt {
  slug: string;
  name: string;
  /** Ein knackiger Einzeiler */
  short: string;
  description?: string;
  saison: Verfuegbarkeit;
  kategorie: Kategorie;
  /** Liegt es gerade frisch im Hofladen? */
  jetztImHofladen?: boolean;
  /** Zum Selberpflücken auf dem Feld? */
  selbstpfluecke?: boolean;
  /** Preis – null lassen, wenn (noch) kein Preis online stehen soll */
  preis?: string | null;
  /** Optionales Produktfoto, z. B. "/produkte/eier.jpg" (in /public ablegen).
   *  Solange leer, zeigt die Karte ein schlichtes Motiv – einfach später
   *  einen Bildpfad eintragen, fertig. */
  bild?: string;
  motiv: Motiv;
}

export const PRODUKTE: Produkt[] = [
  {
    slug: "frische-eier",
    name: "Frische Eier",
    short: "Täglich frisch aus dem Hühnermobil.",
    description:
      "Unsere Legehennen leben im mobilen Stall und haben jeden Tag frischen, bewachsenen Auslauf. Gesammelt und in den Hofladen gelegt wird jeden Morgen.",
    saison: "ganzjaehrig",
    kategorie: "eier",
    jetztImHofladen: true,
    preis: null,
    motiv: "ei",
  },
  {
    slug: "eier-nudeln",
    name: "Nudeln aus eigenen Eiern",
    short: "Hausgemachte Nudeln, gemacht aus unseren Eiern.",
    description:
      "Aus unseren frischen Eiern lassen wir Nudeln herstellen, goldgelb und mit vollem Geschmack.",
    saison: "ganzjaehrig",
    kategorie: "hofladen",
    jetztImHofladen: true,
    preis: null,
    motiv: "nudeln",
  },
  {
    slug: "honig",
    name: "Regionaler Honig",
    short: "Honig aus der Nachbarschaft.",
    description: "Regionaler Honig, passend zu Ei und frischem Brot.",
    saison: "ganzjaehrig",
    kategorie: "hofladen",
    jetztImHofladen: true,
    preis: null,
    motiv: "honig",
  },
  {
    slug: "kartoffeln",
    name: "Kartoffeln",
    short: "Festkochend, direkt vom Acker.",
    saison: "ganzjaehrig",
    kategorie: "hofladen",
    jetztImHofladen: true,
    preis: null,
    motiv: "kartoffel",
  },
  {
    slug: "zuckermais",
    name: "Zuckermais",
    short: "Sonnengereift, mit Doppelnutzung angebaut.",
    description:
      "Frischer Zuckermais aus eigenem Anbau, im Spätsommer und Herbst direkt vom Feld in den Hofladen.",
    saison: ["sommer", "herbst"],
    kategorie: "saisonal",
    jetztImHofladen: false,
    preis: null,
    motiv: "mais",
  },
  {
    slug: "kuerbisse",
    name: "Kürbisse",
    short: "Speise- und Zierkürbisse vom Feld.",
    description:
      "Im Herbst reifen unsere Kürbisse auf dem Feld, zum Kochen, Backen und Schmücken.",
    saison: ["herbst"],
    kategorie: "saisonal",
    jetztImHofladen: false,
    selbstpfluecke: true,
    preis: null,
    motiv: "kuerbis",
  },
  {
    slug: "blumen",
    name: "Blumen zum Selberpflücken",
    short: "Einfach aufs Feld, pflücken, was gefällt.",
    description:
      "Auf unserem Blumenfeld pflückst du deinen Strauß selbst. Schere mitbringen, Kasse des Vertrauens nutzen, fertig.",
    saison: ["fruehling", "sommer"],
    kategorie: "saisonal",
    jetztImHofladen: false,
    selbstpfluecke: true,
    preis: null,
    motiv: "blume",
  },
];

/* ----------------------- Jahreszeiten ----------------------- */

export const SAISONS: {
  key: Saison;
  label: string;
  /** Monate (1–12), die zu dieser Jahreszeit gehören */
  monate: number[];
  blurb: string;
}[] = [
  {
    key: "fruehling",
    label: "Frühling",
    monate: [3, 4, 5],
    blurb: "Das Feld erwacht, die ersten Blumen zum Selberpflücken.",
  },
  {
    key: "sommer",
    label: "Sommer",
    monate: [6, 7, 8],
    blurb: "Volle Blütenpracht und der erste sonnengereifte Zuckermais.",
  },
  {
    key: "herbst",
    label: "Herbst",
    monate: [9, 10, 11],
    blurb: "Erntezeit: Zuckermais und Kürbisse direkt vom Feld.",
  },
  {
    key: "winter",
    label: "Winter",
    monate: [12, 1, 2],
    blurb:
      "Das Feld ruht, im Hofladen gibt es weiter frische Eier, Nudeln, Honig und Kartoffeln.",
  },
];

/** Aktuelle Jahreszeit (Standard: heute). */
export function getCurrentSeason(date: Date = new Date()): Saison {
  const m = date.getMonth() + 1;
  return (SAISONS.find((s) => s.monate.includes(m)) ?? SAISONS[0]).key;
}

/** Saisonale Produkte einer Jahreszeit (ohne ganzjährige Hofladen-Klassiker). */
export function produkteFuerSaison(key: Saison): Produkt[] {
  return PRODUKTE.filter(
    (p) => p.saison !== "ganzjaehrig" && p.saison.includes(key),
  );
}

/** Was liegt gerade frisch im Hofladen? */
export function jetztVerfuegbar(): Produkt[] {
  return PRODUKTE.filter((p) => p.jetztImHofladen);
}

export function saisonLabel(key: Saison): string {
  return SAISONS.find((s) => s.key === key)!.label;
}
