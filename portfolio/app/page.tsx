// src/app/page.tsx
'use client';
import { useEffect, useRef, useState } from "react";
import Header from "../components/header";
import Hero from "../components/hero";
import About from "../components/about";
import ArchitectureCover from "../components/ArchitectureCover";
import Projects from "../components/projects";
import ChipPressGallery from "../components/ChipPressGallery";
import SiliconStudies from "../components/SiliconStudies";
import Contact from "../components/contact";
import { ThemeProvider } from "../components/ThemeProvider";
import { useTranslation } from "../lib/i18n";

type Locale = "en" | "zh-TW";

export default function Home() {
  const [locale, setLocale] = useState<Locale>("en");

  // Persist and read locale from localStorage on mount
  useEffect(() => {
    const stored = localStorage.getItem("locale") as Locale | null;
    if (stored === "en" || stored === "zh-TW") {
      setLocale(stored);
    }
  }, []);

  const { t } = useTranslation(locale);
  const projectsRef = useRef<HTMLElement | null>(null);

  const handleScrollToProjects = () => {
    if (projectsRef.current) {
      projectsRef.current.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <ThemeProvider defaultTheme="dark">
      <main className="min-h-screen transition-background duration-500">
        <Header t={t} locale={locale} />
        <Hero t={t} locale={locale} onScroll={handleScrollToProjects} />
        <ArchitectureCover />
        <About t={t} locale={locale} />
        <section ref={projectsRef}>
          <Projects t={t} locale={locale} />
        </section>
        <ChipPressGallery />
        <SiliconStudies />
        <Contact t={t} locale={locale} />
      </main>
    </ThemeProvider>
  );
}
