import { Section } from "@/components/section";
import { Kicker } from "@/components/section-heading";
import { Reveal } from "@/components/reveal";
import { ProductRow } from "@/components/product-row";
import { TodayStamp } from "@/components/current-season";
import { jetztVerfuegbar } from "@/lib/products";

export function Availability() {
  const items = jetztVerfuegbar();

  return (
    <Section id="hofladen" tone="ink" size="loose">
      <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-6">
        <div className="max-w-2xl">
          <Reveal>
            <Kicker onDark index="01">
              Heute im Hofladen
            </Kicker>
          </Reveal>
          <Reveal delay={70}>
            <h2 className="mt-5 font-heading text-[clamp(2.3rem,5.2vw,3.8rem)] font-medium leading-[1.0] text-on-secondary">
              Das steht gerade im Regal.
            </h2>
          </Reveal>
          <Reveal delay={140}>
            <p className="mt-4 max-w-xl text-lg leading-relaxed text-on-secondary/65">
              Was du heute frisch bei uns findest. Diese Tafel pflegen wir
              selbst, je nach Saison kommt Neues dazu.
            </p>
          </Reveal>
        </div>
        <Reveal delay={160}>
          <TodayStamp />
        </Reveal>
      </div>

      <Reveal delay={120}>
        <ul className="mt-10 divide-y divide-on-secondary/20 border-t border-on-secondary/20 sm:mt-14">
          {items.map((p, i) => (
            <li key={p.slug}>
              <ProductRow
                p={p}
                index={String(i + 1).padStart(2, "0")}
                onDark
                live
              />
            </li>
          ))}
        </ul>
      </Reveal>
    </Section>
  );
}
