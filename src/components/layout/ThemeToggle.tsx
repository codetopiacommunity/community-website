"use client";

import { Moon, Sun } from "lucide-react";
import { useContentTheme } from "./ThemeProvider";

export function ThemeToggle() {
  const { theme, toggle } = useContentTheme();
  const isDark = theme === "dark";

  return (
    <button
      type="button"
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      onClick={toggle}
      className="uppercase tracking-widest inline-flex items-center gap-2 rounded-full border px-4 py-2 font-sans text-xs transition-all duration-200 shrink-0 border-foreground/30 text-muted-foreground hover:border-foreground hover:text-foreground"
    >
      {isDark ? (
        <Sun className="h-3.5 w-3.5" />
      ) : (
        <Moon className="h-3.5 w-3.5" />
      )}
      {isDark ? "Light" : "Dark"}
    </button>
  );
}
