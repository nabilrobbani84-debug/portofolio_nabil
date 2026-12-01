"use client";

import {
  AnimatePresence,
  animate,
  motion,
  useMotionValue,
  useReducedMotion,
  type Transition,
} from "framer-motion";
import {
  Award,
  Briefcase,
  Code2,
  FolderKanban,
  Home,
  Mail,
  User,
  type LucideIcon,
} from "lucide-react";
import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent,
} from "react";
import { useLanguage } from "./LanguageProvider";

type SectionId =
  | "home"
  | "about"
  | "skills"
  | "experience"
  | "projects"
  | "certifications"
  | "contact";

interface NavItem {
  readonly id: SectionId;
  readonly icon: LucideIcon;
}

const MENU: readonly NavItem[] = [
  { id: "home", icon: Home },
  { id: "about", icon: User },
  { id: "skills", icon: Code2 },
  { id: "experience", icon: Briefcase },
  { id: "projects", icon: FolderKanban },
  { id: "certifications", icon: Award },
  { id: "contact", icon: Mail },
];

const SECTION_IDS: readonly SectionId[] = MENU.map((item) => item.id);

const EMPTY_POSITIONS: Record<SectionId, number> = {
  home: 0,
  about: 0,
  skills: 0,
  experience: 0,
  projects: 0,
  certifications: 0,
  contact: 0,
};

const INDICATOR_SIZE = 42;
const INDICATOR_RADIUS = INDICATOR_SIZE / 2;
const SCROLL_OFFSET = 76;

const SPRING_SLIDE: Transition = {
  type: "spring",
  stiffness: 380,
  damping: 30,
  mass: 0.75,
};

