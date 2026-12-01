"use client";

import { useCallback, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import { SectionReveal } from "./motion/MotionPrimitives";
import { useSafeReducedMotion } from "./ScrollAnimation";
import { useLanguage } from "./LanguageProvider";
import { projectsList, type Project, type ProjectCategory } from "@/lib/projects";
import ProjectCard from "./projects/ProjectCard";
import ProjectDetailModal from "./projects/ProjectDetailModal";

const INITIAL_GRID_VISIBLE = 6;

const FILTER_CONFIG = [
  { key: "All", labelKey: "all" },
  { key: "Web Apps", labelKey: "webApps" },
  { key: "Internal Systems", labelKey: "internalSystems" },
  { key: "APIs", labelKey: "apis" },
  { key: "Mobile Apps", labelKey: "mobileApps" },
] as const;

type FilterKey = "All" | ProjectCategory;

export function FeaturedProjects() {
  const { lang, t } = useLanguage();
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

  // Split flagship editorial spreads (top 3 when All, top 1 when filtered) from curated archive grid
  const featuredCount = filter === "All" ? 3 : 1;
  const flagshipProjects = useMemo(
    () => filteredProjects.slice(0, featuredCount),
    [filteredProjects, featuredCount]
  );
  const archiveProjects = useMemo(
    () => filteredProjects.slice(featuredCount),
    [filteredProjects, featuredCount]
  );
  const visibleArchive = useMemo(
    () =>
      showAll ? archiveProjects : archiveProjects.slice(0, INITIAL_GRID_VISIBLE),
    [archiveProjects, showAll]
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
      className="relative border-t border-[var(--border)] bg-[var(--bg-subtle)]/88 py-20 backdrop-blur-[2px] sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        {/* Section Header */}
        <SectionReveal>
          <div className="flex flex-col gap-6 border-b border-[var(--border)] pb-8 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <span className="studio-index">05 / {t.projects.eyebrow}</span>
              <h2 className="mt-3 text-[clamp(1.9rem,3.8vw,3.25rem)] font-bold leading-tight text-[var(--fg)]">
                {t.projects.titlePrefix}{" "}
                <span className="studio-serif font-normal text-[var(--accent)]">
                  {t.projects.titleGradient}
                </span>
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[var(--fg-muted)] sm:text-base">
                {t.projects.subtitle}
              </p>
            </div>

            <a
              href="https://github.com/nabilrobbani84-debug?tab=repositories"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex min-h-[42px] shrink-0 items-center gap-2 self-start rounded-lg border border-[var(--border-strong)] bg-[var(--surface)] px-4 py-2 text-xs font-semibold text-[var(--fg)] transition-colors hover:border-[var(--fg)] md:self-end"
            >
              <span>{t.projects.viewAllGithub}</span>
              <ArrowUpRight
                size={15}
                aria-hidden="true"
                className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </a>
          </div>
        </SectionReveal>

        {/* Category Filter Tabs */}
        <div className="mt-7 -mx-5 px-5 sm:mx-0 sm:px-0">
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
                  className={`relative inline-flex min-h-[40px] shrink-0 items-center gap-2 rounded-lg border px-4 py-2 text-xs font-medium transition-colors sm:text-sm ${
                    isActive
                      ? "border-[var(--fg)] text-[var(--bg)]"
                      : "border-[var(--border)] bg-[var(--surface)] text-[var(--fg-muted)] hover:border-[var(--border-strong)] hover:text-[var(--fg)]"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="projects-filter-indicator"
                      className="absolute inset-0 rounded-[7px] bg-[var(--fg)]"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  )}
                  <span className="relative z-10">{label}</span>
                  <span
                    className={`relative z-10 font-mono text-[11px] ${
                      isActive ? "opacity-75" : "text-[var(--fg-faint)]"
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Flagship Editorial Alternating Spreads */}
        <div className="mt-8 space-y-6">
          <AnimatePresence mode="popLayout" initial={false}>
            {flagshipProjects.map((project, index) => (
              <ProjectCard
                key={project.id}
                project={project}
                index={index}
                variant="featured"
                reversed={index % 2 === 1}
                onOpen={handleOpenProject}
                registerTrigger={registerTrigger}
              />
            ))}
          </AnimatePresence>
        </div>

        {/* Curated Multi-Column Project Archive */}
        {archiveProjects.length > 0 && (
          <div className="mt-14">
            <div className="mb-6 flex items-center justify-between border-b border-[var(--border)] pb-3">
              <span className="studio-index">
                {lang === "id" ? "Arsip Proyek Lainnya" : "Selected Archive"}
              </span>
              <span className="font-mono text-xs text-[var(--fg-muted)]">
                {visibleArchive.length} / {archiveProjects.length}
              </span>
            </div>

            <motion.div
              layout={!reduced}
              className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3"
            >
              <AnimatePresence mode="popLayout" initial={false}>
                {visibleArchive.map((project, index) => (
                  <ProjectCard
                    key={project.id}
                    project={project}
                    index={index}
                    variant="grid"
                    onOpen={handleOpenProject}
                    registerTrigger={registerTrigger}
                  />
                ))}
              </AnimatePresence>
            </motion.div>

            {archiveProjects.length > INITIAL_GRID_VISIBLE && (
              <div className="mt-10 flex justify-center">
                <button
                  type="button"
                  onClick={() => setShowAll((prev) => !prev)}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[var(--border-strong)] bg-[var(--surface)] px-6 py-2.5 text-sm font-medium text-[var(--fg)] transition-colors hover:border-[var(--fg)]"
                >
                  <span>
                    {showAll
                      ? t.projects.showLess
                      : `${t.projects.showAll} (${filteredProjects.length})`}
                  </span>
                  <ChevronDown
                    size={15}
                    aria-hidden="true"
                    className={`transition-transform duration-200 ${
                      showAll ? "rotate-180" : ""
                    }`}
                  />
                </button>
              </div>
            )}
          </div>
        )}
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
