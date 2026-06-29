"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { NAV, SITE } from "@/lib/site";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

function Wordmark() {
  return (
    <Link
      href="/"
      className="group flex items-baseline gap-2.5"
      aria-label={`Zur Startseite von ${SITE.name}`}
    >
      <span
        aria-hidden
        className="h-2 w-2 shrink-0 translate-y-[-0.05em] rounded-full bg-accent transition-transform duration-200 group-hover:scale-125"
      />
      <span className="font-heading text-[1.4rem] font-semibold tracking-tight">
        {SITE.name}
      </span>
    </Link>
  );
}

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 border-b backdrop-blur-md transition-[background-color,border-color,box-shadow] duration-300",
        scrolled
          ? "border-border bg-background/85 shadow-sm"
          : "border-transparent bg-background/60",
      )}
    >
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-5 sm:h-[4.5rem] sm:px-8">
        <Wordmark />

        <nav
          className="hidden items-center gap-7 md:flex"
          aria-label="Hauptnavigation"
        >
          {NAV.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "relative py-1 text-[0.95rem] transition-colors",
                  active
                    ? "font-medium text-foreground"
                    : "text-muted hover:text-foreground",
                )}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute -bottom-0.5 left-0 h-0.5 w-full origin-left rounded-full bg-accent transition-transform duration-200",
                    active ? "scale-x-100" : "scale-x-0",
                  )}
                />
              </Link>
            );
          })}
        </nav>

        <div className="hidden md:block">
          <Button href="/#besuch" size="sm" variant="primary">
            Hofladen besuchen
          </Button>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="-mr-1 grid h-11 w-11 place-items-center rounded-md text-foreground transition-colors hover:bg-foreground/[0.05] md:hidden"
          aria-label={open ? "Menü schließen" : "Menü öffnen"}
          aria-expanded={open}
          aria-controls="mobile-menu"
        >
          <Burger open={open} />
        </button>
      </div>

      {open && (
        <div
          id="mobile-menu"
          className="border-t border-border bg-background/95 backdrop-blur-md md:hidden"
        >
          <nav
            className="mx-auto flex max-w-6xl flex-col gap-0.5 px-5 py-4"
            aria-label="Hauptnavigation (mobil)"
          >
            {NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-md px-3 py-3 text-base font-medium text-foreground transition-colors hover:bg-foreground/[0.05]"
              >
                {item.label}
              </Link>
            ))}
            <div className="mt-3">
              <Button href="/#besuch" variant="primary" className="w-full">
                Hofladen besuchen
              </Button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}

function Burger({ open }: { open: boolean }) {
  return (
    <span className="relative block h-4 w-5">
      <span
        className={cn(
          "absolute left-0 block h-0.5 w-5 rounded-full bg-current transition-all duration-300 ease-out",
          open ? "top-1/2 -translate-y-1/2 rotate-45" : "top-0",
        )}
      />
      <span
        className={cn(
          "absolute left-0 top-1/2 block h-0.5 w-5 -translate-y-1/2 rounded-full bg-current transition-all duration-200 ease-out",
          open ? "opacity-0" : "opacity-100",
        )}
      />
      <span
        className={cn(
          "absolute left-0 block h-0.5 w-5 rounded-full bg-current transition-all duration-300 ease-out",
          open ? "bottom-1/2 translate-y-1/2 -rotate-45" : "bottom-0",
        )}
      />
    </span>
  );
}
