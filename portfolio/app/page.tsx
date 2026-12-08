// File: app/page.tsx
"use client";
import { useEffect, useRef, useState } from "react";
import Header from "../components/header";
import Hero from "../components/hero";
import About from "../components/about";
import Projects from "../components/projects";
import Contact from "../components/contact";
import { useTranslation, Locale } from "../lib/i18n";

export default function Home() {
  const [locale, setLocale] = useState<Locale>("en");

  // Read saved locale on mount
  useEffect(() => {
    const stored = localStorage.getItem("locale") as Locale | null;
    if (stored === "en" || stored === "zh-TW") {
      setLocale(stored);
    }
  }, []);

  const handleLocaleChange = (next: Locale) => {
    setLocale(next);
    if (typeof window !== "undefined") {
      localStorage.setItem("locale", next);
    }
  };

  const { t } = useTranslation(locale);
  const projectsRef = useRef<HTMLElement | null>(null);

  const handleScrollToProjects = () => {
    if (projectsRef.current) {
      projectsRef.current.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <main className="min-h-screen bg-background text-foreground transition-colors duration-300">
      <Header t={t} locale={locale} onLocaleChange={handleLocaleChange} />
      <Hero t={t} locale={locale} onScroll={handleScrollToProjects} />
      <About t={t} locale={locale} />
      <section ref={projectsRef}>
        <Projects t={t} locale={locale} />
      </section>
      <Contact t={t} locale={locale} />
    </main>
  );
}
