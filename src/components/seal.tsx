import { cn } from "@/lib/utils";

/**
 * Rotating circular stamp — the brand's signature mark. Replaces the old
 * line-icon. Slowly spins (reduced-motion safe); the centre egg stays put.
 */
export function Seal({ className }: { className?: string }) {
  return (
    <div className={cn("relative grid place-items-center", className)}>
      <svg
        viewBox="0 0 100 100"
        className="h-full w-full animate-spin-slow text-secondary"
        aria-hidden="true"
      >
        <defs>
          <path
            id="seal-curve"
            fill="none"
            d="M50,50 m-38,0 a38,38 0 1,1 76,0 a38,38 0 1,1 -76,0"
          />
        </defs>
        <text className="fill-current text-[8.3px] font-semibold uppercase tracking-[0.26em]">
          <textPath href="#seal-curve" startOffset="0">
            Frisch gesammelt · Gut Stellmoor · Seit 1925 ·
          </textPath>
        </text>
      </svg>
      {/* centre egg mark */}
      <svg
        viewBox="0 0 24 24"
        className="absolute h-1/3 w-1/3 text-accent"
        aria-hidden="true"
      >
        <ellipse cx="12" cy="13" rx="6.4" ry="8" className="fill-current" />
      </svg>
    </div>
  );
}
