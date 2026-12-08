// File: components/VideoModal.tsx
"use client";
import { X } from "lucide-react";
import { useTranslation } from "../lib/i18n";

type Locale = "en" | "zh-TW";

interface VideoModalProps {
  selectedProject: { videoDemo: string | null };
  showVideo: boolean;
  isVideoClosing: boolean;
  setShowVideo: (v: boolean) => void;
  setActiveModal: (v: "details" | "video" | null) => void;
  setIsVideoClosing: (v: boolean) => void;
  t: (key: string) => string;
}

export default function VideoModal({
  selectedProject,
  showVideo,
  isVideoClosing,
  setShowVideo,
  setActiveModal,
  setIsVideoClosing,
  t,
}: VideoModalProps) {
  if (
    !showVideo ||
    !selectedProject.videoDemo ||
    selectedProject.videoDemo === "#"
  ) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-[999] bg-[#07090e]/90 backdrop-blur-sm flex items-center justify-center p-6 animate-fade-in">
      <div
        className={`relative w-[90vw] max-w-[402px] aspect-[402/874] rounded-3xl overflow-hidden shadow-2xl ${
          isVideoClosing ? "animate-pop-out" : "animate-pop-in"
        }`}
      >
        <video
          src={selectedProject.videoDemo}
          autoPlay
          controls
          muted
          className="absolute top-[5.2%] left-[5.5%] w-[89%] h-[89%] rounded-[28px] object-cover"
        />
        <button
          onClick={() => {
            setIsVideoClosing(true);
            setTimeout(() => {
              setShowVideo(false);
              setActiveModal(null);
              setIsVideoClosing(false);
            }, 300);
          }}
          className="absolute top-3.5 right-3.5 bg-white/10 backdrop-blur-sm text-white rounded-full p-1 hover:bg-white/20"
        >
          <X className="w-6 h-6" />
        </button>
      </div>
    </div>
  );
}
