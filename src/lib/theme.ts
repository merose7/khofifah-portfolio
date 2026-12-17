"use client";
import { useSyncExternalStore } from "react";

export type Theme = "light" | "dark";
const KEY = "theme";
const isTheme = (v: unknown): v is Theme => v === "light" || v === "dark";

const read = (): Theme => (document.documentElement.dataset.theme === "dark" ? "dark" : "light");

function saved(): Theme | null {
  try {
    const value = localStorage.getItem(KEY);
    return isTheme(value) ? value : null;
  } catch {
    return null;
  }
}

function subscribe(onChange: () => void) {
  const root = document.documentElement;
  const observer = new MutationObserver(onChange);
  observer.observe(root, { attributeFilter: ["data-theme"] });
  // Follow the system while the visitor has not chosen a theme.
  const system = matchMedia("(prefers-color-scheme: dark)");
  const onSystem = () => {
    if (!saved()) root.dataset.theme = system.matches ? "dark" : "light";
  };
  system.addEventListener("change", onSystem);
  // Keep other open tabs of the site in the same theme.
  const onStorage = (e: StorageEvent) => {
    if (e.key === KEY && isTheme(e.newValue)) root.dataset.theme = e.newValue;
  };
  window.addEventListener("storage", onStorage);
  return () => {
    observer.disconnect();
    system.removeEventListener("change", onSystem);
    window.removeEventListener("storage", onStorage);
  };
}

export function useTheme() {
  return useSyncExternalStore<Theme | null>(subscribe, read, () => null);
}

export function setTheme(theme: Theme) {
  document.documentElement.dataset.theme = theme;
  try {
    localStorage.setItem(KEY, theme);
  } catch {
    // Storage can be blocked; the theme still applies to this page view.
  }
}
