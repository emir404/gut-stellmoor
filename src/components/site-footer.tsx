import Link from "next/link";
import { ADDRESS_LINE, NAV, SITE } from "@/lib/site";

function ColTitle({ children }: { children: React.ReactNode }) {
  return <h2 className="label mb-4 text-on-secondary/55">{children}</h2>;
}

const linkCls = "text-on-secondary/75 transition-colors hover:text-accent";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-secondary text-on-secondary">
      {/* gold hairline — the signature carries into the footer */}
      <div className="h-px w-full bg-accent/30" />
      <div className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr]">
          {/* Brand */}
          <div className="max-w-xs">
            <div className="flex items-baseline gap-2.5">
              <span
                aria-hidden
                className="h-2 w-2 shrink-0 rounded-full bg-accent"
              />
              <span className="font-heading text-xl font-semibold">
                {SITE.name}
              </span>
            </div>
            <p className="mt-4 leading-relaxed text-on-secondary/65">
              Familienbetrieb seit {SITE.founded}. Frische Eier und regionale
              Produkte direkt vom Hof, vor den Toren Hamburgs.
            </p>
          </div>

          {/* Entdecken */}
          <nav aria-label="Footer-Navigation">
            <ColTitle>Entdecken</ColTitle>
            <ul className="space-y-2.5">
              {NAV.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className={linkCls}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Hofladen */}
          <div>
            <ColTitle>Hofladen</ColTitle>
            <ul className="space-y-2.5 text-on-secondary/75">
              <li className="nums font-medium text-on-secondary">
                {SITE.hours.label}
              </li>
              <li>
                <a
                  href={SITE.directions}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkCls}
                >
                  {ADDRESS_LINE}
                </a>
              </li>
              <li className="text-on-secondary/55">
                Verkauf ab Hof · Selbstbedienung
              </li>
            </ul>
          </div>

          {/* Kontakt */}
          <div>
            <ColTitle>Kontakt</ColTitle>
            <ul className="space-y-2.5">
              <li>
                <a href={`tel:${SITE.phone}`} className={`nums ${linkCls}`}>
                  {SITE.phoneDisplay}
                </a>
              </li>
              <li>
                <a href={`mailto:${SITE.email}`} className={linkCls}>
                  {SITE.email}
                </a>
              </li>
              <li>
                <a
                  href={SITE.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkCls}
                >
                  Instagram {SITE.instagramHandle}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-on-secondary/15 pt-8 text-sm text-on-secondary/55 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {SITE.name}. Alle Rechte vorbehalten.
          </p>
          <div className="flex gap-6">
            <Link href="/impressum" className={linkCls}>
              Impressum
            </Link>
            <Link href="/datenschutz" className={linkCls}>
              Datenschutz
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
