"use client";

import { SectionReveal } from "./motion/MotionPrimitives";
import { useLanguage } from "./LanguageProvider";

export default function Experience() {
  const { lang, t } = useLanguage();

  const educationItem = {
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
        ? "Menyelesaikan pendidikan sarjana Teknik Informatika dengan fokus pada rekayasa perangkat lunak, arsitektur web full-stack, perancangan basis data relasional, dan metodologi Scrum/SDLC."
        : "Completed undergraduate studies in Informatics Engineering focusing on software engineering, full-stack web architecture, relational databases, and Scrum/SDLC workflows.",
    skills: ["Software Engineering", "Fullstack Web", "Databases", "SDLC & Scrum"],
  };

  const timelineItems = [...t.experience.items, educationItem];

  return (
    <section
      id="experience"
      className="relative border-t border-[var(--border)] bg-[var(--bg)]/84 py-20 backdrop-blur-[2px] sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Sticky Editorial Heading */}
          <div className="lg:col-span-4 lg:sticky lg:top-24 lg:self-start">
            <SectionReveal>
              <span className="studio-index">04 / {t.experience.eyebrow}</span>
              <h2 className="mt-3 text-[clamp(1.85rem,3.4vw,2.9rem)] font-bold leading-tight text-[var(--fg)]">
                {t.experience.titlePrefix}{" "}
                <span className="studio-serif font-normal text-[var(--accent)]">
                  {t.experience.titleGradient}
                </span>
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[var(--fg-muted)]">
                {lang === "id"
                  ? "Rekam jejak pengalaman magang full-stack, kepemimpinan tim media kampus, dan pendidikan formal Teknik Informatika."
                  : "Verified record of full-stack internship work, campus media leadership, and formal Informatics Engineering education."}
              </p>
            </SectionReveal>
          </div>

          {/* Right Hairline-Ruled Chronological Ledger */}
          <ol className="divide-y divide-[var(--border)] border-y border-[var(--border)] lg:col-span-8">
            {timelineItems.map((item, idx) => (
              <li key={`${item.company}-${idx}`} className="py-8 first:pt-2 sm:py-10">
                <SectionReveal delay={idx * 0.06}>
                  <article className="grid grid-cols-1 gap-4 sm:grid-cols-12 sm:gap-6">
                    {/* Period & Location Column */}
                    <div className="sm:col-span-4">
                      <p className="font-mono text-xs font-medium text-[var(--accent)]">
                        {item.period}
                      </p>
                      <p className="mt-1 text-xs text-[var(--fg-muted)]">
                        {item.location}
                      </p>
                      <span className="mt-2 inline-block rounded border border-[var(--border)] bg-[var(--surface)] px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[var(--fg-muted)]">
                        {item.type}
                      </span>
                    </div>

                    {/* Role & Summary Column */}
                    <div className="sm:col-span-8">
                      <h3 className="text-xl font-bold text-[var(--fg)] sm:text-2xl">
                        {item.role}
                      </h3>
                      <p className="mt-1 text-sm font-medium text-[var(--fg-muted)]">
                        {item.company}
                      </p>

                      <p className="mt-4 text-sm leading-7 text-[var(--fg-muted)]">
                        {item.description}
                      </p>

                      <div className="mt-5 flex flex-wrap gap-1.5">
                        {item.skills.map((skill) => (
                          <span
                            key={skill}
                            className="rounded-md border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1 font-mono text-[11px] text-[var(--fg-muted)]"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  </article>
                </SectionReveal>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
