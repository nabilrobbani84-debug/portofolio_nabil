"use client";

import { useMemo, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { SectionReveal } from "./motion/MotionPrimitives";
import { useLanguage } from "./LanguageProvider";
import { projectsList } from "@/lib/projects";

type SkillDomainKey = "all" | "frontend" | "backend" | "database" | "tools";

interface SkillGroup {
  key: Exclude<SkillDomainKey, "all">;
  index: string;
  title: { id: string; en: string };
  note: { id: string; en: string };
  items: string[];
}

const SKILL_GROUPS: SkillGroup[] = [
  {
    key: "frontend",
    index: "A1",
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
    index: "B2",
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
    index: "C3",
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
    index: "D4",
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

export default function Skills() {
  const { lang, t } = useLanguage();
  const [domain, setDomain] = useState<SkillDomainKey>("all");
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
    { key: "tools", label: lang === "id" ? "Tools & Workflow" : "Tools & Workflow" },
  ];

  return (
    <section
      id="skills"
      className="relative border-t border-[var(--border)] bg-[var(--bg-subtle)]/85 py-20 backdrop-blur-[2px] sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <SectionReveal>
          <div className="flex flex-col gap-6 border-b border-[var(--border)] pb-8 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <span className="studio-index">03 / {t.skills.eyebrow}</span>
              <h2 className="mt-3 text-[clamp(1.85rem,3.6vw,3.1rem)] font-bold leading-tight text-[var(--fg)]">
                {t.skills.titlePrefix}{" "}
                <span className="studio-serif font-normal text-[var(--accent)]">
                  {t.skills.titleGradient}
                </span>
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[var(--fg-muted)] sm:text-base">
                {t.skills.subtitle}
              </p>
            </div>

            {/* Domain Filter Bar */}
            <div
              role="tablist"
              aria-label="Skill categories"
              className="no-scrollbar flex items-center gap-1.5 overflow-x-auto pb-1"
            >
              {tabs.map((tab) => {
                const active = domain === tab.key;
                return (
                  <button
                    key={tab.key}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setDomain(tab.key)}
                    className={`min-h-[38px] shrink-0 rounded-lg border px-3.5 py-1.5 text-xs font-medium transition-colors ${
                      active
                        ? "border-[var(--fg)] bg-[var(--fg)] text-[var(--bg)]"
                        : "border-[var(--border)] bg-[var(--surface)] text-[var(--fg-muted)] hover:border-[var(--border-strong)] hover:text-[var(--fg)]"
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>
        </SectionReveal>

        <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Left 8 Cols: Editorial Typographic Taxonomy Rows */}
          <div className="divide-y divide-[var(--border)] border-b border-[var(--border)] lg:col-span-8">
            {visibleGroups.map((group) => (
              <div
                key={group.key}
                className="grid grid-cols-1 gap-5 py-7 first:pt-0 sm:grid-cols-12"
              >
                <div className="sm:col-span-4">
                  <span className="font-mono text-[11px] text-[var(--accent)]">
                    {group.index}
                  </span>
                  <h3 className="mt-1 text-base font-semibold text-[var(--fg)]">
                    {group.title[lang]}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[var(--fg-muted)]">
                    {group.note[lang]}
                  </p>
                </div>

                <div className="flex flex-wrap content-start gap-2 sm:col-span-8">
                  {group.items.map((skill) => {
                    const isSelected = selectedSkill === skill;
                    return (
                      <button
                        key={skill}
                        type="button"
                        onClick={() => setSelectedSkill(skill)}
                        aria-pressed={isSelected}
                        className={`min-h-[36px] rounded-md border px-3 py-1.5 text-xs font-medium transition-colors sm:text-[13px] ${
                          isSelected
                            ? "border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--fg)]"
                            : "border-[var(--border)] bg-[var(--surface)] text-[var(--fg-muted)] hover:border-[var(--border-strong)] hover:text-[var(--fg)]"
                        }`}
                      >
                        {skill}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          {/* Right 4 Cols: Live Verified Project Usage Inspector */}
          <aside className="lg:col-span-4">
            <div className="studio-surface sticky top-24 rounded-xl p-6">
              <span className="studio-index">
                {lang === "id" ? "Konteks Penggunaan Nyata" : "Applied in Portfolio"}
              </span>

              <div className="mt-3 flex items-baseline justify-between gap-2 border-b border-[var(--border)] pb-4">
                <h3 className="text-xl font-bold text-[var(--fg)]">
                  {selectedSkill}
                </h3>
                <span className="font-mono text-xs text-[var(--accent)]">
                  {matchingProjects.length}{" "}
                  {lang === "id" ? "proyek" : matchingProjects.length === 1 ? "project" : "projects"}
                </span>
              </div>

              {matchingProjects.length > 0 ? (
                <ul className="mt-4 divide-y divide-[var(--border)]">
                  {matchingProjects.slice(0, 6).map((proj) => (
                    <li key={proj.id} className="py-3 first:pt-0 last:pb-0">
                      <a
                        href="#projects"
                        className="group flex items-start justify-between gap-2 text-xs sm:text-sm"
                      >
                        <div className="min-w-0">
                          <span className="font-mono text-[10px] text-[var(--fg-faint)]">
                            {proj.number} · {proj.category}
                          </span>
                          <p className="mt-0.5 font-medium text-[var(--fg)] transition-colors group-hover:text-[var(--accent)]">
                            {proj.title}
                          </p>
                        </div>
                        <ArrowUpRight
                          size={14}
                          aria-hidden="true"
                          className="mt-1 shrink-0 text-[var(--fg-faint)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--accent)]"
                        />
                      </a>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-4 text-xs leading-relaxed text-[var(--fg-muted)]">
                  {lang === "id"
                    ? "Digunakan dalam alur pengembangan harian, proyek internal, dan eksperimen rekayasa perangkat lunak."
                    : "Applied across day-to-day software engineering workflows, internal tooling, and development environments."}
                </p>
              )}
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