export default function FloatingNav() {
  const { t, lang } = useLanguage();
  const reduced = useReducedMotion();

  const containerRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef(new Map<SectionId, HTMLButtonElement>());

  const [active, setActive] = useState<SectionId>("home");
  const activeRef = useRef<SectionId>("home");
  const [positions, setPositions] =
    useState<Record<SectionId, number>>(EMPTY_POSITIONS);
  const [measured, setMeasured] = useState(false);

  const indicatorX = useMotionValue(0);
  const initializedRef = useRef(false);

  const itemRefCallbacks = useMemo(() => {
    const callbacks = {} as Record<
      SectionId,
      (el: HTMLButtonElement | null) => void
    >;
    for (const item of MENU) {
      callbacks[item.id] = (el) => {
        if (el) itemRefs.current.set(item.id, el);
        else itemRefs.current.delete(item.id);
      };
    }
    return callbacks;
  }, []);

  const measure = useCallback(() => {
    const container = containerRef.current;
    if (!container) return;

    const containerRect = container.getBoundingClientRect();
    const next: Record<SectionId, number> = { ...EMPTY_POSITIONS };

    for (const item of MENU) {
      const el = itemRefs.current.get(item.id);
      if (!el) continue;
      const rect = el.getBoundingClientRect();
      next[item.id] = rect.left + rect.width / 2 - containerRect.left;
    }

    setPositions(next);
    setMeasured(true);
  }, []);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const rafId = window.requestAnimationFrame(measure);
    const resizeObserver = new ResizeObserver(measure);
    resizeObserver.observe(container);
    window.addEventListener("resize", measure);

    return () => {
      window.cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [measure]);

  useEffect(() => {
    if (!measured) return;
    const centerX = positions[activeRef.current] ?? 0;
    const targetX = centerX - INDICATOR_RADIUS;

    if (!initializedRef.current) {
      initializedRef.current = true;
      indicatorX.jump(targetX);
      return;
    }

    const anim = animate(
      indicatorX,
      targetX,
      reduced ? { type: "tween", duration: 0.14 } : SPRING_SLIDE
    );
    return () => anim.stop();
  }, [active, measured, positions, indicatorX, reduced]);

  const setActiveSafe = useCallback((id: SectionId) => {
    activeRef.current = id;
    setActive(id);
  }, []);

  const syncHash = useCallback((id: SectionId, push: boolean) => {
    try {
      if (push) window.history.pushState(null, "", `#${id}`);
      else window.history.replaceState(null, "", `#${id}`);
    } catch {
      // Ignore history API restrictions.
    }
  }, []);

  useEffect(() => {
    const sections = SECTION_IDS.map((id) =>
      document.getElementById(id)
    ).filter((el): el is HTMLElement => el !== null);
    if (sections.length === 0) return;

    const ratios = new Map<SectionId, number>(
      SECTION_IDS.map((id) => [id, 0])
    );

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const id = entry.target.id as SectionId;
          ratios.set(id, entry.isIntersecting ? entry.intersectionRatio : 0);
        }

        let best: SectionId = activeRef.current;
        let bestRatio = 0;
        for (const id of SECTION_IDS) {
          const ratio = ratios.get(id) ?? 0;
          if (ratio > bestRatio) {
            bestRatio = ratio;
            best = id;
          }
        }

        if (bestRatio > 0 && best !== activeRef.current) {
          setActiveSafe(best);
          syncHash(best, false);
        }
      },
      { rootMargin: "-15% 0px -35% 0px", threshold: [0.15, 0.4] }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [setActiveSafe, syncHash]);

  const scrollToSection = useCallback(
    (id: SectionId) => {
      const el = document.getElementById(id);
      if (!el) return;

      if (reduced) {
        el.scrollIntoView({ block: "start" });
        return;
      }

      if (id === "home") {
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }

      const top =
        el.getBoundingClientRect().top + window.scrollY - SCROLL_OFFSET;
      window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
    },
    [reduced]
  );

  const handleSelect = useCallback(
    (id: SectionId) => {
      setActiveSafe(id);
      syncHash(id, true);
      scrollToSection(id);
    },
    [setActiveSafe, syncHash, scrollToSection]
  );

  useEffect(() => {
    const readHash = (): SectionId | null => {
      const raw = window.location.hash.replace("#", "");
      return SECTION_IDS.includes(raw as SectionId)
        ? (raw as SectionId)
        : null;
    };

    const initial = readHash();
    const initialRaf = initial
      ? window.requestAnimationFrame(() => setActiveSafe(initial))
      : 0;

    const onHashChange = () => {
      const id = readHash();
      if (id) {
        setActiveSafe(id);
        scrollToSection(id);
      }
    };

    window.addEventListener("hashchange", onHashChange);
    return () => {
      if (initialRaf) window.cancelAnimationFrame(initialRaf);
      window.removeEventListener("hashchange", onHashChange);
    };
  }, [setActiveSafe, scrollToSection]);

  const handleKeyDown = useCallback(
    (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
      let nextIndex: number | null = null;
      if (event.key === "ArrowRight") nextIndex = (index + 1) % MENU.length;
      else if (event.key === "ArrowLeft")
        nextIndex = (index - 1 + MENU.length) % MENU.length;
      else if (event.key === "Home") nextIndex = 0;
      else if (event.key === "End") nextIndex = MENU.length - 1;
      else return;

      event.preventDefault();
      const next = MENU[nextIndex];
      itemRefs.current.get(next.id)?.focus();
      handleSelect(next.id);
    },
    [handleSelect]
  );

  const ActiveIcon = MENU.find((item) => item.id === active)?.icon ?? Home;

  return (
    <motion.nav
      aria-label={lang === "id" ? "Navigasi mobile" : "Mobile navigation"}
      className="pointer-events-none fixed inset-x-0 bottom-3 z-40 flex justify-center px-3 pb-[env(safe-area-inset-bottom)] md:hidden"
      initial={reduced ? false : { y: 40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.35, ease: "easeOut" }}
    >
      <div className="pointer-events-auto relative w-full max-w-[368px]">
        <div
          ref={containerRef}
          className="relative flex h-[54px] w-full items-center justify-between rounded-xl border border-[var(--floating-nav-border)] bg-[var(--floating-nav-bg)] px-1.5 shadow-[0_18px_40px_-12px_rgba(0,0,0,0.6)] backdrop-blur-xl"
        >
          {measured && (
            <motion.div
              aria-hidden="true"
              className="pointer-events-none absolute top-[6px] left-0 z-10 flex items-center justify-center rounded-lg bg-[var(--floating-nav-accent)] text-[var(--floating-nav-accent-ink)]"
              style={{
                width: INDICATOR_SIZE,
                height: INDICATOR_SIZE,
                x: indicatorX,
              }}
            >
              <ActiveIcon size={18} strokeWidth={2.2} />

              <AnimatePresence mode="wait">
                <motion.span
                  key={active}
                  initial={reduced ? { opacity: 0 } : { opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduced ? { opacity: 0 } : { opacity: 0, y: -4 }}
                  transition={{ duration: 0.14 }}
                  className={`pointer-events-none absolute -top-8 whitespace-nowrap rounded-md border border-white/15 bg-[#121318] px-2.5 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wider text-zinc-100 shadow-lg ${
                    active === "home"
                      ? "left-0"
                      : active === "certifications" || active === "contact"
                      ? "right-0"
                      : "left-1/2 -translate-x-1/2"
                  }`}
                >
                  {t.nav[active]}
                </motion.span>
              </AnimatePresence>
            </motion.div>
          )}

          {MENU.map((item, index) => {
            const isActive = item.id === active;
            return (
              <button
                key={item.id}
                ref={itemRefCallbacks[item.id]}
                type="button"
                onClick={() => handleSelect(item.id)}
                onKeyDown={(event) => handleKeyDown(event, index)}
                tabIndex={isActive ? 0 : -1}
                aria-label={t.nav[item.id]}
                aria-current={isActive ? "page" : undefined}
                className="relative z-20 flex h-12 min-w-[44px] flex-1 items-center justify-center rounded-lg transition-transform active:scale-95"
              >
                <item.icon
                  size={18}
                  strokeWidth={1.8}
                  aria-hidden="true"
                  className={`transition-opacity duration-150 ${
                    isActive
                      ? "opacity-0"
                      : "text-zinc-400 hover:text-zinc-100"
                  }`}
                />
              </button>
            );
          })}
        </div>
      </div>
    </motion.nav>
  );
}
