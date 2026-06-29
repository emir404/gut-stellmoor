import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "accent" | "outline" | "ghost";
type Size = "sm" | "md" | "lg";

const base =
  "group inline-flex items-center justify-center gap-2 rounded-md font-medium " +
  "transition-[transform,background-color,color,box-shadow,border-color] duration-200 ease-out " +
  "active:scale-[0.96] select-none disabled:opacity-50 disabled:pointer-events-none " +
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary";

const variants: Record<Variant, string> = {
  primary:
    "bg-primary text-on-primary shadow-sm hover:bg-primary-hover hover:shadow-md",
  accent:
    "bg-accent text-on-accent shadow-sm hover:bg-accent-hover hover:shadow-md",
  outline:
    "border border-border-strong text-foreground hover:border-foreground/40 hover:bg-foreground/[0.04]",
  ghost: "text-foreground hover:bg-foreground/[0.05]",
};

const sizes: Record<Size, string> = {
  sm: "h-10 px-4 text-sm",
  md: "h-11 px-5 text-[0.95rem]",
  lg: "h-12 px-6 text-base",
};

interface ButtonProps {
  children: ReactNode;
  href?: string;
  variant?: Variant;
  size?: Size;
  className?: string;
  target?: string;
  rel?: string;
  type?: "button" | "submit";
  "aria-label"?: string;
}

export function Button({
  children,
  href,
  variant = "primary",
  size = "md",
  className,
  target,
  rel,
  type = "button",
  "aria-label": ariaLabel,
}: ButtonProps) {
  const cls = cn(base, variants[variant], sizes[size], className);

  if (href) {
    // internal route / same-page anchor → next/link; otherwise plain <a>
    if (href.startsWith("/")) {
      return (
        <Link href={href} className={cls} aria-label={ariaLabel}>
          {children}
        </Link>
      );
    }
    return (
      <a
        href={href}
        className={cls}
        target={target}
        rel={rel}
        aria-label={ariaLabel}
      >
        {children}
      </a>
    );
  }

  return (
    <button type={type} className={cls} aria-label={ariaLabel}>
      {children}
    </button>
  );
}
