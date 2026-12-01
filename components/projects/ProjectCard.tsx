"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight, ExternalLink, Github } from "lucide-react";
import type { Project } from "@/lib/projects";
import { useLanguage } from "../LanguageProvider";
import { useSafeReducedMotion } from "../ScrollAnimation";
import { EASE_STUDIO } from "../motion/MotionPrimitives";

const MAX_VISIBLE_TECH = 3;

interface ProjectCardProps {
  project: Project;
  index: number;
  variant?: "featured" | "grid";
  reversed?: boolean;
  onOpen: (project: Project, triggerEl: HTMLButtonElement | null) => void;
  registerTrigger?: (id: string, el: HTMLButtonElement | null) => void;
}

export default function ProjectCard({
  project,
  index,
  variant = "grid",
  reversed = false,
  onOpen,
  registerTrigger,
}: ProjectCardProps) {
  const { lang, t } = useLanguage();
  const reduced = useSafeReducedMotion();

  const visibleTech = project.technologies.slice(
    0,
    variant === "featured" ? 5 : MAX_VISIBLE_TECH
  );
  const remainingTechCount = Math.max(
    0,
    project.technologies.length - visibleTech.length
  );
  const shortDesc = project.description[lang] || project.description.id;
  const isContained = project.thumbnailFit === "contain";

  if (variant === "featured") {
    return (
      <motion.article
        layout={!reduced}
        initial={reduced ? { opacity: 1 } : { opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        exit={reduced ? { opacity: 0 } : { opacity: 0, y: 12 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.52, ease: EASE_STUDIO }}
        className="group relative overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface)] transition-colors duration-300 hover:border-[var(--border-strong)]"
      >
        <button
          ref={(el) => registerTrigger?.(project.id, el)}
          type="button"
          onClick={(e) => onOpen(project, e.currentTarget)}
          aria-label={`${t.projects.viewDetails}: ${project.title}`}
          className="absolute inset-0 z-10 cursor-pointer rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--accent)]"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Large Editorial Visual Stage */}
          <div
            className={`relative aspect-[16/10] w-full overflow-hidden bg-[var(--bg-subtle)] lg:col-span-7 lg:aspect-auto lg:min-h-[380px] ${
              reversed
                ? "border-b border-[var(--border)] lg:order-2 lg:border-b-0 lg:border-l"
                : "border-b border-[var(--border)] lg:order-1 lg:border-b-0 lg:border-r"
            }`}
          >
            <Image
              src={project.thumbnail}
              alt={project.title}
              fill
              sizes="(max-width: 1024px) 94vw, 56vw"
              className={`${
                isContained ? "object-contain p-5" : "object-cover object-top"
              } transition-transform duration-700 ease-out group-hover:scale-[1.03]`}
            />

            <div className="pointer-events-none absolute left-4 top-4 flex items-center gap-2">
              <span className="rounded-md border border-white/15 bg-[#09090B]/85 px-2.5 py-1 font-mono text-[11px] font-medium text-zinc-100 backdrop-blur-sm">
                {project.number}
              </span>
              <span className="rounded-md border border-white/15 bg-[#09090B]/80 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-zinc-200 backdrop-blur-sm">
                {project.category}
              </span>
            </div>
          </div>

          {/* Editorial Content Dossier */}
          <div
            className={`flex flex-col justify-between p-6 sm:p-8 lg:col-span-5 ${
              reversed ? "lg:order-1" : "lg:order-2"
            }`}
          >
            <div>
              <div className="flex items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--fg-muted)]">
                <span className="text-[var(--accent)]">
                  {project.status ? project.status[lang] : project.category}
                </span>
                <span>{project.number}</span>
              </div>

              <h3 className="mt-3 text-2xl font-bold leading-snug text-[var(--fg)] transition-colors duration-200 group-hover:text-[var(--accent)] sm:text-[1.7rem]">
                {project.title}
              </h3>

              <p className="mt-3 text-sm leading-7 text-[var(--fg-muted)]">
                {shortDesc}
              </p>

              <div className="mt-6 flex flex-wrap gap-1.5">
                {visibleTech.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-[var(--border)] bg-[var(--bg-subtle)] px-2.5 py-1 font-mono text-[11px] text-[var(--fg-muted)]"
                  >
                    {tech}
                  </span>
                ))}
                {remainingTechCount > 0 && (
                  <span className="rounded-md border border-[var(--border)] bg-[var(--bg-subtle)] px-2.5 py-1 font-mono text-[11px] text-[var(--fg)]">
                    +{remainingTechCount}
                  </span>
                )}
              </div>
            </div>

            <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border)] pt-5">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.1em] text-[var(--fg)] transition-colors group-hover:text-[var(--accent)]">
                <span>{t.projects.viewDetails}</span>
                <ArrowUpRight
                  size={15}
                  aria-hidden="true"
                  className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </span>

              <div className="relative z-20 flex items-center gap-2">
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    aria-label={`GitHub: ${project.title}`}
                    className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--bg-subtle)] px-3 text-xs font-medium text-[var(--fg-muted)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--fg)]"
                  >
                    <Github size={14} aria-hidden="true" />
                    <span>GitHub</span>
                  </a>
                )}

                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    aria-label={`Live Demo: ${project.title}`}
                    className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-[var(--fg)] px-3 text-xs font-semibold text-[var(--bg)] transition-opacity hover:opacity-90"
                  >
                    <ExternalLink size={13} aria-hidden="true" />
                    <span>Demo</span>
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </motion.article>
    );
  }

  return (
    <motion.article
      layout={!reduced}
      initial={reduced ? { opacity: 1 } : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      exit={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.97 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{
        duration: 0.44,
        delay: Math.min((index % 3) * 0.06, 0.18),
        ease: EASE_STUDIO,
      }}
      className="group relative flex h-full flex-col overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface)] transition-all duration-300 hover:-translate-y-1 hover:border-[var(--border-strong)]"
    >
      <button
        ref={(el) => registerTrigger?.(project.id, el)}
        type="button"
        onClick={(e) => onOpen(project, e.currentTarget)}
        aria-label={`${t.projects.viewDetails}: ${project.title}`}
        className="absolute inset-0 z-10 cursor-pointer rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--accent)]"
      />

      {/* Preview Image */}
      <div className="relative aspect-[16/10] w-full shrink-0 overflow-hidden border-b border-[var(--border)] bg-[var(--bg-subtle)]">
        <Image
          src={project.thumbnail}
          alt={project.title}
          fill
          sizes="(max-width: 768px) 94vw, (max-width: 1280px) 47vw, 31vw"
          className={`${
            isContained ? "object-contain p-3" : "object-cover object-top"
          } transition-transform duration-500 ease-out group-hover:scale-[1.04]`}
        />

        <div className="pointer-events-none absolute inset-x-3 top-3 flex items-center justify-between gap-2">
          <span className="rounded-md border border-white/15 bg-[#09090B]/85 px-2 py-0.5 font-mono text-[10px] font-medium text-zinc-100 backdrop-blur-sm">
            {project.number}
          </span>
          <span className="rounded-md border border-white/15 bg-[#09090B]/80 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-zinc-200 backdrop-blur-sm">
            {project.category}
          </span>
        </div>
      </div>

      {/* Card Body */}
      <div className="flex flex-1 flex-col p-5">
        <div className="flex-1">
          <h3 className="text-base font-bold leading-snug text-[var(--fg)] transition-colors duration-200 group-hover:text-[var(--accent)] sm:text-lg">
            {project.title}
          </h3>
          <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-[var(--fg-muted)]">
            {shortDesc}
          </p>
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-1.5">
          {visibleTech.map((tech) => (
            <span
              key={tech}
              className="rounded border border-[var(--border)] bg-[var(--bg-subtle)] px-2 py-0.5 font-mono text-[11px] text-[var(--fg-muted)]"
            >
              {tech}
            </span>
          ))}
          {remainingTechCount > 0 && (
            <span className="rounded border border-[var(--border)] bg-[var(--bg-subtle)] px-2 py-0.5 font-mono text-[11px] text-[var(--fg)]">
              +{remainingTechCount}
            </span>
          )}
        </div>

        <div className="mt-5 flex items-center justify-between gap-2 border-t border-[var(--border)] pt-3.5">
          <span className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--fg)] transition-colors group-hover:text-[var(--accent)]">
            <span>{t.projects.viewDetails}</span>
            <ArrowUpRight
              size={14}
              aria-hidden="true"
              className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </span>

          <div className="relative z-20 flex items-center gap-1.5">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                aria-label={`GitHub: ${project.title}`}
                title="GitHub"
                className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-[var(--border)] bg-[var(--bg-subtle)] text-[var(--fg-muted)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--fg)]"
              >
                <Github size={14} aria-hidden="true" />
              </a>
            )}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                aria-label={`Live Demo: ${project.title}`}
                title="Live Demo"
                className="inline-flex h-8 items-center gap-1 rounded-md bg-[var(--fg)] px-2.5 text-[11px] font-semibold text-[var(--bg)] transition-opacity hover:opacity-90"
              >
                <ExternalLink size={12} aria-hidden="true" />
                <span>Demo</span>
              </a>
            )}
          </div>
        </div>
      </div>
    </motion.article>
  );
}
