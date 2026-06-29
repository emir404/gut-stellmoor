/* ============================================================
   Gut Stellmoor — zentrale Stammdaten (Single Source of Truth)
   Hier stehen Name, Adresse, Kontakt, Öffnungszeiten & SEO-Daten.
   Ändere etwas hier, und es ändert sich auf der ganzen Website.
   ============================================================ */

export const SITE = {
  name: "Gut Stellmoor",
  /** Inhaber / verantwortlich i.S.d. Impressums */
  owner: "Johannes Haake",
  legalName: "Gut Stellmoor · Johannes Haake",
  /** Produktivste Domain (für Canonical-URLs & OpenGraph) */
  url: "https://www.gut-stellmoor.de",
  founded: "1925",

  tagline: "Frische Eier vom Hof, vor den Toren Hamburgs.",
  description:
    "Frische Freiland-Eier aus dem Hühnermobil, Zuckermais, Honig, Kartoffeln und saisonale Produkte direkt vom Gut Stellmoor in Ahrensburg bei Hamburg. Familienbetrieb seit 1925. Hofladen täglich von 7 bis 20 Uhr geöffnet.",

  address: {
    street: "Gut Stellmoor 1",
    postalCode: "22926",
    city: "Ahrensburg",
    region: "Schleswig-Holstein",
    countryCode: "DE",
  },

  /** Ungefähre Koordinaten von Stellmoor (für Karten/SEO).
   *  TODO Johannes: bei Bedarf exakt setzen (Google Maps → Rechtsklick). */
  geo: { lat: 53.6463, lng: 10.2496 },

  /** Telefon im internationalen Format für tel:-Links */
  phone: "+4915154669953",
  phoneDisplay: "0151 54 66 99 53",
  email: "kontakt@gut-stellmoor.de",

  instagram: "https://www.instagram.com/gutstellmoor/",
  instagramHandle: "@gutstellmoor",

  /** Öffnungszeiten — Hofladen / Verkauf ab Hof (Selbstbedienung) */
  hours: {
    days: "täglich",
    open: "07:00",
    close: "20:00",
    label: "Täglich 7–20 Uhr",
  },

  /** Karte & Anfahrt (kein API-Key nötig) */
  get mapsQuery() {
    return encodeURIComponent(
      `${this.name}, ${this.address.street}, ${this.address.postalCode} ${this.address.city}`,
    );
  },
  get mapsEmbed() {
    return `https://maps.google.com/maps?q=${this.mapsQuery}&z=14&output=embed`;
  },
  get directions() {
    return `https://www.google.com/maps/dir/?api=1&destination=${this.mapsQuery}`;
  },

  /** Einzugsgebiet — Hamburg & Umland (für GEO/Local-SEO) */
  serviceAreas: [
    "Hamburg",
    "Hamburg-Rahlstedt",
    "Volksdorf",
    "Walddörfer",
    "Wandsbek",
    "Ahrensburg",
    "Großhansdorf",
    "Ammersbek",
    "Kreis Stormarn",
  ],

  /** Wichtigste Suchbegriffe (Local-SEO) */
  keywords: [
    "Eier kaufen Hamburg",
    "frische Eier Hamburg",
    "Freilandeier Hamburg",
    "Eier vom Hof",
    "Hofladen Hamburg",
    "Hofladen Ahrensburg",
    "Eier Stormarn",
    "Hühnermobil Eier",
    "Zuckermais Hofladen",
    "Kürbisse Hamburg",
    "Blumen selber pflücken Hamburg",
    "Gut Stellmoor",
  ],
} as const;

/** Hauptnavigation */
export const NAV: { label: string; href: string }[] = [
  { label: "Eier & Hühner", href: "/eier" },
  { label: "Saisonales", href: "/saisonales" },
  { label: "Hofladen", href: "/#hofladen" },
  { label: "Besuchen", href: "/#besuch" },
];

export const ADDRESS_LINE = `${SITE.address.street}, ${SITE.address.postalCode} ${SITE.address.city}`;
