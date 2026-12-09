"use client";

/**
 * Unified scroll animation re-export entry point.
 * All scroll reveal primitives, motion tokens, and hydration-safe hooks live in
 * `./motion/MotionPrimitives` to keep one consistent standard across the site.
 */
export {
  useSafeReducedMotion,
  useIsCompactViewport,
  useSafeInView,
  useSectionParallax,
  FadeUpReveal as ScrollReveal,
  FadeUpReveal,
  MaskReveal,
  ClipReveal,
  ScaleReveal,
  DirectionalReveal,
  StaggerContainer,
  StaggerItem,
  DividerReveal,
  ParallaxElement,
  ScrollProgress,
} from "./motion/MotionPrimitives";
