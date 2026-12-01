"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { ArrowDownRight, ArrowDown, Github, Linkedin, Mail } from "lucide-react";
import { useLanguage } from "./LanguageProvider";
import { useIntro } from "./IntroProvider";
import { useSafeReducedMotion } from "./ScrollAnimation";
import { EASE_STUDIO, Magnetic, RevealLine } from "./motion/MotionPrimitives";
import { projectsList } from "@/lib/projects";

const InteractiveProfile = dynamic(
  () => import("./digital-human/InteractiveProfile"),
  {
    ssr: false,
    loading: () => (
      <div className="relative flex w-full max-w-[20rem] select-none flex-col items-center justify-center sm:max-w-[24rem] lg:max-w-[28rem]">
        <div
          id="hero-character-anchor"
          className="relative flex h-[22rem] w-full items-center justify-center sm:h-[26rem] lg:h-[32rem]"
        />
        <div aria-hidden="true" className="mt-2 h-8 w-full" />
      </div>
    ),
  }
);

const SOCIALS = [
  { href: "https://github.com/nabilrobbani84-debug", label: "GitHub", Icon: Github },
  { href: "https://linkedin.com/in/nabilrobbani", label: "LinkedIn", Icon: Linkedin },
  { href: "mailto:nabilrobbani6@gmail.com", label: "Email", Icon: Mail },
] as const;

