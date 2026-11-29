"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  X,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Github,
  BookOpen,
  CheckCircle2,
  Layers,
  Server,
  Database,
  Cloud,
  Wrench,
  Target,
  Cpu,
  UserCheck,
  Lightbulb,
  AlertTriangle,
} from "lucide-react";
import type { Project, TechStackGroups } from "@/lib/projects";
import { useLanguage } from "../LanguageProvider";
import { useSafeReducedMotion } from "../ScrollAnimation";

interface ProjectDetailModalProps {
  project: Project | null;
  projects: Project[];
  currentIndex: number;
  direction: number;
  onClose: () => void;
  onNavigate: (nextIndex: number, dir: number) => void;
}

const STACK_GROUP_META: Array<{
  key: keyof TechStackGroups;
  icon: typeof Layers;
  colorClass: string;
}> = [
  { key: "frontend", icon: Layers, colorClass: "text-sky-600 dark:text-sky-400" },
  { key: "backend", icon: Server, colorClass: "text-indigo-600 dark:text-indigo-400" },
  { key: "database", icon: Database, colorClass: "text-emerald-600 dark:text-emerald-400" },
  { key: "infrastructure", icon: Cloud, colorClass: "text-cyan-600 dark:text-cyan-400" },
  { key: "tools", icon: Wrench, colorClass: "text-purple-600 dark:text-purple-400" },
];

