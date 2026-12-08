// File: components/projects.tsx
"use client";
import React, { useState } from "react";
import {
  ACADEMIC_IC_PROJECTS,
  HARDWARE_PROJECTS,
  IOS_PROJECTS,
  Project,
} from "./project-data";
import ProjectCard from "./ProjectCard";
import VideoModal from "./VideoModal";
import ProjectDetailModal from "./ProjectDetailModal";

type Locale = "en" | "zh-TW";

const SECTIONS: Array<{
  key: string;
  badgeKey: string;
  titleKey: string;
  items: Project[];
  accent: string;
  gridCols: string;
}> = [
  {
    key: "academic-ic",
    badgeKey: "section_ic_badge",
    titleKey: "section_ic_title",
    items: ACADEMIC_IC_PROJECTS,
    accent: "from-primary to-accent",
    gridCols: "md:grid-cols-2",
  },
  {
    key: "hardware",
    badgeKey: "section_embedded_badge",
    titleKey: "section_embedded_title",
    items: HARDWARE_PROJECTS,
    accent: "from-indigo-400 to-purple-500",
    gridCols: "md:grid-cols-2 lg:grid-cols-3",
  },
  {
    key: "ios",
    badgeKey: "section_ios_badge",
    titleKey: "section_ios_title",
    items: IOS_PROJECTS,
    accent: "from-sky-400 to-cyan-400",
    gridCols: "md:grid-cols-2 lg:grid-cols-3",
  },
];

export default function Projects({
  t,
  locale,
}: {
  t: (key: string) => string;
  locale: Locale;
}) {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [activeModal, setActiveModal] = useState<"details" | "video" | null>(
    null
  );
  const [isVideoClosing, setIsVideoClosing] = useState(false);
  const [isDetailClosing, setIsDetailClosing] = useState(false);

  const handleOpenModal = (
    project: Project,
    modal: "details" | "video"
  ) => {
    setSelectedProject(project);
    setActiveModal(modal);
  };

  return (
    <section
      id="projects"
      className="py-24 bg-background relative overflow-hidden"
    >
      <div className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[700px] rounded-full bg-primary/5 blur-[120px] -z-10" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <div className="inline-block px-5 py-2 rounded-full border border-border bg-card/50 text-primary text-xs sm:text-sm font-medium mb-6 tracking-wide uppercase">
            {t("projects_badge")}
          </div>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-light text-foreground mb-6 tracking-tight text-shadow-glow">
            {t("projects_heading_prefix")}{" "}
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent font-medium">
              {t("projects_heading_accent")}
            </span>
          </h2>
          <p className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto">
            {t("projects_subtitle")}
          </p>
        </div>

        {/* Categorized project sections */}
        {SECTIONS.map((section, sectionIdx) =>
          section.items.length === 0 ? null : (
            <div
              key={section.key}
              id={section.key}
              className={sectionIdx === 0 ? "mt-8" : "mt-20"}
            >
              <div className="flex flex-wrap items-center gap-3 mb-8 border-b border-border pb-4">
                <span className="px-3 py-1 rounded-full border border-border bg-card/80 text-xs font-semibold tracking-wider uppercase">
                  <span
                    className={`bg-gradient-to-r ${section.accent} bg-clip-text text-transparent`}
                  >
                    {t(section.badgeKey)}
                  </span>
                </span>
                <h3 className="text-2xl sm:text-3xl md:text-4xl font-light text-foreground tracking-tight">
                  {t(section.titleKey)}
                </h3>
              </div>

              <div className={`grid ${section.gridCols} gap-8`}>
                {section.items.map((project, index) => (
                  <ProjectCard
                    key={project.id}
                    project={project}
                    index={index}
                    locale={locale}
                    t={t}
                    onOpenModal={handleOpenModal}
                  />
                ))}
              </div>
            </div>
          )
        )}
      </div>

      <VideoModal
        selectedProject={selectedProject ?? { videoDemo: null }}
        showVideo={activeModal === "video"}
        isVideoClosing={isVideoClosing}
        setShowVideo={(show) => {
          if (!show) setActiveModal(null);
        }}
        setActiveModal={setActiveModal}
        setIsVideoClosing={setIsVideoClosing}
        t={t}
      />
      <ProjectDetailModal
        selectedProject={selectedProject}
        activeModal={activeModal}
        isDetailClosing={isDetailClosing}
        setSelectedProject={setSelectedProject}
        setActiveModal={setActiveModal}
        setIsDetailClosing={setIsDetailClosing}
        locale={locale}
        t={t}
      />
    </section>
  );
}
