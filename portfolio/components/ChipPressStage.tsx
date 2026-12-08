// File: components/ChipPressStage.tsx
"use client";
import Image from "next/image";

interface ChipPressStageProps {
  stage: "fetch" | "decode" | "execute" | "memory" | "writeback";
  label: string;
  abbrev: string;
}

export default function ChipPressStage({
  stage,
  label,
  abbrev,
}: ChipPressStageProps) {
  return (
    <div className="flex flex-col items-center group">
      <div className="relative">
        <Image
          src={`/assets/risc-v-pipeline/chip-press/${stage}.svg`}
          alt={label}
          className="w-full max-w-[260px] transition-transform duration-500 group-hover:scale-105"
          fill
          style={{ display: "block" }}
        />
        <div className="absolute -top-3 -left-3 w-8 h-8 rounded-full bg-primary border-2 border-background flex items-center justify-center text-[10px] font-bold">
          {abbrev}
        </div>
      </div>
      <span className="mt-3 text-sm text-muted-foreground font-medium">{label}</span>
    </div>
  );
}
