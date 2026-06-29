import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { Plate } from "@/components/ui/plate";
import { Seal } from "@/components/seal";
import { SITE } from "@/lib/site";

const TRUST = [
  `Familienbetrieb seit ${SITE.founded}`,
  "Freiland im Hühnermobil",
  `${SITE.hours.label} geöffnet`,
];

function rise(delay: number) {
  return {
    className: "animate-rise",
    style: { "--rise-delay": `${delay}ms` } as React.CSSProperties,
  };
}

export function Hero() {
  return (
    <section className="bg-background">
      <Container>
        <div className="grid items-center gap-10 pb-14 pt-10 sm:pt-14 lg:grid-cols-[1.12fr_0.88fr] lg:gap-14 lg:pb-20 lg:pt-16">
          {/* Text column */}
          <div>
            <p
              {...rise(0)}
              className="label animate-rise flex items-center gap-2.5 text-muted"
            >
              <span aria-hidden className="h-px w-6 bg-accent-line" />
              Hofladen · Ahrensburg bei Hamburg
            </p>

            <h1
              {...rise(110)}
              className="display animate-rise mt-5 font-heading text-[clamp(3rem,8.4vw,6.5rem)] font-medium leading-[0.92] text-balance"
            >
              Die{" "}
              <em className="font-normal italic text-primary">frischesten</em>{" "}
              Eier vor den Toren Hamburgs.
            </h1>

            <p
              {...rise(220)}
              className="animate-rise mt-7 max-w-lg text-lg leading-relaxed text-muted sm:text-xl"
            >
              Aus dem mobilen Hühnerstall, jeden Morgen von Hand gesammelt. Dazu
              Zuckermais, Honig, Kürbisse und Blumen vom Feld, direkt aus
              unserem Hofladen in Stellmoor.
            </p>

            <div
              {...rise(330)}
              className="animate-rise mt-8 flex flex-col gap-3 sm:flex-row"
            >
              <Button href="/#besuch" variant="primary" size="lg">
                Hofladen besuchen
              </Button>
              <Button href="/eier" variant="outline" size="lg">
                Unsere Eier
                <span aria-hidden="true">→</span>
              </Button>
            </div>

            <ul
              {...rise(440)}
              className="animate-rise mt-10 flex flex-wrap gap-x-6 gap-y-2 border-t border-border pt-6"
            >
              {TRUST.map((t) => (
                <li
                  key={t}
                  className="nums flex items-center gap-2 text-sm font-medium text-muted"
                >
                  <span
                    className="h-1.5 w-1.5 rounded-full bg-accent"
                    aria-hidden
                  />
                  {t}
                </li>
              ))}
            </ul>
          </div>

          {/* Image column with the rotating seal */}
          <div
            className="relative animate-rise"
            style={{ "--rise-delay": "200ms" } as React.CSSProperties}
          >
            <Plate
              src="/showcase/hero.jpg"
              alt="Frische Freiland-Eier in einer Holzschale, dahinter Weide und Hühnermobil auf dem Gut Stellmoor"
              aspect="4 / 5"
              rounded="2xl"
              priority
              animate
              sizes="(max-width: 1024px) 100vw, 44vw"
            />
            <div className="absolute -bottom-8 -left-8 hidden h-32 w-32 rounded-full bg-background p-2 shadow-lg lg:block">
              <Seal className="h-full w-full" />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
