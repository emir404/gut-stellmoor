import type { ReactNode } from "react";
import type { Motiv } from "@/lib/products";

/* Schlichte, einheitliche Linien-Motive (kein Emoji, sauber skalierbar).
   Alle nutzen currentColor — Farbe kommt vom Eltern-Element. */
const PATHS: Record<Motiv, ReactNode> = {
  ei: <path d="M12 21c-3.3 0-5.5-2.4-5.5-5.6C6.5 10.6 9 3 12 3s5.5 7.6 5.5 12.4C17.5 18.6 15.3 21 12 21Z" />,
  huhn: (
    <>
      <path d="M6 19c-1.9 0-3.3-1.5-3.3-3.4 0-2.6 2.2-4.7 5-4.8.4-2 1.8-3.3 3.7-3.3.3 0 .6 0 .9.1.2-.8 1-1.4 1.8-1.4.3 0 .6.1.8.2l-.8 1.4 1.5.7c1.9.9 3.2 2.8 3.2 5 0 .6-.1 1.2-.3 1.7" />
      <path d="M8 19l.4 2M12 19.3l.3 1.7" />
      <circle cx="11.4" cy="9.4" r=".55" fill="currentColor" stroke="none" />
    </>
  ),
  nudeln: (
    <>
      <path d="M4 11h16a8 8 0 0 1-16 0Z" />
      <path d="M7.5 8.2c0-1 1-1.2 1-2.2M11 8c0-1 1-1.2 1-2.2M14.5 8.2c0-1 1-1.2 1-2.2" />
    </>
  ),
  honig: (
    <>
      <path d="M8 4h8M9 4v2.4L7.6 8.8V18a2 2 0 0 0 2 2h4.8a2 2 0 0 0 2-2V8.8L15 6.4V4" />
      <path d="M7.6 12h8.8" />
    </>
  ),
  kartoffel: (
    <>
      <path d="M7.6 9.6C5.9 10.8 5 12.5 5.4 14.3c.5 2.2 2.9 3.5 5.3 3.8 2.9.4 6.5-.5 7.6-2.9.9-2-.2-4.2-2.3-5.5-1.6-1-2.6-2.1-4.4-2.2-1.5-.1-2.9.8-4 1.1Z" />
      <path d="M9.6 12.4v.01M12.7 11.6v.01M11.5 14.3v.01" />
    </>
  ),
  mais: (
    <>
      <path d="M12 3c2.4 0 4 2.8 4 6.5S14.4 21 12 21 8 13.2 8 9.5 9.6 3 12 3Z" />
      <path d="M12 5.2v13.6M9 8h6M8.7 11h6.6M9 14h6" />
      <path d="M15.8 9.2c2-1 3.2.4 2.6 2.1" />
    </>
  ),
  kuerbis: (
    <>
      <path d="M12 6.2c-1 0-1.6.6-2.4 1C7 7.2 5 9.2 5 12s2 4.8 4.6 4.8c.8.4 1.4 1 2.4 1s1.6-.6 2.4-1C17 16.8 19 14.8 19 12s-2-4.8-4.6-4.8C13.6 6.8 13 6.2 12 6.2Z" />
      <path d="M12 6.2V3.6M10.2 3.6c1 .8 2.6.8 3.6 0" />
      <path d="M9.6 7.7C8.8 9.2 8.8 14.8 9.6 16.3M14.4 7.7c.8 1.5.8 7.1 0 8.6" />
    </>
  ),
  blume: (
    <>
      <circle cx="12" cy="9" r="2" />
      <path d="M12 7c0-2.2-.9-3.6-2.4-3.6S7.2 5.4 8.4 7.4M12 7c0-2.2.9-3.6 2.4-3.6S16.8 5.4 15.6 7.4M11 9.3c-2-.9-3.6-.6-4.2.8S6.8 12.8 9 12.6M13 9.3c2-.9 3.6-.6 4.2.8S17.2 12.8 15 12.6" />
      <path d="M12 11v9M12 16c-1.4 0-2.4-.9-2.9-1.9M12 15c1.3 0 2.2-.8 2.7-1.7" />
    </>
  ),
};

export function Motif({
  name,
  className,
}: {
  name: Motiv;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {PATHS[name]}
    </svg>
  );
}
