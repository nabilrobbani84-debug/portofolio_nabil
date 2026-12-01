"use client";

import { motion, useScroll, useTransform, useReducedMotion, type MotionValue } from "framer-motion";
import React, { useSyncExternalStore } from "react";

const emptySubscribe = () => () => {};

/**
 * Hydration-safe version of useReducedMotion.
 */
export const useSafeReducedMotion = (): boolean => {
  const reduce = useReducedMotion();
  const mounted = useSyncExternalStore(emptySubscribe, () => true, () => false);
  return mounted && Boolean(reduce);
};

interface ScrollRevealProps {
  children: React.ReactNode;
  width?: "fit-content" | "100%";
  className?: string;
  delay?: number;
}

export const ScrollReveal = ({
  children,
  width = "fit-content",
  className = "",
  delay = 0,
}: ScrollRevealProps) => {
  const reduced = useSafeReducedMotion();

  if (reduced) {
    return (
      <div style={{ width }} className={className}>
        {children}
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1], delay }}
      style={{ width }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

export const ParallaxBlob = ({
  className = "",
  offset = 80,
  x = 0,
}: {
  className?: string;
  offset?: number;
  x?: number;
}) => {
  const reduce = useSafeReducedMotion();
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 1], [0, -offset]);
  const xShift = useTransform(scrollYProgress, [0, 1], [0, x]);

  return (
    <motion.div
      aria-hidden="true"
      style={reduce ? undefined : { y, x: xShift }}
      className={className}
    />
  );
};

export const useSectionParallax = (
  ref: React.RefObject<HTMLElement | null>,
  from = 40,
  to = -40
): MotionValue<number> => {
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  return useTransform(scrollYProgress, [0, 1], [from, to]);
};
