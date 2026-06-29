import { Button } from "@/components/ui/button";
import { Kicker } from "@/components/section-heading";
import { Reveal } from "@/components/reveal";
import { SITE } from "@/lib/site";

export function CTA() {
  return (
    <section className="bg-primary text-on-primary">
      <div className="mx-auto w-full max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <div className="flex justify-center">
              <Kicker onDark>Frisch vom Hof</Kicker>
            </div>
            <h2 className="mt-4 font-heading text-[clamp(2.1rem,5vw,3.6rem)] font-medium leading-[1.04] text-balance">
              Frische Eier warten auf dich.
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-lg leading-relaxed text-on-primary/80">
              {SITE.hours.label} in unserem Hofladen in Stellmoor. Komm vorbei
              oder ruf vorher kurz an.
            </p>
            <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Button
                href={SITE.directions}
                target="_blank"
                rel="noopener noreferrer"
                variant="accent"
                size="lg"
              >
                Route planen
                <span aria-hidden="true">→</span>
              </Button>
              <a
                href={`tel:${SITE.phone}`}
                className="nums inline-flex h-12 items-center justify-center gap-2 rounded-md border border-on-primary/30 px-6 text-base font-medium text-on-primary transition-[background-color,transform] duration-200 hover:bg-on-primary/10 active:scale-[0.96]"
              >
                {SITE.phoneDisplay} anrufen
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
