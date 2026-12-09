"use client";

import { useRef } from "react";
import dynamic from "next/dynamic";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import {
  ArrowDown,
  ArrowUpRight,
  Github,
  Linkedin,
  Mail,
  MapPin,
} from "lucide-react";
import { useLanguage } from "./LanguageProvider";
import { useIntro } from "./IntroProvider";
import {
  EASE_STUDIO,
  Magnetic,
  RevealLine,
  SCROLL_SPRING,
  useIsCompactViewport,
  useSafeReducedMotion,
} from "./motion/MotionPrimitives";
import { projectsList } from "@/lib/projects";

const InteractiveProfile = dynamic(
  () => import("./digital-human/InteractiveProfile"),
  {
    ssr: false,
    loading: () => (
      <div className="relative flex w-full max-w-[19rem] select-none flex-col items-center justify-center sm:max-w-[23rem] lg:max-w-[27rem]">
        <div
          id="hero-character-anchor"
          className="relative flex h-[19.5rem] w-full items-center justify-center sm:h-[24rem] lg:h-[31rem]"
        />
        <div aria-hidden="true" className="mt-3 h-9 w-full" />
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
  const compact = useIsCompactViewport();
  const heroRef = useRef<HTMLElement>(null);

  const ready = introDone || reduced;
  const scrollDriven = !reduced && !compact;

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const smoothScroll = useSpring(scrollYProgress, SCROLL_SPRING);

  const metaY = useTransform(smoothScroll, [0, 0.72], [0, -16]);
  const metaOpacity = useTransform(smoothScroll, [0, 0.22, 0.7], [1, 1, 0.25]);

  const headlineY = useTransform(smoothScroll, [0, 0.88], [0, -28]);
  const headlineOpacity = useTransform(smoothScroll, [0, 0.28, 0.88], [1, 1, 0.3]);

  const supportY = useTransform(smoothScroll, [0, 0.8], [0, -16]);
  const supportOpacity = useTransform(smoothScroll, [0, 0.2, 0.72], [1, 0.96, 0.22]);

  const actionsY = useTransform(smoothScroll, [0, 0.82], [0, -10]);
  const actionsOpacity = useTransform(smoothScroll, [0, 0.24, 0.76], [1, 1, 0.25]);

  const cueY = useTransform(smoothScroll, [0, 0.24], [0, 10]);
  const cueOpacity = useTransform(smoothScroll, [0, 0.22], [1, 0]);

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

  const disciplines = [
    "Full-Stack Engineering",
    "Frontend Architecture",
    "Interactive 3D Web",
  ];

  const dossierStats = [
    {
      value: String(projectsList.length).padStart(2, "0"),
      label: lang === "id" ? "Proyek" : "Projects",
    },
    {
      value: "3.63",
      label: lang === "id" ? "IPK / GPA" : "GPA / 4.0",
    },
    {
      value: "2026",
      label: "STT NF",
    },
  ];

  return (
    <section
      ref={heroRef}
      id="home"
      className="relative flex min-h-[min(100svh,880px)] items-center pt-20 pb-12 sm:pt-24 sm:pb-16 lg:pt-28 lg:pb-16"
    >
      <div className="relative z-10 mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-10 xl:max-w-7xl">
        {/* Top Apple-Clean Availability & Location Bar */}
        <motion.div
          style={scrollDriven ? { y: metaY, opacity: metaOpacity } : undefined}
        >
          <motion.div
            initial={reduced ? false : { opacity: 0, y: 10 }}
            animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
            transition={{ duration: 0.52, ease: EASE_STUDIO }}
            className="mb-6 flex flex-wrap items-center justify-between gap-3 sm:mb-8"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-3.5 py-1.5 text-[12px] font-medium text-[var(--fg)] shadow-[0_1px_2px_rgba(0,0,0,0.04)]">
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--success)] opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--success)]" />
              </span>
              <span>{t.hero.badge}</span>
            </div>

            <span className="hidden items-center gap-1.5 text-[13px] font-medium text-[var(--fg-muted)] sm:inline-flex">
              <MapPin size={14} strokeWidth={1.75} aria-hidden="true" className="text-[var(--accent)]" />
              <span>
                {lang === "id"
                  ? "Jatiasih, Bekasi Selatan"
                  : "Jatiasih, South Bekasi, Indonesia"}
              </span>
            </span>
          </motion.div>
        </motion.div>

        {/* Main Asymmetric Editorial Grid */}
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left 7 Cols: Display Typography, Actions, & Bento Metrics */}
          <div className="lg:col-span-7">
            <motion.div
              style={
                scrollDriven
                  ? { y: headlineY, opacity: headlineOpacity }
                  : undefined
              }
            >
              <motion.p
                initial={reduced ? false : { opacity: 0, y: 10 }}
                animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
                transition={{ duration: 0.52, delay: 0.05, ease: EASE_STUDIO }}
                className="apple-eyebrow"
              >
                Nabil Robbani · Software Engineer
              </motion.p>

              <h1 className="apple-display mt-3">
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
            </motion.div>

            {/* Disciplines & Bio */}
            <motion.div
              style={
                scrollDriven
                  ? { y: supportY, opacity: supportOpacity }
                  : undefined
              }
            >
              <motion.ul
                initial={reduced ? false : { opacity: 0, y: 12 }}
                animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
                transition={{ duration: 0.56, delay: 0.24, ease: EASE_STUDIO }}
                className="mt-5 flex flex-wrap items-center gap-2"
              >
                {disciplines.map((item) => (
                  <li key={item} className="apple-chip">
                    {item}
                  </li>
                ))}
              </motion.ul>

              <motion.p
                initial={reduced ? false : { opacity: 0, y: 14 }}
                animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
                transition={{ duration: 0.6, delay: 0.3, ease: EASE_STUDIO }}
                className="mt-5 max-w-xl text-[15px] leading-[1.68] text-[var(--fg-muted)] sm:text-[17px] sm:leading-[1.65]"
              >
                {t.hero.bio}
              </motion.p>
            </motion.div>

            {/* Thumb-Friendly Pill CTAs & Structured Bento Dossier */}
            <motion.div
              style={
                scrollDriven
                  ? { y: actionsY, opacity: actionsOpacity }
                  : undefined
              }
            >
              <motion.div
                initial={reduced ? false : { opacity: 0, y: 14 }}
                animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
                transition={{ duration: 0.58, delay: 0.36, ease: EASE_STUDIO }}
                className="mt-7 grid grid-cols-1 gap-3 min-[380px]:grid-cols-2 sm:flex sm:flex-wrap sm:items-center sm:gap-3.5"
              >
                <Magnetic className="w-full sm:w-auto">
                  <a
                    href="#projects"
                    className="group inline-flex min-h-[50px] w-full items-center justify-center gap-2 rounded-full bg-[var(--accent)] px-6 py-3 text-[15px] font-semibold text-white shadow-[0_6px_20px_-4px_rgba(0,113,227,0.45)] transition-all duration-200 hover:bg-[var(--accent-hover)] active:scale-[0.97] sm:w-auto"
                  >
                    <span>{t.hero.viewWork}</span>
                    <ArrowUpRight
                      size={17}
                      strokeWidth={2}
                      aria-hidden="true"
                      className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </a>
                </Magnetic>

                <Magnetic className="w-full sm:w-auto">
                  <a
                    href="#contact"
                    className="apple-card-interactive inline-flex min-h-[50px] w-full items-center justify-center gap-2 rounded-full px-6 py-3 text-[15px] font-semibold text-[var(--fg)] active:scale-[0.97] sm:w-auto"
                  >
                    <span>{t.hero.contactMe}</span>
                  </a>
                </Magnetic>
              </motion.div>

              {/* Structured Bento Stats Strip & Tactile Social Row */}
              <motion.div
                initial={reduced ? false : { opacity: 0, y: 12 }}
                animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
                transition={{ duration: 0.62, delay: 0.44, ease: EASE_STUDIO }}
                className="mt-7 flex flex-col gap-4 sm:mt-8 sm:flex-row sm:items-center sm:justify-between"
              >
                <dl className="apple-card grid grid-cols-3 divide-x divide-[var(--border)] rounded-[20px] py-3.5 sm:flex-1 sm:max-w-[380px]">
                  {dossierStats.map((stat) => (
                    <div key={stat.label} className="px-3 text-center sm:px-4">
                      <dd className="text-[22px] font-bold tracking-[-0.03em] text-[var(--fg)] tabular-nums sm:text-[26px]">
                        {stat.value}
                      </dd>
                      <dt className="mt-0.5 text-[11.5px] font-medium text-[var(--fg-muted)]">
                        {stat.label}
                      </dt>
                    </div>
                  ))}
                </dl>

                <div className="flex items-center justify-center gap-2.5 sm:justify-end">
                  {SOCIALS.map(({ href, label, Icon }) => (
                    <a
                      key={label}
                      href={href}
                      target={href.startsWith("http") ? "_blank" : undefined}
                      rel={
                        href.startsWith("http")
                          ? "noopener noreferrer"
                          : undefined
                      }
                      aria-label={label}
                      className="apple-card-interactive inline-flex h-11 w-11 items-center justify-center rounded-full text-[var(--fg-muted)] hover:text-[var(--fg)] active:scale-92"
                    >
                      <Icon size={18} strokeWidth={1.75} aria-hidden="true" />
                    </a>
                  ))}
                </div>
              </motion.div>
            </motion.div>
          </div>

          {/* Right 5 Cols: Gallery Stage for Scroll-Driven Digital Human */}
          <div className="flex justify-center lg:col-span-5 lg:justify-end">
            <InteractiveProfile />
          </div>
        </div>

        {/* Minimal Scroll Exploration Cue */}
        <motion.div
          style={reduced ? undefined : { y: cueY, opacity: cueOpacity }}
        >
          <motion.div
            initial={reduced ? false : { opacity: 0, y: 8 }}
            animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
            transition={{ duration: 0.56, delay: 0.54, ease: EASE_STUDIO }}
            className="mt-8 hidden items-center justify-between pt-2 sm:flex sm:mt-10"
          >
            <a
              href="#about"
              className="group inline-flex min-h-[40px] items-center gap-2 rounded-full px-1 text-[13px] font-medium text-[var(--fg-muted)] transition-colors hover:text-[var(--fg)]"
            >
              <motion.span
                aria-hidden="true"
                className="inline-flex h-6 w-6 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)]"
                animate={reduced ? undefined : { y: [0, 3, 0] }}
                transition={
                  reduced
                    ? undefined
                    : { duration: 2.4, repeat: Infinity, ease: "easeInOut" }
                }
              >
                <ArrowDown size={13} strokeWidth={1.85} />
              </motion.span>
              <span>{lang === "id" ? "Gulir ke Profil" : "Scroll to Explore"}</span>
            </a>

            <span className="font-mono text-[11px] font-medium text-[var(--fg-faint)] tabular-nums">
              01 / 07
            </span>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
