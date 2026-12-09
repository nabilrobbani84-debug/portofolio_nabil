"use client";

import { AnimatePresence, motion, type PanInfo } from "framer-motion";
import {
  ArrowUp,
  Award,
  Briefcase,
  Check,
  Code2,
  FolderKanban,
  Home,
  LayoutGrid,
  Mail,
  MessageCircle,
  Moon,
  Sun,
  User,
  X,
  type LucideIcon,
} from "lucide-react";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
} from "react";
import { useLanguage } from "./LanguageProvider";
import { useTheme } from "./ThemeProvider";
import {
  SPRING_APPLE,
  SPRING_SHEET,
  useSafeReducedMotion,
} from "./motion/MotionPrimitives";

type SectionId =
  | "home"
  | "about"
  | "skills"
  | "experience"
  | "projects"
  | "certifications"
  | "contact";

type PrimaryTabId = "home" | "about" | "projects" | "contact" | "more";

const ALL_SECTIONS: ReadonlyArray<{ id: SectionId; icon: LucideIcon }> = [
  { id: "home", icon: Home },
  { id: "about", icon: User },
  { id: "skills", icon: Code2 },
  { id: "experience", icon: Briefcase },
  { id: "projects", icon: FolderKanban },
  { id: "certifications", icon: Award },
  { id: "contact", icon: Mail },
];

const SECONDARY_SECTIONS: readonly SectionId[] = [
  "skills",
  "experience",
  "certifications",
];

const SECTION_IDS: readonly SectionId[] = ALL_SECTIONS.map((s) => s.id);
const WA_NUMBER = "6285777659082";
const SCROLL_OFFSET = 64;

