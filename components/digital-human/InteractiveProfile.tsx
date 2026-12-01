"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { RotateCcw } from "lucide-react";
import { useLanguage } from "../LanguageProvider";

interface InteractiveProfileProps {
  className?: string;
}

/**
 * Quiet editorial stage anchoring the scroll-driven BackgroundDigitalHuman.
 * Keeps visual chrome minimal so the transparent digital human figure remains
 * the focal sculpture without decorative rings, sparkles, or orbiting pills.
 */
export function InteractiveProfile({ className = "" }: InteractiveProfileProps) {
  const { lang, t } = useLanguage();
  const [hasScrolled, setHasScrolled] = useState(false);
  const anchorRef = useRef<HTMLDivElement>(null);
  const captionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let paintId = 0;
    let latestScroll = window.scrollY || 0;

    const paint = () => {
      paintId = 0;
      const fade = Math.max(0, Math.min(1, 1 - latestScroll / 180));
      if (anchorRef.current) {
        anchorRef.current.style.setProperty("--hero-chrome-opacity", fade.toFixed(3));
      }
      if (captionRef.current) {
        captionRef.current.style.opacity = fade.toFixed(3);
      }
      const nextScrolled = latestScroll > 24;
      setHasScrolled((prev) => (prev === nextScrolled ? prev : nextScrolled));
    };

    const handleScroll = () => {
      latestScroll = window.scrollY || 0;
      if (!paintId) paintId = requestAnimationFrame(paint);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    paint();
    return () => {
      window.removeEventListener("scroll", handleScroll);
      cancelAnimationFrame(paintId);
    };
  }, []);

  const handleReset = useCallback(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  return (
    <div
      className={`relative flex w-full max-w-[20rem] select-none flex-col items-center justify-center sm:max-w-[24rem] lg:max-w-[28rem] ${className}`}
    >
      {/* Anchor box sampled by BackgroundDigitalHuman at scroll=0 */}
      <div
        ref={anchorRef}
        id="hero-character-anchor"
        className="relative flex h-[22rem] w-full items-center justify-center sm:h-[26rem] lg:h-[32rem]"
      >
        {/* Restrained architectural framing marks (fade out cleanly on scroll) */}
        <div
          aria-hidden="true"
          className="hero-chrome pointer-events-none absolute inset-4"
        >
          <span className="absolute left-0 top-0 h-3 w-3 border-l border-t border-[var(--border-strong)]" />
          <span className="absolute right-0 top-0 h-3 w-3 border-r border-t border-[var(--border-strong)]" />
          <span className="absolute bottom-0 left-0 h-3 w-3 border-b border-l border-[var(--border-strong)]" />
          <span className="absolute bottom-0 right-0 h-3 w-3 border-b border-r border-[var(--border-strong)]" />
        </div>

        {/* Minimal corner index & reset trigger */}
        <div className="hero-chrome pointer-events-none absolute inset-x-4 top-4 flex items-center justify-between">
          <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--fg-muted)]">
            {lang === "id" ? "FIG. 01 — SEQUENCE" : "FIG. 01 — SEQUENCE"}
          </span>

          {hasScrolled && (
            <button
              type="button"
              onClick={handleReset}
              className="pointer-events-auto inline-flex h-7 w-7 items-center justify-center rounded-md border border-[var(--border)] bg-[var(--surface)] text-[var(--fg-muted)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--fg)]"
              title={t.hero.resetTitle}
              aria-label={t.hero.resetTitle}
            >
              <RotateCcw size={12} aria-hidden="true" />
            </button>
          )}
        </div>
      </div>

      {/* Quiet caption anchored beneath the portrait figure */}
      <div
        ref={captionRef}
        className="mt-2 flex w-full items-center justify-between rounded-md border border-[var(--border)] bg-[var(--bg)]/90 px-3.5 py-2 font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--fg)] backdrop-blur-sm transition-opacity duration-300"
      >
        <span>Nabil Robbani</span>
        <span className="text-[var(--fg-muted)]">
          {lang === "id" ? "Gulir untuk animasi" : "Scroll to scrub"}
        </span>
      </div>
    </div>
  );
}

export default InteractiveProfile;
