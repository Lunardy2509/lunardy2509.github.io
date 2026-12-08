// File: components/hero.tsx
"use client";
import React, { useState, useEffect, useMemo } from "react";
import { Github, Linkedin, Mail, ChevronRight } from "lucide-react";
import ICWafer3D from "./ICWafer3D";

type Locale = "en" | "zh-TW";

const TypingAnimation = ({
  texts,
  className = "",
}: {
  texts: string[];
  className?: string;
}) => {
  const [currentTextIndex, setCurrentTextIndex] = useState(0);
  const [currentText, setCurrentText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  // Reset typing cleanly if texts change (e.g., locale switch)
  useEffect(() => {
    setCurrentTextIndex(0);
    setCurrentText("");
    setIsDeleting(false);
  }, [texts]);

  useEffect(() => {
    const fullText = texts[currentTextIndex] ?? "";

    if (!isDeleting && currentText === fullText) {
      const pauseTimer = setTimeout(() => setIsDeleting(true), 1800);
      return () => clearTimeout(pauseTimer);
    }

    if (isDeleting && currentText === "") {
      setIsDeleting(false);
      setCurrentTextIndex((prev) => (prev + 1) % texts.length);
      return;
    }

    const delay = isDeleting ? 65 : 120;
    const timer = setTimeout(() => {
      setCurrentText(
        isDeleting
          ? fullText.substring(0, currentText.length - 1)
          : fullText.substring(0, currentText.length + 1)
      );
    }, delay);

    return () => clearTimeout(timer);
  }, [currentText, isDeleting, currentTextIndex, texts]);

  return (
    <span className={className}>
      {currentText || "\u00A0"}
      <span className="animate-pulse text-primary">|</span>
    </span>
  );
};

export default function Hero({
  t,
  locale,
  onScroll,
}: {
  t: (key: string) => string;
  locale: Locale;
  onScroll: () => void;
}) {
  const role1 = t("hero_role_1");
  const role2 = t("hero_role_2");
  const role3 = t("hero_role_3");

  const typingTexts = useMemo(
    () => [role1, role2, role3],
    [role1, role2, role3]
  );

  return (
    <section
      id="home"
      className="min-h-screen bg-background pt-16 relative overflow-hidden flex items-center justify-center"
    >
      {/* Full-bleed 3D Silicon Wafer interactive background */}
      <ICWafer3D variant="background" className="z-0 opacity-85" />

      {/* Atmospheric glows & contrast vignette so hero typography stays sharp */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[680px] h-[680px] rounded-full bg-primary/10 blur-[130px] z-[1] animate-pulse-glow"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[2]"
        style={{
          background:
            "radial-gradient(circle at center, color-mix(in srgb, var(--bg) 34%, transparent) 0%, color-mix(in srgb, var(--bg) 76%, transparent) 62%, var(--bg) 100%)",
        }}
      />

      <div className="flex flex-col items-center justify-center min-h-[calc(100vh-4rem)] w-full px-6 sm:px-8 relative z-10 py-16">
        <div className="text-center max-w-3xl mx-auto overflow-visible">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-border/80 bg-card/70 backdrop-blur-md text-primary text-sm font-medium mb-8 shadow-lg">
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            {t("hero_badge")}
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-light text-foreground mb-6 leading-tight tracking-tight text-shadow-glow">
            <span className="block">{t("hero_hi")}</span>
            <TypingAnimation
              texts={typingTexts}
              className="block bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent font-medium mt-2 pb-2"
            />
          </h1>

          {/* Social Icons */}
          <div className="flex flex-wrap justify-center gap-5 mb-12">
            <a
              href="https://github.com/Lunardy2509"
              className="p-4 rounded-full bg-card/80 backdrop-blur-md border border-border shadow-lg hover:border-primary/60 hover:shadow-primary/25 transition hover:scale-110 group"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
            >
              <Github className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
            </a>
            <a
              href="https://www.linkedin.com/in/ferdinand-lunardy-503648219/"
              className="p-4 rounded-full bg-card/80 backdrop-blur-md border border-border shadow-lg hover:border-primary/60 hover:shadow-primary/25 transition hover:scale-110 group"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
            >
              <Linkedin className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
            </a>
            <a
              href="mailto:ferdilunardy@gmail.com"
              className="p-4 rounded-full bg-card/80 backdrop-blur-md border border-border shadow-lg hover:border-primary/60 hover:shadow-primary/25 transition hover:scale-110 group"
              aria-label="Email"
            >
              <Mail className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
            </a>
            <a
              href="https://orcid.org/0009-0002-0645-1796"
              className="px-4 py-4 rounded-full bg-card/80 backdrop-blur-md border border-border shadow-lg hover:border-primary/60 hover:shadow-primary/25 transition hover:scale-110 group inline-flex items-center justify-center"
              target="_blank"
              rel="noopener noreferrer"
              title="ORCID"
              aria-label="ORCID"
            >
              <span className="text-muted-foreground group-hover:text-primary text-xs font-bold tracking-tight transition-colors">
                ORCID
              </span>
            </a>
          </div>

          {/* CTA Button */}
          <button
            onClick={onScroll}
            className="group inline-flex items-center px-7 py-3.5 sm:px-8 sm:py-4 bg-gradient-to-r from-primary to-accent text-primary-foreground rounded-full font-semibold hover:shadow-xl hover:shadow-primary/35 transition hover:scale-105 cursor-pointer"
          >
            {t("hero_cta")}
            <ChevronRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        {/* Subtle scroll hint */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-xs text-muted-foreground tracking-widest animate-pulse">
          {t("hero_scroll")}
        </div>
      </div>
    </section>
  );
}
