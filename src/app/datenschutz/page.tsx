import type { Metadata } from "next";
import { PageHeader } from "@/components/page-header";
import { Section } from "@/components/section";
import { Prose } from "@/components/prose";
import { SITE, ADDRESS_LINE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Datenschutz",
  description: `Datenschutzerklärung von ${SITE.name}.`,
  alternates: { canonical: "/datenschutz" },
  robots: { index: false, follow: true },
};

/* Hinweis für Johannes: Dies ist eine ehrliche, schlanke Grundlage, die zum
   tatsächlichen Funktionsumfang der Seite passt (keine Cookies, kein Tracking,
   nur eine eingebettete Google-Maps-Karte). Lass sie bei Bedarf einmal
   rechtlich prüfen — und ergänze sie, falls später Formulare, Shop oder
   Analyse-Tools dazukommen. */

export default function DatenschutzPage() {
  return (
    <>
      <PageHeader
        eyebrow="Rechtliches"
        title="Datenschutz"
        lead="Der Schutz deiner Daten ist uns wichtig. Diese Website ist bewusst schlank gehalten."
      />
      <Section tone="paper" size="tight">
        <Prose>
            <div>
              <h2>Verantwortlicher</h2>
              <p>
                {SITE.owner} · {SITE.name} · {ADDRESS_LINE} · E-Mail:{" "}
                <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
              </p>
            </div>

            <div>
              <h2>Worum es geht</h2>
              <p>
                Diese Website ist eine reine Informationsseite. Es gibt keine
                Benutzerkonten, keine Bestell- oder Kontaktformulare und keine
                Tracking- oder Analyse-Cookies.
              </p>
            </div>

            <div>
              <h2>Hosting &amp; Server-Logfiles</h2>
              <p>
                Beim Aufruf der Seite werden technisch notwendige Daten (z. B.
                IP-Adresse, Datum und Uhrzeit, aufgerufene Seite) durch unseren
                Hosting-Anbieter verarbeitet, um die Website auszuliefern und
                ihre Sicherheit zu gewährleisten. Rechtsgrundlage ist unser
                berechtigtes Interesse (Art. 6 Abs. 1 lit. f DSGVO).
              </p>
            </div>

            <div>
              <h2>Schriften &amp; Bilder</h2>
              <p>
                Schriftarten und Bilder werden lokal von diesem Server
                ausgeliefert. Es werden dafür keine Daten an Dritte (etwa Google
                Fonts) übertragen.
              </p>
            </div>

            <div>
              <h2>Eingebundene Karte (Google Maps)</h2>
              <p>
                Auf der Startseite binden wir eine Karte von Google Maps ein.
                Beim Laden der Karte stellt dein Browser eine Verbindung zu
                Servern von Google her, wobei deine IP-Adresse übertragen werden
                kann. Anbieter ist die Google Ireland Limited, Gordon House,
                Barrow Street, Dublin 4, Irland.
              </p>
            </div>

            <div>
              <h2>Kontaktaufnahme</h2>
              <p>
                Wenn du uns anrufst oder eine E-Mail schreibst, verarbeiten wir
                deine Angaben ausschließlich, um deine Anfrage zu beantworten.
              </p>
            </div>

            <div>
              <h2>Deine Rechte</h2>
              <p>
                Du hast das Recht auf Auskunft, Berichtigung, Löschung,
                Einschränkung der Verarbeitung sowie Widerspruch. Wende dich dazu
                an die oben genannten Kontaktdaten. Außerdem steht dir ein
                Beschwerderecht bei einer Datenschutz-Aufsichtsbehörde zu.
              </p>
            </div>
        </Prose>
      </Section>
    </>
  );
}
