// File: components/LanguageSwitcher.tsx
"use client";
import { useTranslation } from "../lib/i18n";

type Locale = "en" | "zh-TW";

export default function LanguageSwitcher({ locale }: { locale: Locale }) {
  const nextLocale: Locale = locale === "en" ? "zh-TW" : "en";

  return (
    <button
      onClick={() => {
        localStorage.setItem("locale", nextLocale);
        window.location.reload();
      }}
      aria-label={locale === "en" ? "Switch to Chinese Traditional" : "Switch to English"}
      className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-border bg-card text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground focus:outline-none"
    >
      <span className="text-[10px] uppercase tracking-wider opacity-70">
        {locale === "en" ? "EN" : "CN"}
      </span>
      <span className="text-xs font-bold">
        {locale === "en" ? "中/EN" : "EN/中"}
      </span>
    </button>
  );
}
