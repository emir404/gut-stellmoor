"use client";

import { useCallback, useEffect, useRef, useState } from "react";

/**
 * Reports which "step" is currently centered in the viewport — the driver for
 * scroll-told stories. It reuses the IntersectionObserver approach from
 * reveal.tsx, but unlike Reveal it keeps firing as you scroll both ways (it
 * only disconnects on unmount). The root is collapsed to a thin band at the
 * viewport centre (rootMargin -45%/-45%), so the active calc is independent of
 * the sticky header — no scroll-position math, no offset bookkeeping.
 *
 * `enabled` is false during SSR and whenever prefers-reduced-motion is set, so
 * callers can render every step at full strength when motion isn't wanted
 * (the same "safe by default, enhance after mount" contract as `.reveal`).
 */
export function useActiveStep(count: number) {
  const [active, setActive] = useState(0);
  const [enabled, setEnabled] = useState(false);
  const els = useRef<(HTMLElement | null)[]>([]);
  const setters = useRef(new Map<number, (el: HTMLElement | null) => void>());

  // Stable ref-setter per index, so React never re-attaches between renders.
  const register = useCallback((i: number) => {
    let setter = setters.current.get(i);
    if (!setter) {
      setter = (el: HTMLElement | null) => {
        els.current[i] = el;
        if (el) el.dataset.step = String(i);
      };
      setters.current.set(i, setter);
    }
    return setter;
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");

    let io: IntersectionObserver | undefined;
    const live = new Set<number>();

    const start = () => {
      if (mq.matches || typeof IntersectionObserver === "undefined") {
        setEnabled(false);
        return;
      }
      setEnabled(true);
      io = new IntersectionObserver(
        (entries) => {
          for (const e of entries) {
            const i = Number((e.target as HTMLElement).dataset.step);
            if (Number.isNaN(i)) continue;
            if (e.isIntersecting) live.add(i);
            else live.delete(i);
          }
          // Topmost in-band step wins → monotonic, no flicker; if the band is
          // momentarily empty between tall steps, keep the last active value.
          if (live.size) setActive(Math.min(...live));
        },
        { rootMargin: "-45% 0px -45% 0px", threshold: 0 },
      );
      for (const el of els.current) if (el) io.observe(el);
    };

    start();

    // Respond if the user toggles reduced-motion at runtime.
    const onChange = () => {
      io?.disconnect();
      live.clear();
      start();
    };
    mq.addEventListener?.("change", onChange);

    return () => {
      io?.disconnect();
      mq.removeEventListener?.("change", onChange);
    };
  }, [count]);

  return { active, enabled, register };
}
