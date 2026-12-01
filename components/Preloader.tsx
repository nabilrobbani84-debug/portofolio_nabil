"use client";

import React, { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useIntro } from "./IntroProvider";
import { useSafeReducedMotion } from "./ScrollAnimation";
import { EASE_CURTAIN, EASE_STUDIO } from "./motion/MotionPrimitives";

const emptySubscribe = () => () => {};

/**
 * Editorial creative-studio opening sequence driven by real readiness signals:
 * document fonts, hero portrait frame_00.webp, and document readyState.
 * Transitions out via a smooth curtain clip-path wipe and signals Hero entrance.
 */
export default function Preloader() {
  const { completeIntro } = useIntro();
  const reduced = useSafeReducedMotion();
  const mounted = useSyncExternalStore(emptySubscribe, () => true, () => false);

  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(true);
  const finishedRef = useRef(false);

  useEffect(() => {
    if (reduced) {
      finishedRef.current = true;
      const id = window.requestAnimationFrame(() => {
        setProgress(100);
        setVisible(false);
        completeIntro();
      });
      return () => window.cancelAnimationFrame(id);
    }

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const startedAt = performance.now();
    const MIN_DISPLAY_MS = 560; // avoids abrupt flash on cached loads without forcing long waits
    const MAX_SAFETY_MS = 2200; // hard guarantee loader never gets stuck on slow connections

    let targetProgress = 18;
    let displayProgress = 0;
    let fontsDone = false;
    let heroAssetDone = false;
    let docReady = document.readyState === "complete";
    let rafId = 0;
    let dismissTimer = 0;

    const recalcTarget = () => {
      let score = 18;
      if (docReady) score += 26;
      if (fontsDone) score += 26;
      if (heroAssetDone) score += 30;
      targetProgress = Math.min(100, score);
    };

    const finish = () => {
      if (finishedRef.current) return;
      finishedRef.current = true;
      setProgress(100);
      // Allow the 100% line & counter to settle briefly before lifting the curtain
      dismissTimer = window.setTimeout(() => {
        setVisible(false);
        document.body.style.overflow = originalOverflow;
        completeIntro();
      }, 180);
    };

    // Signal 1: document load
    const onLoad = () => {
      docReady = true;
      recalcTarget();
    };
    if (!docReady) {
      window.addEventListener("load", onLoad, { once: true });
    }

    // Signal 2: web fonts ready
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready
        .then(() => {
          fontsDone = true;
          recalcTarget();
        })
        .catch(() => {
          fontsDone = true;
          recalcTarget();
        });
    } else {
      fontsDone = true;
    }

    // Signal 3: critical first-fold digital human frame ready (handles error gracefully)
    const img = new Image();
    img.decoding = "async";
    const onAssetSettled = () => {
      heroAssetDone = true;
      recalcTarget();
    };
    img.onload = onAssetSettled;
    img.onerror = onAssetSettled;
    img.src = "/digitalhuman/frames/frame_00.webp";
    if (img.complete) onAssetSettled();

    recalcTarget();

    // Smoothly interpolate displayed progress toward real readiness target
    const tick = (now: number) => {
      if (finishedRef.current) return;
      const elapsed = now - startedAt;

      // Smooth damped interpolation
      displayProgress += (targetProgress - displayProgress) * 0.16;
      if (targetProgress === 100 && displayProgress > 98.5) {
        displayProgress = 100;
      }

      setProgress(Math.min(100, Math.round(displayProgress)));

      if (displayProgress >= 100 && elapsed >= MIN_DISPLAY_MS) {
        finish();
        return;
      }
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);

    const safetyTimer = window.setTimeout(() => {
      targetProgress = 100;
      finish();
    }, MAX_SAFETY_MS);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.clearTimeout(dismissTimer);
      window.clearTimeout(safetyTimer);
      window.removeEventListener("load", onLoad);
      img.onload = null;
      img.onerror = null;
      document.body.style.overflow = originalOverflow;
    };
  }, [completeIntro, reduced]);

  if (!mounted) return null;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="editorial-studio-loader"
          role="status"
          aria-live="polite"
          aria-label="Loading portfolio"
          initial={{ clipPath: "inset(0% 0% 0% 0%)" }}
          exit={{
            clipPath: "inset(0% 0% 100% 0%)",
            transition: { duration: 0.68, ease: EASE_CURTAIN },
          }}
          className="fixed inset-0 z-[100] flex flex-col justify-between overflow-hidden bg-[var(--bg)] px-6 py-8 text-[var(--fg)] select-none sm:px-10 sm:py-10 lg:px-14"
        >
          {/* Subtle architectural 3-column guide lines */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 mx-auto max-w-7xl px-6 sm:px-10">
            <div className="grid h-full grid-cols-2 border-x border-[var(--border)] lg:grid-cols-3">
              <div className="border-r border-[var(--border)]" />
              <div className="hidden border-r border-[var(--border)] lg:block" />
            </div>
          </div>

          {/* Stage 01: Quiet top metadata bar */}
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: EASE_STUDIO }}
            className="relative z-10 mx-auto flex w-full max-w-7xl items-center justify-between font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--fg-muted)]"
          >
            <span>NR / Portfolio</span>
            <span className="hidden sm:inline">Full-Stack &amp; Creative Engineering</span>
            <span>2026</span>
          </motion.div>

          {/* Stage 02: Centerpiece editorial typographic reveal */}
          <div className="relative z-10 mx-auto w-full max-w-7xl">
            <div className="overflow-hidden">
              <motion.p
                initial={{ y: "100%", opacity: 0 }}
                animate={{ y: "0%", opacity: 1 }}
                transition={{ duration: 0.55, delay: 0.05, ease: EASE_STUDIO }}
                className="font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--accent)] sm:text-xs"
              >
                Digital Studio &amp; Software Architecture
              </motion.p>
            </div>

            <div className="mt-3 overflow-hidden">
              <motion.div
                initial={{ y: "105%" }}
                animate={{ y: "0%" }}
                transition={{ duration: 0.68, delay: 0.12, ease: EASE_STUDIO }}
                className="flex flex-wrap items-baseline gap-x-4 text-[clamp(2.4rem,8vw,6.2rem)] font-bold leading-[0.95] tracking-[-0.04em] text-[var(--fg)]"
              >
                <span>Nabil</span>
                <span className="studio-serif font-normal text-[var(--fg-muted)]">Robbani</span>
              </motion.div>
            </div>

            {/* Horizontal precision progress rule */}
            <div className="mt-8 h-px w-full bg-[var(--border)]">
              <motion.div
                className="h-full bg-[var(--fg)] origin-left"
                style={{ scaleX: progress / 100 }}
                transition={{ duration: 0.12, ease: "linear" }}
              />
            </div>
          </div>

          {/* Stage 03: Bottom status & tabular progress counter */}
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.1, ease: EASE_STUDIO }}
            className="relative z-10 mx-auto flex w-full max-w-7xl items-end justify-between"
          >
            <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--fg-muted)]">
              <span>{progress < 100 ? "Preparing workspace" : "Ready"}</span>
            </div>

            <div className="flex items-baseline gap-1 font-mono tabular-nums">
              <span className="text-3xl font-medium tracking-tight text-[var(--fg)] sm:text-5xl">
                {String(progress).padStart(2, "0")}
              </span>
              <span className="text-xs text-[var(--fg-muted)] sm:text-sm">%</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
