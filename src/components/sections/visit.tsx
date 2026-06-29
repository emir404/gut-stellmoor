import { Section } from "@/components/section";
import { Button } from "@/components/ui/button";
import { Kicker } from "@/components/section-heading";
import { Reveal } from "@/components/reveal";
import { ADDRESS_LINE, SITE } from "@/lib/site";

function Icon({ d }: { d: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-5 w-5"
      aria-hidden="true"
    >
      <path d={d} />
    </svg>
  );
}

const PIN =
  "M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0Z M12 13a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z";
const CLOCK = "M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20Z M12 6v6l4 2";
const PHONE =
  "M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92Z";

function Row({
  icon,
  label,
  children,
}: {
  icon: React.ReactNode;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex items-center gap-4 p-5">
      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-md bg-surface text-primary">
        {icon}
      </span>
      <div className="min-w-0">
        <dt className="label text-muted">{label}</dt>
        <dd className="mt-1">{children}</dd>
      </div>
    </div>
  );
}

export function Visit() {
  return (
    <Section id="besuch" tone="paper">
      <div className="grid items-start gap-10 lg:grid-cols-2 lg:gap-16">
        <div className="max-w-xl">
          <Reveal>
            <Kicker index="05">Besuchen</Kicker>
          </Reveal>
          <Reveal delay={70}>
            <h2 className="mt-4 font-heading text-[clamp(1.9rem,4vw,2.9rem)] font-medium leading-[1.07]">
              Besuch uns im Hofladen.
            </h2>
          </Reveal>
          <Reveal delay={140}>
            <p className="mt-4 text-lg leading-relaxed text-muted">
              Unser Hofladen ist jeden Tag für dich geöffnet. Verkauf ab Hof in
              Selbstbedienung, ganz unkompliziert über die Kasse des Vertrauens.
            </p>
          </Reveal>

          <Reveal delay={210}>
            <dl className="mt-8 divide-y divide-border overflow-hidden rounded-lg border border-border bg-card shadow-sm">
              <Row icon={<Icon d={CLOCK} />} label="Öffnungszeiten">
                <span className="nums font-heading text-lg font-medium">
                  {SITE.hours.label}
                </span>
              </Row>
              <Row icon={<Icon d={PIN} />} label="Adresse">
                <a
                  href={SITE.directions}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium underline decoration-transparent underline-offset-4 transition-[color,text-decoration-color] duration-200 hover:text-primary hover:decoration-current"
                >
                  {ADDRESS_LINE}
                </a>
              </Row>
              <Row icon={<Icon d={PHONE} />} label="Kontakt">
                <span className="flex flex-wrap items-center gap-x-3 gap-y-1">
                  <a
                    href={`tel:${SITE.phone}`}
                    className="nums font-medium underline decoration-transparent underline-offset-4 transition-[color,text-decoration-color] duration-200 hover:text-primary hover:decoration-current"
                  >
                    {SITE.phoneDisplay}
                  </a>
                  <span className="text-border-strong" aria-hidden>
                    ·
                  </span>
                  <a
                    href={`mailto:${SITE.email}`}
                    className="font-medium underline decoration-transparent underline-offset-4 transition-[color,text-decoration-color] duration-200 hover:text-primary hover:decoration-current"
                  >
                    {SITE.email}
                  </a>
                </span>
              </Row>
            </dl>
          </Reveal>

          <Reveal delay={290}>
            <div className="mt-8">
              <Button
                href={SITE.directions}
                target="_blank"
                rel="noopener noreferrer"
                variant="primary"
                size="lg"
              >
                Route planen
                <span aria-hidden="true">→</span>
              </Button>
            </div>
          </Reveal>
        </div>

        <Reveal delay={120}>
          <div className="img-ring overflow-hidden rounded-xl">
            <iframe
              src={SITE.mapsEmbed}
              title={`Karte: ${SITE.name}, ${ADDRESS_LINE}`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-[340px] w-full border-0 lg:h-[480px]"
            />
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
