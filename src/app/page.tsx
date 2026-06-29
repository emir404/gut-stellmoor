import { Section } from "@/components/section";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/section-heading";
import { Reveal } from "@/components/reveal";
import { Marquee } from "@/components/marquee";
import { Hero } from "@/components/sections/hero";
import { Availability } from "@/components/sections/availability";
import { EggsFeature } from "@/components/sections/eggs-feature";
import { SeasonsRail } from "@/components/sections/seasons";
import { Heritage } from "@/components/sections/heritage";
import { FarmBand } from "@/components/sections/farm-band";
import { Visit } from "@/components/sections/visit";
import { CTA } from "@/components/sections/cta";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Marquee />
      <Availability />
      <EggsFeature />

      {/* Saisonales — die Signatur: Jahreszeiten-Auswahl im Rhythmus des Jahres */}
      <Section id="saisonales" tone="paper">
        <SectionHeading
          eyebrow="Im Rhythmus der Jahreszeiten"
          index="03"
          title="Was gerade auf dem Feld wächst."
          lead="Blumen zum Selberpflücken, Zuckermais, Kürbisse. Unser Feld richtet sich nach der Saison, wähl dich durchs Jahr."
        />
        <Reveal delay={120}>
          <div className="mt-10">
            <SeasonsRail />
          </div>
        </Reveal>
        <Reveal delay={160}>
          <div className="mt-10">
            <Button href="/saisonales" variant="outline">
              Alle saisonalen Produkte
              <span aria-hidden="true">→</span>
            </Button>
          </div>
        </Reveal>
      </Section>

      <Heritage />
      <FarmBand />
      <Visit />
      <CTA />
    </>
  );
}
