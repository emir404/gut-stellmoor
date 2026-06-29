import { cn } from "@/lib/utils";

/** Schlichtes Lese-Layout für Rechtstexte (Impressum, Datenschutz). */
export function Prose({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "max-w-2xl space-y-8 leading-relaxed text-muted",
        "[&_h2]:mb-2 [&_h2]:font-heading [&_h2]:text-xl [&_h2]:font-medium [&_h2]:text-foreground",
        "[&_a]:text-foreground [&_a]:underline [&_a]:underline-offset-4 [&_a]:decoration-border [&_a]:transition-[color,text-decoration-color] [&_a]:duration-200 hover:[&_a]:decoration-foreground",
        "[&_strong]:font-medium [&_strong]:text-foreground",
        className,
      )}
    >
      {children}
    </div>
  );
}
