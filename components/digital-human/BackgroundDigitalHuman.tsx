"use client";

import React, { useEffect, useRef } from "react";
import { useSafeReducedMotion } from "../ScrollAnimation";

const TOTAL_FRAMES = 48;
const FRAME_W = 450;
const FRAME_H = 800;

/* Section ids (document order) that drive deep cinematic parallax keyframes. */
const DEEP_SECTIONS = ["skills", "experience", "projects", "certifications", "contact"] as const;

/* ── Spring tuning ──────────────────────────────────────────────────────────
   Angular frequency ω (rad/s) of each critically-damped spring. Higher ω =
   snappier / less lag. These give a cinematic ~0.3s settle with real inertia. */
const OMEGA_SCROLL = 11;
const OMEGA_FRAME = 8.5;
const OMEGA_TILT = 9;
const OMEGA_GLOW = 6;
const DT_MAX = 0.05; // clamp Δt (tab stalls / background throttling)
const EPS = 0.08;

type Pose = {
  x: number; // viewport-space center X (px)
  y: number; // viewport-space center Y (px)
  scale: number;
  opacity: number;
  yaw: number; // extra Y rotation (deg)
  frameT: number; // 0..1 → frame index
};

type Layout = {
  vw: number;
  vh: number;
  isMobile: boolean;
  isTablet: boolean;
  centerX: number;
  centerY: number;
  baseScale: number;
  expandedScale: number;
  bgOpacity: number;
  maxLag: number;
  kScroll: number[]; // monotonic keyframe scroll positions (document space)
  kPose: Pose[]; // matching poses
};

const clamp = (v: number, lo: number, hi: number) => (v < lo ? lo : v > hi ? hi : v);
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const smoothstep = (t: number) => {
  const c = clamp(t, 0, 1);
  return c * c * (3 - 2 * c);
};

/* Exact closed-form critically-damped spring step: frame-rate independent,
   no overshoot, preserves momentum and decelerates smoothly. */
function springStep(p: number, v: number, target: number, omega: number, dt: number): [number, number] {
  const c0 = p - target;
  const c1 = v + omega * c0;
  const e = Math.exp(-omega * dt);
  const np = target + (c0 + c1 * dt) * e;
  const nv = (c1 - omega * (c0 + c1 * dt)) * e;
  return [np, nv];
}

