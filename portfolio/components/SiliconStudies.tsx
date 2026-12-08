// File: components/SiliconStudies.tsx
"use client";
import Image from "next/image";

const studies = [
  {
    id: "risc-v-pipeline",
    src: "/assets/risc-v-pipeline-poster.svg",
    title: "The RISC-V Pipeline",
    subtitle: "Five-stage datapath · IF → ID → EXE → MEM → WB",
    description:
      "Illustrated computer architecture poster covering the five pipeline stages, the CMOS inverter cell, the Lab 4 W–2W DAC current ladder, and the FPGA companion 16-bit multicycle datapath specification.",
    accent: "#b83e30",
    bg: "#f6ecd5",
  },
  {
    id: "inside-the-pipeline",
    src: "/assets/inside-the-pipeline.svg",
    title: "Inside the Pipeline",
    subtitle: "Ideal five-stage timing · Clock studies",
    description:
      "Cycle-accurate timing diagram showing four instructions (I01–I04) overlapping across eight cycles (T1–T8), with the transistor-level CMOS inverter and ideal DAC transfer staircase.",
    accent: "#ffc96b",
    bg: "#152d38",
  },
  {
    id: "silicon-studies",
    src: "/assets/silicon-studies.svg",
    title: "Silicon Studies",
    subtitle: "Vertical five-stage architecture · MOS current ladder",
    description:
      "Vertical datapath study with interstage pipeline registers (IF/ID, ID/EX, EX/MEM, MEM/WB), alongside the Lab 4 MOS current-ladder DAC with ideal branch currents.",
    accent: "#7340a1",
    bg: "#e9e8f6",
  },
];

export default function SiliconStudies() {
  return (
    <section
      id="silicon-studies"
      className="py-24 bg-[#07090e] relative overflow-hidden"
    >
      {/* Decorative ambient glows */}
      <div className="absolute top-0 left-1/4 -translate-x-1/2 w-[600px] h-[600px] rounded-full bg-primary/10 blur-[120px] -z-10" />
      <div className="absolute bottom-0 right-1/4 -translate-x-1/2 w-[500px] h-[500px] rounded-full bg-accent/10 blur-[120px] -z-10" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <div className="inline-block px-4 py-2 rounded-full border border-border bg-card/50 text-accent text-sm font-medium mb-8">
            Silicon Studies
          </div>
          <h2 className="text-4xl md:text-5xl font-light text-foreground mb-6 tracking-tight text-shadow-glow">
            Chip Press &amp; Layout Studies
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Technical illustrations from digital IC design coursework — pipeline
            architecture, clock timing, and transistor-level cells. Rendered as
            SVG, drawn at silicon scale.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {studies.map((study) => (
            <div
              key={study.id}
              className="group relative rounded-3xl overflow-hidden border border-border bg-card hover:border-accent/50 transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-accent/20"
            >
              {/* Background tint matching the study's original palette */}
              <div
                className="absolute inset-0 bg-[study.bg] bg-opacity-40 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{ backgroundColor: study.bg }}
              />
              <div className="relative h-64 md:h-80 flex items-center justify-center bg-secondary/30 border-b border-border">
                <Image
                  src={study.src}
                  alt={study.title}
                  className="contain h-full w-full max-h-full max-w-full object-contain opacity-80 group-hover:opacity-100 transition-opacity duration-500"
                  fill
                  style={{ display: "block" }}
                />
              </div>
              <div className="p-6">
                <div className="flex items-center gap-2 mb-2">
                  <span
                    className={`px-2 py-0.5 rounded text-[10px] font-bold tracking-wider uppercase ${study.accent === "#b83e30" ? "text-red-500" : study.accent === "#ffc96b" ? "text-amber-500" : "text-violet-500"} border border-[study.accent]/30 bg-[study.accent]/10`}
                    style={{ borderColor: study.accent + "4d", backgroundColor: study.accent + "1a" }}
                  >
                    {study.accent === "#b83e30" ? "Poster" : study.accent === "#ffc96b" ? "Timing" : "Study"}
                  </span>
                </div>
                <h3 className="text-xl font-light text-foreground mb-2 tracking-tight group-hover:text-primary transition-colors">
                  {study.title}
                </h3>
                <p className="text-sm text-muted-foreground line-clamp-2 mb-4">
                  {study.subtitle}
                </p>
                <p className="text-xs text-muted-foreground line-clamp-3">
                  {study.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
