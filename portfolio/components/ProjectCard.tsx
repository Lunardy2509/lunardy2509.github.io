// File: components/ProjectCard.tsx
"use client";
import { useState } from "react";
import { Github, ExternalLink, AppleIcon, PlayCircle } from "lucide-react";
import Image from "next/image";
import { useTranslation } from "../lib/i18n";
import { Project, CATEGORY_LABELS, CATEGORY_COLORS } from "./project-data";

type Locale = "en" | "zh-TW";

interface ProjectCardProps {
  project: Project;
  index: number;
  t: (key: string) => string;
  onSelect: (project: Project) => void;
  setActiveModal: (modal: "details" | "video" | null) => void;
}

export default function ProjectCard({
  project,
  index,
  t,
  onSelect,
  setActiveModal,
}: ProjectCardProps) {
  return (
    <div
      className={`group relative flex flex-col h-full rounded-3xl overflow-hidden border border-border bg-card hover:border-primary/50 transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-primary/20`}
      style={{ transitionDelay: `${index * 100}ms` }}
    >
      <ProjectThumbnail project={project} />

      <div className="p-6 flex flex-col justify-between h-full">
        <div>
          <div className="flex items-center gap-2 mb-3">
            <span
              className={`px-2 py-0.5 rounded text-[10px] font-bold tracking-wider uppercase ${CATEGORY_COLORS[project.category]}`}
            >
              {CATEGORY_LABELS[project.category]}
            </span>
            {project.layoutType && (
              <span className="text-[10px] text-muted-foreground uppercase tracking-wider font-semibold border border-border/50 px-2 py-0.5 rounded">
                {project.layoutType}
              </span>
            )}
          </div>
          <h3 className="text-xl font-light text-foreground mb-3 tracking-tight group-hover:text-primary transition-colors">
            {project.title}
          </h3>
          <p className="text-sm text-muted-foreground line-clamp-3 leading-relaxed mb-6">
            {project.description}
          </p>
          <div className="flex flex-wrap gap-2 mb-6">
            {project.technologies.slice(0, 5).map((tech, i) => (
              <span
                key={i}
                className="px-2.5 py-1 rounded-full border border-border bg-secondary/30 text-[11px] text-muted-foreground font-medium"
              >
                {tech}
              </span>
            ))}
            {project.technologies.length > 5 && (
              <span className="px-2.5 py-1 rounded-full border border-border bg-secondary/30 text-[11px] text-muted-foreground font-medium">
                +{project.technologies.length - 5}
              </span>
            )}
          </div>
        </div>

        <div className="flex flex-wrap gap-2 mt-auto pt-4">
          <button
            onClick={() => {
              onSelect(project);
              setActiveModal("details");
            }}
            className="flex items-center px-4 py-2 rounded-full border border-border bg-card text-sm font-medium hover:bg-accent hover:text-accent-foreground transition-colors"
          >
            <ExternalLink className="w-4 h-4 mr-2" />
            {t("view_more")}
          </button>
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center px-4 py-2 rounded-full border border-border bg-card text-sm font-medium hover:bg-accent hover:text-accent-foreground transition-colors"
            >
              <Github className="w-4 h-4 mr-2" />
              {t("code")}
            </a>
          )}
          {project.appStore && (
            <a
              href={project.appStore}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center px-4 py-2 rounded-full bg-blue-600 text-white text-sm font-medium hover:bg-blue-700 transition-colors"
            >
              <AppleIcon className="w-4 h-4 mr-2" />
              {t("store")}
            </a>
          )}
          {project.videoDemo && project.videoDemo !== "#" && (
            <button
              onClick={() => {
                onSelect(project);
                setActiveModal("video");
              }}
              className="flex items-center px-4 py-2 rounded-full bg-red-600 text-white text-sm font-medium hover:bg-red-700 transition-colors"
            >
              <PlayCircle className="w-4 h-4 mr-2" />
              {t("demo")}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

function ProjectThumbnail({ project }: { project: Project }) {
  const [error, setError] = useState(false);

  if (error) {
    return (
      <div className="relative flex items-center justify-center w-full h-64 rounded-2xl overflow-hidden bg-secondary/50 border border-border/50">
        <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-accent/20 animate-pulse" />
        <div className="relative z-10 flex flex-col items-center gap-2">
          <div className="w-16 h-16 rounded-xl border border-border flex items-center justify-center text-primary/40">
            <MicrochipIcon />
          </div>
          <span className="text-xs text-muted-foreground uppercase tracking-wider font-semibold">
            No image available
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className="relative flex items-center justify-center w-full h-64 rounded-2xl overflow-hidden bg-secondary/50 border border-border/50">
      <div className="absolute inset-0 bg-gradient-to-tr from-primary/10 to-accent/10 animate-pulse" />
      <Image
        src={project.image}
        alt={`${project.title} layout`}
        className="object-contain w-40 h-40 md:w-48 md:h-48 relative z-10"
        fill
        sizes="(max-width: 768px) 100vw, 50vw"
        onError={() => setError(true)}
        style={{ display: "block" }}
      />
      {project.processNode && (
        <span className="absolute bottom-2 left-2 z-20 px-2 py-1 rounded text-[10px] font-bold text-white drop-shadow">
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
