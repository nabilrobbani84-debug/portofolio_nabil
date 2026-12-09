"use client";

import React from "react";
import { motion } from "framer-motion";
import { useLanguage } from "./LanguageProvider";
import { SPRING_APPLE, useSafeReducedMotion } from "./motion/MotionPrimitives";

interface LanguageToggleProps {
  className?: string;
  size?: "sm" | "md";
  idPrefix?: string;
}

export default function LanguageToggle({
  className = "",
  size = "md",
  idPrefix = "default",
}: LanguageToggleProps) {
  const { lang, setLang, mounted } = useLanguage();
  const reduced = useSafeReducedMotion();
  const isSmall = size === "sm";
  const activeLang = mounted ? lang : "id";

  return (
    <div
      role="group"
      aria-label="Language switcher"
      className={`relative inline-flex items-center rounded-full border border-[var(--border)] bg-[var(--surface-raised)] p-[3px] ${
        isSmall ? "h-9" : "h-10"
      } ${className}`}
    >
      {(["id", "en"] as const).map((code) => {
        const active = activeLang === code;
        return (
          <button
            key={code}
            id={`lang-btn-${code}-${idPrefix}`}
            type="button"
            onClick={() => setLang(code)}
            aria-label={code === "id" ? "Bahasa Indonesia" : "English"}
            aria-pressed={active}
            className={`relative z-10 flex h-full items-center justify-center rounded-full px-3 text-[11px] font-semibold uppercase tracking-[0.04em] transition-colors active:scale-95 ${
              active
                ? "text-[var(--fg)]"
                : "text-[var(--fg-muted)] hover:text-[var(--fg)]"
            }`}
          >
            {active && (
              <motion.span
                layoutId={`lang-pill-${idPrefix}`}
                className="absolute inset-0 rounded-full border border-[var(--border)] bg-[var(--surface)] shadow-[0_1px_3px_rgba(0,0,0,0.08)] dark:shadow-[0_1px_4px_rgba(0,0,0,0.4)]"
                transition={reduced ? { duration: 0.01 } : SPRING_APPLE}
              />
            )}
            <span className="relative z-10">{code}</span>
          </button>
        );
      })}
    </div>
  );
}
