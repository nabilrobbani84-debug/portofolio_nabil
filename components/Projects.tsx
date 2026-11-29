"use client";

import { useCallback, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, ChevronDown, Sparkles } from "lucide-react";
import { ParallaxBlob, useSafeReducedMotion } from "./ScrollAnimation";
import { useLanguage } from "./LanguageProvider";
import { projectsList, type Project, type ProjectCategory } from "@/lib/projects";
import ProjectCard from "./projects/ProjectCard";
import ProjectDetailModal from "./projects/ProjectDetailModal";

const INITIAL_VISIBLE = 6;

const FILTER_CONFIG = [
  { key: "All", labelKey: "all" },
  { key: "Web Apps", labelKey: "webApps" },
  { key: "Internal Systems", labelKey: "internalSystems" },
  { key: "APIs", labelKey: "apis" },
  { key: "Mobile Apps", labelKey: "mobileApps" },
] as const;

type FilterKey = "All" | ProjectCategory;

const HEADER_PARTICLES = [
  { left: "12%", top: "24%", size: 5, delay: 0 },
  { left: "44%", top: "14%", size: 4, delay: 0.9 },
  { left: "78%", top: "28%", size: 6, delay: 0.4 },
  { left: "91%", top: "64%", size: 4, delay: 1.3 },
];

