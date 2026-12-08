// File: components/ProjectDetailModal.tsx
"use client";
import { X } from "lucide-react";
import Image from "next/image";
import { useTranslation } from "../lib/i18n";
import { Project, ProjectCategory, CATEGORY_LABELS, CATEGORY_COLORS } from "./project-data";

type Locale = "en" | "zh-TW";

interface ProjectDetailModalProps {
  selectedProject: Project | null;
  activeModal: "details" | "video" | null;
  isDetailClosing: boolean;
  setSelectedProject: (p: Project | null) => void;
  setActiveModal: (v: "details" | "video" | null) => void;
  setIsDetailClosing: (v: boolean) => void;
  t: (key: string) => string;
}

export default function ProjectDetailModal({
  selectedProject,
  activeModal,
  isDetailClosing,
  setSelectedProject,
  setActiveModal,
  setIsDetailClosing,
  t,
}: ProjectDetailModalProps) {
  if (!selectedProject || activeModal !== "details") {
    return null;
  }

  return (
    <div className="fixed inset-0 z-[999] bg-[#07090e]/80 backdrop-blur-sm flex items-center justify-center p-4">
      <div
        className={`bg-card rounded-2xl shadow-2xl max-w-3xl w-full overflow-hidden relative max-h-[90vh] flex flex-col border border-border ${
          isDetailClosing ? "animate-pop-out" : "animate-pop-in"
        }`}
      >
        <button
          onClick={() => {
            setIsDetailClosing(true);
            setTimeout(() => {
              setSelectedProject(null);
              setActiveModal(null);
              setIsDetailClosing(false);
            }, 300);
          }}
          className="absolute top-4 right-4 text-muted-foreground hover:text-foreground z-10"
          aria-label="Close"
        >
          <X className="w-6 h-6" />
        </button>

        <div className="p-6 overflow-y-auto pr-4 space-y-6">
          {/* Header row */}
          <div className="flex items-start gap-4">
            <div className="flex-shrink-0 w-20 h-20 rounded-xl border border-border overflow-hidden">
              <Image
                src={selectedProject.image}
                alt={selectedProject.title}
                fill
                className="object-contain"
                onError={(e) => {
                  (e.target as HTMLImageElement).style.display = "none";
                }}
              />
            </div>
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span
                  className={`px-2 py-0.5 rounded text-[10px] font-bold tracking-wider uppercase ${CATEGORY_COLORS[selectedProject.category]}`}
                >
                  {CATEGORY_LABELS[selectedProject.category]}
                </span>
                {selectedProject.layoutType && (
                  <span className="text-[10px] text-muted-foreground uppercase tracking-wider font-semibold border border-border/50 px-2 py-0.5 rounded">
                    {selectedProject.layoutType}
                  </span>
                )}
              </div>
              <h3 className="text-2xl font-light text-foreground mb-2 tracking-tight">
                {selectedProject.title}
              </h3>
              <p className="text-sm text-muted-foreground">
                {selectedProject.subtitle}
              </p>
            </div>
          </div>

          <div className="space-y-6">
            {/* Description */}
            <div>
              <h4 className="text-sm font-semibold text-primary mb-2 uppercase tracking-wider">
                {t("modal_description")}
              </h4>
              <p className="text-muted-foreground leading-relaxed text-justify">
                {selectedProject.description}
              </p>
            </div>

            {/* Contribution */}
            <div>
              <h4 className="text-sm font-semibold text-primary mb-2 uppercase tracking-wider">
                {t("modal_contribution")}
              </h4>
              <p className="text-muted-foreground leading-relaxed text-justify">
                {selectedProject.contribution}
              </p>
            </div>

            {/* Process node / die size (IC projects) */}
            {(selectedProject.processNode || selectedProject.dieSize) && (
              <div className="grid grid-cols-2 gap-4 bg-secondary/30 rounded-xl p-4 border border-border/50">
                {selectedProject.processNode && (
                  <div className="flex flex-col gap-1">
                    <span className="text-xs text-muted-foreground uppercase tracking-wider">
                      Process Node
                    </span>
                    <span className="text-sm text-foreground font-medium">
                      {selectedProject.processNode}
                    </span>
                  </div>
                )}
                {selectedProject.dieSize && (
                  <div className="flex flex-col gap-1">
                    <span className="text-xs text-muted-foreground uppercase tracking-wider">
                      Die Size
                    </span>
                    <span className="text-sm text-foreground font-medium">
                      {selectedProject.dieSize}
                    </span>
                  </div>
                )}
              </div>
            )}

            {/* Technologies */}
            <div>
              <h4 className="text-sm font-semibold text-primary mb-2 uppercase tracking-wider">
                Technologies
              </h4>
              <div className="flex flex-wrap gap-2">
                {selectedProject.technologies.map((tech, i) => (
                  <span
                    key={i}
                    className="px-3 py-1.5 rounded-full border border-border bg-card text-sm text-muted-foreground"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Image documentation */}
            <div>
              <h4 className="text-sm font-semibold text-primary mb-2 uppercase tracking-wider">
                {t("modal_images")}
              </h4>
              {(!selectedProject.previewImg ||
                selectedProject.previewImg === "#") &&
              (!selectedProject.previewImg2 ||
                selectedProject.previewImg2 === "#") ? (
                <p className="text-muted-foreground italic">
                  {t("modal_no_images")}
                </p>
              ) : (
                <div className="grid grid-cols-2 gap-4">
                  {selectedProject.previewImg &&
                    selectedProject.previewImg !== "#" && (
                      <img
                        src={selectedProject.previewImg}
                        alt="Image Documentation 1"
                        className="rounded-xl object-cover w-full h-48 object-center border border-border/50"
                      />
                    )}
                  {selectedProject.previewImg2 &&
                    selectedProject.previewImg2 !== "#" && (
                      <img
                        src={selectedProject.previewImg2}
                        alt="Image Documentation 2"
                        className="rounded-xl object-cover w-full h-48 object-center border border-border/50"
                      />
                    )}
                </div>
              )}
            </div>
          </div>

          {/* Action buttons */}
          <div className="flex flex-wrap gap-3 pt-4 border-t border-border/50">
            {selectedProject.github && (
              <a
                href={selectedProject.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center px-4 py-2 rounded-full border border-border bg-card hover:bg-accent hover:text-accent-foreground transition-colors text-sm font-medium"
              >
                <GithubIcon />
                {t("code")}
              </a>
            )}
            {selectedProject.appStore && (
              <a
                href={selectedProject.appStore}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center px-4 py-2 rounded-full bg-blue-600 text-white hover:bg-blue-700 transition-colors text-sm font-medium"
              >
                <AppleIconInline />
                {t("store")}
              </a>
            )}
            {selectedProject.videoDemo &&
              selectedProject.videoDemo !== "#" && (
                <button
                  onClick={() => {
                    setSelectedProject(selectedProject);
                    setActiveModal("video");
                  }}
                  className="flex items-center px-4 py-2 rounded-full bg-red-600 text-white hover:bg-red-700 transition-colors text-sm font-medium"
                >
                  <PlayIcon />
                  {t("demo")}
                </button>
              )}
          </div>
        </div>
      </div>
    </div>
  );
}

function GithubIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C-4.422 18.21 3.9 24 3.9 24 .625 24.497 1.24 23 1.24 23c2.075 3.2 6.54 3.2 6.54 3.2 5.85 1.195 8.77 1.794 10.19 1.37.49-.707.92-1.49.92-1.49-2.03-.7-.3-3.79-.3-3.79-2.09-.1-1.45-1.7-2.22-2.12-2.22-1.72-.36-2.92-.91-2.92-.91-2.42-1.65-1.2-4.12-1.2-4.12 1.01-.06 1.99-.8 2.43-1.01-5.59-.44-9.74-2.85-9.74-2.85-1.2-.68-2.9-1.7-2.9-1.7-2.37-1.62-1.2-4.07-1.2-4.07 1.01-.06 1.99-.8 2.43-1.01-5.59-.44-9.74-2.85-9.74-2.85-1.2-.68-2.9-1.7-2.9-1.7-2.37-1.62-1.2-4.07-1.2-4.07 1.01-.06 2.04.83 3.52 3.3 3.92-1.2 2.53-2.05 5.15-1.3 7.22-.38-.29-.84-.93-1.02-1.75l-.06-.01a1.55 1.55 0 0 1 1.55-1.55c.82 0 1.5.67 1.5 1.5 0 .11-.01.2-.015.3v.03c0 .14.02.28.07.41 2.01.31 2.72.42 2.72.42 1.18 1.76 1.73 2.94 2.27 2.94.44.19.87.3 1.36.3.46 0 .9-.12 1.36-.3 1.14-1.13 1.64-2.34 2.27-2.94.05-.13.09-.27.09-.41 0-.3.03-.55.07-.82.02-.13.03-.26.01-.39a1.55 1.55 0 0 1 1.55-1.55c.81 0 1.5.67 1.5 1.5 0 .1-.01.22-.06.42a2 2 0 0 1-.015.22v.03c0 .15.02.3.07.43-.16.12-.32.22-.53.31" />
    </svg>
  );
}

function AppleIconInline() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12 22s-8 0-8-8V8c0-4.418 4.796-7 10-7 10 0 10 7 10 7v6c0 8-8 8-8 8z" />
    </svg>
  );
}

function PlayIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <polygon points="5 3 19 12 5 21" />
    </svg>
  );
}
