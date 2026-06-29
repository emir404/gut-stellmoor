"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

/**
 * The single way video enters the site — a framed clip that mirrors the
 * `Plate` recipe (crisp inset ring + radius) so video and photography share one
 * edge language. Autoplay is muted and *opt-out under reduced-motion*: we never
 * use the `autoPlay` attribute, we call `.play()` in an effect only when motion
 * is welcome, and we swallow the promise rejection (iOS low-power / Safari) so
 * the poster simply stays put with the play control available.
 */
export function FarmVideo({
  src,
  poster,
  alt,
  className,
  children,
}: {
  src: string;
  poster?: string;
  alt: string;
  className?: string;
  /** Overlay slot (e.g. a caption) rendered above the video, below the control. */
  children?: React.ReactNode;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return; // honour reduced-motion → poster only
    v.play()
      .then(() => setPlaying(true))
      .catch(() => setPlaying(false));
  }, []);

  const toggle = () => {
    const v = ref.current;
    if (!v) return;
    if (v.paused) v.play().catch(() => {});
    else v.pause();
  };

  return (
    <div
      className={cn(
        "relative isolate overflow-hidden rounded-2xl bg-surface shadow-lg img-ring",
        className,
      )}
      style={{ aspectRatio: "9 / 16" }}
    >
      <video
        ref={ref}
        poster={poster}
        muted
        loop
        playsInline
        preload="metadata"
        aria-label={alt}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        className="h-full w-full object-cover"
      >
        <source src={src} type="video/mp4" />
      </video>

      {children}

      <button
        type="button"
        onClick={toggle}
        aria-label={playing ? "Video pausieren" : "Video abspielen"}
        className="absolute bottom-3 right-3 z-20 grid h-10 w-10 place-items-center rounded-full bg-background/85 text-foreground shadow-sm backdrop-blur-sm transition-colors hover:bg-background"
      >
        {playing ? (
          <svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor" aria-hidden="true">
            <rect x="2.5" y="2" width="3" height="10" rx="1" />
            <rect x="8.5" y="2" width="3" height="10" rx="1" />
          </svg>
        ) : (
          <svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor" aria-hidden="true">
            <path d="M4 2.5v9l7-4.5z" />
          </svg>
        )}
      </button>
    </div>
  );
}
