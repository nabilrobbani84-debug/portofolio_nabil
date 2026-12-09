"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Award,
  Briefcase,
  Check,
  Code2,
  FolderKanban,
  Home,
  Mail,
  Menu,
  User,
  X,
  type LucideIcon,
} from "lucide-react";
import ThemeToggle from "./ThemeToggle";
import LanguageToggle from "./LanguageToggle";
import { useLanguage } from "./LanguageProvider";
import {
  EASE_STUDIO,
  SPRING_APPLE,
  ScrollProgress,
  useSafeReducedMotion,
} from "./motion/MotionPrimitives";

const SECTION_IDS = [
  "home",
  "about",
  "skills",
  "experience",
  "projects",
  "certifications",
  "contact",
] as const;

type SectionId = (typeof SECTION_IDS)[number];

const SECTION_ICONS: Record<SectionId, LucideIcon> = {
  home: Home,
  about: User,
  skills: Code2,
  experience: Briefcase,
  projects: FolderKanban,
  certifications: Award,
  contact: Mail,
};

export default function Navbar() {
  const { t } = useLanguage();
  const reduced = useSafeReducedMotion();
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<SectionId>("home");
  const [drawerOpen, setDrawerOpen] = useState(false);
  const menuBtnRef = useRef<HTMLButtonElement>(null);
  const popoverRef = useRef<HTMLElement>(null);

  const navItems: Array<{ id: SectionId; label: string; Icon: LucideIcon }> = [
    { id: "home", label: t.nav.home, Icon: SECTION_ICONS.home },
    { id: "about", label: t.nav.about, Icon: SECTION_ICONS.about },
    { id: "skills", label: t.nav.skills, Icon: SECTION_ICONS.skills },
    { id: "experience", label: t.nav.experience, Icon: SECTION_ICONS.experience },
    { id: "projects", label: t.nav.projects, Icon: SECTION_ICONS.projects },
    { id: "certifications", label: t.nav.certifications, Icon: SECTION_ICONS.certifications },
    { id: "contact", label: t.nav.contact, Icon: SECTION_ICONS.contact },
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const elements = SECTION_IDS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => el !== null
    );
    if (elements.length === 0) return;

    const ratios = new Map<SectionId, number>(SECTION_IDS.map((id) => [id, 0]));
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          ratios.set(
            entry.target.id as SectionId,
            entry.isIntersecting ? entry.intersectionRatio : 0
          );
        }
        let best: SectionId | null = null;
        let bestRatio = 0;
        for (const id of SECTION_IDS) {
          const r = ratios.get(id) ?? 0;
          if (r > bestRatio) {
            bestRatio = r;
            best = id;
          }
        }
        if (best) setActive(best);
      },
      { rootMargin: "-18% 0px -38% 0px", threshold: [0.1, 0.35, 0.6] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!drawerOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setDrawerOpen(false);
        menuBtnRef.current?.focus();
      }
    };
    const onPointerDown = (e: MouseEvent) => {
      const target = e.target as Node;
      if (
        popoverRef.current &&
        !popoverRef.current.contains(target) &&
        menuBtnRef.current &&
        !menuBtnRef.current.contains(target)
      ) {
        setDrawerOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    document.addEventListener("mousedown", onPointerDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("mousedown", onPointerDown);
    };
  }, [drawerOpen]);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    id: SectionId
  ) => {
    setDrawerOpen(false);
    const el = document.getElementById(id);
    if (!el) return;
    e.preventDefault();
    setActive(id);
    if (id === "home") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      const offset = window.innerWidth < 768 ? 64 : 78;
      const top = el.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
    }
    try {
      window.history.replaceState(null, "", `#${id}`);
    } catch {
      // Ignore history API restrictions.
    }
  };

  const activeLabel = t.nav[active];
  const showMobileSectionTitle = scrolled && active !== "home";

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "studio-nav"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4 sm:h-16 sm:px-6 lg:px-10 xl:max-w-7xl">
        {/* Identity Mark + Dynamic iOS-style Mobile Context Title */}
        <a
          href="#home"
          onClick={(e) => handleNavClick(e, "home")}
          className="group inline-flex min-w-0 items-center gap-2.5 shrink-0"
        >
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[10px] border border-[var(--border-strong)] bg-[var(--surface)] text-[11px] font-bold tracking-tight text-[var(--fg)] shadow-[0_1px_2px_rgba(0,0,0,0.06)] transition-transform duration-200 group-hover:scale-[1.03] group-active:scale-95">
            NR
          </span>

          {/* Mobile dynamic title (crossfades cleanly to active section when scrolling) */}
          <div className="relative flex h-6 items-center overflow-hidden md:hidden">
            <AnimatePresence mode="wait" initial={false}>
              {showMobileSectionTitle ? (
                <motion.span
                  key={active}
                  initial={reduced ? { opacity: 0 } : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduced ? { opacity: 0 } : { opacity: 0, y: -8 }}
                  transition={{ duration: 0.2, ease: EASE_STUDIO }}
                  className="truncate text-[15px] font-semibold tracking-[-0.02em] text-[var(--fg)]"
                >
                  {activeLabel}
                </motion.span>
              ) : (
                <motion.span
                  key="brand"
                  initial={reduced ? { opacity: 0 } : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduced ? { opacity: 0 } : { opacity: 0, y: -8 }}
                  transition={{ duration: 0.2, ease: EASE_STUDIO }}
                  className="truncate text-[15px] font-semibold tracking-[-0.02em] text-[var(--fg)]"
                >
                  Nabil Robbani
                </motion.span>
              )}
            </AnimatePresence>
          </div>

          {/* Tablet / Desktop Brand Name */}
          <span className="hidden text-[15px] font-semibold tracking-[-0.02em] text-[var(--fg)] md:inline">
            Nabil Robbani
          </span>
        </a>

        {/* Desktop Apple Segmented Pill Navigation (>= 1024px) */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-0.5 rounded-full border border-[var(--border)] bg-[var(--surface-raised)]/85 p-1 backdrop-blur-xl"
        >
          {navItems.map((item) => {
            const isActive = active === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => handleNavClick(e, item.id)}
                aria-current={isActive ? "page" : undefined}
                className={`relative rounded-full px-3.5 py-1.5 text-[13px] font-medium transition-colors duration-200 ${
                  isActive
                    ? "text-[var(--fg)]"
                    : "text-[var(--fg-muted)] hover:text-[var(--fg)]"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-active-pill"
                    className="absolute inset-0 rounded-full border border-[var(--border)] bg-[var(--surface)] shadow-[0_1px_3px_rgba(0,0,0,0.08)] dark:shadow-[0_1px_5px_rgba(0,0,0,0.45)]"
                    transition={reduced ? { duration: 0.01 } : SPRING_APPLE}
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </a>
            );
          })}
        </nav>

        {/* Right Controls */}
        <div className="flex items-center gap-2 shrink-0">
          <LanguageToggle size="sm" idPrefix="top" />
          <ThemeToggle size="sm" />

          <a
            href="#contact"
            onClick={(e) => handleNavClick(e, "contact")}
            className="hidden lg:inline-flex h-9 items-center justify-center gap-1.5 rounded-full bg-[var(--accent)] px-4 text-[13px] font-semibold text-white shadow-[0_2px_10px_rgba(0,113,227,0.28)] transition-all duration-200 hover:bg-[var(--accent-hover)] active:scale-[0.97]"
          >
            <span>{t.nav.hireMe}</span>
          </a>

          {/* Tablet Popover Trigger (768px–1023px); mobile <768px uses bottom Liquid-Glass FloatingNav */}
          <button
            ref={menuBtnRef}
            type="button"
            onClick={() => setDrawerOpen((prev) => !prev)}
            aria-expanded={drawerOpen}
            aria-controls="tablet-nav-panel"
            aria-label={drawerOpen ? "Close menu" : "Open menu"}
            className="hidden md:inline-flex lg:hidden h-9 items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-3.5 text-[13px] font-medium text-[var(--fg)] shadow-[0_1px_2px_rgba(0,0,0,0.05)] transition-all hover:border-[var(--border-strong)] active:scale-95"
          >
            {drawerOpen ? (
              <X size={15} strokeWidth={1.85} aria-hidden="true" />
            ) : (
              <Menu size={15} strokeWidth={1.85} aria-hidden="true" />
            )}
            <span>Menu</span>
          </button>
        </div>
      </div>

      {/* iPadOS-Style Floating Glass Popover Menu (768px–1023px) */}
      <AnimatePresence>
        {drawerOpen && (
          <motion.nav
            ref={popoverRef}
            id="tablet-nav-panel"
            aria-label="Tablet navigation"
            initial={reduced ? { opacity: 0 } : { opacity: 0, y: -10, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduced ? { opacity: 0 } : { opacity: 0, y: -8, scale: 0.97 }}
            transition={{ duration: 0.2, ease: EASE_STUDIO }}
            className="apple-sheet absolute right-6 top-[72px] hidden w-[290px] overflow-hidden rounded-[22px] p-2 md:block lg:hidden"
          >
            <div className="space-y-0.5">
              {navItems.map((item) => {
                const isActive = active === item.id;
                const Icon = item.Icon;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={(e) => handleNavClick(e, item.id)}
                    aria-current={isActive ? "page" : undefined}
                    className={`flex min-h-[44px] items-center justify-between rounded-[14px] px-3 text-[14px] font-medium transition-colors ${
                      isActive
                        ? "bg-[var(--accent-soft)] text-[var(--accent)]"
                        : "text-[var(--fg)] hover:bg-[var(--surface-raised)]"
                    }`}
                  >
                    <span className="flex items-center gap-3">
                      <Icon
                        size={17}
                        strokeWidth={isActive ? 2.1 : 1.75}
                        aria-hidden="true"
                      />
                      <span>{item.label}</span>
                    </span>
                    {isActive && (
                      <Check size={15} strokeWidth={2.2} aria-hidden="true" />
                    )}
                  </a>
                );
              })}
            </div>

            <div className="mt-2 border-t border-[var(--border)] pt-2">
              <a
                href="#contact"
                onClick={(e) => handleNavClick(e, "contact")}
                className="flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-[14px] bg-[var(--accent)] px-4 text-[14px] font-semibold text-white transition-colors hover:bg-[var(--accent-hover)] active:scale-[0.98]"
              >
                <span>{t.nav.hireMe}</span>
                <ArrowUpRight size={15} strokeWidth={2} aria-hidden="true" />
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>

      {/* Precision scroll progress indicator */}
      <ScrollProgress className="absolute inset-x-0 bottom-0" />
    </header>
  );
}