export default function FloatingNav() {
  const { t, lang, setLang } = useLanguage();
  const { theme, setTheme, mounted: themeMounted } = useTheme();
  const reduced = useSafeReducedMotion();

  const [active, setActive] = useState<SectionId>("home");
  const [sheetOpen, setSheetOpen] = useState(false);
  const activeRef = useRef<SectionId>("home");
  const tabRefs = useRef(new Map<PrimaryTabId, HTMLButtonElement>());

  const isDark = themeMounted ? theme === "dark" : true;
  const isSecondaryActive = SECONDARY_SECTIONS.includes(active);
  const activeTab: PrimaryTabId = sheetOpen
    ? "more"
    : isSecondaryActive
    ? "more"
    : (active as PrimaryTabId);

  const primaryTabs: ReadonlyArray<{
    id: PrimaryTabId;
    label: string;
    icon: LucideIcon;
  }> = [
    { id: "home", label: t.nav.home, icon: Home },
    { id: "about", label: lang === "id" ? "Profil" : "About", icon: User },
    { id: "projects", label: t.nav.projects, icon: FolderKanban },
    { id: "contact", label: t.nav.contact, icon: Mail },
    { id: "more", label: lang === "id" ? "Lainnya" : "More", icon: LayoutGrid },
  ];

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

  const handleSelectSection = useCallback(
    (id: SectionId) => {
      setSheetOpen(false);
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

  useEffect(() => {
    if (!sheetOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.key === "Escape") {
        setSheetOpen(false);
        tabRefs.current.get("more")?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [sheetOpen]);

  const handleTabKeyDown = useCallback(
    (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
      const tabIds: PrimaryTabId[] = ["home", "about", "projects", "contact", "more"];
      let nextIndex: number | null = null;
      if (event.key === "ArrowRight") nextIndex = (index + 1) % tabIds.length;
      else if (event.key === "ArrowLeft")
        nextIndex = (index - 1 + tabIds.length) % tabIds.length;
      else if (event.key === "Home") nextIndex = 0;
      else if (event.key === "End") nextIndex = tabIds.length - 1;
      else return;

      event.preventDefault();
      const nextId = tabIds[nextIndex];
      tabRefs.current.get(nextId)?.focus();
      if (nextId === "more") {
        setSheetOpen(true);
      } else {
        handleSelectSection(nextId);
      }
    },
    [handleSelectSection]
  );

  const handleSheetDragEnd = (
    _: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo
  ) => {
    if (info.offset.y > 70 || info.velocity.y > 380) {
      setSheetOpen(false);
    }
  };

  return (
    <>
      {/* One-Handed Apple Bottom Sheet (Mobile <768px) */}
      <AnimatePresence>
        {sheetOpen && (
          <motion.div
            key="mobile-nav-sheet-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduced ? 0.1 : 0.22 }}
            onClick={() => setSheetOpen(false)}
            className="fixed inset-0 z-50 flex items-end bg-black/50 backdrop-blur-sm md:hidden"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={lang === "id" ? "Menu navigasi & pengaturan" : "Navigation and preferences"}
              initial={reduced ? { opacity: 0 } : { y: "100%" }}
              animate={{ y: 0, opacity: 1 }}
              exit={reduced ? { opacity: 0 } : { y: "100%" }}
              transition={reduced ? { duration: 0.12 } : SPRING_SHEET}
              drag={reduced ? false : "y"}
              dragConstraints={{ top: 0, bottom: 0 }}
              dragElastic={{ top: 0.04, bottom: 0.35 }}
              onDragEnd={handleSheetDragEnd}
              onClick={(e) => e.stopPropagation()}
              className="apple-sheet w-full rounded-t-[28px] px-4 pt-2.5 pb-[calc(1.25rem+env(safe-area-inset-bottom))]"
            >
              {/* iOS Grabber Handle */}
              <div className="mx-auto mb-3 h-1 w-10 rounded-full bg-[var(--border-strong)]" />

              {/* Sheet Header */}
              <div className="flex items-center justify-between px-1 pb-3">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[var(--accent)]">
                    {lang === "id" ? "Navigasi Cepat" : "Quick Navigation"}
                  </p>
                  <h2 className="text-base font-bold text-[var(--fg)]">
                    Nabil Robbani
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setSheetOpen(false)}
                  aria-label={lang === "id" ? "Tutup menu" : "Close menu"}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[var(--surface-raised)] text-[var(--fg-muted)] transition-transform active:scale-90"
                >
                  <X size={18} strokeWidth={1.85} aria-hidden="true" />
                </button>
              </div>

              {/* All 7 Sections in Comfortable Thumb-Zone Grid */}
              <div className="grid grid-cols-2 gap-2">
                {ALL_SECTIONS.map(({ id, icon: Icon }) => {
                  const isActive = active === id;
                  return (
                    <button
                      key={id}
                      type="button"
                      onClick={() => handleSelectSection(id)}
                      className={`flex min-h-[48px] items-center justify-between rounded-2xl border px-3.5 py-2.5 text-left transition-all active:scale-[0.97] ${
                        isActive
                          ? "border-[var(--accent)]/30 bg-[var(--accent-soft)] text-[var(--accent)]"
                          : "border-[var(--border)] bg-[var(--surface-raised)]/75 text-[var(--fg)]"
                      }`}
                    >
                      <span className="flex items-center gap-2.5">
                        <Icon
                          size={18}
                          strokeWidth={isActive ? 2.1 : 1.75}
                          aria-hidden="true"
                        />
                        <span className="text-[13px] font-semibold">
                          {t.nav[id]}
                        </span>
                      </span>
                      {isActive && (
                        <Check size={15} strokeWidth={2.2} aria-hidden="true" />
                      )}
                    </button>
                  );
                })}
              </div>

              {/* One-Handed Quick Preferences (Thumb Zone) */}
              <div className="mt-4 space-y-2.5 rounded-2xl border border-[var(--border)] bg-[var(--surface-raised)]/60 p-3">
                {/* Appearance Segmented Control */}
                <div className="flex items-center justify-between gap-3">
                  <span className="text-xs font-semibold text-[var(--fg-muted)]">
                    {lang === "id" ? "Tampilan" : "Appearance"}
                  </span>
                  <div className="inline-flex rounded-full border border-[var(--border)] bg-[var(--bg)] p-0.5">
                    <button
                      type="button"
                      onClick={() => setTheme("light")}
                      aria-pressed={!isDark}
                      className={`inline-flex min-h-[34px] items-center gap-1.5 rounded-full px-3 text-xs font-semibold transition-all ${
                        !isDark
                          ? "bg-[var(--surface)] text-[var(--fg)] shadow-sm"
                          : "text-[var(--fg-muted)]"
                      }`}
                    >
                      <Sun size={14} strokeWidth={1.85} aria-hidden="true" />
                      <span>{lang === "id" ? "Terang" : "Light"}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setTheme("dark")}
                      aria-pressed={isDark}
                      className={`inline-flex min-h-[34px] items-center gap-1.5 rounded-full px-3 text-xs font-semibold transition-all ${
                        isDark
                          ? "bg-[var(--surface)] text-[var(--fg)] shadow-sm"
                          : "text-[var(--fg-muted)]"
                      }`}
                    >
                      <Moon size={14} strokeWidth={1.85} aria-hidden="true" />
                      <span>{lang === "id" ? "Gelap" : "Dark"}</span>
                    </button>
                  </div>
                </div>

                {/* Language Segmented Control */}
                <div className="flex items-center justify-between gap-3 border-t border-[var(--border)] pt-2.5">
                  <span className="text-xs font-semibold text-[var(--fg-muted)]">
                    {lang === "id" ? "Bahasa" : "Language"}
                  </span>
                  <div className="inline-flex rounded-full border border-[var(--border)] bg-[var(--bg)] p-0.5">
                    {(["id", "en"] as const).map((code) => {
                      const activeLang = lang === code;
                      return (
                        <button
                          key={code}
                          type="button"
                          onClick={() => setLang(code)}
                          aria-pressed={activeLang}
                          className={`inline-flex min-h-[34px] items-center rounded-full px-3.5 text-xs font-semibold transition-all ${
                            activeLang
                              ? "bg-[var(--surface)] text-[var(--fg)] shadow-sm"
                              : "text-[var(--fg-muted)]"
                          }`}
                        >
                          {code === "id" ? "Indonesia" : "English"}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Quick Thumb Actions */}
              <div className="mt-3 grid grid-cols-2 gap-2">
                <a
                  href={`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(
                    t.whatsappFloat.waMessage
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setSheetOpen(false)}
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-2xl bg-[var(--accent)] px-4 text-[13px] font-semibold text-white transition-transform active:scale-[0.97]"
                >
                  <MessageCircle size={16} strokeWidth={1.9} aria-hidden="true" />
                  <span>WhatsApp</span>
                </a>
                <button
                  type="button"
                  onClick={() => handleSelectSection("home")}
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-2xl border border-[var(--border)] bg-[var(--surface-raised)] px-4 text-[13px] font-semibold text-[var(--fg)] transition-transform active:scale-[0.97]"
                >
                  <ArrowUp size={16} strokeWidth={1.9} aria-hidden="true" />
                  <span>{lang === "id" ? "Ke Atas" : "Back to Top"}</span>
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* iOS Liquid-Glass Floating Bottom Tab Bar (<768px) */}
      <motion.nav
        aria-label={lang === "id" ? "Navigasi mobile" : "Mobile navigation"}
        className="pointer-events-none fixed inset-x-0 bottom-3 z-40 flex justify-center px-3 pb-[env(safe-area-inset-bottom)] md:hidden"
        initial={reduced ? false : { y: 36, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="apple-glass pointer-events-auto relative flex w-full max-w-[400px] items-center justify-between rounded-[26px] p-1.5">
          {primaryTabs.map((tab, index) => {
            const isActive = activeTab === tab.id;
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                ref={(el) => {
                  if (el) tabRefs.current.set(tab.id, el);
                  else tabRefs.current.delete(tab.id);
                }}
                type="button"
                onClick={() => {
                  if (tab.id === "more") {
                    setSheetOpen((prev) => !prev);
                  } else {
                    handleSelectSection(tab.id);
                  }
                }}
                onKeyDown={(e) => handleTabKeyDown(e, index)}
                aria-label={tab.label}
                aria-current={isActive && tab.id !== "more" ? "page" : undefined}
                aria-expanded={tab.id === "more" ? sheetOpen : undefined}
                className={`relative flex min-h-[52px] flex-1 flex-col items-center justify-center gap-0.5 rounded-[20px] px-1 py-1.5 transition-transform duration-150 active:scale-95 ${
                  isActive
                    ? "text-[var(--floating-nav-accent-ink)]"
                    : "text-[var(--fg-muted)]"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="mobile-floating-tab-pill"
                    className="absolute inset-0 rounded-[20px] bg-[var(--floating-nav-accent)]"
                    transition={reduced ? { duration: 0.05 } : SPRING_APPLE}
                  />
                )}
                <span className="relative z-10 flex items-center justify-center">
                  <Icon
                    size={20}
                    strokeWidth={isActive ? 2.15 : 1.7}
                    aria-hidden="true"
                  />
                  {tab.id === "more" && isSecondaryActive && !sheetOpen && (
                    <span
                      aria-hidden="true"
                      className="absolute -right-1 -top-0.5 h-1.5 w-1.5 rounded-full bg-[var(--accent)]"
                    />
                  )}
                </span>
                <span className="relative z-10 text-[10.5px] font-semibold leading-none tracking-[-0.01em]">
                  {tab.label}
                </span>
              </button>
            );
          })}
        </div>
      </motion.nav>
    </>
  );
}
