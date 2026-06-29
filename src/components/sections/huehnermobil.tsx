import { Section } from "@/components/section";
import { Button } from "@/components/ui/button";
import { Kicker } from "@/components/section-heading";
import { Reveal } from "@/components/reveal";
import {
  HuehnermobilScrolly,
  type Chapter,
} from "@/components/sections/huehnermobil-scrolly";

const CHAPTERS: Chapter[] = [
  {
    index: "01",
    title: "Ein Stall, der mitwandert.",
    body: "Unsere Legehennen leben im Mobilstall und können jeden Tag ins Freie — raus auf die Weide, sobald der Morgen anbricht.",
    caption: "Mobilstall — täglich ins Freie.",
  },
  {
    index: "02",
    title: "Immer frisches Gras unter den Krallen.",
    body: "Weil der Stall übers Feld zieht, finden die Hühner immer einen frischen, bewachsenen Auslauf. Kein matschiger Boden, sondern grüne Wiese.",
    caption: "Immer ein bewachsener Auslauf.",
  },
  {
    index: "03",
    title: "Mais, Weizen und Luzerneheu.",
    body: "Dazu eine Spezialmischung aus Mais und Weizen und frisches Luzerneheu — und im Auslauf naschen sie das Gras gleich selbst.",
    caption: "Mais, Weizen & Luzerneheu.",
  },
  {
    index: "04",
    title: "Und jeden Morgen frische Eier.",
    body: "Von Hand gesammelt und direkt in den Hofladen gelegt. Kein langer Transport, kein Zwischenlager — so frisch geht es kaum.",
    caption: "Jeden Morgen frische Eier.",
  },
];

export function Huehnermobil() {
  return (
    <Section id="huehnermobil" tone="surface">
      {/* Intro */}
      <div className="max-w-2xl">
        <Reveal>
          <Kicker index="02">Das Hühnermobil</Kicker>
        </Reveal>
        <Reveal delay={70}>
          <h2 className="mt-4 font-heading text-[clamp(2rem,4.2vw,3.1rem)] font-medium leading-[1.06]">
            Ein Zuhause, das mitwandert.
          </h2>
        </Reveal>
        <Reveal delay={140}>
          <p className="mt-4 text-lg leading-relaxed text-muted">
            Worauf wir am meisten stolz sind, ist die Art, wie unsere Hühner
            leben. Scroll dich durch einen Tag am Hühnermobil.
          </p>
        </Reveal>
      </div>

      <HuehnermobilScrolly chapters={CHAPTERS} />

      <Reveal>
        <div className="mt-14 lg:mt-16">
          <Button href="/eier" variant="primary">
            Mehr über unsere Eier
            <span aria-hidden="true">→</span>
          </Button>
        </div>
      </Reveal>
    </Section>
  );
}
