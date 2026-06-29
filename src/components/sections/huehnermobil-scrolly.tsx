"use client";

import Image from "next/image";
import { useActiveStep } from "@/components/use-active-step";
import { cn } from "@/lib/utils";

export type Chapter = {
  index: string;
  title: string;
  body: string;
  /** Short line shown over the pinned art while this chapter is active. */
  caption: string;
};

/**
 * The scroll-told Hühnermobil story: a painted hen study stays pinned on the
 * left (the living clip itself is the hero up top) while the story scrolls past
 * it on the right, one chapter at a time. The active chapter stays bright; the
 * others dim. The caption over the painting tracks whichever chapter is centred.
 *
 * Stickiness rules that must hold: nothing here may sit inside a `<Reveal>` —
 * its `will-change`/`transform` would create a containing block and break
 * `position: sticky`. The grid is `items-start` so the media column sizes to
 * its content (a stretched track would leave sticky nowhere to travel).
 */
export function HuehnermobilScrolly({ chapters }: { chapters: Chapter[] }) {
  const { active, enabled, register } = useActiveStep(chapters.length);
  const shown = chapters[enabled ? active : 0];

  return (
    <div className="mt-12 grid gap-y-10 lg:mt-16 lg:grid-cols-2 lg:items-start lg:gap-x-16">
      {/* MEDIA — pinned painted hen on lg, normal flow on mobile */}
      <div className="lg:sticky lg:top-24 lg:flex lg:h-[calc(100dvh-7rem)] lg:items-center lg:justify-center">
        <figure
          className="relative isolate mx-auto w-full max-w-[20rem] overflow-hidden rounded-2xl bg-surface shadow-lg img-ring sm:max-w-[22rem] lg:max-w-[26rem]"
          style={{ aspectRatio: "4 / 5" }}
        >
          <Image
            src="/showcase/huehnermobil-art.jpg"
            alt="Gemalte Studie einer freilaufenden Henne im sonnigen Gras am Hühnermobil"
            fill
            sizes="(max-width: 1024px) 90vw, 30vw"
            className="object-cover"
          />
          {/* Caption overlay — FarmBand's scrim recipe, keyed to the active chapter. */}
          <div className="pointer-events-none absolute inset-0 z-10">
            <span aria-hidden="true" className="absolute inset-x-0 top-0 h-px bg-accent/40" />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-overlay/85 via-overlay/30 to-transparent p-5 pt-16 sm:p-6 sm:pt-20">
              <div key={shown.index} className="animate-rise">
                <p className="label inline-flex items-center gap-2.5 text-overlay-fg/75">
                  <span className="label-index nums">Nº&nbsp;{shown.index}</span>
                  <span aria-hidden="true" className="h-px w-5 bg-accent-line" />
                </p>
                <p className="mt-2 font-heading text-xl font-medium leading-snug text-overlay-fg sm:text-2xl">
                  {shown.caption}
                </p>
              </div>
            </div>
          </div>
        </figure>
      </div>

      {/* CHAPTERS — tall enough on lg to each own the centre band in turn */}
      <ol>
        {chapters.map((c, i) => (
          <li
            key={c.index}
            ref={register(i)}
            data-active={!enabled || i === active}
            className={cn(
              "flex flex-col justify-center py-7 transition-[opacity,filter] duration-500 motion-reduce:transition-none",
              "lg:min-h-[80vh] lg:py-0 lg:first:pt-[12vh] lg:last:pb-[20vh]",
              "lg:data-[active=false]:opacity-35 lg:data-[active=false]:blur-[1px]",
            )}
          >
            <p className="label inline-flex items-center gap-2.5">
              <span className="label-index nums text-foreground">Nº&nbsp;{c.index}</span>
              <span aria-hidden="true" className="h-px w-5 bg-accent-line" />
            </p>
            <h3 className="mt-4 font-heading text-[clamp(1.6rem,3.4vw,2.4rem)] font-medium leading-[1.1]">
              {c.title}
            </h3>
            <p className="mt-3 max-w-md text-lg leading-relaxed text-muted">{c.body}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
