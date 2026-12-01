"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import ThemeToggle from "./ThemeToggle";
import LanguageToggle from "./LanguageToggle";
import { useLanguage } from "./LanguageProvider";
import { EASE_STUDIO } from "./motion/MotionPrimitives";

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

export default function Navbar() {
  const { t } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<SectionId>("home");
  const [drawerOpen, setDrawerOpen] = useState(false);
  const menuBtnRef = useRef<HTMLButtonElement>(null);

  const navItems: Array<{ id: SectionId; label: string }> = [
    { id: "home", label: t.nav.home },
    { id: "about", label: t.nav.about },
    { id: "skills", label: t.nav.skills },
    { id: "experience", label: t.nav.experience },
    { id: "projects", label: t.nav.projects },
    { id: "certifications", label: t.nav.certifications },
    { id: "contact", label: t.nav.contact },
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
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
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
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
      const top = el.getBoundingClientRect().top + window.scrollY - 78;
      window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
    }
    try {
      window.history.replaceState(null, "", `#${id}`);
    } catch {
      // Ignore history API restrictions.
    }
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "studio-nav"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-12">
        {/* Identity Mark */}
        <a
          href="#home"
          onClick={(e) => handleNavClick(e, "home")}
          className="group inline-flex items-center gap-3 shrink-0"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-md border border-[var(--border-strong)] bg-[var(--surface)] font-mono text-xs font-semibold text-[var(--fg)] transition-colors group-hover:border-[var(--fg)]">
            NR
          </span>
          <span className="text-sm font-semibold tracking-tight text-[var(--fg)]">
            Nabil Robbani
          </span>
        </a>

        {/* Desktop Minimal Editorial Links (>= 1024px) */}
        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-6">
          {navItems.map((item) => {
            const isActive = active === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => handleNavClick(e, item.id)}
                aria-current={isActive ? "page" : undefined}
                className={`relative py-1 text-[13px] font-medium transition-colors duration-200 ${
                  isActive
                    ? "text-[var(--fg)]"
                    : "text-[var(--fg-muted)] hover:text-[var(--fg)]"
                }`}
              >
                <span>{item.label}</span>
                {isActive && (
                  <motion.span
                    layoutId="nav-active-underline"
                    className="absolute inset-x-0 -bottom-0.5 h-[1.5px] bg-[var(--accent)]"
                    transition={{ duration: 0.28, ease: EASE_STUDIO }}
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Controls */}
        <div className="flex items-center gap-2 shrink-0">
          <LanguageToggle size="sm" idPrefix="top" />
          <ThemeToggle size="sm" />

          <a
            href="#contact"
            onClick={(e) => handleNavClick(e, "contact")}
            className="hidden lg:inline-flex h-9 items-center justify-center rounded-lg bg-[var(--fg)] px-4 text-xs font-semibold text-[var(--bg)] transition-opacity hover:opacity-90"
          >
            {t.nav.hireMe}
          </a>

          {/* Tablet Drawer Toggle (768px–1023px); mobile <768px uses bottom FloatingNav */}
          <button
            ref={menuBtnRef}
            type="button"
            onClick={() => setDrawerOpen((prev) => !prev)}
            aria-expanded={drawerOpen}
            aria-controls="tablet-nav-panel"
            aria-label={drawerOpen ? "Close menu" : "Open menu"}
            className="hidden md:inline-flex lg:hidden h-9 items-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 text-xs font-medium text-[var(--fg)] transition-colors hover:border-[var(--border-strong)]"
          >
            {drawerOpen ? <X size={15} aria-hidden="true" /> : <Menu size={15} aria-hidden="true" />}
            <span>Menu</span>
          </button>
        </div>
      </div>

      {/* Tablet Navigation Panel */}
      <AnimatePresence>
        {drawerOpen && (
          <motion.nav
            id="tablet-nav-panel"
            aria-label="Tablet navigation"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18, ease: EASE_STUDIO }}
            className="hidden border-b border-[var(--border)] bg-[var(--surface)] px-8 py-4 shadow-xl md:block lg:hidden"
          >
            <div className="mx-auto grid max-w-7xl grid-cols-4 gap-2">
              {navItems.map((item) => {
                const isActive = active === item.id;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={(e) => handleNavClick(e, item.id)}
                    className={`flex min-h-[42px] items-center rounded-lg px-3.5 text-sm font-medium transition-colors ${
                      isActive
                        ? "bg-[var(--fg)] text-[var(--bg)]"
                        : "text-[var(--fg-muted)] hover:bg-[var(--bg-subtle)] hover:text-[var(--fg)]"
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
