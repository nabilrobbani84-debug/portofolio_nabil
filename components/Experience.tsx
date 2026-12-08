"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { Calendar, MapPin } from "lucide-react";
import {
  EASE_STUDIO,
  FadeUpReveal,
  MaskReveal,
  SCROLL_SPRING,
  StaggerContainer,
  StaggerItem,
  useSafeInView,
  useSafeReducedMotion,
} from "./motion/MotionPrimitives";
import { useLanguage } from "./LanguageProvider";

interface TimelineItemData {
  role: string;
  company: string;
  type: string;
  period: string;
  location: string;
  description: string;
  skills: readonly string[];
}

function TimelineEntry({
  item,
}: {
  item: TimelineItemData;
}) {
  const entryRef = useRef<HTMLLIElement>(null);
  const reduced = useSafeReducedMotion();
  const visible = useSafeInView(entryRef, "tall");

  return (
    <li
      ref={entryRef}
      className="relative pl-6 sm:pl-8"
    >
      {/* Precision timeline node synced to vertical scroll rail */}
      <motion.span
        aria-hidden="true"
        initial={reduced ? false : { scale: 0.4, opacity: 0 }}
        animate={
          visible ? { scale: 1, opacity: 1 } : { scale: 0.4, opacity: 0 }
        }
        transition={{ duration: 0.42, ease: EASE_STUDIO }}
        className="absolute -left-[5px] top-6 h-[11px] w-[11px] rounded-full border-2 border-[var(--accent)] bg-[var(--bg)] ring-4 ring-[var(--bg)]"
      />

      <FadeUpReveal distance={16} viewport="tall">
        <article className="apple-card rounded-[24px] p-5 sm:p-6">
          {/* Card Header */}
          <div className="flex flex-wrap items-start justify-between gap-2.5">
            <div className="min-w-0">
              <h3 className="apple-card-title text-lg sm:text-[1.25rem]">
                {item.role}
              </h3>
              <p className="mt-0.5 text-[14px] font-medium text-[var(--fg-muted)]">
                {item.company}
              </p>
            </div>
            <span className="inline-flex shrink-0 items-center rounded-full bg-[var(--accent-soft)] px-3 py-1 text-[11.5px] font-semibold text-[var(--accent)]">
              {item.type}
            </span>
          </div>

          {/* Scannable Metadata Row */}
          <div className="mt-3.5 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[12.5px] font-medium text-[var(--fg-muted)]">
            <span className="inline-flex items-center gap-1.5">
              <Calendar
                size={14}
                strokeWidth={1.75}
                className="text-[var(--accent)]"
                aria-hidden="true"
              />
              <span>{item.period}</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <MapPin
                size={14}
                strokeWidth={1.75}
                className="text-[var(--accent)]"
                aria-hidden="true"
              />
              <span>{item.location}</span>
            </span>
          </div>

          {/* Description */}
          <p className="mt-4 text-[14.5px] leading-[1.68] text-[var(--fg-muted)] sm:text-[15px]">
            {item.description}
          </p>

          {/* Skills */}
          <StaggerContainer
            speed="tight"
            delayChildren={0.1}
            viewport="tall"
            className="mt-4 flex flex-wrap gap-1.5"
          >
            {item.skills.map((skill) => (
              <StaggerItem key={skill} variant="fadeUp">
                <span className="apple-chip">{skill}</span>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </article>
      </FadeUpReveal>
    </li>
  );
}

export default function Experience() {
  const { lang, t } = useLanguage();
  const reduced = useSafeReducedMotion();
  const timelineRef = useRef<HTMLOListElement>(null);

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 78%", "end 62%"],
  });
  const smoothProgress = useSpring(scrollYProgress, SCROLL_SPRING);

  const educationItem: TimelineItemData = {
    role:
      lang === "id"
        ? "S1 Teknik Informatika"
        : "B.Sc. in Informatics Engineering",
    company: "Sekolah Tinggi Teknologi Terpadu Nurul Fikri",
    type: lang === "id" ? "IPK 3.63" : "GPA 3.63",
    period: lang === "id" ? "Lulus 2026" : "Class of 2026",
    location: "Depok, Indonesia",
    description:
      lang === "id"
        ? "Menyelesaikan pendidikan sarjana Teknik Informatika melalui jalur beasiswa penuh (100%) dengan fokus pada rekayasa perangkat lunak, arsitektur web full-stack, perancangan basis data relasional, dan metodologi Scrum/SDLC."
        : "Completed undergraduate studies in Informatics Engineering on a 100% full scholarship, focusing on software engineering, full-stack web architecture, relational databases, and Scrum/SDLC workflows.",
    skills: ["Software Engineering", "Fullstack Web", "Databases", "SDLC & Scrum"],
  };

  const timelineItems: TimelineItemData[] = [
    ...t.experience.items,
    educationItem,
  ];

  return (
    <section
      id="experience"
      className="relative border-t border-[var(--border)] bg-[var(--bg)]/86 py-14 backdrop-blur-[2px] sm:py-20 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-10 xl:max-w-7xl">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Left Sticky Editorial Heading */}
          <div className="lg:col-span-4 lg:sticky lg:top-24 lg:self-start">
            <FadeUpReveal distance={14}>
              <span className="apple-eyebrow">04 · {t.experience.eyebrow}</span>
            </FadeUpReveal>
            <MaskReveal delay={0.04} className="mt-2.5">
              <h2 className="apple-section-title">
                {t.experience.titlePrefix}{" "}
                <span className="studio-serif font-normal text-[var(--accent)]">
                  {t.experience.titleGradient}
                </span>
              </h2>
            </MaskReveal>
            <FadeUpReveal delay={0.1} distance={14}>
              <p className="apple-body mt-3.5">
                {lang === "id"
                  ? "Rekam jejak pengalaman magang full-stack, kepemimpinan tim media kampus, dan pendidikan formal Teknik Informatika."
                  : "Verified record of full-stack internship work, campus media leadership, and formal Informatics Engineering education."}
              </p>
            </FadeUpReveal>
          </div>

          {/* Right Elevated Timeline Cards with Scroll-Driven Rail */}
          <ol
            ref={timelineRef}
            className="relative space-y-4 sm:space-y-5 lg:col-span-8"
          >
            {/* Static track + GPU scroll-driven accent progression line */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-4 left-0 w-[1.5px] rounded-full bg-[var(--border)]"
            />
            <motion.div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-4 left-0 w-[2px] origin-top rounded-full bg-[var(--accent)]"
              style={{ scaleY: reduced ? 1 : smoothProgress }}
            />

            {timelineItems.map((item, idx) => (
              <TimelineEntry
                key={`${item.company}-${idx}`}
                item={item}
              />
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
