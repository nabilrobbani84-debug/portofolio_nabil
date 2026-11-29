"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight, ExternalLink, Github, Eye } from "lucide-react";
import type { Project } from "@/lib/projects";
import { useLanguage } from "../LanguageProvider";
import { useSafeReducedMotion } from "../ScrollAnimation";

const MAX_VISIBLE_TECH = 3;

interface ProjectCardProps {
  project: Project;
  index: number;
  onOpen: (project: Project, triggerEl: HTMLButtonElement | null) => void;
  registerTrigger?: (id: string, el: HTMLButtonElement | null) => void;
}

export default function ProjectCard({
  project,
  index,
  onOpen,
  registerTrigger,
}: ProjectCardProps) {
  const { lang, t } = useLanguage();
  const reduced = useSafeReducedMotion();

  const visibleTech = project.technologies.slice(0, MAX_VISIBLE_TECH);
  const remainingTechCount = Math.max(0, project.technologies.length - visibleTech.length);
  const shortDesc = project.description[lang] || project.description.id;
  const isContained = project.thumbnailFit === "contain";

  return (
    <motion.article
      layout={!reduced}
      initial={reduced ? { opacity: 1 } : { opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      exit={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 12 }}
      viewport={{ once: true, margin: "-50px" }}
      whileHover={reduced ? undefined : { y: -6, scale: 1.01 }}
      transition={{
        duration: 0.42,
        delay: Math.min((index % 3) * 0.07, 0.21),
        ease: [0.22, 1, 0.36, 1],
      }}
      className="group relative h-full"
    >
      {/* Subtle accent glow revealed on hover */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute -inset-[1.5px] rounded-[18px] bg-gradient-to-r ${project.accent} opacity-0 blur-[3px] transition-opacity duration-300 group-hover:opacity-75 group-focus-within:opacity-75`}
      />

      <div className="relative flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-sm transition-shadow duration-300 group-hover:shadow-xl group-hover:shadow-slate-900/10 dark:border-white/10 dark:bg-slate-900/95 dark:shadow-black/30 dark:group-hover:shadow-sky-500/10">
        {/* Full-card accessible click button sits cleanly beneath interactive external links */}
        <button
          ref={(el) => registerTrigger?.(project.id, el)}
          type="button"
          onClick={(e) => onOpen(project, e.currentTarget)}
          aria-label={`${t.projects.viewDetails}: ${project.title}`}
          className="absolute inset-0 z-10 cursor-pointer rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-sky-500"
        />

        {/* Preview Image Container (consistent 16:10 aspect ratio, zero milky white washout) */}
        <div
          className={`relative aspect-[16/10] w-full shrink-0 overflow-hidden border-b border-slate-200/80 dark:border-white/10 ${
            isContained
              ? "bg-gradient-to-br from-slate-100 via-slate-50 to-slate-200/70 dark:from-slate-800/90 dark:via-slate-900 dark:to-slate-950"
              : "bg-slate-100 dark:bg-slate-950"
          }`}
        >
          <Image
            src={project.thumbnail}
            alt={project.title}
            fill
            sizes="(max-width: 768px) 94vw, (max-width: 1280px) 47vw, 31vw"
            className={`${
              isContained
                ? "object-contain p-3 transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                : "object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.04]"
            }`}
          />

          {/* Thin edge scrim only — keeps screenshot crisp while supporting badges & hover CTA */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/55 via-slate-950/10 to-slate-950/15 opacity-45 transition-opacity duration-300 group-hover:opacity-80"
          />

          {/* Top Bar: Number + Category */}
          <div className="pointer-events-none absolute inset-x-3 top-3 flex items-center justify-between gap-2">
            <span
              className={`inline-flex h-8 min-w-8 items-center justify-center rounded-full bg-gradient-to-br ${project.accent} px-2 text-[11px] font-bold tracking-wider text-white shadow-md shadow-black/25`}
            >
              {project.number}
            </span>

            <span className="rounded-full border border-white/20 bg-slate-950/75 px-2.5 py-1 text-[11px] font-medium tracking-wide text-slate-100 backdrop-blur-md">
              {project.category}
            </span>
          </div>

          {/* Hover View Details Indicator */}
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
            <span className="inline-flex translate-y-2 items-center gap-1.5 rounded-full border border-white/25 bg-slate-950/85 px-3.5 py-1.5 text-xs font-semibold text-white opacity-0 shadow-lg backdrop-blur-md transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:translate-y-0 group-focus-within:opacity-100">
              <Eye size={13} className="text-sky-400" aria-hidden="true" />
              <span>{t.projects.viewDetails}</span>
            </span>
          </div>
        </div>

        {/* Card Content */}
        <div className="flex flex-1 flex-col p-5">
          <div className="flex-1">
            <h3 className="text-base font-bold leading-snug text-slate-900 transition-colors duration-200 group-hover:text-sky-600 dark:text-white dark:group-hover:text-sky-400 sm:text-lg">
              {project.title}
            </h3>

            <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300/90">
              {shortDesc}
            </p>
          </div>

          {/* Primary Technologies (Max 3 + overflow counter) */}
          <div className="mt-4 flex flex-wrap items-center gap-1.5">
            {visibleTech.map((tech) => (
              <span
                key={tech}
                className="rounded-md border border-slate-200/90 bg-slate-100/90 px-2.5 py-1 text-[11px] font-medium text-slate-700 transition-transform duration-200 group-hover:-translate-y-0.5 dark:border-white/10 dark:bg-white/[0.05] dark:text-slate-200"
              >
                {tech}
              </span>
            ))}

            {remainingTechCount > 0 && (
              <span className="rounded-md border border-sky-500/25 bg-sky-500/10 px-2 py-1 text-[11px] font-semibold text-sky-700 dark:border-sky-400/25 dark:bg-sky-400/10 dark:text-sky-300">
                +{remainingTechCount}
              </span>
            )}
          </div>

          {/* Bottom Action Row */}
          <div className="mt-5 flex items-center justify-between gap-2 border-t border-slate-200/80 pt-3.5 dark:border-white/10">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-600 transition-colors group-hover:text-indigo-600 dark:text-sky-400 dark:group-hover:text-sky-300">
              <span>{t.projects.viewDetails}</span>
              <ArrowUpRight
                size={14}
                aria-hidden="true"
                className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </span>

            {/* External quick indicators (sit above stretched card button via z-20) */}
            <div className="relative z-20 flex items-center gap-1.5">
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  aria-label={`GitHub: ${project.title}`}
                  title="GitHub Repository"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-slate-600 transition-all duration-200 hover:-translate-y-0.5 hover:border-slate-300 hover:bg-slate-100 hover:text-slate-900 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-300 dark:hover:border-white/25 dark:hover:bg-white/10 dark:hover:text-white"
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
                  className={`inline-flex h-8 items-center gap-1 rounded-lg bg-gradient-to-r ${project.accent} px-2.5 text-[11px] font-semibold text-white shadow-sm transition-transform duration-200 hover:-translate-y-0.5 hover:scale-[1.03]`}
                >
                  <ExternalLink size={12} aria-hidden="true" />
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
