"use client";

import { Award, BadgeCheck } from "lucide-react";
import {
  DividerReveal,
  FadeUpReveal,
  MaskReveal,
  StaggerContainer,
  StaggerItem,
} from "./motion/MotionPrimitives";
import { useLanguage } from "./LanguageProvider";

const CERTS = [
  {
    index: "01",
    name: "Junior Web Developer",
    issuer: "BNSP",
    detail: {
      id: "Badan Nasional Sertifikasi Profesi — Sertifikasi Kompetensi Pengembangan Web",
      en: "Indonesian Professional Certification Authority — Web Development Competency",
    },
    date: "2024",
  },
  {
    index: "02",
    name: "Fullstack Web Development",
    issuer: "NF Academy",
    detail: {
      id: "Program Pelatihan Pengembangan Aplikasi Web Full-Stack End-to-End",
      en: "End-to-End Full-Stack Web Engineering Training Program",
    },
    date: "2024",
  },
];

export default function Certifications() {
  const { lang, t } = useLanguage();

  return (
    <section
      id="certifications"
      className="relative border-t border-[var(--border)] bg-[var(--bg)]/84 py-14 backdrop-blur-[2px] sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-10 xl:max-w-7xl">
        <div className="mb-8 sm:mb-10">
          <div className="flex flex-col gap-3 pb-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <FadeUpReveal distance={14}>
                <span className="apple-eyebrow">
                  06 · {t.certifications.eyebrow}
                </span>
              </FadeUpReveal>
              <MaskReveal delay={0.05} className="mt-2.5">
                <h2 className="apple-section-title">
                  {t.certifications.title}
                </h2>
              </MaskReveal>
            </div>
            <FadeUpReveal delay={0.1} distance={10}>
              <span className="apple-chip text-xs font-medium tabular-nums">
                {CERTS.length}{" "}
                {lang === "id"
                  ? "kredensial terverifikasi"
                  : "verified credentials"}
              </span>
            </FadeUpReveal>
          </div>
          <DividerReveal delay={0.06} />
        </div>

        <StaggerContainer
          speed="relaxed"
          delayChildren={0.06}
          viewport="tall"
          className="grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-2"
        >
          {CERTS.map((cert, idx) => (
            <StaggerItem key={cert.name} variant="scale">
              <article className="apple-card-interactive flex h-full flex-col justify-between rounded-[24px] p-5 sm:p-6">
                <FadeUpReveal
                  delay={0.06 + idx * 0.05}
                  distance={10}
                  viewport="tall"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-3.5">
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[14px] bg-[var(--accent-soft)] text-[var(--accent)]">
                        <Award size={20} strokeWidth={1.75} aria-hidden="true" />
                      </span>
                      <div>
                        <span className="text-xs font-semibold text-[var(--accent)]">
                          {cert.issuer}
                        </span>
                        <p className="mt-0.5 font-mono text-[11px] text-[var(--fg-faint)] tabular-nums">
                          {cert.index} · {cert.date}
                        </p>
                      </div>
                    </div>
                    <span
                      className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[var(--accent-soft)] text-[var(--accent)]"
                      aria-hidden="true"
                    >
                      <BadgeCheck size={17} strokeWidth={2} />
                    </span>
                  </div>
                </FadeUpReveal>

                <FadeUpReveal
                  delay={0.12 + idx * 0.05}
                  distance={10}
                  viewport="tall"
                  className="mt-5"
                >
                  <h3 className="apple-card-title text-lg sm:text-xl">
                    {cert.name}
                  </h3>
                  <p className="mt-2 text-[14px] leading-relaxed text-[var(--fg-muted)] sm:text-[14.5px]">
                    {cert.detail[lang]}
                  </p>
                </FadeUpReveal>
              </article>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
