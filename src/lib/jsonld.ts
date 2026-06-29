/* schema.org structured data — gebaut aus den Stammdaten in site.ts.
   Wird per <script type="application/ld+json"> eingebunden (siehe layout/footer).
   Hilft Google, Gut Stellmoor als lokalen Betrieb in Hamburg zu verstehen. */

import { SITE } from "./site";

/** Haupt-Eintrag: lokaler Hof + Hofladen mit Adresse, Zeiten, Geo. */
export function localBusinessJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": ["LocalBusiness", "Farm", "GroceryStore"],
    "@id": `${SITE.url}/#business`,
    name: SITE.name,
    legalName: SITE.legalName,
    description: SITE.description,
    url: SITE.url,
    telephone: SITE.phone,
    email: SITE.email,
    foundingDate: SITE.founded,
    image: `${SITE.url}/showcase/hero.jpg`,
    priceRange: "€",
    currenciesAccepted: "EUR",
    paymentAccepted: "Bar, Kasse des Vertrauens",
    address: {
      "@type": "PostalAddress",
      streetAddress: SITE.address.street,
      postalCode: SITE.address.postalCode,
      addressLocality: SITE.address.city,
      addressRegion: SITE.address.region,
      addressCountry: SITE.address.countryCode,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: SITE.geo.lat,
      longitude: SITE.geo.lng,
    },
    hasMap: SITE.directions,
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday",
      ],
      opens: SITE.hours.open,
      closes: SITE.hours.close,
    },
    areaServed: SITE.serviceAreas.map((name) => ({ "@type": "Place", name })),
    sameAs: [SITE.instagram],
    makesOffer: [
      "Frische Freiland-Eier",
      "Nudeln aus eigenen Eiern",
      "Zuckermais",
      "Kürbisse",
      "Honig",
      "Kartoffeln",
      "Blumen zum Selberpflücken",
    ].map((name) => ({
      "@type": "Offer",
      itemOffered: { "@type": "Product", name },
      availableAtOrFrom: { "@id": `${SITE.url}/#business` },
    })),
  };
}

/** WebSite-Eintrag (Name + Sprache). */
export function webSiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE.url}/#website`,
    url: SITE.url,
    name: SITE.name,
    inLanguage: "de-DE",
    publisher: { "@id": `${SITE.url}/#business` },
  };
}

/** Brotkrumen-Navigation für Unterseiten. */
export function breadcrumbJsonLd(
  items: { name: string; path: string }[],
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: `${SITE.url}${it.path}`,
    })),
  };
}

/** Hilfs-Komponente: rendert ein JSON-LD-Objekt als <script>. */
export function jsonLdProps(data: unknown) {
  return {
    type: "application/ld+json",
    dangerouslySetInnerHTML: { __html: JSON.stringify(data) },
  } as const;
}