export default function Hero() {
  const { lang, t } = useLanguage();
  const { introDone } = useIntro();
  const reduced = useSafeReducedMotion();

  const ready = introDone || reduced;

  const headline =
    lang === "id"
      ? {
          line1: "Membangun sistem web",
          italic: "modern",
          line2: "& pengalaman interaktif.",
        }
      : {
          line1: "Engineering modern web",
          italic: "systems",
          line2: "& interactive craft.",
        };

  const disciplines =
    lang === "id"
      ? ["Full-Stack Engineering", "Frontend Architecture", "Interactive 3D Web"]
      : ["Full-Stack Engineering", "Frontend Architecture", "Interactive 3D Web"];

  const dossierStats = [
    {
      value: String(projectsList.length).padStart(2, "0"),
      label: lang === "id" ? "Proyek Terdokumentasi" : "Shipped Projects",
    },
    {
      value: "3.63",
      label: lang === "id" ? "IPK Teknik Informatika" : "Informatics GPA",
    },
    {
      value: "2026",
      label: "STT Terpadu Nurul Fikri",
    },
  ];

  return (
    <section
      id="home"
      className="relative flex min-h-[min(100svh,900px)] items-center pt-20 pb-10 sm:pt-24 sm:pb-12 lg:pt-24 lg:pb-14"
    >
      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12">
        {/* Top Editorial Metadata Strip */}
        <motion.div
          initial={reduced ? false : { opacity: 0, y: 10 }}
          animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
          transition={{ duration: 0.5, ease: EASE_STUDIO }}
          className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border)] pb-3.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--fg-muted)] sm:mb-8"
        >
          <div className="flex items-center gap-2.5">
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full bg-emerald-500"
            />
            <span>{t.hero.badge}</span>
          </div>
          <span className="hidden sm:inline">
            {lang === "id" ? "Depok & Jakarta Selatan, Indonesia" : "Depok & South Jakarta, Indonesia"}
          </span>
        </motion.div>

        {/* Asymmetric Editorial Grid */}
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left 7 Cols: Editorial Typography & Actions */}
          <div className="lg:col-span-7">
            <motion.p
              initial={reduced ? false : { opacity: 0, y: 10 }}
              animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
              transition={{ duration: 0.5, delay: 0.05, ease: EASE_STUDIO }}
              className="studio-index text-[var(--accent)]"
            >
              Nabil Robbani — Software Engineer
            </motion.p>

            <h1 className="mt-3.5 text-[clamp(2.15rem,4.7vw,4.15rem)] font-bold leading-[1.03] tracking-[-0.04em] text-[var(--fg)]">
              <RevealLine active={ready} delay={0.08}>
                {headline.line1}
              </RevealLine>
              <RevealLine active={ready} delay={0.16}>
                <span className="studio-serif pr-2 font-normal text-[var(--accent)]">
                  {headline.italic}
                </span>
                <span>{headline.line2}</span>
              </RevealLine>
            </h1>

            {/* Disciplines rail */}
            <motion.ul
              initial={reduced ? false : { opacity: 0, y: 12 }}
              animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
              transition={{ duration: 0.55, delay: 0.24, ease: EASE_STUDIO }}
              className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-[11px] uppercase tracking-[0.11em] text-[var(--fg-muted)] sm:text-xs"
            >
              {disciplines.map((item) => (
                <li key={item} className="inline-flex items-center gap-2">
                  <span
                    aria-hidden="true"
                    className="h-1 w-1 shrink-0 rounded-full bg-[var(--accent)]"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </motion.ul>

            {/* Concise grounded introduction */}
            <motion.p
              initial={reduced ? false : { opacity: 0, y: 14 }}
              animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
              transition={{ duration: 0.58, delay: 0.3, ease: EASE_STUDIO }}
              className="mt-5 max-w-xl text-sm leading-7 text-[var(--fg-muted)] sm:text-base sm:leading-7"
            >
              {t.hero.bio}
            </motion.p>

            {/* Primary & Secondary CTAs with subtle magnetic hover */}
            <motion.div
              initial={reduced ? false : { opacity: 0, y: 14 }}
              animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
              transition={{ duration: 0.58, delay: 0.36, ease: EASE_STUDIO }}
              className="mt-7 flex flex-wrap items-center gap-3.5"
            >
              <Magnetic>
                <a
                  href="#projects"
                  className="group inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-lg bg-[var(--fg)] px-6 py-3 text-sm font-semibold text-[var(--bg)] transition-opacity hover:opacity-90 active:scale-[0.98]"
                >
                  <span>{t.hero.viewWork}</span>
                  <ArrowDownRight
                    size={16}
                    aria-hidden="true"
                    className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                  />
                </a>
              </Magnetic>

              <Magnetic>
                <a
                  href="#contact"
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg border border-[var(--border-strong)] bg-[var(--surface)] px-6 py-3 text-sm font-semibold text-[var(--fg)] transition-colors hover:border-[var(--fg)] active:scale-[0.98]"
                >
                  <span>{t.hero.contactMe}</span>
                </a>
              </Magnetic>
            </motion.div>

            {/* Verifiable Dossier Ledger & Socials */}
            <motion.div
              initial={reduced ? false : { opacity: 0 }}
              animate={ready ? { opacity: 1 } : { opacity: 0 }}
              transition={{ duration: 0.65, delay: 0.44, ease: EASE_STUDIO }}
              className="mt-8 border-t border-[var(--border)] pt-5"
            >
              <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
                <dl className="grid grid-cols-3 gap-4 sm:gap-8">
                  {dossierStats.map((stat) => (
                    <div key={stat.label}>
                      <dd className="font-mono text-2xl font-semibold tracking-tight text-[var(--fg)] sm:text-3xl">
                        {stat.value}
                      </dd>
                      <dt className="mt-1 text-[11px] leading-snug text-[var(--fg-muted)]">
                        {stat.label}
                      </dt>
                    </div>
                  ))}
                </dl>

                <div className="flex items-center gap-2">
                  {SOCIALS.map(({ href, label, Icon }) => (
                    <a
                      key={label}
                      href={href}
                      target={href.startsWith("http") ? "_blank" : undefined}
                      rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                      aria-label={label}
                      className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--surface)] text-[var(--fg-muted)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--fg)]"
                    >
                      <Icon size={16} aria-hidden="true" />
                    </a>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right 5 Cols: Quiet Architectural Stage for Scroll-Driven Digital Human */}
          <div className="flex justify-center lg:col-span-5 lg:justify-end">
            <InteractiveProfile />
          </div>
        </div>

        {/* Minimal Editorial Scroll Cue */}
        <motion.div
          initial={reduced ? false : { opacity: 0 }}
          animate={ready ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.6, delay: 0.55 }}
          className="mt-8 flex items-center justify-between pt-2 sm:mt-10"
        >
          <a
            href="#about"
            className="editorial-link inline-flex min-h-[40px] items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--fg-muted)] transition-colors hover:text-[var(--fg)]"
          >
            <ArrowDown size={13} aria-hidden="true" />
            <span>{lang === "id" ? "Gulir ke Profil" : "Scroll to Explore"}</span>
          </a>

          <span className="hidden font-mono text-[11px] text-[var(--fg-faint)] sm:inline">
            01 / 07
          </span>
        </motion.div>
      </div>
    </section>
  );
}
