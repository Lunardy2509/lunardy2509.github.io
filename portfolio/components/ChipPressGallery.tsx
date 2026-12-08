// File: components/ChipPressGallery.tsx
"use client";
import React from "react";
import Image from "next/image";
import ChipPressStage from "./ChipPressStage";

const stages = [
  { stage: "fetch" as const, label: "Instruction Fetch", abbrev: "IF" },
  { stage: "decode" as const, label: "Instruction Decode", abbrev: "ID" },
  { stage: "execute" as const, label: "Execute", abbrev: "EX" },
  { stage: "memory" as const, label: "Memory Access", abbrev: "MEM" },
  { stage: "writeback" as const, label: "Write Back", abbrev: "WB" },
];

export default function ChipPressGallery() {
  return (
    <section
      id="chip-press"
      className="py-24 bg-[#07090e] relative overflow-hidden"
    >
      {/* Ambient glows */}
      <div className="absolute top-0 left-1/4 -translate-x-1/2 w-[700px] h-[700px] rounded-full bg-primary/10 blur-[120px] -z-10" />
      <div className="absolute bottom-0 right-1/4 -translate-x-1/2 w-[600px] h-[600px] rounded-full bg-accent/10 blur-[120px] -z-10" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <div className="inline-block px-4 py-2 rounded-full border border-border bg-card/50 text-primary text-sm font-medium mb-8">
            Chip Press
          </div>
          <h2 className="text-4xl md:text-5xl font-light text-foreground mb-6 tracking-tight text-shadow-glow">
            RISC-V Chip Press
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Five-stage pipeline chip packages — IF, ID, EX, MEM, WB — rendered
            as individual chip press illustrations with data-flow direction.
          </p>
        </div>

        {/* Full pipeline banner */}
        <div className="mb-16 relative rounded-2xl overflow-hidden border border-border bg-secondary/30">
          <Image
            src="/assets/risc-v-pipeline/chip-press/pipeline.svg"
            alt="Five-stage RISC-V pipeline chip press"
            width={1232}
            height={201}
            className="w-full h-auto block max-h-[300px] object-contain"
            style={{ display: "block" }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#07090e]/80 to-transparent" />
          <div className="absolute bottom-6 left-6 right-6">
            <h3 className="text-xl font-light text-foreground mb-1">
              Five-Stage Pipeline
            </h3>
            <p className="text-sm text-muted-foreground">
              IF → ID → EX → MEM → WB · Data flow direction
            </p>
          </div>
        </div>

        {/* Individual chip stages with arrows */}
        <div className="flex flex-wrap justify-center items-end gap-6 mb-16">
          {stages.map((s, i) => (
            <React.Fragment key={s.stage}>
              <ChipPressStage {...s} />
              {i < stages.length - 1 && (
                <div className="mx-2 self-end">
                  <Image
                    src="/assets/risc-v-pipeline/chip-press/arrow.svg"
                    alt="Data flow arrow"
                    width={35}
                    height={24}
                    className="w-10 h-auto block"
                    style={{ display: "block" }}
                  />
                </div>
              )}
            </React.Fragment>
          ))}
        </div>

        {/* Field notes variant - simplified boxes */}
        <div className="grid md:grid-cols-5 gap-4 text-center">
          {[
            { stage: "fetch", label: "IF", color: "#f2ae53" },
            { stage: "decode", label: "ID", color: "#e57f5c" },
            { stage: "execute", label: "EX", color: "#61aaa3" },
            { stage: "memory", label: "MEM", color: "#f0bf6f" },
            { stage: "writeback", label: "WB", color: "#a8b5b0" },
          ].map((s, i) => (
            <div
              key={s.stage}
              className="relative group"
            >
              <Image
                src={`/assets/risc-v-pipeline/field-notes/${s.stage}.svg`}
                alt={s.label}
                className="w-full max-w-[200px] h-auto block mx-auto transition-transform duration-300 group-hover:scale-110"
                fill
                style={{ display: "block" }}
              />
              <span className="mt-2 text-xs text-muted-foreground uppercase tracking-wider font-semibold opacity-0 group-hover:opacity-100 transition-opacity">
                {s.label}
              </span>
            </div>
          ))}
        </div>

        <p className="mt-10 text-center text-xs text-muted-foreground/60 uppercase tracking-widest">
          Chip press illustrations · risc-v-pipeline asset library
        </p>
      </div>
    </section>
  );
}
