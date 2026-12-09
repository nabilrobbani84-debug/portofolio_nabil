"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import {
  DirectionalReveal,
  DividerReveal,
  FadeUpReveal,
  MaskReveal,
  SPRING_APPLE,
  useSafeReducedMotion,
} from "./motion/MotionPrimitives";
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

  // Allow direct opening from Skills inspector links
  useEffect(() => {
    const onOpenProject = (event: Event) => {
      const custom = event as CustomEvent<{ projectId?: string }>;
      const targetId = custom.detail?.projectId;
      if (!targetId) return;
      const idxInAll = projectsList.findIndex((p) => p.id === targetId);
      if (idxInAll === -1) return;
      setFilter("All");
      lastTriggerIdRef.current = targetId;
      setModalDirection(1);
      setActiveModalIndex(idxInAll);
    };
    window.addEventListener("portfolio:open-project", onOpenProject);
    return () => window.removeEventListener("portfolio:open-project", onOpenProject);
  }, []);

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
      className="relative border-t border-[var(--border)] bg-[var(--bg-subtle)]/88 py-14 backdrop-blur-[2px] sm:py-20 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-10 xl:max-w-7xl">
        {/* Section Header */}
        <div className="flex flex-col gap-5 pb-6 sm:pb-8 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <FadeUpReveal distance={14}>
              <span className="apple-eyebrow">05 · {t.projects.eyebrow}</span>
            </FadeUpReveal>
            <MaskReveal delay={0.04} className="mt-2.5">
              <h2 className="apple-section-title">
                {t.projects.titlePrefix}{" "}
                <span className="studio-serif font-normal text-[var(--accent)]">
                  {t.projects.titleGradient}
                </span>
              </h2>
            </MaskReveal>
            <FadeUpReveal delay={0.1} distance={14}>
              <p className="apple-body mt-3">{t.projects.subtitle}</p>
            </FadeUpReveal>
          </div>

          <DirectionalReveal
            direction="right"
            distance={16}
            delay={0.08}
            className="self-start md:self-end"
          >
            <a
              href="https://github.com/nabilrobbani84-debug?tab=repositories"
              target="_blank"
              rel="noopener noreferrer"
              className="apple-card-interactive group inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-full px-5 py-2.5 text-[13px] font-semibold text-[var(--fg)] active:scale-[0.97]"
            >
              <span>{t.projects.viewAllGithub}</span>
              <ArrowUpRight
                size={15}
                strokeWidth={1.9}
                aria-hidden="true"
                className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </a>
          </DirectionalReveal>
        </div>

        <DividerReveal delay={0.06} />

        {/* Mobile-Native Edge-to-Edge Scrollable Pill Filter */}
        <FadeUpReveal
          delay={0.06}
          distance={12}
          className="mt-6 -mx-4 px-4 sm:mx-0 sm:mt-7 sm:px-0"
        >
          <div
            role="tablist"
            aria-label="Project categories"
            className="no-scrollbar flex snap-x snap-mandatory items-center gap-2 overflow-x-auto pb-1.5"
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
                  className={`relative inline-flex min-h-[42px] shrink-0 snap-start items-center gap-2 rounded-full border px-4 py-2 text-[13px] font-semibold transition-colors active:scale-95 ${
                    isActive
                      ? "border-transparent text-[var(--bg)]"
                      : "border-[var(--border)] bg-[var(--surface)] text-[var(--fg-muted)] hover:border-[var(--border-strong)] hover:text-[var(--fg)]"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="projects-filter-indicator"
                      className="absolute inset-0 rounded-full bg-[var(--fg)] shadow-sm"
                      transition={reduced ? { duration: 0.01 } : SPRING_APPLE}
                    />
                  )}
                  <span className="relative z-10">{label}</span>
                  <span
                    className={`relative z-10 rounded-full px-1.5 py-0.5 text-[11px] font-semibold tabular-nums ${
                      isActive
                        ? "bg-[var(--bg)]/18 text-[var(--bg)]"
                        : "bg-[var(--surface-raised)] text-[var(--fg-faint)]"
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </FadeUpReveal>

        {/* Flagship Editorial Showcase Cards */}
        <div className="mt-6 space-y-5 sm:mt-8 sm:space-y-6">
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
          <div className="mt-12 sm:mt-16">
            <div className="mb-6">
              <FadeUpReveal distance={12}>
                <div className="flex items-center justify-between pb-3">
                  <span className="apple-eyebrow">
                    {lang === "id" ? "Arsip Proyek Lainnya" : "Selected Archive"}
                  </span>
                  <span className="rounded-full bg-[var(--surface)] px-3 py-1 text-xs font-semibold text-[var(--fg-muted)] tabular-nums border border-[var(--border)]">
                    {visibleArchive.length} / {archiveProjects.length}
                  </span>
                </div>
              </FadeUpReveal>
              <DividerReveal delay={0.05} />
            </div>

            <motion.div
              layout={!reduced}
              className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3 xl:gap-6"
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
              <FadeUpReveal distance={12} className="mt-9 flex justify-center">
                <button
                  type="button"
                  onClick={() => setShowAll((prev) => !prev)}
                  className="apple-card-interactive inline-flex min-h-[46px] items-center gap-2 rounded-full px-6 py-2.5 text-sm font-semibold text-[var(--fg)] active:scale-[0.97]"
                >
                  <span>
                    {showAll
                      ? t.projects.showLess
                      : `${t.projects.showAll} (${filteredProjects.length})`}
                  </span>
                  <ChevronDown
                    size={16}
                    strokeWidth={1.9}
                    aria-hidden="true"
                    className={`transition-transform duration-200 ${
                      showAll ? "rotate-180" : ""
                    }`}
                  />
                </button>
              </FadeUpReveal>
            )}
          </div>
        )}
      </div>

      {/* Interactive Project Detail Sheet / Modal */}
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