export function BackgroundDigitalHuman() {
  const reduce = useSafeReducedMotion();

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);

  const imagesRef = useRef<HTMLImageElement[]>([]);
  const loadedRef = useRef<boolean[]>(new Array(TOTAL_FRAMES).fill(false));
  const lastDrawnFrameRef = useRef(-1);

  const wakeRef = useRef<(() => void) | null>(null);
  const reduceRef = useRef(reduce);
  reduceRef.current = reduce;

  /* A media-query change can happen while the rAF loop is sleeping. Wake it so
     reduced-motion takes effect immediately without waiting for a scroll. */
  useEffect(() => {
    wakeRef.current?.();
  }, [reduce]);

  const layoutRef = useRef<Layout | null>(null);

  /* All motion state lives in refs — never triggers React re-renders. */
  const stateRef = useRef({
    targetScrollY: 0,
    pScroll: 0,
    vScroll: 0,
    pointerX: 0,
    pointerY: 0,
    pointerActive: false,
    lastPointerTs: 0,
    tiltX: 0,
    vTiltX: 0,
    tiltY: 0,
    vTiltY: 0,
    glowX: 0,
    vGlowX: 0,
    glowY: 0,
    vGlowY: 0,
    pFrameT: 0,
    vFrameT: 0,
    lastTime: 0,
    running: false,
    rafId: 0,
  });

  /* ── Preload frames (coarse → fine so key poses appear first) ── */
  useEffect(() => {
    let active = true;
    const imgs: HTMLImageElement[] = new Array(TOTAL_FRAMES);
    const order: number[] = [];
    const seen = new Set<number>();
    const push = (i: number) => {
      if (i >= 0 && i < TOTAL_FRAMES && !seen.has(i)) {
        seen.add(i);
        order.push(i);
      }
    };
    push(0);
    push(TOTAL_FRAMES - 1);
    push(Math.floor((TOTAL_FRAMES - 1) / 2));
    for (const step of [8, 4, 2, 1]) for (let i = 0; i < TOTAL_FRAMES; i += step) push(i);

    const drawInitial = () => {
      const canvas = canvasRef.current;
      const img = imgs[0];
      if (!canvas || !img) return;
      const ctx = canvas.getContext("2d");
      if (ctx && lastDrawnFrameRef.current === -1) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        canvas.dataset.frame = "0";
        lastDrawnFrameRef.current = 0;
      }
    };

    for (const i of order) {
      const img = new Image();
      img.decoding = "async";
      const pad = String(i).padStart(2, "0");
      img.onload = () => {
        if (!active) return;
        loadedRef.current[i] = true;
        if (i === 0) drawInitial();
        // If the animation settled before this target frame decoded, wake once
        // to replace its nearest-loaded fallback without a later scroll event.
        wakeRef.current?.();
      };
      img.src = `/digitalhuman/frames/frame_${pad}.webp`;
      imgs[i] = img;
    }
    imagesRef.current = imgs;

    return () => {
      active = false;
      for (const img of imgs) {
        if (img) img.onload = null;
      }
    };
  }, []);

  /* ── High-DPI canvas backing store (fixed design size, scaled via transform) ── */
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(FRAME_W * dpr);
    canvas.height = Math.round(FRAME_H * dpr);
    const ctx = canvas.getContext("2d");
    if (ctx) {
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = "high";
      const first = imagesRef.current[0];
      if (first && first.complete && first.naturalWidth > 0) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(first, 0, 0, canvas.width, canvas.height);
        lastDrawnFrameRef.current = 0;
      }
    }
  }, []);

  /* ── Layout measurement + motion loop + listeners ── */
  useEffect(() => {
    const st = stateRef.current;

    const measure = () => {
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const scrollY = window.scrollY || window.pageYOffset || 0;
      const isMobile = vw < 768;
      const isTablet = vw >= 768 && vw < 1024;

      const centerX = vw * 0.5;
      const centerY = vh * (isMobile ? 0.46 : 0.49);

      let baseScale = 0.95;
      let expandedScale = 1.42;
      if (isMobile) {
        baseScale = Math.min(0.58, (vw * 0.75) / FRAME_W);
        expandedScale = Math.min(0.88, (vw * 1.05) / FRAME_W);
      } else if (isTablet) {
        baseScale = 0.74;
        expandedScale = 1.15;
      }
      const bgOpacity = isMobile ? 0.14 : isTablet ? 0.22 : 0.28;
      const maxLag = isMobile ? 6 : 14;

      /* The anchor is sampled in document space, then retained as the viewport
         starting point at scroll 0. From there the character follows a purely
         cinematic, monotonic route to center rather than first scrolling past
         it and reversing direction. */
      let anchorX = vw * (isMobile ? 0.5 : isTablet ? 0.5 : 0.72);
      let anchorStartY = vh * (isMobile ? 0.5 : 0.48);
      const anchor = document.getElementById("hero-character-anchor");
      if (anchor) {
        const r = anchor.getBoundingClientRect();
        if (r.width > 0 && r.height > 0) {
          anchorX = r.left + r.width / 2;
          anchorStartY = r.top + scrollY + r.height / 2;
        }
      }

      const docTop = (id: string): number | null => {
        const el = document.getElementById(id);
        if (!el) return null;
        return el.getBoundingClientRect().top + scrollY;
      };

      const aboutTop = docTop("about");
      const kEnd = Math.max(vh * 0.55, aboutTop != null ? aboutTop - vh * 0.35 : vh * 0.8);

      const kScroll: number[] = [0, kEnd];
      const kPose: Pose[] = [
        { x: anchorX, y: anchorStartY, scale: baseScale, opacity: 1, yaw: 0, frameT: 0 },
        { x: centerX, y: centerY, scale: expandedScale, opacity: bgOpacity, yaw: 0, frameT: 1 },
      ];

      const deepSpec: Record<(typeof DEEP_SECTIONS)[number], Omit<Pose, "x" | "frameT">> = {
        skills: { y: centerY - vh * 0.02, scale: expandedScale, opacity: bgOpacity * 0.95, yaw: 1.0 },
        experience: { y: centerY + vh * 0.02, scale: expandedScale * 0.985, opacity: bgOpacity * 0.9, yaw: -1.0 },
        projects: { y: centerY, scale: expandedScale, opacity: bgOpacity * 0.8, yaw: 0.6 },
        certifications: { y: centerY - vh * 0.015, scale: expandedScale * 0.99, opacity: bgOpacity * 0.62, yaw: -0.5 },
        contact: { y: centerY, scale: expandedScale * 0.965, opacity: bgOpacity * 0.5, yaw: 0 },
      };

      for (const id of DEEP_SECTIONS) {
        const top = docTop(id);
        if (top == null) continue;
        const minPos = kScroll[kScroll.length - 1] + vh * 0.25;
        const pos = Math.max(top - vh * (id === "contact" ? 0.2 : 0.4), minPos);
        const s = deepSpec[id];
        kScroll.push(pos);
        kPose.push({ x: centerX, y: s.y, scale: s.scale, opacity: s.opacity, yaw: s.yaw, frameT: 1 });
      }

      layoutRef.current = {
        vw, vh, isMobile, isTablet, centerX, centerY,
        baseScale, expandedScale, bgOpacity, maxLag, kScroll, kPose,
      };
    };

    const poseAt = (scroll: number, out: Pose) => {
      const L = layoutRef.current;
      if (!L) return;
      const ks = L.kScroll;
      const kp = L.kPose;
      const n = ks.length;
      if (scroll <= ks[0]) {
        Object.assign(out, kp[0]);
        return;
      }
      if (scroll >= ks[n - 1]) {
        Object.assign(out, kp[n - 1]);
        return;
      }
      let i = 0;
      while (i < n - 1 && scroll > ks[i + 1]) i++;
      const a = kp[i];
      const b = kp[i + 1];
      const span = ks[i + 1] - ks[i];
      const t = span > 0 ? smoothstep((scroll - ks[i]) / span) : 0;
      out.x = lerp(a.x, b.x, t);
      out.y = lerp(a.y, b.y, t);
      out.scale = lerp(a.scale, b.scale, t);
      out.opacity = lerp(a.opacity, b.opacity, t);
      out.yaw = lerp(a.yaw, b.yaw, t);
      out.frameT = lerp(a.frameT, b.frameT, t);
    };

    const nearestLoaded = (idx: number): number => {
      if (loadedRef.current[idx]) return idx;
      for (let d = 1; d < TOTAL_FRAMES; d++) {
        if (idx - d >= 0 && loadedRef.current[idx - d]) return idx - d;
        if (idx + d < TOTAL_FRAMES && loadedRef.current[idx + d]) return idx + d;
      }
      return -1;
    };

    /* Crisp nearest frame (no cross-fade → sharp face/glasses, zero ghosting).
       Smoothness comes from the inertial scroll pacing the index. */
    const drawFrame = (frameT: number) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const wanted = clamp(Math.round(frameT * (TOTAL_FRAMES - 1)), 0, TOTAL_FRAMES - 1);
      const idx = nearestLoaded(wanted);
      if (idx < 0 || idx === lastDrawnFrameRef.current) return;
      const img = imagesRef.current[idx];
      if (!img || !img.complete || img.naturalWidth === 0) return;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      canvas.dataset.frame = String(idx);
      lastDrawnFrameRef.current = idx;
    };

    const pose: Pose = { x: 0, y: 0, scale: 1, opacity: 1, yaw: 0, frameT: 0 };

    /* Initialize springs to current scroll so a mid-page reload shows the
       correct pose immediately (no fly-in). */
    measure();
    st.targetScrollY = window.scrollY || 0;
    st.pScroll = st.targetScrollY;
    st.vScroll = 0;
    poseAt(st.pScroll, pose);
    st.glowX = pose.x;
    st.glowY = pose.y;
    st.pFrameT = pose.frameT;
    st.vFrameT = 0;

    const apply = (time: number) => {
      if (document.hidden) {
        st.running = false;
        return;
      }
      const L = layoutRef.current;
      if (!L) {
        st.rafId = requestAnimationFrame(apply);
        return;
      }
      const r = reduceRef.current;

      let dt = (time - st.lastTime) / 1000;
      st.lastTime = time;
      if (!isFinite(dt) || dt <= 0) dt = 1 / 60;
      dt = Math.min(dt, DT_MAX);

      // 1 ── Smooth the scroll input (inertia + smooth deceleration).
      if (r) {
        st.pScroll = st.targetScrollY;
        st.vScroll = 0;
      } else {
        [st.pScroll, st.vScroll] = springStep(st.pScroll, st.vScroll, st.targetScrollY, OMEGA_SCROLL, dt);
      }

      // 2 ── Resolve the pose from one smoothed, coherent scroll timeline.
      poseAt(st.pScroll, pose);
      const viewportY = pose.y;

      // 3 ── Velocity-driven secondary motion (trailing lag + micro pitch).
      let lagY = 0;
      let pitchV = 0;
      if (!r) {
        lagY = -Math.tanh(st.vScroll / 1200) * L.maxLag;
        pitchV = Math.tanh(st.vScroll / 1600) * 1.2;
      }

      // 4 ── Pointer tilt (mouse/pen only), returns to neutral when idle.
      let targetTiltY = 0;
      let targetTiltX = 0;
      if (!r && st.pointerActive && time - st.lastPointerTs <= 1200) {
        targetTiltY = Math.tanh(st.pointerX * 1.1) * 4;
        targetTiltX = -Math.tanh(st.pointerY * 1.1) * 3;
      }
      if (r) {
        st.tiltX = st.vTiltX = st.tiltY = st.vTiltY = 0;
      } else {
        [st.tiltY, st.vTiltY] = springStep(st.tiltY, st.vTiltY, targetTiltY, OMEGA_TILT, dt);
        [st.tiltX, st.vTiltX] = springStep(st.tiltX, st.vTiltX, targetTiltX, OMEGA_TILT, dt);
      }

      // 5 ── Glow trails the character (slower spring → depth).
      if (r) {
        st.glowX = pose.x; st.vGlowX = 0;
        st.glowY = viewportY; st.vGlowY = 0;
      } else {
        [st.glowX, st.vGlowX] = springStep(st.glowX, st.vGlowX, pose.x, OMEGA_GLOW, dt);
        [st.glowY, st.vGlowY] = springStep(st.glowY, st.vGlowY, viewportY, OMEGA_GLOW, dt);
      }

      // 6 ── Canvas frame. A softer spring than the position keeps the
      // sunglasses sequence gradual even when a fast fling snaps the target
      // scroll far ahead, so the frames never flash past like a slideshow.
      if (r) {
        st.pFrameT = pose.frameT;
        st.vFrameT = 0;
      } else {
        [st.pFrameT, st.vFrameT] = springStep(st.pFrameT, st.vFrameT, pose.frameT, OMEGA_FRAME, dt);
      }
      drawFrame(st.pFrameT);

      // 7 ── Compose transforms (GPU-accelerated).
      const wrapper = wrapperRef.current;
      if (wrapper) {
        const ry = (st.tiltY + pose.yaw).toFixed(2);
        const rx = (st.tiltX + pitchV).toFixed(2);
        wrapper.style.transform =
          `translate3d(${pose.x.toFixed(1)}px, ${(viewportY + lagY).toFixed(1)}px, 0) ` +
          `translate(-50%, -50%) scale(${pose.scale.toFixed(3)}) ` +
          `perspective(1200px) rotateX(${rx}deg) rotateY(${ry}deg)`;
        wrapper.style.opacity = pose.opacity.toFixed(3);
      }

      const glow = glowRef.current;
      if (glow) {
        const prog = clamp((pose.scale - L.baseScale) / Math.max(0.001, L.expandedScale - L.baseScale), 0, 1.3);
        const gScale = 0.9 + prog * 0.45;
        const gOpacity =
          clamp((L.isMobile ? 0.2 : 0.36) + prog * 0.16, 0, 0.6) *
          clamp(pose.opacity / Math.max(0.001, L.bgOpacity), 0.35, 1);
        glow.style.transform =
          `translate3d(${st.glowX.toFixed(1)}px, ${st.glowY.toFixed(1)}px, 0) ` +
          `translate(-50%, -50%) scale(${gScale.toFixed(3)})`;
        glow.style.opacity = gOpacity.toFixed(3);
      }

      // 8 ── Sleep when at rest (float + glow breathe continue via CSS).
      const settled =
        Math.abs(st.targetScrollY - st.pScroll) < EPS &&
        Math.abs(st.vScroll) < EPS &&
        Math.abs(st.tiltX) < 0.004 && Math.abs(st.vTiltX) < 0.01 &&
        Math.abs(st.tiltY) < 0.004 && Math.abs(st.vTiltY) < 0.01 &&
        Math.abs(st.glowX - pose.x) < EPS && Math.abs(st.glowY - viewportY) < EPS &&
        Math.abs(st.pFrameT - pose.frameT) < 0.005 && Math.abs(st.vFrameT) < 0.02 &&
        targetTiltX === 0 && targetTiltY === 0;

      if (settled) st.running = false;
      else st.rafId = requestAnimationFrame(apply);
    };

    const wake = () => {
      if (st.running || document.hidden) return;
      st.running = true;
      st.lastTime = performance.now();
      st.rafId = requestAnimationFrame(apply);
    };

    wakeRef.current = wake;

    const onScroll = () => {
      st.targetScrollY = window.scrollY || window.pageYOffset || 0;
      wake();
    };
    const onResize = () => {
      measure();
      st.targetScrollY = window.scrollY || 0;
      wake();
    };
    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      const cx = window.innerWidth * 0.5;
      const cy = window.innerHeight * 0.5;
      const rx = Math.max(window.innerWidth * 0.5, 400);
      const ry = Math.max(window.innerHeight * 0.5, 300);
      st.pointerX = clamp((e.clientX - cx) / rx, -1.2, 1.2);
      st.pointerY = clamp((e.clientY - cy) / ry, -1.2, 1.2);
      st.pointerActive = true;
      st.lastPointerTs = performance.now();
      wake();
    };
    const onVisibility = () => {
      if (!document.hidden) wake();
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize, { passive: true });
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("load", onResize);
    document.addEventListener("visibilitychange", onVisibility);

    const ro = new ResizeObserver(() => onResize());
    ro.observe(document.body);

    /* Re-measure a few times until the lazily-mounted hero anchor is available
       and late content settles, then stop. */
    let settleTicks = 0;
    const settleId = window.setInterval(() => {
      measure();
      wake();
      const hasAnchor = !!document.getElementById("hero-character-anchor");
      if ((hasAnchor && settleTicks >= 2) || settleTicks > 16) window.clearInterval(settleId);
      settleTicks++;
    }, 250);

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => onResize()).catch(() => {});
    }

    wake();

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("load", onResize);
      document.removeEventListener("visibilitychange", onVisibility);
      ro.disconnect();
      window.clearInterval(settleId);
      if (wakeRef.current === wake) wakeRef.current = null;
      cancelAnimationFrame(st.rafId);
      st.running = false;
    };
  }, []);

  return (
    <div
      suppressHydrationWarning
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden select-none"
      aria-hidden="true"
    >
      {/* ── Ambient radial cyber glow (position trails the character) ── */}
      <div
        ref={glowRef}
        className="absolute top-0 left-0 w-[28rem] h-[28rem] sm:w-[34rem] sm:h-[34rem] lg:w-[42rem] lg:h-[42rem] rounded-full pointer-events-none"
        style={{ willChange: "transform, opacity" }}
      >
        <div
          className="dh-glow-breathe absolute inset-0 rounded-full blur-[64px] md:blur-[120px]"
          style={{
            background:
              "radial-gradient(circle, rgba(41,151,255,0.16) 0%, rgba(142,142,147,0.07) 48%, transparent 76%)",
          }}
        />
      </div>

      {/* ── Character wrapper: JS drives position / scale / tilt ── */}
      <div
        ref={wrapperRef}
        className="absolute top-0 left-0 will-change-transform"
        style={{ width: `${FRAME_W}px`, height: `${FRAME_H}px`, transformOrigin: "center center" }}
      >
        {/* Inner element: CSS-only levitation so the JS loop can sleep at rest. */}
        <div
          className="dh-float relative w-full h-full flex items-center justify-center"
          style={{
            maskImage: "linear-gradient(to bottom, black 72%, rgba(0,0,0,0.6) 88%, transparent 98%)",
            WebkitMaskImage: "linear-gradient(to bottom, black 72%, rgba(0,0,0,0.6) 88%, transparent 98%)",
          }}
        >
          <canvas
            ref={canvasRef}
            className="w-full h-full object-contain pointer-events-none"
            style={{ filter: "drop-shadow(0 15px 35px rgba(0,0,0,0.55))" }}
          />
        </div>
      </div>
    </div>
  );
}

export default BackgroundDigitalHuman;
