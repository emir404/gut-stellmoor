import type { Metadata } from "next";
import { PageHeader } from "@/components/page-header";
import { Section } from "@/components/section";
import { SeasonsBoard } from "@/components/sections/seasons";
import { CTA } from "@/components/sections/cta";
import { Reveal } from "@/components/reveal";
import { Badge } from "@/components/ui/badge";
import { SITE } from "@/lib/site";
import { breadcrumbJsonLd, jsonLdProps } from "@/lib/jsonld";

export const metadata: Metadata = {
  title: "Saisonales: Blumen, Mais & Kürbisse",
  description:
    "Saisonale Produkte vom Gut Stellmoor bei Hamburg: Blumen zum Selberpflücken im Frühling und Sommer, Zuckermais im Spätsommer, Kürbisse im Herbst. Frisch vom Feld in Ahrensburg.",
  alternates: { canonical: "/saisonales" },
  openGraph: {
    title: "Saisonales · Gut Stellmoor",
    description:
      "Blumen zum Selberpflücken, Zuckermais und Kürbisse, frisch vom Feld bei Hamburg.",
    url: `${SITE.url}/saisonales`,
    images: ["/showcase/field.jpg"],
  },
};

export default function SaisonalesPage() {
  return (
    <>
      <script
        {...jsonLdProps(
          breadcrumbJsonLd([
            { name: "Start", path: "/" },
            { name: "Saisonales", path: "/saisonales" },
          ]),
        )}
      />

      <PageHeader
        eyebrow="Saisonales"
        title="Das Feld im Wandel der Jahreszeiten."
        lead="Manches wächst nur zu seiner Zeit. Blumen zum Selberpflücken, sonnengereifter Zuckermais, Kürbisse vom Feld. Hier siehst du, was wann bei uns reif ist. Die aktuelle Jahreszeit ist hervorgehoben."
      />

      <Section tone="paper" size="default">
        <SeasonsBoard />

        <Reveal>
          <div className="mt-10 overflow-hidden rounded-xl border border-border bg-card p-6 shadow-sm sm:p-8">
            <Badge tone="accent">Selberpflücken</Badge>
            <h2 className="mt-4 font-heading text-xl font-medium sm:text-2xl">
              Selberpflücken auf dem Feld
            </h2>
            <p className="mt-2 max-w-2xl leading-relaxed text-muted">
              Bei Blumen und Kürbissen gilt: einfach aufs Feld, aussuchen, was
              dir gefällt, und über die Kasse des Vertrauens bezahlen. Für Blumen
              bringst du am besten eine Schere mit.
            </p>
          </div>
        </Reveal>
      </Section>

      <CTA />
    </>
  );
}
