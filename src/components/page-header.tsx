import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/reveal";
import { Kicker } from "@/components/section-heading";

export function PageHeader({
  eyebrow,
  index,
  title,
  lead,
}: {
  eyebrow: string;
  index?: string;
  title: React.ReactNode;
  lead?: React.ReactNode;
}) {
  return (
    <section className="border-b border-border bg-background pb-14 pt-14 sm:pb-20 sm:pt-20">
      <Container>
        <Reveal>
          <Kicker index={index}>{eyebrow}</Kicker>
        </Reveal>
        <Reveal delay={70}>
          <h1 className="display mt-5 max-w-4xl font-heading text-[clamp(2.6rem,6.5vw,4.5rem)] font-medium text-balance">
            {title}
          </h1>
        </Reveal>
        {lead && (
          <Reveal delay={140}>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">
              {lead}
            </p>
          </Reveal>
        )}
      </Container>
    </section>
  );
}
