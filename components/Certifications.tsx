"use client";

import { Award, BadgeCheck } from "lucide-react";
import { SectionReveal } from "./motion/MotionPrimitives";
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
      className="relative border-t border-[var(--border)] bg-[var(--bg)]/85 py-20 backdrop-blur-[2px] sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <SectionReveal>
          <div className="mb-10 flex flex-col gap-3 border-b border-[var(--border)] pb-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="studio-index">06 / {t.certifications.eyebrow}</span>
              <h2 className="mt-3 text-[clamp(1.75rem,3.2vw,2.75rem)] font-bold leading-tight text-[var(--fg)]">
                {t.certifications.title}
              </h2>
            </div>
            <span className="font-mono text-xs text-[var(--fg-muted)]">
              {CERTS.length} {lang === "id" ? "kredensial terverifikasi" : "verified credentials"}
            </span>
          </div>
        </SectionReveal>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {CERTS.map((cert, idx) => (
            <SectionReveal key={cert.name} delay={idx * 0.08}>
              <article className="studio-surface flex h-full flex-col justify-between rounded-xl p-6 transition-colors hover:border-[var(--border-strong)]">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--bg-subtle)] text-[var(--accent)]">
                      <Award size={18} aria-hidden="true" />
                    </span>
                    <div>
                      <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--accent)]">
                        {cert.issuer}
                      </span>
                      <p className="font-mono text-[11px] text-[var(--fg-faint)]">
                        {cert.index} / {cert.date}
                      </p>
                    </div>
                  </div>
                  <BadgeCheck size={18} aria-hidden="true" className="text-[var(--accent)]" />
                </div>

                <div className="mt-5">
                  <h3 className="text-lg font-bold text-[var(--fg)] sm:text-xl">
                    {cert.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--fg-muted)]">
                    {cert.detail[lang]}
                  </p>
                </div>
              </article>
            </SectionReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
