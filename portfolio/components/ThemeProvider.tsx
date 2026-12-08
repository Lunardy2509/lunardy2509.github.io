// File: components/ThemeProvider.tsx
"use client";
import React, {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
} from "react";

export type Theme = "light" | "dark";

interface ThemeContextType {
  theme: Theme;
  mounted: boolean;
  toggleTheme: () => void;
  setTheme: (theme: Theme) => void;
}

const ThemeContext = createContext<ThemeContextType>({
  theme: "dark",
  mounted: false,
  toggleTheme: () => {},
  setTheme: () => {},
});

function applyThemeToDOM(next: Theme) {
  if (typeof document === "undefined") return;
  const root = document.documentElement;
  root.setAttribute("data-theme", next);
  root.classList.remove("light", "dark");
  root.classList.add(next);
  root.style.colorScheme = next;

  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) {
    meta.setAttribute("content", next === "dark" ? "#07090e" : "#f8fafc");
  }
}

export function ThemeProvider({
  children,
  defaultTheme = "dark",
}: {
  children: React.ReactNode;
  defaultTheme?: Theme;
}) {
  const [theme, setThemeState] = useState<Theme>(defaultTheme);
  const [mounted, setMounted] = useState(false);

  // Sync initial theme from DOM/localStorage on mount
  useEffect(() => {
    const stored = window.localStorage.getItem("theme");
    const domTheme = document.documentElement.getAttribute("data-theme");
    const initial: Theme =
      stored === "light" || stored === "dark"
        ? stored
        : domTheme === "light" || domTheme === "dark"
        ? domTheme
        : defaultTheme;

    setThemeState(initial);
    applyThemeToDOM(initial);
    setMounted(true);
  }, [defaultTheme]);

  // Keep DOM and localStorage synced whenever theme changes
  useEffect(() => {
    if (!mounted) return;
    applyThemeToDOM(theme);
    window.localStorage.setItem("theme", theme);
  }, [theme, mounted]);

  const setTheme = useCallback((next: Theme) => {
    setThemeState(next);
    applyThemeToDOM(next);
    if (typeof window !== "undefined") {
      window.localStorage.setItem("theme", next);
    }
  }, []);

  const toggleTheme = useCallback(() => {
    const next: Theme = theme === "dark" ? "light" : "dark";
    setTheme(next);
  }, [theme, setTheme]);

  return (
    <ThemeContext.Provider value={{ theme, mounted, toggleTheme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}
