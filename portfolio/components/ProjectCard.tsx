// File: components/ProjectCard.tsx
"use client";
import { useState } from "react";
import { Github, ExternalLink, Smartphone, PlayCircle } from "lucide-react";
import Image from "next/image";
import {
  Project,
  CATEGORY_LABELS,
  CATEGORY_COLORS,
  LAYOUT_TYPE_LABELS,
  getLocalizedProject,
} from "./project-data";
import type { Locale } from "../lib/i18n";

interface ProjectCardProps {
  project: Project;
  index: number;
  locale: Locale;
  t: (key: string) => string;
  onOpenModal: (project: Project, modal: "details" | "video") => void;
}

export default function ProjectCard({
  project,
  index,
  locale,
  t,
  onOpenModal,
}: ProjectCardProps) {
  const localized = getLocalizedProject(project, locale);

  return (
    <article
      className="group relative flex flex-col h-full rounded-3xl overflow-hidden border border-border bg-card hover:border-primary/50 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-primary/15"
      style={{ transitionDelay: `${Math.min(index * 60, 240)}ms` }}
    >
      <div
        onClick={() => onOpenModal(project, "details")}
        className="cursor-pointer"
      >
        <ProjectThumbnail project={project} />
      </div>

      <div className="p-6 flex flex-col justify-between flex-1">
        <div>
          <div className="flex flex-wrap items-center gap-2 mb-3">
            <span
              className={`px-2.5 py-0.5 rounded-full border text-[10px] font-bold tracking-wider uppercase ${CATEGORY_COLORS[project.category]}`}
            >
              {CATEGORY_LABELS[project.category][locale]}
            </span>
            {project.layoutType && (
              <span className="text-[10px] text-muted-foreground uppercase tracking-wider font-semibold border border-border/70 px-2.5 py-0.5 rounded-full">
                {LAYOUT_TYPE_LABELS[project.layoutType][locale]}
              </span>
            )}
          </div>

          <h4 className="text-xl font-medium text-foreground mb-1.5 tracking-tight group-hover:text-primary transition-colors">
            {localized.title}
          </h4>
          <p className="text-xs text-muted-foreground/90 mb-3 font-medium">
            {localized.subtitle}
          </p>

          {localized.metrics && (
            <div className="mb-3 px-3 py-1.5 rounded-xl bg-secondary/50 border border-border/60 text-xs font-mono text-primary">
              {localized.metrics}
            </div>
          )}

          <p className="text-sm text-muted-foreground line-clamp-3 leading-relaxed mb-5">
            {localized.description}
          </p>

          <div className="flex flex-wrap gap-1.5 mb-5">
            {project.technologies.slice(0, 5).map((tech, i) => (
              <span
                key={i}
                className="px-2.5 py-1 rounded-full border border-border bg-secondary/40 text-[11px] text-muted-foreground font-medium"
              >
                {tech}
              </span>
            ))}
            {project.technologies.length > 5 && (
              <span className="px-2.5 py-1 rounded-full border border-border bg-secondary/40 text-[11px] text-muted-foreground font-medium">
                +{project.technologies.length - 5}
              </span>
            )}
          </div>
        </div>

        <div className="flex flex-wrap gap-2 mt-auto pt-3 border-t border-border/50">
          <button
            onClick={() => onOpenModal(project, "details")}
            className="flex items-center px-4 py-2 rounded-full border border-border bg-secondary/40 text-foreground text-xs sm:text-sm font-medium hover:bg-primary hover:text-primary-foreground hover:border-primary transition-colors cursor-pointer"
          >
            <ExternalLink className="w-3.5 h-3.5 mr-1.5" />
            {t("view_more")}
          </button>
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center px-4 py-2 rounded-full border border-border bg-card text-foreground text-xs sm:text-sm font-medium hover:bg-secondary transition-colors"
            >
              <Github className="w-3.5 h-3.5 mr-1.5" />
              {t("code")}
            </a>
          )}
          {project.appStore && (
            <a
              href={project.appStore}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center px-4 py-2 rounded-full bg-blue-600 text-white text-xs sm:text-sm font-medium hover:bg-blue-700 transition-colors"
            >
              <Smartphone className="w-3.5 h-3.5 mr-1.5" />
              {t("store")}
            </a>
          )}
          {project.videoDemo && project.videoDemo !== "#" && (
            <button
              onClick={() => onOpenModal(project, "video")}
              className="flex items-center px-4 py-2 rounded-full bg-red-600 text-white text-xs sm:text-sm font-medium hover:bg-red-700 transition-colors cursor-pointer"
            >
              <PlayCircle className="w-3.5 h-3.5 mr-1.5" />
              {t("demo")}
            </button>
          )}
        </div>
      </div>
    </article>
  );
}

function ProjectThumbnail({ project }: { project: Project }) {
  const [error, setError] = useState(false);

  const isAcademicSchematic =
    project.category === "ic-digital" ||
    project.category === "ic-analog" ||
    project.category === "mixed-signal";

  const bgClass =
    project.imageBg === "dark"
      ? "bg-[#04060a]"
      : project.imageBg === "light"
      ? "bg-white"
      : "bg-secondary/40";

  if (error) {
    return (
      <div className="relative flex items-center justify-center w-full h-56 overflow-hidden bg-secondary/50 border-b border-border/50">
        <div className="relative z-10 flex flex-col items-center gap-2">
          <div className="w-12 h-12 rounded-xl border border-border flex items-center justify-center text-primary/50">
            <MicrochipIcon />
          </div>
          <span className="text-xs text-muted-foreground uppercase tracking-wider font-semibold">
            No preview
          </span>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`relative flex items-center justify-center w-full h-60 overflow-hidden border-b border-border/60 ${bgClass}`}
    >
      <div className="relative w-full h-full p-4 flex items-center justify-center">
        <Image
          src={project.image}
          alt={project.title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className={
            isAcademicSchematic
              ? "object-contain p-3 transition-transform duration-500 group-hover:scale-[1.03]"
              : "object-contain p-6 transition-transform duration-500 group-hover:scale-105"
          }
          onError={() => setError(true)}
        />
      </div>
      {project.processNode && (
        <span className="absolute bottom-3 left-3 z-20 px-2.5 py-1 rounded-full bg-background/85 backdrop-blur-md border border-border text-[10px] font-bold tracking-wide text-primary shadow-sm">
          {project.processNode}
        </span>
      )}
    </div>
  );
}

function MicrochipIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
      <path d="M7 7h10v10H7z" />
      <circle cx="9" cy="9" r="1" />
      <circle cx="15" cy="9" r="1" />
      <circle cx="9" cy="15" r="1" />
      <circle cx="15" cy="15" r="1" />
    </svg>
  );
}
