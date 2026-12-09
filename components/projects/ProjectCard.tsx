"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight, ExternalLink, Github } from "lucide-react";
import type { Project } from "@/lib/projects";
import { useLanguage } from "../LanguageProvider";
import {
  ClipReveal,
  EASE_STUDIO,
  MaskReveal,
  ParallaxElement,
  StaggerContainer,
  StaggerItem,
  useIsCompactViewport,
  useSafeInView,
  useSafeReducedMotion,
} from "../motion/MotionPrimitives";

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
  const compact = useIsCompactViewport();
  const cardRef = useRef<HTMLElement>(null);
  const visible = useSafeInView(cardRef, "tall");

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
    const enableImageParallax = !isContained && !reduced && !compact;

    return (
      <motion.article
        ref={cardRef}
        data-scroll-reveal=""
        layout={!reduced}
        initial={reduced ? { opacity: 1 } : { opacity: 0, y: compact ? 14 : 24 }}
        animate={
          visible
            ? { opacity: 1, y: 0 }
            : { opacity: 0, y: compact ? 14 : 24 }
        }
        exit={reduced ? { opacity: 0 } : { opacity: 0, y: 12 }}
        transition={{ duration: compact ? 0.48 : 0.62, ease: EASE_STUDIO }}
        className="apple-card-interactive group relative overflow-hidden rounded-[26px] active:scale-[0.99]"
      >
        <button
          ref={(el) => registerTrigger?.(project.id, el)}
          type="button"
          onClick={(e) => onOpen(project, e.currentTarget)}
          aria-label={`${t.projects.viewDetails}: ${project.title}`}
          className="absolute inset-0 z-10 cursor-pointer rounded-[26px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--accent)]"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Editorial Visual Stage */}
          <div
            className={`relative aspect-[16/10] w-full overflow-hidden bg-[var(--bg-subtle)] lg:col-span-7 lg:aspect-auto lg:min-h-[380px] ${
              reversed
                ? "border-b border-[var(--border)] lg:order-2 lg:border-b-0 lg:border-l"
                : "border-b border-[var(--border)] lg:order-1 lg:border-b-0 lg:border-r"
            }`}
          >
            <ClipReveal
              direction={reversed ? "right" : "left"}
              scaleFrom={isContained ? 1.03 : 1.05}
              viewport="tall"
              className="absolute inset-0"
            >
              {enableImageParallax ? (
                <ParallaxElement
                  range={[0, -18]}
                  className="relative h-[108%] w-full"
                >
                  <Image
                    src={project.thumbnail}
                    alt={project.title}
                    fill
                    sizes="(max-width: 1024px) 94vw, 56vw"
                    className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                </ParallaxElement>
              ) : (
                <div className="relative h-full w-full">
                  <Image
                    src={project.thumbnail}
                    alt={project.title}
                    fill
                    sizes="(max-width: 1024px) 94vw, 56vw"
                    className={`${
                      isContained
                        ? "object-contain p-4 sm:p-6"
                        : "object-cover object-top"
                    } transition-transform duration-700 ease-out group-hover:scale-[1.03]`}
                  />
                </div>
              )}
            </ClipReveal>

            {/* Frosted Apple Glass Overlay Badges */}
            <motion.div
              initial={reduced ? false : { opacity: 0, y: -6 }}
              animate={visible ? { opacity: 1, y: 0 } : { opacity: 0, y: -6 }}
              transition={{ duration: 0.44, delay: 0.18, ease: EASE_STUDIO }}
              className="pointer-events-none absolute left-3.5 top-3.5 flex items-center gap-2 sm:left-4 sm:top-4"
            >
              <span className="rounded-full border border-white/20 bg-black/55 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur-md tabular-nums">
                {project.number}
              </span>
              <span className="rounded-full border border-white/20 bg-black/50 px-3 py-1 text-[11px] font-medium text-white/95 backdrop-blur-md">
                {project.category}
              </span>
            </motion.div>
          </div>

          {/* Card Content Body */}
          <div
            className={`flex flex-col justify-between p-5 sm:p-7 lg:col-span-5 ${
              reversed ? "lg:order-1" : "lg:order-2"
            }`}
          >
            <div>
              <motion.div
                initial={reduced ? false : { opacity: 0, y: 8 }}
                animate={visible ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
                transition={{ duration: 0.46, delay: 0.06, ease: EASE_STUDIO }}
                className="flex items-center justify-between gap-2"
              >
                <span className="text-xs font-semibold text-[var(--accent)]">
                  {project.status ? project.status[lang] : project.category}
                </span>
                <span className="font-mono text-xs font-medium text-[var(--fg-faint)] tabular-nums">
                  {project.number}
                </span>
              </motion.div>

              <MaskReveal
                trigger="manual"
                active={visible}
                delay={0.1}
                duration={0.74}
                className="mt-2.5"
              >
                <h3 className="text-[1.3rem] font-bold leading-[1.22] tracking-[-0.025em] text-[var(--fg)] transition-colors duration-200 group-hover:text-[var(--accent)] sm:text-[1.6rem]">
                  {project.title}
                </h3>
              </MaskReveal>

              <motion.p
                initial={reduced ? false : { opacity: 0, y: 12 }}
                animate={visible ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
                transition={{ duration: 0.52, delay: 0.14, ease: EASE_STUDIO }}
                className="mt-3 line-clamp-3 text-[14.5px] leading-[1.66] text-[var(--fg-muted)] sm:line-clamp-none sm:text-[15px]"
              >
                {shortDesc}
              </motion.p>

              <StaggerContainer
                speed="tight"
                delayChildren={0.18}
                immediate={visible}
                viewport="tall"
                className="mt-5 flex flex-wrap gap-1.5"
              >
                {visibleTech.map((tech) => (
                  <StaggerItem key={tech} variant="fadeUp">
                    <span className="apple-chip">{tech}</span>
                  </StaggerItem>
                ))}
                {remainingTechCount > 0 && (
                  <StaggerItem variant="fadeUp">
                    <span className="inline-flex items-center rounded-full bg-[var(--accent-soft)] px-2.5 py-1 text-[12px] font-semibold text-[var(--accent)] tabular-nums">
                      +{remainingTechCount}
                    </span>
                  </StaggerItem>
                )}
              </StaggerContainer>
            </div>

            <motion.div
              initial={reduced ? false : { opacity: 0, y: 8 }}
              animate={visible ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
              transition={{ duration: 0.48, delay: 0.2, ease: EASE_STUDIO }}
              className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border)] pt-4 sm:pt-5"
            >
              <span className="inline-flex min-h-[40px] items-center gap-1.5 text-[13.5px] font-semibold text-[var(--accent)] transition-colors">
                <span>{t.projects.viewDetails}</span>
                <ArrowUpRight
                  size={16}
                  strokeWidth={2}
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
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--surface-raised)] px-3.5 text-xs font-semibold text-[var(--fg-muted)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--fg)] active:scale-95"
                  >
                    <Github size={15} strokeWidth={1.8} aria-hidden="true" />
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
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full bg-[var(--accent)] px-4 text-xs font-semibold text-white transition-colors hover:bg-[var(--accent-hover)] active:scale-95"
                  >
                    <ExternalLink size={14} strokeWidth={1.9} aria-hidden="true" />
                    <span>Demo</span>
                  </a>
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </motion.article>
    );
  }

  // Archive grid card: crisp Apple proportions + 40px+ mobile touch targets
  const gridDelay = compact ? 0 : Math.min((index % 3) * 0.075, 0.18);

  return (
    <motion.article
      ref={cardRef}
      data-scroll-reveal=""
      layout={!reduced}
      initial={
        reduced
          ? { opacity: 1 }
          : { opacity: 0, y: compact ? 14 : 20, scale: 0.985 }
      }
      animate={
        visible
          ? { opacity: 1, y: 0, scale: 1 }
          : { opacity: 0, y: compact ? 14 : 20, scale: 0.985 }
      }
      exit={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.97 }}
      whileHover={
        reduced || compact
          ? undefined
          : { y: -4, transition: { duration: 0.24, ease: EASE_STUDIO } }
      }
      transition={{
        duration: compact ? 0.44 : 0.54,
        delay: gridDelay,
        ease: EASE_STUDIO,
      }}
      className="apple-card-interactive group relative flex h-full flex-col overflow-hidden rounded-[24px] active:scale-[0.985]"
    >
      <button
        ref={(el) => registerTrigger?.(project.id, el)}
        type="button"
        onClick={(e) => onOpen(project, e.currentTarget)}
        aria-label={`${t.projects.viewDetails}: ${project.title}`}
        className="absolute inset-0 z-10 cursor-pointer rounded-[24px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--accent)]"
      />

      {/* Preview Image */}
      <div className="relative aspect-[16/10] w-full shrink-0 overflow-hidden border-b border-[var(--border)] bg-[var(--bg-subtle)]">
        <motion.div
          className="absolute inset-0"
          initial={reduced ? false : { scale: 1.04 }}
          animate={visible ? { scale: 1 } : { scale: 1.04 }}
          transition={{
            duration: compact ? 0.52 : 0.68,
            delay: gridDelay,
            ease: EASE_STUDIO,
          }}
        >
          <Image
            src={project.thumbnail}
            alt={project.title}
            fill
            sizes="(max-width: 768px) 94vw, (max-width: 1280px) 47vw, 31vw"
            className={`${
              isContained ? "object-contain p-3.5" : "object-cover object-top"
            } transition-transform duration-500 ease-out group-hover:scale-[1.04]`}
          />
        </motion.div>

        <div className="pointer-events-none absolute inset-x-3 top-3 flex items-center justify-between gap-2">
          <span className="rounded-full border border-white/20 bg-black/55 px-2.5 py-0.5 text-[11px] font-semibold text-white backdrop-blur-md tabular-nums">
            {project.number}
          </span>
          <span className="rounded-full border border-white/20 bg-black/50 px-2.5 py-0.5 text-[11px] font-medium text-white/95 backdrop-blur-md">
            {project.category}
          </span>
        </div>
      </div>

      {/* Card Body */}
      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <div className="flex-1">
          <h3 className="apple-card-title transition-colors duration-200 group-hover:text-[var(--accent)]">
            {project.title}
          </h3>
          <p className="mt-2 line-clamp-2 text-[14px] leading-relaxed text-[var(--fg-muted)]">
            {shortDesc}
          </p>
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-1.5">
          {visibleTech.map((tech) => (
            <span key={tech} className="apple-chip">
              {tech}
            </span>
          ))}
          {remainingTechCount > 0 && (
            <span className="inline-flex items-center rounded-full bg-[var(--accent-soft)] px-2.5 py-1 text-[11.5px] font-semibold text-[var(--accent)] tabular-nums">
              +{remainingTechCount}
            </span>
          )}
        </div>

        <div className="mt-4 flex items-center justify-between gap-2 border-t border-[var(--border)] pt-3.5">
          <span className="inline-flex min-h-[40px] items-center gap-1 text-[13px] font-semibold text-[var(--accent)]">
            <span>{t.projects.viewDetails}</span>
            <ArrowUpRight
              size={15}
              strokeWidth={2}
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
                title="GitHub"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface-raised)] text-[var(--fg-muted)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--fg)] active:scale-95"
              >
                <Github size={16} strokeWidth={1.8} aria-hidden="true" />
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
                className="inline-flex h-10 items-center gap-1.5 rounded-full bg-[var(--accent)] px-3.5 text-xs font-semibold text-white transition-colors hover:bg-[var(--accent-hover)] active:scale-95"
              >
                <ExternalLink size={13} strokeWidth={2} aria-hidden="true" />
                <span>Demo</span>
              </a>
            )}
          </div>
        </div>
      </div>
    </motion.article>
  );
}
