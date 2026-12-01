"use client";

import React from "react";
import { motion } from "framer-motion";
import { useLanguage } from "./LanguageProvider";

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
  const isSmall = size === "sm";
  const activeLang = mounted ? lang : "id";

  return (
    <div
      role="group"
      aria-label="Language switcher"
      className={`relative inline-flex items-center rounded-lg border border-[var(--border)] bg-[var(--surface)] p-0.5 ${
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
            className={`relative z-10 flex h-full items-center justify-center rounded-md px-2.5 font-mono text-[11px] font-medium uppercase tracking-wider transition-colors ${
              active
                ? "text-[var(--bg)]"
                : "text-[var(--fg-muted)] hover:text-[var(--fg)]"
            }`}
          >
            {active && (
              <motion.span
                layoutId={`lang-pill-${idPrefix}`}
                className="absolute inset-0 rounded-md bg-[var(--fg)]"
                transition={{ type: "spring", stiffness: 420, damping: 32 }}
              />
            )}
            <span className="relative z-10">{code}</span>
          </button>
        );
      })}
    </div>
  );
}
