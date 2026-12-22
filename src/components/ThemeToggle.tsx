"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "./ThemeProvider";

export function ThemeToggle({ className = "" }: { className?: string }) {
  const { theme, mounted, toggleTheme } = useTheme();
  const isDark = mounted && theme === "dark";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? "Activer le mode clair" : "Activer le mode sombre"}
      title={isDark ? "Mode clair" : "Mode sombre"}
      className={`relative inline-flex h-10 w-10 items-center justify-center rounded-full border border-line bg-surface text-ink transition-colors duration-200 hover:border-accent hover:text-accent-strong ${className}`}
    >
      <Sun
        className={`h-[18px] w-[18px] transition-all duration-300 ${isDark ? "scale-100 opacity-100" : "absolute scale-0 opacity-0"}`}
        aria-hidden="true"
      />
      <Moon
        className={`h-[18px] w-[18px] transition-all duration-300 ${isDark ? "absolute scale-0 opacity-0" : "scale-100 opacity-100"}`}
        aria-hidden="true"
      />
    </button>
  );
}
