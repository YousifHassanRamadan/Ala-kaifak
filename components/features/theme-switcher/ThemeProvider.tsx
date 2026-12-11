"use client";

import {
  createContext,
  useContext,
  useSyncExternalStore,
  type ReactNode,
} from "react";

export type ThemeChoice = "light" | "dark" | "system";
export type ResolvedTheme = "light" | "dark";

interface ThemeContextValue {
  theme: ThemeChoice;
  resolvedTheme: ResolvedTheme;
  setTheme: (theme: ThemeChoice) => void;
}

const STORAGE_KEY = "ala-kaifak-theme";
const DARK_QUERY = "(prefers-color-scheme: dark)";
const ThemeContext = createContext<ThemeContextValue>({
  theme: "system",
  resolvedTheme: "light",
  setTheme: () => {},
});
const listeners = new Set<() => void>();

function getThemeChoice(): ThemeChoice {
  if (typeof window === "undefined") return "system";
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    return stored === "light" || stored === "dark" ? stored : "system";
  } catch {
    return "system";
  }
}

function getResolvedTheme(): ResolvedTheme {
  const choice = getThemeChoice();
  if (choice !== "system") return choice;
  return typeof window !== "undefined" && window.matchMedia(DARK_QUERY).matches
    ? "dark"
    : "light";
}

function getServerThemeChoice(): ThemeChoice {
  return "system";
}

function getServerResolvedTheme(): ResolvedTheme {
  return "light";
}

function applyTheme() {
  if (typeof document === "undefined") return;
  const resolved = getResolvedTheme();
  const root = document.documentElement;
  root.classList.toggle("dark", resolved === "dark");
  root.classList.toggle("light", resolved === "light");
  root.style.colorScheme = resolved;
}

function subscribe(onChange: () => void) {
  listeners.add(onChange);
  if (typeof window === "undefined") return () => listeners.delete(onChange);

  const sync = () => {
    applyTheme();
    listeners.forEach((listener) => listener());
  };

  applyTheme();
  window.addEventListener("storage", sync);
  window.matchMedia(DARK_QUERY).addEventListener("change", sync);

  return () => {
    listeners.delete(onChange);
    window.removeEventListener("storage", sync);
    window.matchMedia(DARK_QUERY).removeEventListener("change", sync);
  };
}

function setTheme(theme: ThemeChoice) {
  try {
    window.localStorage.setItem(STORAGE_KEY, theme);
  } catch {
    // The chosen theme still applies for this page when storage is unavailable.
  }
  applyTheme();
  listeners.forEach((listener) => listener());
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const theme = useSyncExternalStore(
    subscribe,
    getThemeChoice,
    getServerThemeChoice,
  );
  const resolvedTheme = useSyncExternalStore(
    subscribe,
    getResolvedTheme,
    getServerResolvedTheme,
  );

  return (
    <ThemeContext.Provider value={{ theme, resolvedTheme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useAppTheme() {
  return useContext(ThemeContext);
}
