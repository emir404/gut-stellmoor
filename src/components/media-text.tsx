import { Reveal } from "@/components/reveal";
import { Plate } from "@/components/ui/plate";
import { Kicker } from "@/components/section-heading";

export function MediaText({
  image,
  alt,
  side = "left",
  eyebrow,
  index,
  title,
  children,
}: {
  image: string;
  alt: string;
  side?: "left" | "right";
  eyebrow?: string;
  index?: string;
  title: React.ReactNode;
  children: React.ReactNode;
}) {
  const media = (
    <Reveal>
      <Plate
        src={image}
        alt={alt}
        aspect="4 / 3"
        rounded="xl"
        sizes="(max-width: 1024px) 100vw, 50vw"
      />
    </Reveal>
  );

  const text = (
    <div className="max-w-xl">
      {eyebrow && (
        <Reveal>
          <Kicker index={index}>{eyebrow}</Kicker>
        </Reveal>
      )}
      <Reveal delay={70}>
        <h2 className="mt-4 font-heading text-[clamp(1.9rem,4vw,2.9rem)] font-medium leading-[1.07]">
          {title}
        </h2>
      </Reveal>
      <Reveal delay={140}>
        <div className="mt-5 space-y-4 text-lg leading-relaxed text-muted">
          {children}
        </div>
      </Reveal>
    </div>
  );

  return (
    <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
      <div className={side === "left" ? "lg:order-2" : "lg:order-1"}>{text}</div>
      <div className={side === "left" ? "lg:order-1" : "lg:order-2"}>
        {media}
      </div>
    </div>
  );
}