export function FeaturedProjects() {
  const { t } = useLanguage();
  const reduced = useSafeReducedMotion();

  const [filter, setFilter] = useState<FilterKey>("All");
  const [showAll, setShowAll] = useState(false);
  const [activeModalIndex, setActiveModalIndex] = useState<number | null>(null);
  const [modalDirection, setModalDirection] = useState(1);

  const cardTriggersRef = useRef(new Map<string, HTMLButtonElement>());
  const lastTriggerIdRef = useRef<string | null>(null);

  const registerTrigger = useCallback((id: string, el: HTMLButtonElement | null) => {
    if (el) cardTriggersRef.current.set(id, el);
    else cardTriggersRef.current.delete(id);
  }, []);

  const filteredProjects = useMemo(
    () =>
      filter === "All"
        ? projectsList
        : projectsList.filter((project) => project.category === filter),
    [filter]
  );

  const visibleProjects = useMemo(
    () => (showAll ? filteredProjects : filteredProjects.slice(0, INITIAL_VISIBLE)),
    [filteredProjects, showAll]
  );

  const activeProject: Project | null =
    activeModalIndex !== null ? filteredProjects[activeModalIndex] ?? null : null;

  const handleOpenProject = useCallback(
    (project: Project, triggerEl: HTMLButtonElement | null) => {
      const idx = filteredProjects.findIndex((p) => p.id === project.id);
      if (idx === -1) return;
      lastTriggerIdRef.current = project.id;
      if (triggerEl) cardTriggersRef.current.set(project.id, triggerEl);
      setModalDirection(1);
      setActiveModalIndex(idx);
    },
    [filteredProjects]
  );

  const handleCloseModal = useCallback(() => {
    const returnId = lastTriggerIdRef.current;
    setActiveModalIndex(null);
    if (returnId) {
      window.requestAnimationFrame(() => {
        cardTriggersRef.current.get(returnId)?.focus();
      });
    }
  }, []);

  const handleNavigateModal = useCallback(
    (nextIdx: number, dir: number) => {
      const nextProj = filteredProjects[nextIdx];
      if (nextProj) lastTriggerIdRef.current = nextProj.id;
      setModalDirection(dir);
      setActiveModalIndex(nextIdx);
    },
    [filteredProjects]
  );

  return (
    <section
      id="projects"
      className="relative overflow-hidden py-16 text-slate-900 dark:text-white sm:py-22 lg:py-28"
    >
      {/* Subtle readability scrim keeps content sharp over BackgroundDigitalHuman */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-slate-50/70 via-slate-50/82 to-slate-50/75 dark:from-slate-950/65 dark:via-slate-950/78 dark:to-slate-950/70"
      />

      {/* Ambient parallax lighting accents */}
      <ParallaxBlob
        offset={150}
        x={40}
        className="pointer-events-none absolute left-0 top-1/4 h-[300px] w-[300px] rounded-full bg-sky-500/[0.08] blur-[110px] sm:h-[520px] sm:w-[520px]"
      />
      <ParallaxBlob
        offset={-140}
        x={-35}
        className="pointer-events-none absolute bottom-1/4 right-0 h-[260px] w-[260px] rounded-full bg-purple-500/[0.08] blur-[110px] sm:h-[420px] sm:w-[420px]"
      />

      <div className="container relative z-10 mx-auto max-w-6xl px-4 sm:px-6">
        {/* Section Header */}
        <motion.div
          initial={reduced ? { opacity: 1 } : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="relative mb-8 sm:mb-10"
        >
          {/* Decorative animated header particles */}
          {!reduced && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 hidden sm:block"
            >
              {HEADER_PARTICLES.map((p, idx) => (
                <motion.span
                  key={idx}
                  className="absolute rounded-full bg-sky-400/50 dark:bg-sky-300/40"
                  style={{ left: p.left, top: p.top, width: p.size, height: p.size }}
                  animate={{ y: [0, -8, 0], opacity: [0.25, 0.8, 0.25] }}
                  transition={{
                    duration: 4.5 + idx * 0.6,
                    delay: p.delay,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                />
              ))}
            </div>
          )}

          <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <span className="eyebrow">{t.projects.eyebrow}</span>

              <h2 className="mt-3 flex flex-wrap items-center gap-2.5 text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl lg:text-5xl">
                <span>{t.projects.titlePrefix}</span>
                <span className="text-gradient">{t.projects.titleGradient}</span>
                <motion.span
                  aria-hidden="true"
                  animate={reduced ? undefined : { rotate: [0, 12, -8, 0], scale: [1, 1.1, 1] }}
                  transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                  className="inline-flex text-amber-500 dark:text-amber-400"
                >
                  <Sparkles size={22} />
                </motion.span>
              </h2>

              <motion.p
                initial={reduced ? { opacity: 1 } : { opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300/90 sm:text-base"
              >
                {t.projects.subtitle}
              </motion.p>
            </div>

            {/* Upgraded View All Projects Action */}
            <a
              href="https://github.com/nabilrobbani84-debug?tab=repositories"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex min-h-[44px] shrink-0 items-center gap-2 self-start rounded-full border border-slate-200/90 bg-white/90 px-4 py-2 text-xs font-semibold text-slate-800 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-sky-500/50 hover:text-sky-600 dark:border-white/12 dark:bg-white/[0.06] dark:text-slate-100 dark:hover:border-sky-400/50 dark:hover:bg-white/10 dark:hover:text-sky-300 sm:text-sm md:self-end"
            >
              <span>{t.projects.viewAllGithub}</span>
              <ArrowUpRight
                size={16}
                aria-hidden="true"
                className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </a>
          </div>
        </motion.div>

        {/* Pill Category Filter Navigation (horizontal scroll on narrow mobile screens) */}
        <motion.div
          initial={reduced ? { opacity: 1 } : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45, delay: 0.14 }}
          className="mb-8 -mx-4 px-4 sm:mx-0 sm:px-0"
        >
          <div
            role="tablist"
            aria-label="Project categories"
            className="no-scrollbar flex items-center gap-2 overflow-x-auto pb-1.5"
          >
            {FILTER_CONFIG.map(({ key, labelKey }) => {
              const isActive = filter === key;
              const label =
                t.projects.filterLabels[
                  labelKey as keyof typeof t.projects.filterLabels
                ] || key;
              const count =
                key === "All"
                  ? projectsList.length
                  : projectsList.filter((p) => p.category === key).length;

              return (
                <button
                  key={key}
                  id={`filter-${key.toLowerCase().replace(/\s+/g, "-")}`}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => {
                    setFilter(key);
                    setShowAll(false);
                    setActiveModalIndex(null);
                  }}
                  className={`relative inline-flex min-h-[40px] shrink-0 cursor-pointer items-center gap-2 rounded-full border px-4 py-2 text-xs font-semibold transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 sm:px-5 sm:text-sm ${
                    isActive
                      ? "border-transparent text-white"
                      : "border-slate-200/90 bg-white/85 text-slate-700 hover:border-sky-400/60 hover:text-slate-950 dark:border-white/12 dark:bg-white/[0.05] dark:text-slate-300 dark:hover:border-sky-400/50 dark:hover:text-white"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="projects-active-filter-pill"
                      className="absolute inset-0 rounded-full bg-gradient-to-r from-sky-500 via-blue-500 to-indigo-500 shadow-md shadow-sky-500/25"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  )}
                  <span className="relative z-10">{label}</span>
                  <span
                    className={`relative z-10 rounded-full px-1.5 py-0.5 text-[10px] font-bold ${
                      isActive
                        ? "bg-white/20 text-white"
                        : "bg-slate-200/80 text-slate-600 dark:bg-white/10 dark:text-slate-300"
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Responsive Project Grid (3 desktop >=1280px / 2 tablet 768-1279px / 1 mobile) */}
        <motion.div
          layout={!reduced}
          className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3"
        >
          <AnimatePresence mode="popLayout" initial={false}>
            {visibleProjects.map((project, index) => (
              <ProjectCard
                key={project.id}
                project={project}
                index={index}
                onOpen={handleOpenProject}
                registerTrigger={registerTrigger}
              />
            ))}
          </AnimatePresence>
        </motion.div>

        {filteredProjects.length === 0 && (
          <p className="py-12 text-center text-sm text-slate-500 dark:text-slate-400">
            {t.projects.emptyCategory}
          </p>
        )}

        {/* Expand / Collapse All Projects in Category */}
        {filteredProjects.length > INITIAL_VISIBLE && (
          <div className="mt-10 flex justify-center">
            <motion.button
              type="button"
              whileHover={reduced ? undefined : { y: -2 }}
              whileTap={reduced ? undefined : { scale: 0.98 }}
              onClick={() => setShowAll((prev) => !prev)}
              className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full border border-slate-200/90 bg-white/95 px-6 py-2.5 text-sm font-semibold text-slate-800 shadow-sm transition-colors hover:border-sky-500/50 hover:text-sky-600 dark:border-white/12 dark:bg-white/[0.06] dark:text-slate-100 dark:hover:border-sky-400/50 dark:hover:bg-white/10 dark:hover:text-sky-300"
            >
              <span>
                {showAll
                  ? t.projects.showLess
                  : `${t.projects.showAll} (${filteredProjects.length})`}
              </span>
              <ChevronDown
                size={16}
                aria-hidden="true"
                className={`transition-transform duration-200 ${
                  showAll ? "rotate-180" : ""
                }`}
              />
            </motion.button>
          </div>
        )}

        {/* Footer GitHub Note */}
        <p className="mt-8 text-center text-sm text-slate-500 dark:text-slate-400">
          {t.projects.footerNote}{" "}
          <a
            href="https://github.com/nabilrobbani84-debug?tab=repositories"
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-sky-600 underline underline-offset-4 transition-colors hover:text-indigo-600 dark:text-sky-400 dark:hover:text-sky-300"
          >
            {t.projects.footerLink}
          </a>
        </p>
      </div>

      {/* Interactive Project Detail Modal */}
      <ProjectDetailModal
        project={activeProject}
        projects={filteredProjects}
        currentIndex={activeModalIndex ?? 0}
        direction={modalDirection}
        onClose={handleCloseModal}
        onNavigate={handleNavigateModal}
      />
    </section>
  );
}

export default FeaturedProjects;
