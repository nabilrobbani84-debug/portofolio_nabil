"use client";

import Image from "next/image";
import { Code2, GraduationCap, MapPin, Sparkles, Users, Zap } from "lucide-react";
import {
  ClipReveal,
  DividerReveal,
  FadeUpReveal,
  MaskReveal,
  ParallaxElement,
  ScaleReveal,
  StaggerContainer,
  StaggerItem,
  useIsCompactViewport,
  useSafeReducedMotion,
} from "./motion/MotionPrimitives";
import { useLanguage } from "./LanguageProvider";

const HIGHLIGHT_ICONS = [Code2, Zap, Users, Sparkles] as const;

export default function About() {
  const { lang, t } = useLanguage();
  const reduced = useSafeReducedMotion();
  const compact = useIsCompactViewport();

  return (
    <section
      id="about"
      className="relative border-t border-[var(--border)] bg-[var(--bg)]/88 py-14 backdrop-blur-[2px] sm:py-20 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-10 xl:max-w-7xl">
        {/* Section Index Header */}
        <div className="mb-8 sm:mb-12">
          <FadeUpReveal distance={14}>
            <div className="flex items-center justify-between gap-3 pb-4">
              <span className="apple-eyebrow">02 · {t.about.eyebrow}</span>
              <span className="rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-1 text-[11px] font-medium text-[var(--fg-muted)]">
                {t.about.role}
              </span>
            </div>
          </FadeUpReveal>
          <DividerReveal delay={0.06} />
        </div>

        <div className="grid grid-cols-1 gap-8 md:gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Left 5 Cols: Apple-Proportioned Portrait + Inset Grouped Academic Card */}
          <div className="lg:col-span-5">
            <ScaleReveal scaleFrom={0.975} yOffset={16} viewport="tall">
              <figure className="apple-card overflow-hidden rounded-[26px]">
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[var(--surface-raised)] sm:aspect-[16/10] lg:aspect-[4/4.5]">
                  <ClipReveal
                    direction="up"
                    scaleFrom={1.05}
                    viewport="tall"
                    className="absolute inset-0"
                  >
                    <ParallaxElement
                      range={[0, -18]}
                      className={
                        reduced || compact
                          ? "relative h-full w-full"
                          : "relative h-[108%] w-full"
                      }
                    >
                      <Image
                        src="/profile.jpg"
                        alt="Nabil Robbani monochrome studio portrait"
                        fill
                        sizes="(max-width: 768px) 94vw, (max-width: 1280px) 42vw, 440px"
                        className="object-cover object-top"
                      />
                    </ParallaxElement>
                  </ClipReveal>
                </div>

                <figcaption className="p-4 sm:p-5">
                  <div className="flex items-center justify-between gap-2 pb-3.5">
                    <div>
                      <p className="text-base font-bold tracking-tight text-[var(--fg)]">
                        Nabil Robbani
                      </p>
                      <p className="text-xs font-medium text-[var(--fg-muted)]">
                        {t.about.role}
                      </p>
                    </div>
                    <span className="rounded-full bg-[var(--accent-soft)] px-3 py-1 text-xs font-semibold text-[var(--accent)] tabular-nums">
                      {lang === "id" ? "IPK 3.63" : "GPA 3.63"}
                    </span>
                  </div>

                  {/* iOS Inset Grouped Academic Facts */}
                  <div className="divide-y divide-[var(--border)] overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface-raised)]/75">
                    <div className="flex items-center gap-3 px-3.5 py-3">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[10px] bg-[var(--accent-soft)] text-[var(--accent)]">
                        <GraduationCap size={16} strokeWidth={1.75} aria-hidden="true" />
                      </span>
                      <span className="text-xs font-medium leading-snug text-[var(--fg)]">
                        {t.about.education}
                      </span>
                    </div>

                    <div className="flex items-center gap-3 px-3.5 py-3">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[10px] bg-[var(--accent-soft)] text-[var(--accent)]">
                        <MapPin size={16} strokeWidth={1.75} aria-hidden="true" />
                      </span>
                      <span className="text-xs font-medium leading-snug text-[var(--fg)]">
                        {t.about.institution}
                      </span>
                    </div>
                  </div>
                </figcaption>
              </figure>
            </ScaleReveal>
          </div>

          {/* Right 7 Cols: Editorial Narrative & 2x2 Apple Bento Principles */}
          <div className="lg:col-span-7 lg:pt-1">
            <MaskReveal delay={0.04} duration={0.82}>
              <h2 className="apple-section-title">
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
            </MaskReveal>

            <StaggerContainer
              speed="relaxed"
              delayChildren={0.12}
              className="apple-body mt-5 space-y-4 sm:mt-6"
            >
              <StaggerItem variant="fadeUp">
                <p>{t.about.bio1}</p>
              </StaggerItem>
              <StaggerItem variant="fadeUp">
                <p>{t.about.bio2}</p>
              </StaggerItem>
            </StaggerContainer>

            {/* 2x2 Apple Bento Engineering Principles */}
            <div className="mt-8 sm:mt-10">
              <FadeUpReveal distance={14} delay={0.05}>
                <p className="apple-eyebrow mb-4">
                  {lang === "id" ? "Pendekatan Kerja" : "How I Work"}
                </p>
              </FadeUpReveal>

              <StaggerContainer
                as="ol"
                speed="normal"
                delayChildren={0.06}
                viewport="tall"
                className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-3.5"
              >
                {t.about.highlights.map((item, idx) => {
                  const Icon = HIGHLIGHT_ICONS[idx % HIGHLIGHT_ICONS.length];
                  return (
                    <StaggerItem
                      key={item.title}
                      as="li"
                      variant="scale"
                      className="apple-card flex flex-col justify-between rounded-[20px] p-4 sm:p-5"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent)]">
                          <Icon size={18} strokeWidth={1.75} aria-hidden="true" />
                        </span>
                        <span className="text-[11px] font-semibold text-[var(--fg-faint)] tabular-nums">
                          {String(idx + 1).padStart(2, "0")}
                        </span>
                      </div>

                      <div className="mt-3.5">
                        <h3 className="text-[15px] font-semibold tracking-tight text-[var(--fg)]">
                          {item.title}
                        </h3>
                        <p className="mt-1.5 text-[13px] leading-relaxed text-[var(--fg-muted)]">
                          {item.desc}
                        </p>
                      </div>
                    </StaggerItem>
                  );
                })}
              </StaggerContainer>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
