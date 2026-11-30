"use client";

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import type { ExperienceCategory } from "@/types/ruheseele";

interface ExperienceShowcaseProps {
  experiences: ExperienceCategory[];
}

const NODE_POSITIONS = [
  { top: "20%", left: "24%" },
  { top: "52%", left: "72%" },
  { top: "78%", left: "34%" },
];

export default function ExperienceShowcase({
  experiences,
}: ExperienceShowcaseProps) {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const current = experiences[selectedIdx] ?? experiences[0];

  return (
    <section
      id="experiences"
      className="relative overflow-hidden bg-ruhe-midnight py-[88px] text-ruhe-ivory lg:py-[140px]"
    >
      {/* Ambient midnight glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-45"
        style={{
          background:
            "radial-gradient(circle at 28% 55%, rgba(177, 139, 100, 0.14) 0%, rgba(15, 23, 46, 0.25) 45%, transparent 72%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-editorial px-5 md:px-10 lg:px-20">
        {/* Section Header */}
        <div className="max-w-2xl">
          <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-ruhe-bronze md:text-xs">
            Experience Discovery · Core Essence
          </p>
          <h2 className="mt-4 font-display text-[36px] font-normal leading-[1.1] text-white md:text-[52px] lg:text-[62px]">
            Three core nodes of the Ruhe journey.
          </h2>
        </div>

        {/* 3D Interactive Node Constellation + Detail Reveal */}
        <div className="mt-14 grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left: 3D Spatial Node Field */}
          <div
            className="relative h-[360px] w-full overflow-hidden rounded-[10%] border border-white/10 bg-ruhe-midnight-surface/80 shadow-[0_24px_70px_rgba(0,0,0,0.65)] sm:h-[420px] lg:col-span-5"
            style={{ perspective: "1100px" }}
          >
            {/* Subtle 3D Grid Floor */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-25"
              style={{
                backgroundImage:
                  "radial-gradient(circle at center, rgba(177,139,100,0.22) 1px, transparent 1px)",
                backgroundSize: "26px 26px",
                transform: "rotateX(48deg) scale(1.3)",
                transformOrigin: "center bottom",
              }}
            />

            {/* Connecting Constellation Lines */}
            <svg
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 h-full w-full"
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
            >
              <line
                x1="24"
                y1="20"
                x2="72"
                y2="52"
                stroke="rgba(182,176,154,0.28)"
                strokeWidth="0.35"
                strokeDasharray="1.5 1.5"
              />
              <line
                x1="72"
                y1="52"
                x2="34"
                y2="78"
                stroke="rgba(182,176,154,0.28)"
                strokeWidth="0.35"
                strokeDasharray="1.5 1.5"
              />
              <line
                x1="34"
                y1="78"
                x2="24"
                y2="20"
                stroke="rgba(182,176,154,0.2)"
                strokeWidth="0.35"
                strokeDasharray="1.5 1.5"
              />
            </svg>

            {/* 3 Interactive 3D Nodes */}
            {experiences.slice(0, 3).map((exp, idx) => {
              const pos = NODE_POSITIONS[idx] ?? { top: "50%", left: "50%" };
              const isSelected = idx === selectedIdx;

              return (
                <button
                  key={exp.id}
                  type="button"
                  onClick={() => setSelectedIdx(idx)}
                  aria-pressed={isSelected}
                  style={{
                    top: pos.top,
                    left: pos.left,
                    transform: `translate(-50%, -50%) translateZ(${isSelected ? "40px" : "0px"})`,
                  }}
                  className="group absolute z-10 flex flex-col items-center gap-2 focus:outline-none"
                >
                  {/* 3D Orbital Halo */}
                  <span
                    className={`relative flex h-16 w-16 items-center justify-center rounded-[10%] border transition-all duration-500 sm:h-20 sm:w-20 ${
                      isSelected
                        ? "scale-110 border-ruhe-bronze bg-ruhe-bronze/25 shadow-[0_0_32px_rgba(177,139,100,0.6),inset_0_2px_10px_rgba(255,255,255,0.28)]"
                        : "border-white/25 bg-ruhe-midnight-slate/85 shadow-[0_12px_28px_rgba(0,0,0,0.6),inset_0_1px_6px_rgba(255,255,255,0.12)] group-hover:scale-105 group-hover:border-ruhe-sand"
                    }`}
                    style={{
                      transform: isSelected
                        ? "rotateX(12deg) rotateY(-12deg)"
                        : "rotateX(18deg) rotateY(10deg)",
                    }}
                  >
                    {isSelected && (
                      <span className="absolute -inset-2 animate-ping rounded-[10%] border border-ruhe-bronze/35" />
                    )}
                    <span
                      className={`font-display text-xl font-semibold sm:text-2xl ${
                        isSelected ? "text-white" : "text-ruhe-sand"
                      }`}
                    >
                      {exp.index}
                    </span>
                  </span>

                  <span
                    className={`rounded-[10%] px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.18em] backdrop-blur-sm transition-colors ${
                      isSelected
                        ? "bg-ruhe-bronze text-white"
                        : "bg-black/50 text-ruhe-sand/85 group-hover:text-white"
                    }`}
                  >
                    {exp.title}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Right: Active Node Explanation & Current Image */}
          <div className="grid grid-cols-1 items-center gap-8 rounded-[10%] border border-white/10 bg-ruhe-midnight-surface/65 p-6 shadow-[0_24px_70px_rgba(0,0,0,0.5)] md:grid-cols-12 md:p-8 lg:col-span-7">
            <div className="md:col-span-6">
              <div className="aspect-[4/5] w-full overflow-hidden rounded-[10%] bg-ruhe-midnight-slate">
                <img
                  key={current.image}
                  src={current.image}
                  alt={current.imageAlt}
                  className="h-full w-full rounded-[10%] object-cover transition-all duration-700"
                />
              </div>
            </div>

            <div className="space-y-5 md:col-span-6">
              <div className="flex items-center gap-3">
                <span className="font-sans text-xs font-semibold uppercase tracking-[0.22em] text-ruhe-bronze">
                  Node {current.index}
                </span>
                <span className="h-px flex-1 bg-white/15" />
              </div>

              <h3 className="font-display text-3xl font-normal tracking-wide text-white md:text-4xl">
                {current.title}
              </h3>

              <p className="text-[15px] leading-[1.75] text-ruhe-ivory/80">
                {current.description}
              </p>

              <div className="pt-2">
                <a
                  href="#services"
                  className="inline-flex h-11 items-center gap-2 rounded-[10%] bg-ruhe-ivory px-6 text-[11px] font-semibold uppercase tracking-[0.18em] text-ruhe-midnight transition duration-300 hover:bg-ruhe-bronze hover:text-white"
                >
                  <span>{current.ctaLabel}</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
