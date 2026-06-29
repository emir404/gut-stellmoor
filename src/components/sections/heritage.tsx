import Image from "next/image";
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
          <figure
            className="relative isolate overflow-hidden rounded-2xl shadow-lg img-ring"
            style={{ aspectRatio: "4 / 5" }}
          >
            <Image
              src="/showcase/estate-1925.jpg"
              alt="Gemalte Darstellung des historischen Gut Stellmoor um 1925 im warmen Abendlicht"
              fill
              sizes="(max-width: 1024px) 100vw, 45vw"
              className="object-cover"
            />
            <span
              aria-hidden="true"
              className="absolute inset-x-0 top-0 z-10 h-px bg-accent/40"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-overlay/85 via-overlay/30 to-overlay/5" />
            <figcaption className="absolute inset-x-0 bottom-0 p-6 sm:p-7">
              <Kicker onDark index="04">
                Seit 1925
              </Kicker>
              <div className="display nums mt-3 font-heading text-[clamp(4rem,12vw,8rem)] font-medium leading-[0.8] tracking-[-0.03em] text-accent">
                1925
              </div>
            </figcaption>
          </figure>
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
