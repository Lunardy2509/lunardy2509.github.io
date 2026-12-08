// File: components/about.tsx
"use client";
import React from "react";
import { Code, Globe, Settings, Cpu, Layers } from "lucide-react";

type Locale = "en" | "zh-TW";

export default function About({
  t,
}: {
  t: (key: string) => string;
  locale: Locale;
}) {
  const skills = [
    {
      icon: Cpu,
      label: t("about_ic"),
      color: "text-primary",
      bg: "bg-primary/10 border-primary/25",
    },
    {
      icon: Layers,
      label: t("about_fpga"),
      color: "text-accent",
      bg: "bg-accent/10 border-accent/25",
    },
    {
      icon: Settings,
      label: t("about_hardware"),
      color: "text-indigo-600 dark:text-indigo-400",
      bg: "bg-indigo-500/10 border-indigo-500/25",
    },
    {
      icon: Code,
      label: t("about_ios_dev"),
      color: "text-cyan-700 dark:text-cyan-400",
      bg: "bg-cyan-500/10 border-cyan-500/25",
    },
    {
      icon: Globe,
      label: t("about_apple"),
      color: "text-violet-600 dark:text-violet-400",
      bg: "bg-violet-500/10 border-violet-500/25",
    },
  ];

  return (
    <section id="about" className="py-24 bg-background relative overflow-hidden">
      {/* Decorative glows */}
      <div className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full bg-primary/10 blur-[120px] -z-10" />
      <div className="pointer-events-none absolute bottom-0 right-1/2 translate-x-1/2 w-[500px] h-[500px] rounded-full bg-accent/10 blur-[120px] -z-10" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <div className="inline-block px-4 py-2 rounded-full border border-border bg-card/50 text-primary text-sm font-medium mb-8">
            {t("about_title")}
          </div>
          <h2 className="text-4xl md:text-5xl font-light text-foreground mb-6 tracking-tight text-shadow-glow">
            {t("about_heading")}{" "}
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent font-medium">
              {t("about_heading_span")}
            </span>
          </h2>
        </div>

        <div className="grid md:grid-cols-12 gap-12 items-center">
          {/* Left: Portrait */}
          <div className="md:col-span-5 flex flex-col items-center">
            <div className="relative group w-full max-w-sm">
              <div className="absolute -inset-1 bg-gradient-to-br from-primary/25 to-accent/25 rounded-3xl blur-lg opacity-60 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="relative rounded-3xl overflow-hidden border border-border bg-card shadow-2xl shadow-primary/10">
                <img
                  src="/assets/Ferdinand-Lunardy.png"
                  alt="Ferdinand Lunardy"
                  className="w-full h-auto object-cover block"
                />
              </div>
            </div>
          </div>

          {/* Right: Bio & focus areas */}
          <div className="md:col-span-7 space-y-6">
            <p className="text-lg text-muted-foreground leading-relaxed text-justify">
              {t("about_p1")}
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed text-justify">
              {t("about_p2")}
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed text-justify">
              {t("about_p3")}
            </p>

            <div className="flex flex-wrap gap-3 pt-2">
              {skills.map((chip, i) => (
                <div
                  key={i}
                  className={`flex items-center gap-2 px-4 py-2 rounded-full border ${chip.bg} ${chip.color} text-sm font-medium`}
                >
                  <chip.icon className="w-4 h-4" />
                  <span>{chip.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
