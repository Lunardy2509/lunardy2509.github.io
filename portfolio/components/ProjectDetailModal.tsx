// File: components/ProjectDetailModal.tsx
"use client";
import { useEffect } from "react";
import { X, Github, Smartphone, PlayCircle } from "lucide-react";
import Image from "next/image";
import {
  Project,
  CATEGORY_LABELS,
  CATEGORY_COLORS,
  LAYOUT_TYPE_LABELS,
  getLocalizedProject,
} from "./project-data";
import type { Locale } from "../lib/i18n";

interface ProjectDetailModalProps {
  selectedProject: Project | null;
  activeModal: "details" | "video" | null;
  isDetailClosing: boolean;
  setSelectedProject: (p: Project | null) => void;
  setActiveModal: (v: "details" | "video" | null) => void;
  setIsDetailClosing: (v: boolean) => void;
  locale: Locale;
  t: (key: string) => string;
}

export default function ProjectDetailModal({
  selectedProject,
  activeModal,
  isDetailClosing,
  setSelectedProject,
  setActiveModal,
  setIsDetailClosing,
  locale,
  t,
}: ProjectDetailModalProps) {
  const handleClose = () => {
    setIsDetailClosing(true);
    setTimeout(() => {
      setSelectedProject(null);
      setActiveModal(null);
      setIsDetailClosing(false);
    }, 200);
  };

  useEffect(() => {
    if (!selectedProject || activeModal !== "details") return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") handleClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedProject, activeModal]);

  if (!selectedProject || activeModal !== "details") {
    return null;
  }

  const localized = getLocalizedProject(selectedProject, locale);

  const isAcademicSchematic =
    selectedProject.category === "ic-digital" ||
    selectedProject.category === "ic-analog" ||
    selectedProject.category === "mixed-signal";

  const frontImageFrame =
    selectedProject.imageBg === "dark"
      ? "bg-[#04060a]/95 border border-border/80 rounded-2xl p-3 shadow-2xl shadow-black/50"
      : selectedProject.imageBg === "light"
      ? "bg-white/95 border border-border/80 rounded-2xl p-3 shadow-2xl shadow-black/30"
      : "";

  return (
    <div
      onClick={handleClose}
      className="fixed inset-0 z-[999] bg-black/75 backdrop-blur-sm flex items-center justify-center p-4 animate-fade-in"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className={`bg-card text-card-foreground rounded-3xl shadow-2xl max-w-3xl w-full overflow-hidden relative max-h-[90vh] flex flex-col border border-border ${
          isDetailClosing ? "animate-pop-out" : "animate-pop-in"
        }`}
      >
        <button
          type="button"
          onClick={handleClose}
          className="absolute top-4 right-4 p-2 rounded-full bg-card/85 backdrop-blur-md border border-border text-muted-foreground hover:text-foreground hover:bg-secondary z-30 transition-colors cursor-pointer"
          aria-label="Close"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="overflow-y-auto flex-1">
          {/* 3-Layer Visual Hierarchy Stage:
              Back (z-0): Theme-following background color
              Middle (z-10): Oversized project title typography
              Front (z-20): Project foreground picture */}
          <div className="relative overflow-hidden min-h-[260px] sm:min-h-[300px] flex items-center justify-center px-6 py-10 border-b border-border bg-background">
            {/* Back layer: theme-aware subtle ambient tint */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-0"
              style={{
                background:
                  "radial-gradient(circle at 25% 25%, color-mix(in srgb, var(--primary) 16%, transparent) 0%, transparent 55%), radial-gradient(circle at 80% 75%, color-mix(in srgb, var(--accent) 14%, transparent) 0%, transparent 55%)",
              }}
            />

            {/* Middle layer: background display title */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center px-6 overflow-hidden select-none"
            >
              <span className="text-4xl sm:text-5xl md:text-6xl font-black uppercase tracking-tight leading-[0.95] text-center text-foreground/[0.15] dark:text-foreground/[0.18] max-w-full break-words">
                {localized.title}
              </span>
            </div>

            {/* Front layer: foreground project picture */}
            <div
              className={`relative z-20 flex items-center justify-center ${
                isAcademicSchematic
                  ? `w-[82%] max-w-[440px] h-48 sm:h-56 ${frontImageFrame}`
                  : "w-44 h-44 sm:w-52 sm:h-52"
              }`}
            >
              <Image
                src={selectedProject.image}
                alt={localized.title}
                fill
                sizes="(max-width: 640px) 80vw, 440px"
                className={
                  isAcademicSchematic
                    ? "object-contain p-2.5"
                    : "object-contain drop-shadow-[0_22px_32px_rgba(0,0,0,0.42)]"
                }
              />
            </div>
          </div>

          {/* Project Details Body */}
          <div className="p-6 sm:p-8 space-y-6">
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-2.5">
                <span
                  className={`px-2.5 py-0.5 rounded-full border text-[10px] font-bold tracking-wider uppercase ${CATEGORY_COLORS[selectedProject.category]}`}
                >
                  {CATEGORY_LABELS[selectedProject.category][locale]}
                </span>
                {selectedProject.layoutType && (
                  <span className="text-[10px] text-muted-foreground uppercase tracking-wider font-semibold border border-border px-2.5 py-0.5 rounded-full">
                    {LAYOUT_TYPE_LABELS[selectedProject.layoutType][locale]}
                  </span>
                )}
              </div>
              <h3 className="text-2xl sm:text-3xl font-medium text-foreground mb-1 tracking-tight">
                {localized.title}
              </h3>
              <p className="text-sm text-muted-foreground">
                {localized.subtitle}
              </p>
            </div>

            {/* Platform / Key Results */}
            {(selectedProject.processNode || localized.metrics) && (
              <div className="grid sm:grid-cols-2 gap-4 bg-secondary/40 rounded-2xl p-4 border border-border">
                {selectedProject.processNode && (
                  <div className="flex flex-col gap-1">
                    <span className="text-xs text-muted-foreground uppercase tracking-wider">
                      {t("modal_platform")}
                    </span>
                    <span className="text-sm text-foreground font-semibold">
                      {selectedProject.processNode}
                    </span>
                  </div>
                )}
                {localized.metrics && (
                  <div className="flex flex-col gap-1">
                    <span className="text-xs text-muted-foreground uppercase tracking-wider">
                      {t("modal_metrics")}
                    </span>
                    <span className="text-sm text-primary font-mono font-medium">
                      {localized.metrics}
                    </span>
                  </div>
                )}
              </div>
            )}

            {/* Overview */}
            <div>
              <h4 className="text-xs font-semibold text-primary mb-2 uppercase tracking-wider">
                {t("modal_description")}
              </h4>
              <p className="text-muted-foreground leading-relaxed text-justify">
                {localized.description}
              </p>
            </div>

            {/* Implementation & Results */}
            <div>
              <h4 className="text-xs font-semibold text-primary mb-2 uppercase tracking-wider">
                {t("modal_contribution")}
              </h4>
              <p className="text-muted-foreground leading-relaxed text-justify">
                {localized.contribution}
              </p>
            </div>

            {/* Tools & Technologies */}
            <div>
              <h4 className="text-xs font-semibold text-primary mb-2.5 uppercase tracking-wider">
                {t("modal_technologies")}
              </h4>
              <div className="flex flex-wrap gap-2">
                {selectedProject.technologies.map((tech, i) => (
                  <span
                    key={i}
                    className="px-3 py-1 rounded-full border border-border bg-secondary/40 text-xs sm:text-sm text-muted-foreground"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Action buttons */}
            {(selectedProject.github ||
              selectedProject.appStore ||
              (selectedProject.videoDemo &&
                selectedProject.videoDemo !== "#")) && (
              <div className="flex flex-wrap gap-3 pt-4 border-t border-border">
                {selectedProject.github && (
                  <a
                    href={selectedProject.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-4 py-2 rounded-full border border-border bg-secondary/40 text-foreground hover:bg-secondary transition-colors text-sm font-medium"
                  >
                    <Github className="w-4 h-4" />
                    {t("code")}
                  </a>
                )}
                {selectedProject.appStore && (
                  <a
                    href={selectedProject.appStore}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-4 py-2 rounded-full bg-blue-600 text-white hover:bg-blue-700 transition-colors text-sm font-medium"
                  >
                    <Smartphone className="w-4 h-4" />
                    {t("store")}
                  </a>
                )}
                {selectedProject.videoDemo &&
                  selectedProject.videoDemo !== "#" && (
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedProject(selectedProject);
                        setActiveModal("video");
                      }}
                      className="flex items-center gap-2 px-4 py-2 rounded-full bg-red-600 text-white hover:bg-red-700 transition-colors text-sm font-medium cursor-pointer"
                    >
                      <PlayCircle className="w-4 h-4" />
                      {t("demo")}
                    </button>
                  )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
