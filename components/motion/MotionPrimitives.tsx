"use client";

import React, {
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import {
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
  type Variants,
} from "framer-motion";
import { useIntro } from "../IntroProvider";

/* ───────────────────────────────────────────────────────────────────────────
   1. EDITORIAL MOTION TOKENS & TIMING PRESETS
   ─────────────────────────────────────────────────────────────────────────── */

export const EASE_STUDIO = [0.22, 1, 0.36, 1] as const;
export const EASE_MASK = [0.16, 1, 0.3, 1] as const;
export const EASE_CURTAIN = [0.76, 0, 0.24, 1] as const;
export const EASE_SMOOTH = [0.25, 0.1, 0.25, 1] as const;

export const SPRING_APPLE = {
  type: "spring" as const,
  stiffness: 420,
  damping: 34,
  mass: 0.8,
};

export const SPRING_SHEET = {
  type: "spring" as const,
  stiffness: 360,
  damping: 36,
  mass: 0.85,
};

export const SPRING_SNAPPY = {
  type: "spring" as const,
  stiffness: 500,
  damping: 36,
  mass: 0.7,
};

export const MOTION_DURATION = {
  fast: 0.5,
  standard: 0.66,
  slow: 0.8,
  mask: 0.84,
  clip: 0.88,
  rule: 0.86,
} as const;

export const MOTION_STAGGER = {
  tight: 0.045,
  normal: 0.09,
  relaxed: 0.13,
} as const;

export const SCROLL_SPRING = {
  stiffness: 140,
  damping: 30,
  mass: 0.3,
} as const;

export const PARALLAX_SPRING = {
  stiffness: 95,
  damping: 26,
  mass: 0.4,
} as const;

export type ViewportPreset = "default" | "tall" | "immediate";
export type RevealDirection = "up" | "down" | "left" | "right";
export type StaggerSpeed = keyof typeof MOTION_STAGGER;

/* ───────────────────────────────────────────────────────────────────────────
   2. HYDRATION-SAFE ENVIRONMENT & VIEWPORT HOOKS
   ─────────────────────────────────────────────────────────────────────────── */

const emptySubscribe = () => () => {};

/**
 * Hydration-safe version of Framer Motion's useReducedMotion.
 * Always returns false on SSR and first client render, then reflects the
 * user's OS prefers-reduced-motion preference without hydration mismatches.
 */
export function useSafeReducedMotion(): boolean {
  const reduce = useReducedMotion();
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
  return mounted && Boolean(reduce);
}

const COMPACT_MEDIA_QUERY = "(max-width: 767px), (pointer: coarse)";

function subscribeCompactViewport(callback: () => void) {
  if (typeof window === "undefined" || !window.matchMedia) return () => {};
  const mql = window.matchMedia(COMPACT_MEDIA_QUERY);
  if (mql.addEventListener) {
    mql.addEventListener("change", callback);
    return () => mql.removeEventListener("change", callback);
  }
  mql.addListener(callback);
  return () => mql.removeListener(callback);
}

function getCompactViewportSnapshot(): boolean {
  if (typeof window === "undefined" || !window.matchMedia) return false;
  return window.matchMedia(COMPACT_MEDIA_QUERY).matches;
}

/**
 * Hydration-safe check for compact/mobile/coarse-pointer viewports so heavy
 * parallax and horizontal travel automatically simplify on mobile devices.
 */
export function useIsCompactViewport(): boolean {
  return useSyncExternalStore(
    subscribeCompactViewport,
    getCompactViewportSnapshot,
    () => false
  );
}

/**
 * Reliable scroll-reveal visibility hook with built-in fallbacks:
 * - Respects prefers-reduced-motion immediately
 * - Falls back gracefully if IntersectionObserver is unavailable
 * - Guarantees elements already inside or scrolled above the viewport reveal
 *   even on fast flings or hash anchor jumps (never stuck at opacity: 0)
 */
export function useSafeInView(
  ref: React.RefObject<Element | null>,
  preset: ViewportPreset = "default"
): boolean {
  const { introDone } = useIntro();
  const reduced = useSafeReducedMotion();
  const compact = useIsCompactViewport();

  const margin =
    preset === "immediate"
      ? "0px 0px 0px 0px"
      : preset === "tall"
      ? compact
        ? "0px 0px -12px 0px"
        : "0px 0px -28px 0px"
      : compact
      ? "0px 0px -24px 0px"
      : "0px 0px -56px 0px";

  const amount =
    preset === "default" ? (compact ? 0.08 : 0.14) : ("some" as const);

  const inView = useInView(ref, {
    once: true,
    amount,
    margin,
  });

  const [fallbackRevealed, setFallbackRevealed] = useState(false);

  useEffect(() => {
    if (reduced || !introDone || inView || fallbackRevealed) return;

    if (typeof window === "undefined" || typeof IntersectionObserver === "undefined") {
      const id = window.requestAnimationFrame(() => setFallbackRevealed(true));
      return () => window.cancelAnimationFrame(id);
    }

    const checkPosition = () => {
      const el = ref.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      // Reveal if element is already visible in viewport or scrolled past above it
      if (rect.top <= window.innerHeight * 0.96) {
        setFallbackRevealed(true);
      }
    };

    const rafId = window.requestAnimationFrame(checkPosition);
    window.addEventListener("hashchange", checkPosition);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("hashchange", checkPosition);
    };
  }, [reduced, introDone, inView, fallbackRevealed, ref]);

  return reduced || (introDone && (inView || fallbackRevealed));
}

