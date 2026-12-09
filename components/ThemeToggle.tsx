"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sun, Moon } from "lucide-react";
import { useTheme } from "./ThemeProvider";
import { useSafeReducedMotion } from "./motion/MotionPrimitives";

interface ThemeToggleProps {
  className?: string;
  size?: "sm" | "md";
}

export default function ThemeToggle({
  className = "",
  size = "md",
}: ThemeToggleProps) {
  const { theme, toggleTheme, mounted } = useTheme();
  const reduced = useSafeReducedMotion();
  const isDark = mounted ? theme === "dark" : true;
  const isSmall = size === "sm";

  return (
    <button
      id="theme-toggle-btn"
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      title={isDark ? "Light mode" : "Dark mode"}
      className={`relative inline-flex items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface-raised)] text-[var(--fg-muted)] transition-all duration-200 hover:border-[var(--border-strong)] hover:text-[var(--fg)] active:scale-92 ${
        isSmall ? "h-9 w-9" : "h-10 w-10"
      } ${className}`}
    >
      <AnimatePresence mode="wait" initial={false}>
        {isDark ? (
          <motion.span
            key="moon"
            initial={reduced ? { opacity: 0 } : { rotate: -45, scale: 0.85, opacity: 0 }}
            animate={{ rotate: 0, scale: 1, opacity: 1 }}
            exit={reduced ? { opacity: 0 } : { rotate: 45, scale: 0.85, opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="flex items-center justify-center"
          >
            <Moon size={16} strokeWidth={1.75} aria-hidden="true" />
          </motion.span>
        ) : (
          <motion.span
            key="sun"
            initial={reduced ? { opacity: 0 } : { rotate: 45, scale: 0.85, opacity: 0 }}
            animate={{ rotate: 0, scale: 1, opacity: 1 }}
            exit={reduced ? { opacity: 0 } : { rotate: -45, scale: 0.85, opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="flex items-center justify-center"
          >
            <Sun size={16} strokeWidth={1.75} aria-hidden="true" />
          </motion.span>
        )}
      </AnimatePresence>
    </button>
  );
}
