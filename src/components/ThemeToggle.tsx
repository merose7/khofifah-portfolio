"use client";
import { useT } from "@/lib/language";
import { setTheme, useTheme } from "@/lib/theme";
import { Icon } from "./Icon";

export function ThemeToggle({ compact = false }: { compact?: boolean }) {
  const theme = useTheme();
  const t = useT();
  const next = theme === "dark" ? "light" : "dark";
  const label = t(next === "dark" ? "Switch to dark theme" : "Switch to light theme");
  return (
    <button type="button" className={compact ? "btn quiet square" : "btn sm"} onClick={() => setTheme(next)} aria-label={label} title={label} data-testid="theme-toggle">
      <Icon name={next === "dark" ? "moon" : "sun"} />
      {!compact && <span>{t(next === "dark" ? "Dark theme" : "Light theme")}</span>}
    </button>
  );
}
