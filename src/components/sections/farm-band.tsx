import Image from "next/image";
import { Kicker } from "@/components/section-heading";

export function FarmBand() {
  return (
    <section className="relative isolate flex min-h-[440px] items-end overflow-hidden lg:min-h-[540px]">
      {/* gold signature rule along the top edge */}
      <span aria-hidden="true" className="absolute inset-x-0 top-0 z-10 h-px bg-accent/40" />

      <div className="absolute inset-0 -z-10">
        <Image
          src="/showcase/band-painted.jpg"
          alt="Gemälde freilaufender Hühner am Hühnermobil auf der weiten Weide des Gut Stellmoor im Abendlicht"
          fill
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-overlay/90 via-overlay/35 to-overlay/5" />
        <div className="absolute inset-0 bg-gradient-to-r from-overlay/55 to-transparent" />
      </div>

      <div className="mx-auto w-full max-w-6xl px-5 py-14 text-overlay-fg sm:px-8 sm:py-20">
        <div className="max-w-xl">
          <Kicker onDark>Mitten im Grünen</Kicker>
          <h2 className="mt-4 font-heading text-[clamp(1.9rem,4vw,3rem)] font-medium leading-[1.05] text-balance">
            Wo deine Eier herkommen.
          </h2>
          <p className="mt-4 max-w-md text-lg leading-relaxed text-overlay-fg/85">
            Freilaufende Hühner, das Hühnermobil auf der Weide, Mais und Kürbisse
            auf dem Feld. Bei uns wächst alles dort, wo du es kaufst.
          </p>
        </div>
      </div>
    </section>
  );
}
