"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { RotateCcw } from "lucide-react";
import { useLanguage } from "../LanguageProvider";
import { useSafeReducedMotion } from "../motion/MotionPrimitives";

interface InteractiveProfileProps {
  className?: string;
}

/**
 * Quiet gallery stage anchoring the scroll-driven BackgroundDigitalHuman.
 * Keeps visual chrome minimal so the transparent digital human figure remains
 * the focal sculpture with refined Apple glass framing.
 */
export function InteractiveProfile({ className = "" }: InteractiveProfileProps) {
  const { lang, t } = useLanguage();
  const reduced = useSafeReducedMotion();
  const [hasScrolled, setHasScrolled] = useState(false);
  const anchorRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const captionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let paintId = 0;
    let latestScroll = window.scrollY || 0;

    const paint = () => {
      paintId = 0;
      const progress = Math.max(0, Math.min(1, latestScroll / 200));
      const fade = 1 - progress;
      if (anchorRef.current) {
        anchorRef.current.style.setProperty("--hero-chrome-opacity", fade.toFixed(3));
      }
      if (frameRef.current) {
        frameRef.current.style.transform = reduced
          ? "none"
          : `scale(${(1 - progress * 0.03).toFixed(4)})`;
      }
      if (captionRef.current) {
        captionRef.current.style.opacity = fade.toFixed(3);
        captionRef.current.style.transform = reduced
          ? "none"
          : `translate3d(0, ${(progress * 8).toFixed(1)}px, 0)`;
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
  }, [reduced]);

  const handleReset = useCallback(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  return (
    <div
      className={`relative flex w-full max-w-[19rem] select-none flex-col items-center justify-center sm:max-w-[23rem] lg:max-w-[27rem] ${className}`}
    >
      {/* Anchor box sampled by BackgroundDigitalHuman at scroll=0 */}
      <div
        ref={anchorRef}
        id="hero-character-anchor"
        className="relative flex h-[19.5rem] w-full items-center justify-center sm:h-[24rem] lg:h-[31rem]"
      >
        {/* Whisper-quiet Apple gallery backdrop halo */}
        <div
          ref={frameRef}
          aria-hidden="true"
          className="hero-chrome pointer-events-none absolute inset-3 rounded-[32px] border border-[var(--border)] bg-gradient-to-b from-[var(--surface)]/35 via-transparent to-transparent"
        />

        {/* Reset trigger when user has scrubbed */}
        {hasScrolled && (
          <div className="hero-chrome pointer-events-none absolute right-5 top-5 flex items-center">
            <button
              type="button"
              onClick={handleReset}
              className="apple-glass pointer-events-auto inline-flex h-9 w-9 items-center justify-center rounded-full text-[var(--fg-muted)] transition-all hover:text-[var(--fg)] active:scale-92"
              title={t.hero.resetTitle}
              aria-label={t.hero.resetTitle}
            >
              <RotateCcw size={14} strokeWidth={1.85} aria-hidden="true" />
            </button>
          </div>
        )}
      </div>

      {/* Frosted glass caption pill anchored beneath the figure */}
      <div
        ref={captionRef}
        className="apple-glass mt-2.5 flex w-full items-center justify-between rounded-full px-4 py-2 text-[12px] font-medium text-[var(--fg)] transition-opacity duration-300"
      >
        <span className="font-semibold tracking-[-0.01em]">Nabil Robbani</span>
        <span className="text-[var(--fg-muted)]">
          {lang === "id" ? "Gulir untuk animasi" : "Scroll to animate"}
        </span>
      </div>
    </div>
  );
}

export default InteractiveProfile;
