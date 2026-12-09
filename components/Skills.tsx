"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Database,
  Layers,
  Server,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import {
  DividerReveal,
  EASE_STUDIO,
  FadeUpReveal,
  MaskReveal,
  SPRING_APPLE,
  ScaleReveal,
  StaggerContainer,
  StaggerItem,
  useSafeReducedMotion,
} from "./motion/MotionPrimitives";
import { useLanguage } from "./LanguageProvider";
import { projectsList } from "@/lib/projects";

type SkillDomainKey = "all" | "frontend" | "backend" | "database" | "tools";

interface SkillGroup {
  key: Exclude<SkillDomainKey, "all">;
  index: string;
  icon: LucideIcon;
  title: { id: string; en: string };
  note: { id: string; en: string };
  items: string[];
}

const SKILL_GROUPS: SkillGroup[] = [
  {
    key: "frontend",
    index: "01",
    icon: Layers,
    title: { id: "Frontend & Interactive UI", en: "Frontend & Interactive UI" },
    note: {
      id: "Antarmuka responsif, sistem desain, dan grafis 3D WebGL di browser.",
      en: "Responsive interfaces, design systems, and interactive WebGL graphics.",
    },
    items: [
      "React",
      "Next.js",
      "TypeScript",
      "JavaScript",
      "Tailwind CSS",
      "Three.js / R3F",
      "Framer Motion",
      "GSAP",
      "Zustand",
      "Vue.js",
      "Angular",
      "HTML & CSS",
      "Sass",
      "Bootstrap",
    ],
  },
  {
    key: "backend",
    index: "02",
    icon: Server,
    title: { id: "Backend & APIs", en: "Backend & APIs" },
    note: {
      id: "REST API terstruktur, autentikasi RBAC, real-time sockets, dan microservices.",
      en: "Structured REST APIs, RBAC authentication, real-time sockets, and microservices.",
    },
    items: [
      "Laravel",
      "Node.js",
      "Express",
      "Go",
      "Django",
      "Python",
      "PHP",
      "Java Spring Boot",
      "REST API",
      "gRPC",
      "Socket.IO",
      "JWT Auth",
    ],
  },
  {
    key: "database",
    index: "03",
    icon: Database,
    title: { id: "Data & Persistence", en: "Data & Persistence" },
    note: {
      id: "Pemodelan relasional, transaksi row-locked, ORM, serta penyimpanan real-time.",
      en: "Relational modeling, row-locked transactions, ORM schemas, and live document sync.",
    },
    items: [
      "PostgreSQL",
      "MySQL",
      "Prisma ORM",
      "Firebase",
      "Firestore",
      "MongoDB",
      "Redis",
      "Supabase",
      "SQLite",
    ],
  },
  {
    key: "tools",
    index: "04",
    icon: Wrench,
    title: { id: "Infrastructure & Workflow", en: "Infrastructure & Workflow" },
    note: {
      id: "Kontainerisasi, pengujian otomatis, kolaborasi desain, dan alur SDLC.",
      en: "Containerization, automated verification, design handoff, and SDLC delivery.",
    },
    items: [
      "Git & GitHub",
      "Docker",
      "Nginx",
      "Figma",
      "Vite",
      "Vitest",
      "Postman",
      "Zod",
      "Vercel",
      "Scrum",
      "SDLC",
      "Trello",
      "Linux",
    ],
  },
];

function findProjectsForSkill(skill: string) {
  const token = skill.toLowerCase().split(" ")[0].replace(".js", "");
  return projectsList.filter((project) => {
    const combined = [
      ...project.technologies,
      ...(project.techStack.frontend ?? []),
      ...(project.techStack.backend ?? []),
      ...(project.techStack.database ?? []),
      ...(project.techStack.infrastructure ?? []),
      ...(project.techStack.tools ?? []),
    ]
      .join(" ")
      .toLowerCase();
    return combined.includes(token);
  });
}

function handleOpenProjectFromSkill(
  event: React.MouseEvent<HTMLAnchorElement>,
  projectId: string
) {
  event.preventDefault();
  const projectsEl = document.getElementById("projects");
  if (projectsEl) {
    const offset = window.innerWidth < 768 ? 64 : 76;
    const top = projectsEl.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
  }
  window.dispatchEvent(
    new CustomEvent("portfolio:open-project", { detail: { projectId } })
  );
}

