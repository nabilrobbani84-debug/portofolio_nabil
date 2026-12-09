"use client";

import React, { useEffect, useRef } from "react";
import { useSafeReducedMotion } from "./ScrollAnimation";

/**
 * Restrained precision pointer ring active only on fine-pointer desktop devices.
 * Sleeps its rAF loop when settled or when the tab is hidden to keep scrolling
 * and idle CPU usage near zero. Never overrides or hides the native cursor.
 */
export default function StarCursor() {
  const reduced = useSafeReducedMotion();
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (reduced || typeof window === "undefined") return;
    if (!window.matchMedia("(pointer: fine)").matches) return;

    const ring = ringRef.current;
    if (!ring) return;

    let rafId = 0;
    let running = false;
    let targetX = -80;
    let targetY = -80;
    let currentX = -80;
    let currentY = -80;
    let interactive = false;
    let visible = false;

    const tick = () => {
      if (document.hidden) {
        running = false;
        return;
      }

      currentX += (targetX - currentX) * 0.2;
      currentY += (targetY - currentY) * 0.2;
      const scale = interactive ? 1.5 : 1;
      ring.style.opacity = visible ? (interactive ? "0.65" : "0.28") : "0";
      ring.style.transform = `translate3d(${(currentX - 12).toFixed(1)}px, ${(currentY - 12).toFixed(1)}px, 0) scale(${scale})`;

      const settled =
        Math.abs(targetX - currentX) < 0.2 &&
        Math.abs(targetY - currentY) < 0.2;

      if (settled || !visible) {
        currentX = targetX;
        currentY = targetY;
        ring.style.transform = `translate3d(${(currentX - 12).toFixed(1)}px, ${(currentY - 12).toFixed(1)}px, 0) scale(${scale})`;
        running = false;
        return;
      }

      rafId = window.requestAnimationFrame(tick);
    };

    const wake = () => {
      if (running || document.hidden) return;
      running = true;
      rafId = window.requestAnimationFrame(tick);
    };

    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      targetX = event.clientX;
      targetY = event.clientY;
      if (!visible) {
        currentX = targetX;
        currentY = targetY;
        visible = true;
      }
      const el = event.target as HTMLElement | null;
      interactive = Boolean(
        el?.closest("a, button, input, textarea, select, [role='button'], [role='tab']")
      );
      wake();
    };

    const onLeave = () => {
      visible = false;
      ring.style.opacity = "0";
      running = false;
      window.cancelAnimationFrame(rafId);
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);

    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("mouseleave", onLeave);
      window.cancelAnimationFrame(rafId);
      running = false;
    };
  }, [reduced]);

  if (reduced) return null;

  return (
    <div
      ref={ringRef}
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[70] hidden h-6 w-6 rounded-full border border-[var(--fg)] opacity-0 transition-opacity duration-200 lg:block will-change-transform"
    />
  );
}
