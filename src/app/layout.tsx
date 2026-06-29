import type { Metadata, Viewport } from "next";
import { Fraunces, Hanken_Grotesk } from "next/font/google";
import "./globals.css";
import { SITE } from "@/lib/site";
import { localBusinessJsonLd, webSiteJsonLd, jsonLdProps } from "@/lib/jsonld";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { Agentation } from "agentation";

const fraunces = Fraunces({
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["opsz", "SOFT", "WONK"],
  display: "swap",
  variable: "--font-fraunces",
});

const hanken = Hanken_Grotesk({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-hanken",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: `${SITE.name} · Frische Eier vom Hof bei Hamburg`,
    template: `%s · ${SITE.name}`,
  },
  description: SITE.description,
  keywords: [...SITE.keywords],
  applicationName: SITE.name,
  authors: [{ name: SITE.owner }],
  creator: SITE.owner,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "de_DE",
    url: SITE.url,
    siteName: SITE.name,
    title: `${SITE.name} · Frische Eier vom Hof bei Hamburg`,
    description: SITE.description,
    images: [
      {
        url: "/showcase/hero.jpg",
        width: 1376,
        height: 768,
        alt: "Frische Freiland-Eier in einer Holzschale auf dem Gut Stellmoor",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE.name} · Frische Eier vom Hof bei Hamburg`,
    description: SITE.description,
    images: ["/showcase/hero.jpg"],
  },
  robots: { index: true, follow: true },
  category: "Hofladen",
};

export const viewport: Viewport = {
  themeColor: "#fbf8f1",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="de"
      className={`${fraunces.variable} ${hanken.variable} antialiased`}
    >
      <body className="flex min-h-dvh flex-col bg-background text-foreground">
        {/* Ensure all reveal/entrance content is visible without JavaScript */}
        <noscript>
          <style>{`.reveal,.animate-rise{opacity:1!important;transform:none!important;filter:none!important}`}</style>
        </noscript>
        <script {...jsonLdProps(localBusinessJsonLd())} />
        <script {...jsonLdProps(webSiteJsonLd())} />
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
        {process.env.NODE_ENV === "development" && <Agentation />}
      </body>
    </html>
  );
}
