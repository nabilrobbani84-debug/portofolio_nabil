"use client";

import Image from "next/image";
import { GraduationCap, MapPin } from "lucide-react";
import { SectionReveal } from "./motion/MotionPrimitives";
import { useLanguage } from "./LanguageProvider";

export default function About() {
  const { lang, t } = useLanguage();

  return (
    <section
      id="about"
      className="relative border-t border-[var(--border)] bg-[var(--bg)]/82 py-20 backdrop-blur-[2px] sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        {/* Section Index Header */}
        <SectionReveal>
          <div className="mb-12 flex items-center justify-between border-b border-[var(--border)] pb-4">
            <span className="studio-index">
              02 / {t.about.eyebrow}
            </span>
            <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--fg-faint)]">
              {t.about.role}
            </span>
          </div>
        </SectionReveal>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left 5 Cols: Editorial Monochrome Portrait + Verified Academic Facts */}
          <div className="lg:col-span-5">
            <SectionReveal>
              <figure className="overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface)]">
                <div className="relative aspect-[4/4.6] w-full overflow-hidden bg-[var(--bg-subtle)]">
                  <Image
                    src="/profile.jpg"
                    alt="Nabil Robbani monochrome studio portrait"
                    fill
                    sizes="(max-width: 768px) 92vw, (max-width: 1280px) 38vw, 440px"
                    className="object-cover object-top"
                  />
                </div>

                <figcaption className="space-y-3 border-t border-[var(--border)] p-5">
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="text-base font-semibold text-[var(--fg)]">
                      Nabil Robbani
                    </span>
                    <span className="font-mono text-[11px] text-[var(--accent)]">
                      GPA 3.63
                    </span>
                  </div>

                  <div className="space-y-2 border-t border-[var(--border)] pt-3 text-xs text-[var(--fg-muted)]">
                    <div className="flex items-start gap-2.5">
                      <GraduationCap
                        size={14}
                        aria-hidden="true"
                        className="mt-0.5 shrink-0 text-[var(--accent)]"
                      />
                      <span>{t.about.education}</span>
                    </div>
                    <div className="flex items-start gap-2.5">
                      <MapPin
                        size={14}
                        aria-hidden="true"
                        className="mt-0.5 shrink-0 text-[var(--accent)]"
                      />
                      <span>{t.about.institution}</span>
                    </div>
                  </div>
                </figcaption>
              </figure>
            </SectionReveal>
          </div>

          {/* Right 7 Cols: Editorial Narrative & Numbered Engineering Principles */}
          <div className="lg:col-span-7 lg:pt-2">
            <SectionReveal delay={0.08}>
              <h2 className="text-[clamp(1.85rem,3.6vw,3.1rem)] font-bold leading-[1.1] tracking-[-0.03em] text-[var(--fg)]">
                {lang === "id" ? (
                  <>
                    Merancang perangkat lunak yang{" "}
                    <span className="studio-serif font-normal text-[var(--accent)]">
                      rapi
                    </span>{" "}
                    secara arsitektur dan jelas saat digunakan.
                  </>
                ) : (
                  <>
                    Crafting software that stays{" "}
                    <span className="studio-serif font-normal text-[var(--accent)]">
                      disciplined
                    </span>{" "}
                    under the hood and clear on screen.
                  </>
                )}
              </h2>

              <div className="mt-7 space-y-4 text-sm leading-7 text-[var(--fg-muted)] sm:text-base sm:leading-8">
                <p>{t.about.bio1}</p>
                <p>{t.about.bio2}</p>
              </div>
            </SectionReveal>

            <SectionReveal delay={0.14}>
              <div className="mt-12">
                <p className="studio-index mb-4">
                  {lang === "id" ? "Pendekatan Kerja" : "How I Work"}
                </p>

                <ol className="divide-y divide-[var(--border)] border-y border-[var(--border)]">
                  {t.about.highlights.map((item, idx) => (
                    <li
                      key={item.title}
                      className="grid grid-cols-1 gap-2 py-5 sm:grid-cols-12 sm:gap-6"
                    >
                      <div className="flex items-baseline gap-3 sm:col-span-4">
                        <span className="font-mono text-xs text-[var(--accent)]">
                          {String(idx + 1).padStart(2, "0")}
                        </span>
                        <h3 className="text-sm font-semibold text-[var(--fg)] sm:text-base">
                          {item.title}
                        </h3>
                      </div>
                      <p className="text-sm leading-relaxed text-[var(--fg-muted)] sm:col-span-8">
                        {item.desc}
                      </p>
                    </li>
                  ))}
                </ol>
              </div>
            </SectionReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
