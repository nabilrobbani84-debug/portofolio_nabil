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
} from "lucide-react";
import type { Project, TechStackGroups } from "@/lib/projects";
import { useLanguage } from "../LanguageProvider";
import { useSafeReducedMotion } from "../ScrollAnimation";
import { EASE_STUDIO } from "../motion/MotionPrimitives";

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
}> = [
  { key: "frontend", icon: Layers },
  { key: "backend", icon: Server },
  { key: "database", icon: Database },
  { key: "infrastructure", icon: Cloud },
  { key: "tools", icon: Wrench },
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

  useEffect(() => {
    if (!project) return;
    scrollContainerRef.current?.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
  }, [project, reduced]);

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
          className="fixed inset-0 z-[110] flex items-center justify-center bg-black/75 p-2.5 backdrop-blur-md sm:p-5 lg:p-8"
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-detail-modal-title"
            initial={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.97, y: 10 }}
            transition={{ duration: reduced ? 0.1 : 0.26, ease: EASE_STUDIO }}
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[92dvh] w-full max-w-6xl flex-col overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-[var(--surface)] text-[var(--fg)] shadow-2xl"
          >
            {/* Top Header */}
            <div className="flex shrink-0 items-center justify-between gap-3 border-b border-[var(--border)] bg-[var(--surface)] px-4 py-3.5 sm:px-6">
              <div className="flex min-w-0 items-center gap-2.5">
                <span className="rounded-md border border-[var(--border-strong)] bg-[var(--bg-subtle)] px-2.5 py-1 font-mono text-xs font-semibold text-[var(--accent)]">
                  {project.number}
                </span>
                <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--fg-muted)]">
                  {project.category}
                </span>
                {project.status && (
                  <span className="hidden rounded border border-[var(--border)] bg-[var(--bg-subtle)] px-2 py-0.5 font-mono text-[10px] text-[var(--fg-muted)] sm:inline-block">
                    {project.status[lang] || project.status.id}
                  </span>
                )}
              </div>

              <button
                ref={closeButtonRef}
                type="button"
                onClick={onClose}
                aria-label={modalT.close}
                className="group inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--bg-subtle)] text-[var(--fg-muted)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--fg)]"
              >
                <X
                  size={17}
                  aria-hidden="true"
                  className="transition-transform duration-200 group-hover:rotate-90"
                />
              </button>
            </div>

            {/* Scrollable Two-Column Editorial Body */}
            <div
              ref={scrollContainerRef}
              className="flex-1 overflow-y-auto overscroll-contain px-4 py-6 sm:px-6 sm:py-8 lg:px-8"
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={project.id}
                  initial={
                    reduced
                      ? { opacity: 0 }
                      : { opacity: 0, x: direction >= 0 ? 18 : -18 }
                  }
                  animate={{ opacity: 1, x: 0 }}
                  exit={
                    reduced
                      ? { opacity: 0 }
                      : { opacity: 0, x: direction >= 0 ? -18 : 18 }
                  }
                  transition={{ duration: reduced ? 0.1 : 0.2, ease: "easeOut" }}
                  className="grid grid-cols-1 gap-8 lg:grid-cols-12"
                >
                  {/* Left Column: Visual + Links + Grouped Stack */}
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
                            className={`relative overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--bg-subtle)] ${
                              isContained ? "aspect-[4/4.2]" : "aspect-[16/10]"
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
                                  className={`relative h-14 w-24 shrink-0 overflow-hidden rounded-lg border transition-opacity ${
                                    selectedImageIdx === idx
                                      ? "border-[var(--accent)] opacity-100"
                                      : "border-[var(--border)] opacity-60 hover:opacity-100"
                                  }`}
                                >
                                  <Image
                                    src={src}
                                    alt={`${project.title} screenshot ${idx + 1}`}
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

                    {/* Links */}
                    {(project.liveUrl || project.githubUrl || project.documentationUrl) && (
                      <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-subtle)] p-4">
                        <p className="studio-index">{modalT.links}</p>
                        <div className="mt-3 flex flex-wrap gap-2">
                          {project.liveUrl && (
                            <a
                              href={project.liveUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex min-h-[42px] flex-1 items-center justify-center gap-2 rounded-lg bg-[var(--fg)] px-4 py-2 text-xs font-semibold text-[var(--bg)] transition-opacity hover:opacity-90"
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
                              className="inline-flex min-h-[42px] flex-1 items-center justify-center gap-2 rounded-lg border border-[var(--border-strong)] bg-[var(--surface)] px-4 py-2 text-xs font-semibold text-[var(--fg)] transition-colors hover:border-[var(--fg)]"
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
                              className="inline-flex min-h-[40px] w-full items-center justify-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-4 py-2 text-xs font-medium text-[var(--fg-muted)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--fg)]"
                            >
                              <BookOpen size={14} aria-hidden="true" />
                              <span>{t.projects.btnDocs}</span>
                            </a>
                          )}
                        </div>
                      </div>
                    )}

                    {/* Grouped Tech Stack */}
                    <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-subtle)] p-4 sm:p-5">
                      <p className="studio-index">{modalT.techStack}</p>
                      <div className="mt-4 space-y-4">
                        {STACK_GROUP_META.map(({ key, icon: Icon }) => {
                          const items = project.techStack[key];
                          if (!items || items.length === 0) return null;
                          return (
                            <div key={key}>
                              <div className="mb-2 flex items-center gap-1.5 text-xs font-semibold text-[var(--fg)]">
                                <Icon size={13} className="text-[var(--accent)]" aria-hidden="true" />
                                <span>{modalT.groups[key]}</span>
                              </div>
                              <div className="flex flex-wrap gap-1.5">
                                {items.map((tech) => (
                                  <span
                                    key={tech}
                                    className="rounded border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1 font-mono text-[11px] text-[var(--fg-muted)]"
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

                  {/* Right Column: Editorial Breakdown */}
                  <div className="space-y-7 lg:col-span-7">
                    <div className="border-b border-[var(--border)] pb-6">
                      <h2
                        id="project-detail-modal-title"
                        className="text-2xl font-bold tracking-tight text-[var(--fg)] sm:text-3xl"
                      >
                        {project.title}
                      </h2>
                      <p className="mt-3 text-sm leading-7 text-[var(--fg-muted)] sm:text-[15px]">
                        {project.fullDescription[lang] || project.fullDescription.id}
                      </p>
                    </div>

                    <div className="space-y-4">
                      <h3 className="studio-index text-[var(--accent)]">
                        {modalT.backgroundProblem}
                      </h3>
                      <p className="text-sm leading-7 text-[var(--fg-muted)]">
                        {project.backgroundAndProblem[lang] || project.backgroundAndProblem.id}
                      </p>

                      <div className="pt-2">
                        <h4 className="text-xs font-semibold uppercase tracking-wider text-[var(--fg)]">
                          {modalT.objectives}
                        </h4>
                        <ul className="mt-2.5 space-y-2 text-sm leading-relaxed text-[var(--fg-muted)]">
                          {(project.objectives[lang] || project.objectives.id).map((obj) => (
                            <li key={obj} className="flex items-start gap-2.5">
                              <span
                                aria-hidden="true"
                                className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]"
                              />
                              <span>{obj}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="border-t border-[var(--border)] pt-6">
                      <h3 className="studio-index text-[var(--accent)]">
                        {modalT.keyFeatures}
                      </h3>
                      <ul className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                        {(project.features[lang] || project.features.id).map((feat) => (
                          <li
                            key={feat}
                            className="flex items-start gap-2.5 rounded-lg border border-[var(--border)] bg-[var(--bg-subtle)] p-3.5 text-xs leading-relaxed text-[var(--fg)] sm:text-sm"
                          >
                            <CheckCircle2
                              size={15}
                              aria-hidden="true"
                              className="mt-0.5 shrink-0 text-[var(--accent)]"
                            />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="border-t border-[var(--border)] pt-6">
                      <h3 className="studio-index text-[var(--accent)]">
                        {modalT.architecture}
                      </h3>
                      <p className="mt-2.5 text-sm leading-7 text-[var(--fg-muted)]">
                        {project.architecture[lang] || project.architecture.id}
                      </p>
                    </div>

                    {project.role && (
                      <div className="border-t border-[var(--border)] pt-6">
                        <h3 className="studio-index text-[var(--accent)]">
                          {modalT.role}
                        </h3>
                        <p className="mt-2.5 text-sm leading-7 text-[var(--fg-muted)]">
                          {project.role[lang] || project.role.id}
                        </p>
                      </div>
                    )}

                    {project.challenges &&
                      project.solutions &&
                      (project.challenges[lang] || project.challenges.id).length > 0 && (
                        <div className="border-t border-[var(--border)] pt-6">
                          <h3 className="studio-index text-[var(--accent)]">
                            {modalT.challengesSolutions}
                          </h3>
                          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                            <div className="rounded-lg border border-[var(--border)] bg-[var(--bg-subtle)] p-4">
                              <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--fg)]">
                                {modalT.challengeLabel}
                              </p>
                              <ul className="mt-2.5 space-y-2 text-xs leading-relaxed text-[var(--fg-muted)] sm:text-sm">
                                {(project.challenges[lang] || project.challenges.id).map(
                                  (item) => (
                                    <li key={item}>{item}</li>
                                  )
                                )}
                              </ul>
                            </div>

                            <div className="rounded-lg border border-[var(--border)] bg-[var(--bg-subtle)] p-4">
                              <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--accent)]">
                                {modalT.solutionLabel}
                              </p>
                              <ul className="mt-2.5 space-y-2 text-xs leading-relaxed text-[var(--fg-muted)] sm:text-sm">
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

            {/* Bottom Prev / Next Bar */}
            {total > 1 && (
              <div className="flex shrink-0 items-center justify-between gap-2 border-t border-[var(--border)] bg-[var(--bg-subtle)] px-4 py-3 sm:px-6">
                <button
                  type="button"
                  onClick={() => {
                    setSelectedImageIdx(0);
                    onNavigate(prevIndex, -1);
                  }}
                  className="group inline-flex min-h-[42px] max-w-[42%] items-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-left transition-colors hover:border-[var(--border-strong)] sm:px-4"
                >
                  <ChevronLeft
                    size={16}
                    aria-hidden="true"
                    className="shrink-0 text-[var(--fg-muted)] transition-transform group-hover:-translate-x-0.5 group-hover:text-[var(--fg)]"
                  />
                  <span className="min-w-0">
                    <span className="block font-mono text-[10px] uppercase tracking-wider text-[var(--fg-muted)]">
                      {modalT.previous}
                    </span>
                    {prevProject && (
                      <span className="hidden truncate text-xs font-semibold text-[var(--fg)] sm:block">
                        {prevProject.number}. {prevProject.title}
                      </span>
                    )}
                  </span>
                </button>

                <span className="shrink-0 font-mono text-xs text-[var(--fg-muted)]">
                  {String(currentIndex + 1).padStart(2, "0")} /{" "}
                  {String(total).padStart(2, "0")}
                </span>

                <button
                  type="button"
                  onClick={() => {
                    setSelectedImageIdx(0);
                    onNavigate(nextIndex, 1);
                  }}
                  className="group inline-flex min-h-[42px] max-w-[42%] items-center justify-end gap-2 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-right transition-colors hover:border-[var(--border-strong)] sm:px-4"
                >
                  <span className="min-w-0">
                    <span className="block font-mono text-[10px] uppercase tracking-wider text-[var(--fg-muted)]">
                      {modalT.next}
                    </span>
                    {nextProject && (
                      <span className="hidden truncate text-xs font-semibold text-[var(--fg)] sm:block">
                        {nextProject.number}. {nextProject.title}
                      </span>
                    )}
                  </span>
                  <ChevronRight
                    size={16}
                    aria-hidden="true"
                    className="shrink-0 text-[var(--fg-muted)] transition-transform group-hover:translate-x-0.5 group-hover:text-[var(--fg)]"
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
