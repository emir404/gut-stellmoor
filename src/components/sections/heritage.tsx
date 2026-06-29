import { Section } from "@/components/section";
import { Kicker } from "@/components/section-heading";
import { Reveal } from "@/components/reveal";

const LATER = [
  {
    year: "1955",
    text: "In die Hände der Familie Haake übergegangen, seitdem ein Familienbetrieb.",
  },
  {
    year: "Heute",
    text: "Hofladen mit Hühnermobil, Feld und frischen Eiern, täglich 7–20 Uhr geöffnet.",
  },
];

export function Heritage() {
  return (
    <Section tone="ink" size="loose">
      <div className="grid items-center gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <Reveal>
          <div>
            <Kicker onDark index="04">
              Seit 1925
            </Kicker>
            <div className="display mt-5 font-heading text-[clamp(5rem,17vw,12.5rem)] font-medium leading-[0.78] tracking-[-0.03em] text-accent">
              1925
            </div>
          </div>
        </Reveal>

        <div className="max-w-xl">
          <Reveal delay={80}>
            <h2 className="font-heading text-[clamp(1.9rem,3.6vw,2.7rem)] font-medium leading-[1.08] text-on-secondary">
              Ein Gut mit Geschichte.
            </h2>
          </Reveal>
          <Reveal delay={150}>
            <p className="mt-4 text-lg leading-relaxed text-on-secondary/65">
              Das Gut Stellmoor wurde 1925 von Rudolf Karstadt erbaut, um seine
              Kaufhäuser mit Gemüse, Blumen und Feldfrüchten zu beliefern. Seit
              1955 ist es in den Händen der Familie Haake, und das schmeckt man
              bis heute.
            </p>
          </Reveal>
          <Reveal delay={220}>
            <dl className="mt-8 grid gap-x-8 gap-y-6 border-t border-on-secondary/20 pt-6 sm:grid-cols-2">
              {LATER.map((n) => (
                <div key={n.year}>
                  <dt className="nums font-heading text-2xl font-medium text-on-secondary">
                    {n.year}
                  </dt>
                  <dd className="mt-1.5 leading-relaxed text-on-secondary/65">
                    {n.text}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}
