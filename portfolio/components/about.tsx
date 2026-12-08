// File: components/about.tsx
"use client";
import React from "react";
import { Code, Globe, Settings, Microchip, Layers } from "lucide-react";
import ICWafer3D from "./ICWafer3D";
import Image from "next/image";
import { useTranslation } from "../lib/i18n";

type Locale = "en" | "zh-TW";

export default function About({
  t,
  locale,
}: {
  t: (key: string) => string;
  locale: Locale;
}) {
  return (
    <section id="about" className="py-24 bg-background relative overflow-hidden">
      {/* Decorative glows */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full bg-primary/10 blur-[120px] -z-10" />
      <div className="absolute bottom-0 right-1/2 -translate-x-1/2 w-[500px] h-[500px] rounded-full bg-accent/10 blur-[120px] -z-10" />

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

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left: photo + 3D wafer */}
          <div className="space-y-6">
            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-accent/20 rounded-3xl blur opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="relative rounded-3xl overflow-hidden border border-border bg-card shadow-2xl shadow-primary/10">
                <img
                  src="/assets/Ferdinand-Lunardy.png"
                  alt="Ferdinand Lunardy"
                  className="w-full h-auto object-cover"
                />
              </div>
            </div>
            <ICWafer3D className="max-w-sm" />
          </div>

          {/* Right: content */}
          <div className="space-y-6">
            <p className="text-lg text-muted-foreground leading-relaxed text-justify">
              {t("about_p1")}
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed text-justify">
              {t("about_p2")}
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed text-justify">
              {t("about_p3")}
            </p>

            <div className="flex flex-wrap gap-4 pt-2">
              {[
                { icon: Code, label: t("about_ios_dev"), color: "text-primary", bg: "bg-primary/10" },
                { icon: Microchip, label: t("about_ic"), color: "text-accent", bg: "bg-accent/10" },
                { icon: Globe, label: t("about_apple"), color: "text-violet-600 dark:text-violet-400", bg: "bg-violet-50/50" },
                { icon: Settings, label: t("about_hardware"), color: "text-indigo-600 dark:text-indigo-400", bg: "bg-indigo-50/50" },
                { icon: Layers, label: t("projects_mixed_signal"), color: "text-pink-600 dark:text-pink-400", bg: "bg-pink-50/50" },
              ].map((chip, i) => (
                <div key={i} className={`flex items-center gap-2 px-4 py-2 rounded-full border border-border ${chip.bg} ${chip.color} text-sm font-medium`}>
                  <chip.icon className="w-5 h-5" />
                  <span>{chip.label}</span>
                </div>
              ))}
            </div>

            {/* Decorative transistor-level cells */}
            <div className="mt-10 flex flex-wrap justify-center gap-6 opacity-50">
              <div className="group relative">
                <Image
                  src="/assets/cmos-inverter.svg"
                  alt="CMOS inverter"
                  width={384}
                  height={360}
                  className="w-[140px] h-auto block transition-transform duration-500 group-hover:scale-110"
                  style={{ display: "block" }}
                />
                <span className="absolute -top-8 left-1/2 -translate-x-1/2 text-[10px] text-muted-foreground uppercase tracking-wider font-semibold">
                  CMOS Inverter
                </span>
              </div>
              <div className="group relative">
                <Image
                  src="/assets/w-2w-dac-ladder.svg"
                  alt="W-2W DAC ladder"
                  width={800}
                  height={292}
                  className="w-[240px] h-auto block transition-transform duration-500 group-hover:scale-105"
                  style={{ display: "block" }}
                />
                <span className="absolute -top-8 left-1/2 -translate-x-1/2 text-[10px] text-muted-foreground uppercase tracking-wider font-semibold">
                  W–2W DAC Ladder
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
