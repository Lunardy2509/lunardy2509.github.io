// File: components/ArchitectureCover.tsx
"use client";
import Image from "next/image";

export default function ArchitectureCover() {
  return (
    <section
      id="architecture"
      className="relative py-20 md:py-32 overflow-hidden"
    >
      {/* Full-bleed cover image */}
      <div className="absolute inset-0 w-full h-full">
        <Image
          src="/assets/RISC-V-Cover-Chip-Press.svg"
          alt="RISC-V Pipeline Architecture Cover"
          width={1400}
          height={800}
          className="w-full h-full object-cover"
          style={{ display: "block" }}
        />
        <div className="absolute inset-0 bg-[#07090e]/60" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        <div className="inline-block px-4 py-2 rounded-full border border-[#262c39]/40 bg-white/10 text-[#f6ecd5] text-xs font-medium mb-8 tracking-widest uppercase">
          Chip Press · Computer Architecture
        </div>
        <h2 className="text-5xl md:text-7xl font-light text-[#f6ecd5] mb-6 tracking-tight text-shadow-glow">
          The RISC-V Pipeline
        </h2>
        <p className="text-lg text-[#262c39]/30 max-w-xl mx-auto font-mono">
          Five-stage datapath · IF → ID → EX → MEM → WB · CMOS inverter ·
          W–2W DAC current ladder · 16-bit FPGA companion
        </p>

        <div className="mt-16 flex flex-wrap justify-center gap-3">
          {[
            { src: "/assets/RISC-V-Cover-Field-Notes.svg", label: "Field Notes" },
            { src: "/assets/RISC-V-Cover-Clock-Studies.svg", label: "Clock Studies" },
          ].map((item, i) => (
            <div key={item.label} className="group relative">
              <Image
                src={item.src}
                alt={item.label}
                className="w-[200px] h-auto block mx-auto transition-transform duration-500 group-hover:scale-105 opacity-70 group-hover:opacity-100"
                fill
                style={{ display: "block" }}
              />
              <span className="mt-2 text-[10px] text-[#262c39]/50 uppercase tracking-wider font-semibold group-hover:text-[#262c39] transition-colors">
                {item.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