export default function ProjectDetailModal({
  project,
  projects,
  currentIndex,
  direction,
  onClose,
  onNavigate,
}: ProjectDetailModalProps) {
  const { lang, t } = useLanguage();
  const reduced = useSafeReducedMotion();

  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [selectedImageIdx, setSelectedImageIdx] = useState(0);

  const isOpen = Boolean(project);
  const total = projects.length;
  const prevIndex = total > 0 ? (currentIndex - 1 + total) % total : 0;
  const nextIndex = total > 0 ? (currentIndex + 1) % total : 0;
  const prevProject = total > 1 ? projects[prevIndex] : null;
  const nextProject = total > 1 ? projects[nextIndex] : null;

  // Lock background page scroll cleanly while modal is active
  useEffect(() => {
    if (!isOpen) return;
    const prevBodyOverflow = document.body.style.overflow;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";

    const focusId = window.requestAnimationFrame(() => {
      closeButtonRef.current?.focus();
    });

    return () => {
      window.cancelAnimationFrame(focusId);
      document.body.style.overflow = prevBodyOverflow;
      document.documentElement.style.overflow = prevHtmlOverflow;
    };
  }, [isOpen]);

  // Reset modal internal scroll when switching projects
  useEffect(() => {
    if (!project) return;
    scrollContainerRef.current?.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
  }, [project, reduced]);

  // Keyboard shortcuts: Escape to close, ArrowLeft / ArrowRight for Prev / Next
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
      } else if (event.key === "ArrowLeft" && total > 1) {
        event.preventDefault();
        setSelectedImageIdx(0);
        onNavigate(prevIndex, -1);
      } else if (event.key === "ArrowRight" && total > 1) {
        event.preventDefault();
        setSelectedImageIdx(0);
        onNavigate(nextIndex, 1);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, onClose, onNavigate, prevIndex, nextIndex, total]);

  if (typeof document === "undefined") return null;

  const modalT = t.projects.modal;

  const content = (
    <AnimatePresence>
      {project && (
        <motion.div
          key="project-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduced ? 0.1 : 0.22 }}
          onClick={onClose}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/75 p-2.5 backdrop-blur-md sm:p-5 lg:p-8"
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-detail-modal-title"
            initial={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.95, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 14 }}
            transition={{ duration: reduced ? 0.1 : 0.26, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[92dvh] w-full max-w-6xl flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white text-slate-900 shadow-2xl shadow-black/40 dark:border-white/12 dark:bg-slate-950 dark:text-white sm:rounded-3xl"
          >
            {/* Accent Top Hairline */}
            <div
              aria-hidden="true"
              className={`h-1 w-full shrink-0 bg-gradient-to-r ${project.accent}`}
            />

            {/* Sticky Top Header */}
            <div className="flex shrink-0 items-center justify-between gap-3 border-b border-slate-200/80 bg-white/95 px-4 py-3.5 backdrop-blur-md dark:border-white/10 dark:bg-slate-950/95 sm:px-6 sm:py-4">
              <div className="flex min-w-0 items-center gap-2.5 sm:gap-3">
                <span
                  className={`inline-flex h-8 min-w-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-br ${project.accent} px-2.5 text-xs font-bold text-white shadow-sm`}
                >
                  {project.number}
                </span>
                <span className="rounded-full border border-sky-500/30 bg-sky-500/10 px-2.5 py-0.5 text-[11px] font-semibold text-sky-700 dark:border-sky-400/25 dark:bg-sky-400/10 dark:text-sky-300">
                  {project.category}
                </span>
                {project.status && (
                  <span className="hidden rounded-full border border-slate-200 bg-slate-100 px-2.5 py-0.5 text-[11px] font-medium text-slate-600 dark:border-white/10 dark:bg-white/[0.06] dark:text-slate-300 sm:inline-flex">
                    {project.status[lang] || project.status.id}
                  </span>
                )}
              </div>

              <button
                ref={closeButtonRef}
                type="button"
                onClick={onClose}
                aria-label={modalT.close}
                className="group inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-slate-200 bg-slate-100 text-slate-600 transition-all duration-200 hover:border-slate-300 hover:bg-slate-200 hover:text-slate-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 dark:border-white/10 dark:bg-white/[0.06] dark:text-slate-300 dark:hover:border-white/25 dark:hover:bg-white/15 dark:hover:text-white"
              >
                <X
                  size={18}
                  aria-hidden="true"
                  className="transition-transform duration-200 group-hover:rotate-90"
                />
              </button>
            </div>

            {/* Scrollable Two-Column Editorial Body */}
            <div
              ref={scrollContainerRef}
              className="flex-1 overflow-y-auto overscroll-contain px-4 py-5 sm:px-6 sm:py-7 lg:px-8"
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={project.id}
                  initial={
                    reduced
                      ? { opacity: 0 }
                      : { opacity: 0, x: direction >= 0 ? 22 : -22 }
                  }
                  animate={{ opacity: 1, x: 0 }}
                  exit={
                    reduced
                      ? { opacity: 0 }
                      : { opacity: 0, x: direction >= 0 ? -22 : 22 }
                  }
                  transition={{ duration: reduced ? 0.1 : 0.22, ease: "easeOut" }}
                  className="grid grid-cols-1 gap-7 lg:grid-cols-12 lg:gap-8"
                >
                  {/* Left Column: Visual Showcase + Links + Grouped Tech Stack */}
                  <div className="space-y-6 lg:col-span-5">
                    {(() => {
                      const gallery =
                        project.gallery && project.gallery.length > 0
                          ? project.gallery
                          : [project.thumbnail];
                      const activeSrc = gallery[selectedImageIdx] || project.thumbnail;
                      const isContained = project.thumbnailFit === "contain";

                      return (
                        <div className="space-y-3">
                          <div
                            className={`relative overflow-hidden rounded-2xl border border-slate-200/90 shadow-lg dark:border-white/10 ${
                              isContained
                                ? "aspect-[4/4.2] bg-gradient-to-br from-slate-100 via-slate-50 to-slate-200/70 dark:from-slate-800/80 dark:via-slate-900 dark:to-slate-950"
                                : "aspect-[16/10] bg-slate-100 dark:bg-slate-900"
                            }`}
                          >
                            <Image
                              src={activeSrc}
                              alt={project.title}
                              fill
                              sizes="(max-width: 1024px) 92vw, 40vw"
                              className={
                                isContained
                                  ? "object-contain p-4"
                                  : "object-cover object-top"
                              }
                            />
                          </div>

                          {gallery.length > 1 && (
                            <div className="flex gap-2 overflow-x-auto pb-1">
                              {gallery.map((src, idx) => (
                                <button
                                  key={`${src}-${idx}`}
                                  type="button"
                                  onClick={() => setSelectedImageIdx(idx)}
                                  className={`relative h-14 w-24 shrink-0 cursor-pointer overflow-hidden rounded-lg border-2 transition-all ${
                                    selectedImageIdx === idx
                                      ? "border-sky-500 ring-2 ring-sky-500/25"
                                      : "border-slate-200 opacity-70 hover:opacity-100 dark:border-white/10"
                                  }`}
                                >
                                  <Image
                                    src={src}
                                    alt={`${project.title} preview ${idx + 1}`}
                                    fill
                                    sizes="96px"
                                    className="object-cover"
                                  />
                                </button>
                              ))}
                            </div>
                          )}
                        </div>
                      );
                    })()}

                    {/* Project Links */}
                    {(project.liveUrl || project.githubUrl || project.documentationUrl) && (
                      <div className="rounded-2xl border border-slate-200/80 bg-slate-50/90 p-4 dark:border-white/10 dark:bg-white/[0.03]">
                        <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                          {modalT.links}
                        </h3>
                        <div className="mt-3 flex flex-wrap gap-2.5">
                          {project.liveUrl && (
                            <a
                              href={project.liveUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className={`inline-flex min-h-[42px] flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-r ${project.accent} px-4 py-2 text-xs font-semibold text-white shadow-md transition-transform duration-200 hover:scale-[1.02]`}
                            >
                              <ExternalLink size={14} aria-hidden="true" />
                              <span>{t.projects.btnDemo}</span>
                            </a>
                          )}

                          {project.githubUrl && (
                            <a
                              href={project.githubUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex min-h-[42px] flex-1 items-center justify-center gap-2 rounded-xl border border-slate-300/80 bg-white px-4 py-2 text-xs font-semibold text-slate-800 transition-colors hover:border-sky-500/50 hover:text-sky-600 dark:border-white/15 dark:bg-white/[0.06] dark:text-white dark:hover:border-sky-400/50 dark:hover:bg-white/10"
                            >
                              <Github size={14} aria-hidden="true" />
                              <span>{t.projects.btnCode}</span>
                            </a>
                          )}

                          {project.documentationUrl && (
                            <a
                              href={project.documentationUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-medium text-slate-700 transition-colors hover:border-sky-500/40 hover:text-sky-600 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-300 dark:hover:text-white"
                            >
                              <BookOpen size={14} aria-hidden="true" />
                              <span>{t.projects.btnDocs}</span>
                            </a>
                          )}
                        </div>
                      </div>
                    )}

                    {/* Grouped Technology Stack */}
                    <div className="rounded-2xl border border-slate-200/80 bg-slate-50/90 p-4 sm:p-5 dark:border-white/10 dark:bg-white/[0.03]">
                      <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                        {modalT.techStack}
                      </h3>

                      <div className="mt-4 space-y-4">
                        {STACK_GROUP_META.map(({ key, icon: Icon, colorClass }) => {
                          const items = project.techStack[key];
                          if (!items || items.length === 0) return null;
                          return (
                            <div key={key}>
                              <div className="mb-2 flex items-center gap-1.5 text-xs font-semibold text-slate-700 dark:text-slate-200">
                                <Icon size={13} className={colorClass} aria-hidden="true" />
                                <span>{modalT.groups[key]}</span>
                              </div>
                              <div className="flex flex-wrap gap-1.5">
                                {items.map((tech) => (
                                  <span
                                    key={tech}
                                    className="rounded-lg border border-slate-200/90 bg-white px-2.5 py-1 text-[11px] font-medium text-slate-700 dark:border-white/10 dark:bg-slate-900/90 dark:text-slate-200"
                                  >
                                    {tech}
                                  </span>
                                ))}
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  </div>

                  {/* Right Column: Editorial Project Breakdown */}
                  <div className="space-y-6 lg:col-span-7">
                    <div>
                      <h2
                        id="project-detail-modal-title"
                        className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-3xl"
                      >
                        {project.title}
                      </h2>
                      <p className="mt-3 text-sm leading-7 text-slate-600 dark:text-slate-300 sm:text-[15px]">
                        {project.fullDescription[lang] || project.fullDescription.id}
                      </p>
                    </div>

                    {/* Background & Problem + Objectives */}
                    <div className="rounded-2xl border border-slate-200/80 bg-slate-50/80 p-5 dark:border-white/10 dark:bg-white/[0.03]">
                      <div className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white">
                        <Target size={16} className="text-sky-500 dark:text-sky-400" aria-hidden="true" />
                        <h3>{modalT.backgroundProblem}</h3>
                      </div>
                      <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                        {project.backgroundAndProblem[lang] || project.backgroundAndProblem.id}
                      </p>

                      <div className="mt-4 border-t border-slate-200/80 pt-4 dark:border-white/10">
                        <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                          {modalT.objectives}
                        </h4>
                        <ul className="mt-2.5 space-y-2">
                          {(project.objectives[lang] || project.objectives.id).map((obj) => (
                            <li
                              key={obj}
                              className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-700 dark:text-slate-300"
                            >
                              <span
                                aria-hidden="true"
                                className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-500 dark:bg-sky-400"
                              />
                              <span>{obj}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    {/* Key Features */}
                    <div>
                      <h3 className="text-sm font-bold uppercase tracking-wider text-slate-900 dark:text-white">
                        {modalT.keyFeatures}
                      </h3>
                      <ul className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                        {(project.features[lang] || project.features.id).map((feature) => (
                          <li
                            key={feature}
                            className="flex items-start gap-2.5 rounded-xl border border-slate-200/80 bg-white p-3.5 text-xs leading-relaxed text-slate-700 shadow-xs dark:border-white/10 dark:bg-white/[0.03] dark:text-slate-200 sm:text-sm"
                          >
                            <CheckCircle2
                              size={16}
                              aria-hidden="true"
                              className="mt-0.5 shrink-0 text-sky-500 dark:text-sky-400"
                            />
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Architecture & Technical Implementation */}
                    <div className="rounded-2xl border border-slate-200/80 bg-white p-5 dark:border-white/10 dark:bg-white/[0.03]">
                      <div className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white">
                        <Cpu size={16} className="text-indigo-500 dark:text-indigo-400" aria-hidden="true" />
                        <h3>{modalT.architecture}</h3>
                      </div>
                      <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                        {project.architecture[lang] || project.architecture.id}
                      </p>
                    </div>

                    {/* Role & Contributions */}
                    {project.role && (
                      <div className="rounded-2xl border border-slate-200/80 bg-white p-5 dark:border-white/10 dark:bg-white/[0.03]">
                        <div className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white">
                          <UserCheck size={16} className="text-emerald-500 dark:text-emerald-400" aria-hidden="true" />
                          <h3>{modalT.role}</h3>
                        </div>
                        <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                          {project.role[lang] || project.role.id}
                        </p>
                      </div>
                    )}

                    {/* Challenges & Solutions */}
                    {project.challenges &&
                      project.solutions &&
                      (project.challenges[lang] || project.challenges.id).length > 0 && (
                        <div className="space-y-3">
                          <h3 className="text-sm font-bold uppercase tracking-wider text-slate-900 dark:text-white">
                            {modalT.challengesSolutions}
                          </h3>
                          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                            <div className="rounded-2xl border border-amber-500/25 bg-amber-500/[0.06] p-4 dark:border-amber-400/20 dark:bg-amber-400/[0.05]">
                              <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-amber-700 dark:text-amber-300">
                                <AlertTriangle size={14} aria-hidden="true" />
                                <span>{modalT.challengeLabel}</span>
                              </div>
                              <ul className="mt-2.5 space-y-2 text-xs leading-relaxed text-slate-700 dark:text-slate-300 sm:text-sm">
                                {(project.challenges[lang] || project.challenges.id).map(
                                  (item) => (
                                    <li key={item}>{item}</li>
                                  )
                                )}
                              </ul>
                            </div>

                            <div className="rounded-2xl border border-emerald-500/25 bg-emerald-500/[0.06] p-4 dark:border-emerald-400/20 dark:bg-emerald-400/[0.05]">
                              <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-300">
                                <Lightbulb size={14} aria-hidden="true" />
                                <span>{modalT.solutionLabel}</span>
                              </div>
                              <ul className="mt-2.5 space-y-2 text-xs leading-relaxed text-slate-700 dark:text-slate-300 sm:text-sm">
                                {(project.solutions[lang] || project.solutions.id).map(
                                  (item) => (
                                    <li key={item}>{item}</li>
                                  )
                                )}
                              </ul>
                            </div>
                          </div>
                        </div>
                      )}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Sticky Bottom Previous / Next Navigation Bar */}
            {total > 1 && (
              <div className="flex shrink-0 items-center justify-between gap-2 border-t border-slate-200/80 bg-slate-50/95 px-4 py-3 backdrop-blur-md dark:border-white/10 dark:bg-slate-900/95 sm:px-6">
                <button
                  type="button"
                  onClick={() => {
                    setSelectedImageIdx(0);
                    onNavigate(prevIndex, -1);
                  }}
                  className="group inline-flex min-h-[42px] max-w-[42%] cursor-pointer items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 text-left transition-all hover:border-sky-500/40 hover:text-sky-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 dark:border-white/10 dark:bg-white/[0.05] dark:hover:border-sky-400/40 dark:hover:text-sky-300 sm:px-4"
                >
                  <ChevronLeft
                    size={16}
                    aria-hidden="true"
                    className="shrink-0 transition-transform duration-200 group-hover:-translate-x-0.5"
                  />
                  <span className="min-w-0">
                    <span className="block text-[10px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      {modalT.previous}
                    </span>
                    {prevProject && (
                      <span className="hidden truncate text-xs font-semibold text-slate-800 dark:text-white sm:block">
                        {prevProject.number}. {prevProject.title}
                      </span>
                    )}
                  </span>
                </button>

                <span className="shrink-0 rounded-full border border-slate-200 bg-white px-3 py-1 font-mono text-xs font-semibold text-slate-600 dark:border-white/10 dark:bg-white/[0.05] dark:text-slate-300">
                  {String(currentIndex + 1).padStart(2, "0")} /{" "}
                  {String(total).padStart(2, "0")}
                </span>

                <button
                  type="button"
                  onClick={() => {
                    setSelectedImageIdx(0);
                    onNavigate(nextIndex, 1);
                  }}
                  className="group inline-flex min-h-[42px] max-w-[42%] cursor-pointer items-center justify-end gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 text-right transition-all hover:border-sky-500/40 hover:text-sky-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 dark:border-white/10 dark:bg-white/[0.05] dark:hover:border-sky-400/40 dark:hover:text-sky-300 sm:px-4"
                >
                  <span className="min-w-0">
                    <span className="block text-[10px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      {modalT.next}
                    </span>
                    {nextProject && (
                      <span className="hidden truncate text-xs font-semibold text-slate-800 dark:text-white sm:block">
                        {nextProject.number}. {nextProject.title}
                      </span>
                    )}
                  </span>
                  <ChevronRight
                    size={16}
                    aria-hidden="true"
                    className="shrink-0 transition-transform duration-200 group-hover:translate-x-0.5"
                  />
                </button>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );

  return createPortal(content, document.body);
}
