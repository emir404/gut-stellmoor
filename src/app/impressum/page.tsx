import type { Metadata } from "next";
import { PageHeader } from "@/components/page-header";
import { Section } from "@/components/section";
import { Prose } from "@/components/prose";
import { SITE, ADDRESS_LINE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Impressum",
  description: `Impressum von ${SITE.name}, ${ADDRESS_LINE}.`,
  alternates: { canonical: "/impressum" },
  robots: { index: false, follow: true },
};

export default function ImpressumPage() {
  return (
    <>
      <PageHeader eyebrow="Rechtliches" title="Impressum" />
      <Section tone="paper" size="tight">
        <Prose>
            <div>
              <h2>Angaben gemäß § 5 DDG</h2>
              <p>
                {SITE.name}
                <br />
                {SITE.owner}
                <br />
                {SITE.address.street}
                <br />
                {SITE.address.postalCode} {SITE.address.city}
              </p>
            </div>

            <div>
              <h2>Kontakt</h2>
              <p>
                Telefon:{" "}
                <a href={`tel:${SITE.phone}`} className="nums">
                  {SITE.phoneDisplay}
                </a>
                <br />
                E-Mail: <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
              </p>
            </div>

            <div>
              <h2>Umsatzsteuer-Identifikationsnummer</h2>
              <p>
                Umsatzsteuer-Identifikationsnummer gemäß § 27 a
                Umsatzsteuergesetz: in Beantragung.
              </p>
            </div>

            <div>
              <h2>Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV</h2>
              <p>
                {SITE.owner}
                <br />
                Anschrift wie oben.
              </p>
            </div>

            <div>
              <h2>Haftung für Inhalte</h2>
              <p>
                Die Inhalte dieser Seiten wurden mit größter Sorgfalt erstellt.
                Für die Richtigkeit, Vollständigkeit und Aktualität der Inhalte
                können wir jedoch keine Gewähr übernehmen.
              </p>
            </div>

            <div>
              <h2>Haftung für Links</h2>
              <p>
                Unser Angebot enthält Links zu externen Websites Dritter, auf
                deren Inhalte wir keinen Einfluss haben. Für die Inhalte der
                verlinkten Seiten ist stets der jeweilige Anbieter
                verantwortlich.
              </p>
            </div>
        </Prose>
      </Section>
    </>
  );
}
