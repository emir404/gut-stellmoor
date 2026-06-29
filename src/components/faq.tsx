function Toggle() {
  return (
    <span
      aria-hidden="true"
      className="relative mt-1 grid h-6 w-6 shrink-0 place-items-center rounded-full border border-border text-muted transition-colors duration-200 group-hover:border-border-strong group-hover:text-foreground group-open:border-primary group-open:bg-primary group-open:text-on-primary"
    >
      <span className="absolute h-[1.5px] w-2.5 rounded-full bg-current" />
      <span className="absolute h-[1.5px] w-2.5 rounded-full bg-current transition-transform duration-300 group-open:rotate-0 rotate-90" />
    </span>
  );
}

export function Faq({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className="divide-y divide-border border-y border-border">
      {items.map((item) => (
        <details key={item.q} className="group">
          <summary className="flex cursor-pointer list-none items-start justify-between gap-5 py-5 [&::-webkit-details-marker]:hidden">
            <span className="font-heading text-lg leading-snug transition-colors duration-200 group-hover:text-primary">
              {item.q}
            </span>
            <Toggle />
          </summary>
          <p className="-mt-1 pb-5 pr-10 leading-relaxed text-muted">{item.a}</p>
        </details>
      ))}
    </div>
  );
}
