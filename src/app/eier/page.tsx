import type { Metadata } from "next";
import { PageHeader } from "@/components/page-header";
import { Section } from "@/components/section";
import { MediaText } from "@/components/media-text";
import { SectionHeading } from "@/components/section-heading";
import { Faq } from "@/components/faq";
import { CTA } from "@/components/sections/cta";
import { SITE } from "@/lib/site";
import { breadcrumbJsonLd, jsonLdProps } from "@/lib/jsonld";

export const metadata: Metadata = {
  title: "Frische Eier & Hühner",
  description:
    "Frische Freiland-Eier aus dem Hühnermobil vom Gut Stellmoor in Ahrensburg bei Hamburg. Täglich von Hand gesammelt, kurze Wege, dazu Nudeln aus eigenen Eiern. Hofladen täglich 7–20 Uhr.",
  alternates: { canonical: "/eier" },
  openGraph: {
    title: "Frische Eier & Hühner · Gut Stellmoor",
    description:
      "Freiland-Eier aus dem Hühnermobil, täglich frisch vom Hof bei Hamburg.",
    url: `${SITE.url}/eier`,
    images: ["/showcase/eggs.jpg"],
  },
};

const FAQ = [
  {
    q: "Habt ihr immer Eier?",
    a: "In der Regel täglich frisch im Hofladen. An manchen Tagen sind wir schnell ausverkauft. Bei größeren Mengen ruf am besten kurz vorher an.",
  },
  {
    q: "Was kosten die Eier?",
    a: "Die aktuellen Preise findest du direkt im Hofladen. Sobald sie feststehen, tragen wir sie auch hier ein.",
  },
  {
    q: "Was ist ein Hühnermobil?",
    a: "Ein mobiler Stall, der mit den Hühnern übers Feld zieht. So haben unsere Hennen immer frischen, bewachsenen Auslauf statt eines abgefressenen Stück Bodens.",
  },
  {
    q: "Gibt es auch Nudeln aus euren Eiern?",
    a: "Ja, aus unseren frischen Eiern lassen wir goldgelbe Nudeln herstellen. Frag einfach im Hofladen danach.",
  },
  {
    q: "Wie bezahle ich im Hofladen?",
    a: "Ganz unkompliziert über die Kasse des Vertrauens, Verkauf ab Hof in Selbstbedienung.",
  },
];

export default function EierPage() {
  return (
    <>
      <script
        {...jsonLdProps(
          breadcrumbJsonLd([
            { name: "Start", path: "/" },
            { name: "Eier & Hühner", path: "/eier" },
          ]),
        )}
      />

      <PageHeader
        eyebrow="Eier & Hühner"
        title="Frische Eier aus dem Hühnermobil."
        lead="Eier sind unsere Hauptsache und unser Versprechen an Hamburg. Hier erfährst du, wie unsere Hennen leben und warum die Eier so frisch sind."
      />

      <Section tone="paper">
        <MediaText
          image="/showcase/eggs.jpg"
          alt="Frische, gesprenkelte Freiland-Eier in einem offenen Eierkarton mit Stroh"
          side="left"
          eyebrow="Vom Hof, nicht aus der Halle"
          index="01"
          title="Kurze Wege, voller Geschmack."
        >
          <p>
            Jeden Morgen sammeln wir die Eier von Hand und legen sie frisch in
            den Hofladen. Kein langer Transport, keine Lagerhalle dazwischen. Der
            Weg vom Nest zu dir ist so kurz wie möglich.
          </p>
          <p>
            Das schmeckt man: kräftige Dotter, feste Schalen und der ehrliche
            Geschmack von Eiern, die wirklich vom Hof kommen.
          </p>
        </MediaText>
      </Section>

      <Section tone="surface">
        <MediaText
          image="/showcase/field.jpg"
          alt="Freilaufende Hühner am Hühnermobil auf der Weide des Gut Stellmoor"
          side="right"
          eyebrow="So leben unsere Hühner"
          index="02"
          title="Im Freien, im eigenen Tempo."
        >
          <p>
            Unsere Legehennen leben im mobilen Stall und können täglich ins
            Freie. Weil der Stall mitwandert, haben sie immer einen frischen,
            bewachsenen Auslauf.
          </p>
          <p>
            Gefüttert wird eine Spezialmischung aus Mais, Weizen und Luzerneheu.
            Im Auslauf suchen sich die Hühner dazu Gras, Samen und Würmer. Genau
            so, wie es sein soll.
          </p>
          {/* Hinweis frei editierbar, je nach aktueller Lage: */}
          <p className="text-base text-muted">
            Hinweis: Bei einer behördlich angeordneten Stallpflicht (etwa zum
            Schutz vor der Vogelgrippe) bleiben die Tiere zeitweise im Stall.
          </p>
        </MediaText>
      </Section>

      <Section tone="paper" divide>
        <SectionHeading eyebrow="Gut zu wissen" index="03" title="Häufige Fragen" />
        <div className="mt-10 max-w-3xl">
          <Faq items={FAQ} />
        </div>
      </Section>

      <CTA />
    </>
  );
}
