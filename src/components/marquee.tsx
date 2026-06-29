import { cn } from "@/lib/utils";

const DEFAULT = [
  "Freilandeier",
  "Täglich frisch gesammelt",
  "Hühnermobil",
  "Seit 1925",
  "Hofladen Ahrensburg",
  "Vor den Toren Hamburgs",
];

function Sequence({ items }: { items: string[] }) {
  return (
    <ul className="flex shrink-0 items-center">
      {items.map((t, i) => (
        <li key={i} className="flex items-center">
          <span className="whitespace-nowrap px-6 text-[0.95rem] font-semibold uppercase tracking-[0.18em]">
            {t}
          </span>
          <span
            aria-hidden="true"
            className="h-1.5 w-1.5 shrink-0 rounded-full bg-current opacity-50"
          />
        </li>
      ))}
    </ul>
  );
}

/** The signature moving band. `tone="gold"` → deep green on gold; `tone="green"` → gold-flecked cream on forest. */
export function Marquee({
  items = DEFAULT,
  tone = "gold",
  reverse = false,
}: {
  items?: string[];
  tone?: "gold" | "green";
  reverse?: boolean;
}) {
  const toneCls =
    tone === "gold"
      ? "bg-accent text-secondary border-y border-secondary/15"
      : "bg-secondary text-on-secondary border-y border-on-secondary/15";

  return (
    <div
      className={cn("flex select-none overflow-hidden py-3.5", toneCls)}
      aria-hidden="true"
    >
      <div
        className={cn(
          "flex w-max shrink-0",
          reverse ? "animate-marquee-rev" : "animate-marquee",
        )}
      >
        <Sequence items={items} />
        <Sequence items={items} />
      </div>
    </div>
  );
}
