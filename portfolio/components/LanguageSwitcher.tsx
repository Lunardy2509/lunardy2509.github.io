// File: components/LanguageSwitcher.tsx
"use client";
import { Locale } from "../lib/i18n";

export default function LanguageSwitcher({
  locale,
  onLocaleChange,
}: {
  locale: Locale;
  onLocaleChange?: (next: Locale) => void;
}) {
  const nextLocale: Locale = locale === "en" ? "zh-TW" : "en";

  const handleClick = () => {
    if (onLocaleChange) {
      onLocaleChange(nextLocale);
    } else {
      localStorage.setItem("locale", nextLocale);
      window.location.reload();
    }
  };

  return (
    <button
      onClick={handleClick}
      aria-label={
        locale === "en"
          ? "Switch to Traditional Chinese"
          : "Switch to English"
      }
      className="flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-border bg-card text-foreground text-xs font-semibold transition-colors hover:border-primary/60 hover:text-primary focus:outline-none cursor-pointer"
    >
      <span className="opacity-65">{locale === "en" ? "EN" : "繁"}</span>
      <span className="opacity-40">/</span>
      <span>{locale === "en" ? "繁" : "EN"}</span>
    </button>
  );
}
