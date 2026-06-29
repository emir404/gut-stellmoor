import { Section } from "@/components/section";
import { Button } from "@/components/ui/button";
import { Plate } from "@/components/ui/plate";
import { Kicker } from "@/components/section-heading";
import { Reveal } from "@/components/reveal";

const SPECS = [
  {
    label: "Haltung",
    value: "Freiland im Hühnermobil",
    text: "Der Stall zieht übers Feld, täglich frischer, bewachsener Auslauf.",
  },
  {
    label: "Frische",
    value: "Jeden Morgen gesammelt",
    text: "Von Hand in den Hofladen gelegt, kein langer Transport, kein Zwischenlager.",
  },
  {
    label: "Außerdem",
    value: "Nudeln aus eigenen Eiern",
    text: "Goldgelb und voller Geschmack, frag einfach im Hofladen danach.",
  },
];

export function EggsFeature() {
  return (
    <Section tone="surface">
      <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <Reveal>
          <Plate
            src="/showcase/eggs.jpg"
            alt="Frische, gesprenkelte Freiland-Eier in einem offenen Eierkarton mit Stroh"
            aspect="4 / 3"
            rounded="xl"
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
        </Reveal>

        <div className="max-w-xl">
          <Reveal>
            <Kicker index="02">Eier & Hühner</Kicker>
          </Reveal>
          <Reveal delay={70}>
            <h2 className="mt-4 font-heading text-[clamp(1.9rem,4vw,2.9rem)] font-medium leading-[1.07]">
              Eier, wie sie sein sollten.
            </h2>
          </Reveal>
          <Reveal delay={140}>
            <p className="mt-4 text-lg leading-relaxed text-muted">
              Frische Eier sind unsere Hauptsache und unser Versprechen an
              Hamburg. Vom Feld bis in den Hofladen bleibt der Weg so kurz wie
              möglich.
            </p>
          </Reveal>

          <Reveal delay={210}>
            <dl className="mt-8 border-t border-border-strong">
              {SPECS.map((s) => (
                <div
                  key={s.label}
                  className="grid grid-cols-[5.5rem_1fr] gap-4 border-b border-border py-4 sm:grid-cols-[7rem_1fr]"
                >
                  <dt className="label pt-1.5 text-muted">{s.label}</dt>
                  <dd>
                    <p className="font-medium">{s.value}</p>
                    <p className="mt-1 text-[0.95rem] leading-relaxed text-muted">
                      {s.text}
                    </p>
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>

          <Reveal delay={300}>
            <div className="mt-8">
              <Button href="/eier" variant="primary">
                Mehr über unsere Eier
                <span aria-hidden="true">→</span>
              </Button>
            </div>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}