export default function Skills() {
  const { lang, t } = useLanguage();
  const reduced = useSafeReducedMotion();
  const [domain, setDomain] = useState<SkillDomainKey>("all");
  const [hasFiltered, setHasFiltered] = useState(false);
  const [selectedSkill, setSelectedSkill] = useState<string>("React");

  const visibleGroups = useMemo(
    () =>
      domain === "all"
        ? SKILL_GROUPS
        : SKILL_GROUPS.filter((g) => g.key === domain),
    [domain]
  );

  const matchingProjects = useMemo(
    () => findProjectsForSkill(selectedSkill),
    [selectedSkill]
  );

  const tabs: Array<{ key: SkillDomainKey; label: string }> = [
    { key: "all", label: lang === "id" ? "Semua" : "All" },
    { key: "frontend", label: "Frontend" },
    { key: "backend", label: "Backend" },
    { key: "database", label: "Database" },
    { key: "tools", label: lang === "id" ? "Tools" : "Tools" },
  ];

  const handleDomainChange = (next: SkillDomainKey) => {
    setHasFiltered(true);
    setDomain(next);
    if (next !== "all") {
      const targetGroup = SKILL_GROUPS.find((g) => g.key === next);
      if (targetGroup && !targetGroup.items.includes(selectedSkill)) {
        setSelectedSkill(targetGroup.items[0]);
      }
    }
  };

  return (
    <section
      id="skills"
      className="relative border-t border-[var(--border)] bg-[var(--bg-subtle)]/86 py-14 backdrop-blur-[2px] sm:py-20 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-10 xl:max-w-7xl">
        {/* Section Header + Apple Segmented Filter */}
        <div className="flex flex-col gap-6 pb-6 sm:pb-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <FadeUpReveal distance={14}>
              <span className="apple-eyebrow">03 · {t.skills.eyebrow}</span>
            </FadeUpReveal>
            <MaskReveal delay={0.04} className="mt-2.5">
              <h2 className="apple-section-title">
                {t.skills.titlePrefix}{" "}
                <span className="studio-serif font-normal text-[var(--accent)]">
                  {t.skills.titleGradient}
                </span>
              </h2>
            </MaskReveal>
            <FadeUpReveal delay={0.1} distance={14}>
              <p className="apple-body mt-3">{t.skills.subtitle}</p>
            </FadeUpReveal>
          </div>

          {/* Segmented Pill Filter */}
          <FadeUpReveal
            delay={0.12}
            distance={12}
            className="-mx-4 px-4 sm:mx-0 sm:px-0"
          >
            <div
              role="tablist"
              aria-label="Skill categories"
              className="no-scrollbar inline-flex max-w-full items-center gap-1 overflow-x-auto rounded-full border border-[var(--border)] bg-[var(--surface)]/90 p-1 shadow-sm"
            >
              {tabs.map((tab) => {
                const active = domain === tab.key;
                return (
                  <button
                    key={tab.key}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => handleDomainChange(tab.key)}
                    className={`relative min-h-[38px] shrink-0 rounded-full px-4 py-1.5 text-[13px] font-semibold transition-colors active:scale-95 ${
                      active
                        ? "text-[var(--bg)]"
                        : "text-[var(--fg-muted)] hover:text-[var(--fg)]"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="skills-domain-indicator"
                        className="absolute inset-0 rounded-full bg-[var(--fg)] shadow-sm"
                        transition={reduced ? { duration: 0.01 } : SPRING_APPLE}
                      />
                    )}
                    <span className="relative z-10">{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </FadeUpReveal>
        </div>

        <DividerReveal delay={0.06} />

        <div className="mt-7 grid grid-cols-1 gap-6 sm:mt-10 lg:grid-cols-12 lg:gap-8">
          {/* Left 8 Cols: Elevated Apple Grouped Skill Cards */}
          <div className="space-y-4 sm:space-y-5 lg:col-span-8">
            {visibleGroups.map((group) => {
              const Icon = group.icon;
              const groupHasSelected = group.items.includes(selectedSkill);

              return (
                <div
                  key={`${domain}-${group.key}`}
                  className="apple-card overflow-hidden rounded-[24px] p-5 sm:p-6"
                >
                  {/* Group Card Header */}
                  <div className="flex items-start gap-3.5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[12px] bg-[var(--accent-soft)] text-[var(--accent)]">
                      <Icon size={18} strokeWidth={1.75} aria-hidden="true" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="apple-card-title">{group.title[lang]}</h3>
                        <span className="font-mono text-[11px] font-medium text-[var(--fg-faint)] tabular-nums">
                          {group.items.length}
                        </span>
                      </div>
                      <p className="mt-1 text-[13px] leading-relaxed text-[var(--fg-muted)]">
                        {group.note[lang]}
                      </p>
                    </div>
                  </div>

                  {/* Skill Pills */}
                  <StaggerContainer
                    speed="tight"
                    delayChildren={hasFiltered ? 0.02 : 0.06}
                    immediate={hasFiltered}
                    viewport="tall"
                    className="mt-4 flex flex-wrap gap-2"
                  >
                    {group.items.map((skill) => {
                      const isSelected = selectedSkill === skill;
                      return (
                        <StaggerItem key={skill} variant="fadeUp">
                          <button
                            type="button"
                            onClick={() => setSelectedSkill(skill)}
                            aria-pressed={isSelected}
                            className={`min-h-[38px] rounded-full border px-3.5 py-1.5 text-[13px] font-medium transition-all duration-200 active:scale-[0.96] ${
                              isSelected
                                ? "border-[var(--accent)] bg-[var(--accent)] text-white shadow-[0_6px_16px_-6px_rgba(0,113,227,0.55)]"
                                : "border-[var(--border)] bg-[var(--surface-raised)] text-[var(--fg-muted)] hover:border-[var(--border-strong)] hover:text-[var(--fg)]"
                            }`}
                          >
                            {skill}
                          </button>
                        </StaggerItem>
                      );
                    })}
                  </StaggerContainer>

                  {/* Mobile & Tablet Inline Context Inspector: Appears right under tapped group! */}
                  <AnimatePresence initial={false}>
                    {groupHasSelected && (
                      <motion.div
                        key={`inline-inspector-${group.key}`}
                        initial={reduced ? { opacity: 1 } : { opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={reduced ? { opacity: 0 } : { opacity: 0, height: 0 }}
                        transition={{ duration: 0.24, ease: EASE_STUDIO }}
                        className="overflow-hidden lg:hidden"
                      >
                        <div className="mt-5 rounded-[18px] border border-[var(--border)] bg-[var(--surface-raised)]/85 p-4">
                          <div className="flex items-center justify-between gap-2 pb-3">
                            <div>
                              <span className="text-[11px] font-semibold uppercase tracking-wide text-[var(--accent)]">
                                {lang === "id"
                                  ? "Digunakan di Portofolio"
                                  : "Applied in Portfolio"}
                              </span>
                              <p className="text-[15px] font-bold text-[var(--fg)]">
                                {selectedSkill}
                              </p>
                            </div>
                            <span className="rounded-full bg-[var(--accent-soft)] px-2.5 py-1 text-[11px] font-semibold text-[var(--accent)] tabular-nums">
                              {matchingProjects.length}{" "}
                              {lang === "id"
                                ? "proyek"
                                : matchingProjects.length === 1
                                ? "project"
                                : "projects"}
                            </span>
                          </div>

                          {matchingProjects.length > 0 ? (
                            <ul className="divide-y divide-[var(--border)] border-t border-[var(--border)]">
                              {matchingProjects.slice(0, 4).map((proj) => (
                                <li key={proj.id}>
                                  <a
                                    href="#projects"
                                    onClick={(e) =>
                                      handleOpenProjectFromSkill(e, proj.id)
                                    }
                                    className="group flex min-h-[48px] items-center justify-between gap-3 py-2.5"
                                  >
                                    <div className="min-w-0">
                                      <span className="text-[11px] font-medium text-[var(--fg-faint)]">
                                        {proj.number} · {proj.category}
                                      </span>
                                      <p className="truncate text-[13.5px] font-semibold text-[var(--fg)] transition-colors group-hover:text-[var(--accent)]">
                                        {proj.title}
                                      </p>
                                    </div>
                                    <ArrowUpRight
                                      size={16}
                                      strokeWidth={1.85}
                                      aria-hidden="true"
                                      className="shrink-0 text-[var(--fg-faint)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--accent)]"
                                    />
                                  </a>
                                </li>
                              ))}
                            </ul>
                          ) : (
                            <p className="border-t border-[var(--border)] pt-3 text-[13px] leading-relaxed text-[var(--fg-muted)]">
                              {lang === "id"
                                ? "Digunakan dalam alur pengembangan harian, proyek internal, dan eksperimen rekayasa perangkat lunak."
                                : "Applied across day-to-day software engineering workflows, internal tooling, and development environments."}
                            </p>
                          )}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

          {/* Right 4 Cols (Desktop): Sticky Apple Portfolio Usage Inspector */}
          <aside className="hidden lg:col-span-4 lg:block">
            <div className="sticky top-24">
              <ScaleReveal
                scaleFrom={0.975}
                yOffset={16}
                delay={0.08}
                viewport="tall"
              >
                <div className="apple-card rounded-[24px] p-6">
                  <span className="apple-eyebrow">
                    {lang === "id"
                      ? "Konteks Penggunaan Nyata"
                      : "Applied in Portfolio"}
                  </span>

                  <div className="mt-3 flex items-center justify-between gap-2 border-b border-[var(--border)] pb-4">
                    <h3 className="text-xl font-bold tracking-[-0.02em] text-[var(--fg)]">
                      {selectedSkill}
                    </h3>
                    <span className="rounded-full bg-[var(--accent-soft)] px-3 py-1 text-xs font-semibold text-[var(--accent)] tabular-nums">
                      {matchingProjects.length}{" "}
                      {lang === "id"
                        ? "proyek"
                        : matchingProjects.length === 1
                        ? "project"
                        : "projects"}
                    </span>
                  </div>

                  <AnimatePresence mode="wait" initial={false}>
                    <motion.div
                      key={selectedSkill}
                      initial={reduced ? { opacity: 1 } : { opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={reduced ? { opacity: 0 } : { opacity: 0, y: -4 }}
                      transition={{ duration: 0.2, ease: EASE_STUDIO }}
                    >
                      {matchingProjects.length > 0 ? (
                        <ul className="mt-4 divide-y divide-[var(--border)]">
                          {matchingProjects.slice(0, 6).map((proj) => (
                            <li
                              key={proj.id}
                              className="py-3 first:pt-0 last:pb-0"
                            >
                              <a
                                href="#projects"
                                onClick={(e) =>
                                  handleOpenProjectFromSkill(e, proj.id)
                                }
                                className="group flex items-start justify-between gap-2.5 text-sm"
                              >
                                <div className="min-w-0">
                                  <span className="text-[11px] font-medium text-[var(--fg-faint)]">
                                    {proj.number} · {proj.category}
                                  </span>
                                  <p className="mt-0.5 font-semibold leading-snug text-[var(--fg)] transition-colors group-hover:text-[var(--accent)]">
                                    {proj.title}
                                  </p>
                                </div>
                                <ArrowUpRight
                                  size={16}
                                  strokeWidth={1.85}
                                  aria-hidden="true"
                                  className="mt-1 shrink-0 text-[var(--fg-faint)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--accent)]"
                                />
                              </a>
                            </li>
                          ))}
                        </ul>
                      ) : (
                        <p className="mt-4 text-[13.5px] leading-relaxed text-[var(--fg-muted)]">
                          {lang === "id"
                            ? "Digunakan dalam alur pengembangan harian, proyek internal, dan eksperimen rekayasa perangkat lunak."
                            : "Applied across day-to-day software engineering workflows, internal tooling, and development environments."}
                        </p>
                      )}
                    </motion.div>
                  </AnimatePresence>
                </div>
              </ScaleReveal>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
