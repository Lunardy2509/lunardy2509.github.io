// File: components/ThemeSwitcher.tsx
"use client";
import { Sun, Moon } from "lucide-react";
import { useTheme } from "./ThemeProvider";

export default function ThemeSwitcher() {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
      className="relative w-10 h-10 rounded-full bg-secondary border border-border flex items-center justify-center transition-all duration-500 hover:scale-110 focus:outline-none"
    >
      {/* Animated background pill that slides between sun and moon */}
      <span
        className={`absolute inset-0 rounded-full transition-all duration-500 ease-${
          theme === "dark" ? "" : ""
        } ${
          theme === "dark"
            ? "translate-x-1/2 bg-primary"
            : "-translate-x-1/2 bg-accent"
        }`}
      />
      <div className="relative z-10 flex items-center justify-center w-full h-full">
        {theme === "dark" ? (
          <Sun className="w-5 h-5 text-primary animate-[spin_4s_linear_infinite]" />
        ) : (
          <Moon className="w-5 h-5 text-accent" />
        )}
      </div>
      <span className="absolute -inset-0.5 rounded-full border border-border/50 pointer-events-none" />
    </button>
  );
}
