// File: components/projects.tsx
"use client";
import React, { useState } from "react";
import { useTranslation } from "../lib/i18n";
import {
  IC_DESIGN_PROJECTS,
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
  titleKey: string;
  subtitleKey: string;
  items: Project[];
  accent: string;
}> = [
  {
    key: "ic-design",
    titleKey: "projects_ic_digital",
    subtitleKey: "projects_ic_analog",
    items: IC_DESIGN_PROJECTS,
    accent: "from-primary to-accent",
  },
  {
    key: "hardware",
    titleKey: "projects_embedded",
    subtitleKey: "projects_embedded",
    items: HARDWARE_PROJECTS,
    accent: "from-indigo-500 to-purple-600",
  },
  {
    key: "ios",
    titleKey: "projects_ios",
    subtitleKey: "projects_ios",
    items: IOS_PROJECTS,
    accent: "from-blue-500 to-cyan-500",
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
  const [showVideo, setShowVideo] = useState(false);
  const [isDetailClosing, setIsDetailClosing] = useState(false);

  return (
    <section id="projects" className="py-24 bg-background relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[700px] rounded-full bg-primary/5 blur-[120px] -z-10" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <div className="inline-block px-6 py-3 rounded-full border border-border bg-card/50 text-primary text-sm font-medium mb-8 tracking-wide uppercase">
            {t("projects_title")}
          </div>
          <h2 className="text-5xl md:text-6xl font-light text-foreground mb-6 tracking-tight text-shadow-glow">
            My Latest{" "}
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent font-medium">
              Creations
            </span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            {t("projects_subtitle")}
          </p>
        </div>

        {/* Three categorized sections */}
        {SECTIONS.map((section) =>
          section.items.length === 0 ? null : (
            <React.Fragment key={section.key}>
              <h2
                id={section.key}
                className="text-4xl md:text-5xl font-light text-foreground mt-20 mb-8 border-b border-border pb-4 tracking-tight text-shadow"
              >
                <span
                  className="px-3 py-1 rounded-full border border-border bg-card/50 text-[12px] font-semibold tracking-wider uppercase mr-3"
                  style={{
                    background: `linear-gradient(135deg, ${section.accent})`,
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                  }}
                >
                  {t(section.titleKey)}
                </span>
                {t(section.subtitleKey)}
              </h2>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {section.items.map((project, index) => (
                  <ProjectCard
                    key={project.id}
                    project={project}
                    index={index}
                    t={t}
                    onSelect={setSelectedProject}
                    setActiveModal={setActiveModal}
                  />
                ))}
              </div>
            </React.Fragment>
          )
        )}
      </div>

      <VideoModal
        selectedProject={selectedProject ?? { videoDemo: null }}
        showVideo={showVideo}
        isVideoClosing={isVideoClosing}
        setShowVideo={setShowVideo}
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
        t={t}
      />
    </section>
  );
}
