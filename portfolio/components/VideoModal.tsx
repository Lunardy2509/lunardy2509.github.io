// File: components/VideoModal.tsx
"use client";
import { useEffect } from "react";
import { X } from "lucide-react";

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
}: VideoModalProps) {
  const handleClose = () => {
    setIsVideoClosing(true);
    setTimeout(() => {
      setShowVideo(false);
      setActiveModal(null);
      setIsVideoClosing(false);
    }, 200);
  };

  useEffect(() => {
    if (!showVideo) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") handleClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [showVideo]);

  if (
    !showVideo ||
    !selectedProject.videoDemo ||
    selectedProject.videoDemo === "#"
  ) {
    return null;
  }

  return (
    <div
      onClick={handleClose}
      className="fixed inset-0 z-[999] bg-black/85 backdrop-blur-sm flex items-center justify-center p-6 animate-fade-in"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className={`relative w-[90vw] max-w-[402px] aspect-[402/874] rounded-3xl overflow-hidden shadow-2xl border border-border bg-black ${
          isVideoClosing ? "animate-pop-out" : "animate-pop-in"
        }`}
      >
        <video
          src={selectedProject.videoDemo}
          autoPlay
          controls
          muted
          className="w-full h-full object-contain"
        />
        <button
          onClick={handleClose}
          aria-label="Close video"
          className="absolute top-3.5 right-3.5 bg-black/60 backdrop-blur-sm text-white rounded-full p-1.5 hover:bg-black/80 transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}
