"use client";

import React, { useRef } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { useSafeReducedMotion } from "../ScrollAnimation";

export const EASE_STUDIO = [0.22, 1, 0.36, 1] as const;
export const EASE_CURTAIN = [0.76, 0, 0.24, 1] as const;

interface RevealLineProps {
  children: React.ReactNode;
  delay?: number;
  active?: boolean;
  className?: string;
}

/**
 * Editorial masked baseline typography reveal.
 */
export function RevealLine({
  children,
  delay = 0,
  active = true,
  className = "",
}: RevealLineProps) {
  const reduced = useSafeReducedMotion();

  if (reduced) {
    return <span className={`block ${className}`}>{children}</span>;
  }

  return (
    <span className={`block overflow-hidden ${className}`}>
      <motion.span
        className="block"
        initial={{ y: "105%", opacity: 0.01 }}
        animate={active ? { y: "0%", opacity: 1 } : { y: "105%", opacity: 0.01 }}
        transition={{ duration: 0.72, delay, ease: EASE_STUDIO }}
      >
        {children}
      </motion.span>
    </span>
  );
}

interface SectionRevealProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}

/**
 * Restrained GPU-only opacity + transform scroll reveal.
 */
export function SectionReveal({
  children,
  delay = 0,
  className = "",
}: SectionRevealProps) {
  const reduced = useSafeReducedMotion();

  if (reduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.58, delay, ease: EASE_STUDIO }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface MagneticProps {
  children: React.ReactNode;
  strength?: number;
  className?: string;
}

/**
 * Subtle magnetic pointer attraction for primary actions (mouse only, capped travel).
 */
export function Magnetic({
  children,
  strength = 0.2,
  className = "",
}: MagneticProps) {
  const reduced = useSafeReducedMotion();
  const ref = useRef<HTMLDivElement>(null);

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, { stiffness: 260, damping: 20, mass: 0.4 });
  const y = useSpring(rawY, { stiffness: 260, damping: 20, mass: 0.4 });

  const handleMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (reduced || event.pointerType !== "mouse" || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const dx = event.clientX - (rect.left + rect.width / 2);
    const dy = event.clientY - (rect.top + rect.height / 2);
    rawX.set(Math.max(-6, Math.min(6, dx * strength)));
    rawY.set(Math.max(-6, Math.min(6, dy * strength)));
  };

  const handleLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      style={reduced ? undefined : { x, y }}
      className={`inline-flex ${className}`}
    >
      {children}
    </motion.div>
  );
}
