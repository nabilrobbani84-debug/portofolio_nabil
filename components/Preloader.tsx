"use client";

import React, { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useIntro } from "./IntroProvider";
import { useSafeReducedMotion } from "./ScrollAnimation";
import { EASE_CURTAIN, EASE_STUDIO } from "./motion/MotionPrimitives";

const emptySubscribe = () => () => {};

/**
 * Serene Apple-inspired opening sequence driven by real readiness signals:
 * document fonts, hero portrait frame_00.webp, and document readyState.
 * Transitions out smoothly and signals Hero entrance without delaying cached loads.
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
    const MIN_DISPLAY_MS = 420;
    const MAX_SAFETY_MS = 2000;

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
      dismissTimer = window.setTimeout(() => {
        setVisible(false);
        document.body.style.overflow = originalOverflow;
        completeIntro();
      }, 150);
    };

    const onLoad = () => {
      docReady = true;
      recalcTarget();
    };
    if (!docReady) {
      window.addEventListener("load", onLoad, { once: true });
    }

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

    const tick = (now: number) => {
      if (finishedRef.current) return;
      const elapsed = now - startedAt;

      displayProgress += (targetProgress - displayProgress) * 0.18;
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
          initial={{ opacity: 1, clipPath: "inset(0% 0% 0% 0%)" }}
          exit={{
            opacity: 0,
            clipPath: "inset(0% 0% 100% 0%)",
            transition: { duration: 0.58, ease: EASE_CURTAIN },
          }}
          className="fixed inset-0 z-[100] flex flex-col justify-between overflow-hidden bg-[var(--bg)] px-6 py-8 text-[var(--fg)] select-none sm:px-10 sm:py-10"
        >
          {/* Quiet Top Bar */}
          <motion.div
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: EASE_STUDIO }}
            className="mx-auto flex w-full max-w-6xl items-center justify-between text-xs font-medium text-[var(--fg-muted)] xl:max-w-7xl"
          >
            <span className="inline-flex items-center gap-2">
              <span className="flex h-6 w-6 items-center justify-center rounded-[7px] bg-[var(--fg)] text-[10px] font-bold text-[var(--bg)]">
                NR
              </span>
              <span>Portfolio</span>
            </span>
            <span className="tabular-nums">2026</span>
          </motion.div>

          {/* Centerpiece Clean Typographic Reveal */}
          <div className="mx-auto flex w-full max-w-md flex-col items-center text-center sm:max-w-xl">
            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.04, ease: EASE_STUDIO }}
              className="apple-eyebrow"
            >
              Software Engineer
            </motion.p>

            <div className="mt-2.5 overflow-hidden">
              <motion.div
                initial={{ y: "100%" }}
                animate={{ y: "0%" }}
                transition={{ duration: 0.6, delay: 0.08, ease: EASE_STUDIO }}
                className="flex flex-wrap items-baseline justify-center gap-x-3 text-[clamp(2.2rem,7vw,4.5rem)] font-bold leading-[1.02] tracking-[-0.04em] text-[var(--fg)]"
              >
                <span>Nabil</span>
                <span className="studio-serif font-normal text-[var(--accent)]">
                  Robbani
                </span>
              </motion.div>
            </div>

            {/* Sleek Rounded Apple Progress Pill */}
            <div className="mt-7 h-[3px] w-48 overflow-hidden rounded-full bg-[var(--border)] sm:w-56">
              <motion.div
                className="h-full origin-left rounded-full bg-[var(--accent)]"
                style={{ scaleX: progress / 100 }}
                transition={{ duration: 0.12, ease: "linear" }}
              />
            </div>
          </div>

          {/* Quiet Bottom Status */}
          <motion.div
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.08, ease: EASE_STUDIO }}
            className="mx-auto flex w-full max-w-6xl items-center justify-between text-xs font-medium text-[var(--fg-muted)] xl:max-w-7xl"
          >
            <span>{progress < 100 ? "Preparing experience" : "Ready"}</span>
            <span className="font-mono text-sm font-semibold text-[var(--fg)] tabular-nums">
              {String(progress).padStart(2, "0")}%
            </span>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
