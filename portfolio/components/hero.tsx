// File: components/hero.tsx
"use client";
import React, { useState, useEffect } from "react";
import Image from "next/image";
import { Github, Linkedin, Mail, ChevronRight } from "lucide-react";
import { useTranslation } from "../lib/i18n";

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
  const [typingSpeed, setTypingSpeed] = useState(150);

  useEffect(() => {
    const handleTyping = () => {
      const fullText = texts[currentTextIndex];

      if (isDeleting) {
        setCurrentText(fullText.substring(0, currentText.length - 1));
        setTypingSpeed(75);
      } else {
        setCurrentText(fullText.substring(0, currentText.length + 1));
        setTypingSpeed(150);
      }

      if (!isDeleting && currentText === fullText) {
        setTimeout(() => setIsDeleting(true), 2000);
      } else if (isDeleting && currentText === "") {
        setIsDeleting(false);
        setCurrentTextIndex((prev) => (prev + 1) % texts.length);
      }
    };

    const timer = setTimeout(handleTyping, typingSpeed);
    return () => clearTimeout(timer);
  }, [currentText, isDeleting, currentTextIndex, texts, typingSpeed]);

  return (
    <span className={className}>
      {currentText}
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
  const typingTexts = locale === "en"
    ? [t("hero_role_1"), t("hero_role_2"), t("hero_role_3")]
    : [t("hero_role_1"), t("hero_role_2"), t("hero_role_3")];

  return (
    <section
      id="home"
      className="min-h-screen bg-background pt-16 relative overflow-hidden"
    >
      {/* Decorative circuit glow behind hero */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[700px] rounded-full bg-primary/10 blur-[120px] -z-10 animate-pulse-glow" />
      <div className="absolute top-1/4 right-0 w-[500px] h-[500px] rounded-full bg-accent/10 blur-[120px] -z-10 animate-pulse-glow" style={{ animationDelay: "2s" }} />

      {/* Chip press decorative stage chips */}
      <div className="absolute top-20 left-10 w-[200px] h-auto -z-10 opacity-40">
        <Image
          src="/assets/risc-v-pipeline/field-notes/fetch.svg"
          alt="Fetch chip"
          width={238}
          height={67}
          className="w-full h-auto block"
          style={{ display: "block" }}
        />
      </div>
      <div className="absolute top-1/3 right-10 w-[200px] h-auto -z-10 opacity-40">
        <Image
          src="/assets/risc-v-pipeline/field-notes/decode.svg"
          alt="Decode chip"
          width={238}
          height={67}
          className="w-full h-auto block"
          style={{ display: "block" }}
        />
      </div>
      <div className="absolute bottom-1/4 left-1/3 w-[180px] h-auto -z-10 opacity-40">
        <Image
          src="/assets/risc-v-pipeline/field-notes/execute.svg"
          alt="Execute chip"
          width={238}
          height={67}
          className="w-full h-auto block"
          style={{ display: "block" }}
        />
      </div>
      <div className="absolute bottom-20 right-1/5 w-[200px] h-auto -z-10 opacity-40">
        <Image
          src="/assets/risc-v-pipeline/field-notes/memory.svg"
          alt="Memory chip"
          width={238}
          height={67}
          className="w-full h-auto block"
          style={{ display: "block" }}
        />
      </div>

      <div className="flex flex-col items-center justify-center min-h-screen px-6 sm:px-8 relative z-10">
        <div className="text-center max-w-2xl mx-auto overflow-visible">
          <div className="inline-block px-4 py-2 rounded-full border border-border bg-card/50 text-primary text-sm font-medium mb-8">
            {t("nav_home")}
          </div>
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-8xl font-light text-foreground mb-6 leading-none tracking-tight text-shadow-glow">
            <span className="block">{t("hero_hi")}</span>
            <TypingAnimation
              texts={typingTexts}
              className="block bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent font-medium mt-2 pb-2"
            />
          </h1>

          {/* Social Icons */}
          <div className="flex flex-wrap justify-center gap-6 mb-12 sm:mb-16">
            <a
              href="https://github.com/Lunardy2509"
              className="p-4 rounded-full bg-card border border-border shadow-lg hover:shadow-primary/25 transition hover:scale-110 group"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Github className="w-6 h-6 text-muted-foreground group-hover:text-primary" />
            </a>
            <a
              href="https://www.linkedin.com/in/ferdinand-lunardy-503648219/"
              className="p-4 rounded-full bg-card border border-border shadow-lg hover:shadow-primary/25 transition hover:scale-110 group"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Linkedin className="w-6 h-6 text-muted-foreground group-hover:text-primary" />
            </a>
            <a
              href="mailto:ferdinandlunardy@gmail.com"
              className="p-4 rounded-full bg-card border border-border shadow-lg hover:shadow-primary/25 transition hover:scale-110 group"
            >
              <Mail className="w-6 h-6 text-muted-foreground group-hover:text-primary" />
            </a>
            <a
              href="https://orcid.org/0009-0002-0645-1796"
              className="p-4 rounded-full bg-card border border-border shadow-lg hover:shadow-primary/25 transition hover:scale-110 group"
              target="_blank"
              rel="noopener noreferrer"
              title="ORCID"
            >
              <span className="w-6 h-6 text-muted-foreground group-hover:text-primary text-xs font-bold tracking-tighter">
                ORCID
              </span>
            </a>
          </div>

          {/* CTA Button */}
          <button
            onClick={onScroll}
            className="group inline-flex items-center px-6 py-3 sm:px-8 sm:py-4 bg-gradient-to-r from-primary to-accent text-primary-foreground rounded-full font-medium hover:shadow-lg hover:shadow-primary/40 transition hover:scale-105"
          >
            {t("hero_cta")}
            <ChevronRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        {/* Subtle scroll hint */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-xs text-muted-foreground tracking-widest animate-pulse">
          {t("hero_scroll")}
        </div>
      </div>
    </section>
  );
}