/* ───────────────────────────────────────────────────────────────────────────
   3. REUSABLE SCROLL REVEAL PRIMITIVES
   ─────────────────────────────────────────────────────────────────────────── */

interface FadeUpRevealProps {
  children: React.ReactNode;
  delay?: number;
  distance?: number;
  duration?: number;
  viewport?: ViewportPreset;
  className?: string;
}

/**
 * Foundation vertical fade reveal. Smooth opacity + restrained vertical glide
 * with natural studio easing and mobile-scaled travel.
 */
export function FadeUpReveal({
  children,
  delay = 0,
  distance = 22,
  duration = MOTION_DURATION.standard,
  viewport = "default",
  className = "",
}: FadeUpRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useSafeReducedMotion();
  const compact = useIsCompactViewport();
  const visible = useSafeInView(ref, viewport);

  if (reduced) {
    return <div className={className}>{children}</div>;
  }

  const effectiveDistance = compact ? Math.min(distance, 14) : distance;
  const effectiveDuration = compact ? duration * 0.85 : duration;
  const effectiveDelay = compact ? Math.min(delay, 0.14) : delay;

  return (
    <motion.div
      ref={ref}
      data-scroll-reveal=""
      initial={{ opacity: 0, y: effectiveDistance }}
      animate={visible ? { opacity: 1, y: 0 } : { opacity: 0, y: effectiveDistance }}
      transition={{
        duration: effectiveDuration,
        delay: effectiveDelay,
        ease: EASE_STUDIO,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * Backward-compatible alias for FadeUpReveal.
 */
export const SectionReveal = FadeUpReveal;

interface MaskRevealProps {
  children: React.ReactNode;
  delay?: number;
  duration?: number;
  /** "inView" triggers on scroll; "manual" uses the `active` prop (e.g. Hero after preloader) */
  trigger?: "inView" | "manual";
  active?: boolean;
  viewport?: ViewportPreset;
  as?: "div" | "span";
  className?: string;
  innerClassName?: string;
}

/**
 * Editorial masked typography reveal.
 * Uses an overflow-hidden mask with generous descender bleed so italic serif
 * swashes and descenders are never clipped.
 */
export function MaskReveal({
  children,
  delay = 0,
  duration = MOTION_DURATION.mask,
  trigger = "inView",
  active = true,
  viewport = "default",
  as = "div",
  className = "",
  innerClassName = "",
}: MaskRevealProps) {
  const ref = useRef<HTMLElement | null>(null);
  const setRef = (node: HTMLElement | null) => {
    ref.current = node;
  };
  const reduced = useSafeReducedMotion();
  const compact = useIsCompactViewport();
  const inView = useSafeInView(ref, viewport);

  const isVisible = trigger === "manual" ? active : inView;
  const effectiveDuration = compact ? duration * 0.82 : duration;
  const effectiveDelay = compact ? Math.min(delay, 0.14) : delay;

  if (reduced) {
    return as === "span" ? (
      <span className={`block ${className}`}>{children}</span>
    ) : (
      <div className={className}>{children}</div>
    );
  }

  if (as === "span") {
    return (
      <span
        ref={setRef}
        className={`block overflow-hidden py-1.5 -my-1.5 ${className}`}
      >
        <motion.span
          data-scroll-reveal=""
          className={`block ${innerClassName}`}
          initial={{ y: "104%", opacity: 0.01 }}
          animate={
            isVisible
              ? { y: "0%", opacity: 1 }
              : { y: "104%", opacity: 0.01 }
          }
          transition={{
            duration: effectiveDuration,
            delay: effectiveDelay,
            ease: EASE_MASK,
          }}
        >
          {children}
        </motion.span>
      </span>
    );
  }

  return (
    <div
      ref={setRef}
      className={`overflow-hidden py-1.5 -my-1.5 ${className}`}
    >
      <motion.div
        data-scroll-reveal=""
        className={innerClassName}
        initial={{ y: "104%", opacity: 0.01 }}
        animate={
          isVisible ? { y: "0%", opacity: 1 } : { y: "104%", opacity: 0.01 }
        }
        transition={{
          duration: effectiveDuration,
          delay: effectiveDelay,
          ease: EASE_MASK,
        }}
      >
        {children}
      </motion.div>
    </div>
  );
}

interface RevealLineProps {
  children: React.ReactNode;
  delay?: number;
  active?: boolean;
  className?: string;
}

/**
 * Editorial masked baseline typography line reveal (used by Hero intro sequence).
 */
export function RevealLine({
  children,
  delay = 0,
  active = true,
  className = "",
}: RevealLineProps) {
  return (
    <MaskReveal
      as="span"
      trigger="manual"
      active={active}
      delay={delay}
      duration={0.76}
      className={className}
    >
      {children}
    </MaskReveal>
  );
}

interface ClipRevealProps {
  children: React.ReactNode;
  direction?: "up" | "down" | "left" | "right" | "inset";
  delay?: number;
  duration?: number;
  scaleFrom?: number;
  viewport?: ViewportPreset;
  className?: string;
}

const CLIP_INITIAL: Record<NonNullable<ClipRevealProps["direction"]>, string> = {
  up: "inset(14% 0% 0% 0%)",
  down: "inset(0% 0% 14% 0%)",
  left: "inset(0% 14% 0% 0%)",
  right: "inset(0% 0% 0% 14%)",
  inset: "inset(6% 6% 6% 6%)",
};

/**
 * Refined photographic clip-path unveil with subtle inner scale settle.
 * Ideal for portraits, featured project previews, and key editorial visuals.
 */
export function ClipReveal({
  children,
  direction = "up",
  delay = 0,
  duration = MOTION_DURATION.clip,
  scaleFrom = 1.06,
  viewport = "tall",
  className = "",
}: ClipRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useSafeReducedMotion();
  const compact = useIsCompactViewport();
  const visible = useSafeInView(ref, viewport);

  if (reduced) {
    return <div className={className}>{children}</div>;
  }

  const startClip = compact ? "inset(8% 0% 0% 0%)" : CLIP_INITIAL[direction];
  const effectiveDuration = compact ? duration * 0.78 : duration;
  const startScale = compact ? 1.03 : scaleFrom;

  return (
    <motion.div
      ref={ref}
      data-scroll-reveal=""
      initial={{ clipPath: startClip, opacity: 0.01 }}
      animate={
        visible
          ? { clipPath: "inset(0% 0% 0% 0%)", opacity: 1 }
          : { clipPath: startClip, opacity: 0.01 }
      }
      transition={{
        duration: effectiveDuration,
        delay: compact ? Math.min(delay, 0.1) : delay,
        ease: EASE_MASK,
      }}
      className={`overflow-hidden ${className}`}
    >
      <motion.div
        className="relative h-full w-full"
        initial={{ scale: startScale }}
        animate={visible ? { scale: 1 } : { scale: startScale }}
        transition={{
          duration: effectiveDuration * 1.12,
          delay: compact ? Math.min(delay, 0.1) : delay,
          ease: EASE_STUDIO,
        }}
      >
        {children}
      </motion.div>
    </motion.div>
  );
}

interface ScaleRevealProps {
  children: React.ReactNode;
  delay?: number;
  scaleFrom?: number;
  yOffset?: number;
  duration?: number;
  viewport?: ViewportPreset;
  className?: string;
}

/**
 * Restrained scale-and-opacity reveal (0.965 -> 1) for visual containers,
 * portrait frames, and featured cards. Never zooms excessively.
 */
export function ScaleReveal({
  children,
  delay = 0,
  scaleFrom = 0.965,
  yOffset = 16,
  duration = MOTION_DURATION.standard,
  viewport = "tall",
  className = "",
}: ScaleRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useSafeReducedMotion();
  const compact = useIsCompactViewport();
  const visible = useSafeInView(ref, viewport);

  if (reduced) {
    return <div className={className}>{children}</div>;
  }

  const effectiveY = compact ? Math.min(yOffset, 10) : yOffset;
  const effectiveScale = compact ? Math.max(scaleFrom, 0.98) : scaleFrom;
  const effectiveDuration = compact ? duration * 0.85 : duration;

  return (
    <motion.div
      ref={ref}
      data-scroll-reveal=""
      initial={{ opacity: 0, scale: effectiveScale, y: effectiveY }}
      animate={
        visible
          ? { opacity: 1, scale: 1, y: 0 }
          : { opacity: 0, scale: effectiveScale, y: effectiveY }
      }
      transition={{
        duration: effectiveDuration,
        delay: compact ? Math.min(delay, 0.12) : delay,
        ease: EASE_STUDIO,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface DirectionalRevealProps {
  children: React.ReactNode;
  direction?: RevealDirection;
  distance?: number;
  delay?: number;
  duration?: number;
  viewport?: ViewportPreset;
  /** When true, animates immediately on mount instead of waiting for viewport */
  immediate?: boolean;
  className?: string;
}

/**
 * Purposeful directional entrance.
 * Automatically simplifies horizontal offsets to gentle vertical glides on
 * compact mobile screens to eliminate any risk of horizontal overflow.
 */
export function DirectionalReveal({
  children,
  direction = "up",
  distance = 24,
  delay = 0,
  duration = MOTION_DURATION.standard,
  viewport = "default",
  immediate = false,
  className = "",
}: DirectionalRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useSafeReducedMotion();
  const compact = useIsCompactViewport();
  const inView = useSafeInView(ref, viewport);
  const visible = immediate || inView;

  if (reduced) {
    return <div className={className}>{children}</div>;
  }

  const effectiveDist = compact ? Math.min(distance, 14) : distance;
  const resolvedDir: RevealDirection =
    compact && (direction === "left" || direction === "right")
      ? "up"
      : direction;

  const offset =
    resolvedDir === "left"
      ? { x: -effectiveDist, y: 0 }
      : resolvedDir === "right"
      ? { x: effectiveDist, y: 0 }
      : resolvedDir === "down"
      ? { x: 0, y: -effectiveDist }
      : { x: 0, y: effectiveDist };

  return (
    <motion.div
      ref={ref}
      data-scroll-reveal=""
      initial={{ opacity: 0, ...offset }}
      animate={visible ? { opacity: 1, x: 0, y: 0 } : { opacity: 0, ...offset }}
      transition={{
        duration: compact ? duration * 0.84 : duration,
        delay: compact ? Math.min(delay, 0.12) : delay,
        ease: EASE_STUDIO,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface StaggerContainerProps {
  children: React.ReactNode;
  speed?: StaggerSpeed;
  delayChildren?: number;
  viewport?: ViewportPreset;
  /** When true, animates immediately on mount instead of waiting for viewport (useful for filter switches) */
  immediate?: boolean;
  as?: "div" | "ul" | "ol";
  className?: string;
}

/**
 * Orchestrates sequential entrance for child `StaggerItem` nodes.
 */
export function StaggerContainer({
  children,
  speed = "normal",
  delayChildren = 0.04,
  viewport = "default",
  immediate = false,
  as = "div",
  className = "",
}: StaggerContainerProps) {
  const ref = useRef<HTMLElement | null>(null);
  const setRef = (node: HTMLElement | null) => {
    ref.current = node;
  };
  const reduced = useSafeReducedMotion();
  const compact = useIsCompactViewport();
  const inView = useSafeInView(ref, viewport);

  const visible = immediate || inView;
  const staggerDelay = compact
    ? MOTION_STAGGER[speed] * 0.65
    : MOTION_STAGGER[speed];

  const containerVariants: Variants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: staggerDelay,
        delayChildren: compact ? Math.min(delayChildren, 0.04) : delayChildren,
      },
    },
  };

  if (reduced) {
    if (as === "ul") return <ul className={className}>{children}</ul>;
    if (as === "ol") return <ol className={className}>{children}</ol>;
    return <div className={className}>{children}</div>;
  }

  const commonProps = {
    variants: containerVariants,
    initial: "hidden" as const,
    animate: visible ? ("visible" as const) : ("hidden" as const),
    className,
  };

  if (as === "ul") {
    return (
      <motion.ul ref={setRef} {...commonProps}>
        {children}
      </motion.ul>
    );
  }

  if (as === "ol") {
    return (
      <motion.ol ref={setRef} {...commonProps}>
        {children}
      </motion.ol>
    );
  }

  return (
    <motion.div ref={setRef} {...commonProps}>
      {children}
    </motion.div>
  );
}

interface StaggerItemProps {
  children: React.ReactNode;
  variant?: "fadeUp" | "scale" | "left" | "right" | "fade";
  as?: "div" | "li";
  className?: string;
}

/**
 * Child unit of `StaggerContainer`.
 */
export function StaggerItem({
  children,
  variant = "fadeUp",
  as = "div",
  className = "",
}: StaggerItemProps) {
  const reduced = useSafeReducedMotion();
  const compact = useIsCompactViewport();

  if (reduced) {
    return as === "li" ? (
      <li className={className}>{children}</li>
    ) : (
      <div className={className}>{children}</div>
    );
  }

  const travel = compact ? 12 : 18;
  const effectiveVariant =
    compact && (variant === "left" || variant === "right") ? "fadeUp" : variant;

  const hiddenState =
    effectiveVariant === "scale"
      ? { opacity: 0, scale: 0.965, y: compact ? 10 : 14 }
      : effectiveVariant === "left"
      ? { opacity: 0, x: -travel, y: 0 }
      : effectiveVariant === "right"
      ? { opacity: 0, x: travel, y: 0 }
      : effectiveVariant === "fade"
      ? { opacity: 0 }
      : { opacity: 0, y: travel };

  const itemVariants: Variants = {
    hidden: hiddenState,
    visible: {
      opacity: 1,
      x: 0,
      y: 0,
      scale: 1,
      transition: {
        duration: compact ? 0.48 : 0.58,
        ease: EASE_STUDIO,
      },
    },
  };

  if (as === "li") {
    return (
      <motion.li
        data-scroll-reveal=""
        variants={itemVariants}
        className={className}
      >
        {children}
      </motion.li>
    );
  }

  return (
    <motion.div
      data-scroll-reveal=""
      variants={itemVariants}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface DividerRevealProps {
  delay?: number;
  viewport?: ViewportPreset;
  className?: string;
}

/**
 * Architectural horizontal hairline rule that draws from left to right on scroll.
 */
export function DividerReveal({
  delay = 0,
  viewport = "default",
  className = "",
}: DividerRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useSafeReducedMotion();
  const visible = useSafeInView(ref, viewport);

  if (reduced) {
    return (
      <div
        aria-hidden="true"
        className={`h-px w-full bg-[var(--border)] ${className}`}
      />
    );
  }

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={`h-px w-full overflow-hidden ${className}`}
    >
      <motion.div
        data-scroll-reveal=""
        className="h-full w-full origin-left bg-[var(--border)]"
        initial={{ scaleX: 0 }}
        animate={visible ? { scaleX: 1 } : { scaleX: 0 }}
        transition={{
          duration: MOTION_DURATION.rule,
          delay,
          ease: EASE_CURTAIN,
        }}
      />
    </div>
  );
}

/* ───────────────────────────────────────────────────────────────────────────
   4. SCROLL-LINKED MOTION PRIMITIVES (PARALLAX & PROGRESS)
   ─────────────────────────────────────────────────────────────────────────── */

interface ParallaxElementProps {
  children: React.ReactNode;
  /** Vertical pixel shift range: moves from -distance to +distance across scroll travel */
  distance?: number;
  /** Optional explicit [fromY, toY] pixel range (e.g. [0, -20] for object-top portraits) */
  range?: readonly [number, number];
  className?: string;
}

/**
 * Subtle GPU-composited scroll parallax.
 * Automatically disabled on prefers-reduced-motion and compact/touch viewports.
 */
export function ParallaxElement({
  children,
  distance = 20,
  range,
  className = "",
}: ParallaxElementProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useSafeReducedMotion();
  const compact = useIsCompactViewport();
  const disabled = reduced || compact;

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const fromY = range ? range[0] : -distance;
  const toY = range ? range[1] : distance;
  const rawY = useTransform(scrollYProgress, [0, 1], [fromY, toY]);
  const smoothY = useSpring(rawY, PARALLAX_SPRING);

  return (
    <div ref={ref} className={className}>
      <motion.div
        className="relative h-full w-full"
        style={disabled ? undefined : { y: smoothY }}
      >
        {children}
      </motion.div>
    </div>
  );
}

interface ScrollProgressProps {
  className?: string;
}

/**
 * True document scroll progress hairline driven by Framer Motion useScroll
 * and GPU scaleX transform.
 */
export function ScrollProgress({ className = "" }: ScrollProgressProps) {
  const reduced = useSafeReducedMotion();
  const { scrollYProgress } = useScroll();
  const smoothScaleX = useSpring(scrollYProgress, SCROLL_SPRING);
  const opacity = useTransform(scrollYProgress, [0, 0.015, 0.04], [0, 0.5, 1]);

  return (
    <motion.div
      aria-hidden="true"
      className={`pointer-events-none h-[2px] w-full origin-left bg-[var(--accent)] ${className}`}
      style={{
        scaleX: reduced ? scrollYProgress : smoothScaleX,
        opacity: reduced ? 1 : opacity,
      }}
    />
  );
}

/**
 * Scroll parallax helper hook for custom section-level motion choreography.
 */
export function useSectionParallax(
  ref: React.RefObject<HTMLElement | null>,
  from = 24,
  to = -24
): MotionValue<number> {
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const raw = useTransform(scrollYProgress, [0, 1], [from, to]);
  return useSpring(raw, PARALLAX_SPRING);
}

/* ───────────────────────────────────────────────────────────────────────────
   5. MICRO-INTERACTION PRIMITIVES
   ─────────────────────────────────────────────────────────────────────────── */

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
