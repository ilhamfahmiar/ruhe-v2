"use client";

import { useEffect, useRef, useState } from "react";
import { ensureGsapRegistered } from "@/animations/gsap-presets";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import type { PhilosophyContent } from "@/types/ruheseele";

interface PhilosophySectionProps {
  content: PhilosophyContent;
}

const PILLARS = [
  {
    code: "01",
    label: "Stillness",
    caption: "Unhurried night miles away from city noise.",
  },
  {
    code: "02",
    label: "Intention",
    caption: "Every route, sound, and pause curated with care.",
  },
  {
    code: "03",
    label: "Sanctuary",
    caption: "A private space on wheels to breathe and reset.",
  },
];

export default function PhilosophySection({ content }: PhilosophySectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();
  const [activePillar, setActivePillar] = useState(0);
  const [tilt, setTilt] = useState({ rx: 3, ry: -5 });

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;

    const { gsap } = ensureGsapRegistered();
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".philosophy-reveal",
        { opacity: 0, y: 24 },
        {
          opacity: 1,
          y: 0,
          duration: 0.85,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rx: Number((-ny * 12).toFixed(2)),
      ry: Number((nx * 14).toFixed(2)),
    });
  };

  const handlePointerLeave = () => {
    setTilt({ rx: 3, ry: -5 });
  };

  const currentPillar = PILLARS[activePillar];

  return (
    <section
      id="philosophy"
      ref={sectionRef}
      className="relative overflow-hidden bg-ruhe-midnight py-16 text-ruhe-ivory lg:py-24"
    >
      <div className="mx-auto max-w-editorial px-5 md:px-10 lg:px-20">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Left Compact Editorial Column */}
          <div className="philosophy-reveal lg:col-span-6">
            <div className="max-w-lg">
              <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-ruhe-bronze md:text-xs">
                {content.eyebrow}
              </p>
              <h2 className="mt-3 font-display text-[32px] font-normal leading-[1.12] tracking-[-0.01em] text-white md:text-[42px] lg:text-[48px]">
                {content.headline}
              </h2>
              <p className="mt-4 text-[15px] leading-[1.65] text-ruhe-sand/80 md:text-base">
                {content.description}
              </p>

              {/* Interactive Company Value Pillars */}
              <div className="mt-6 flex flex-wrap gap-2.5">
                {PILLARS.map((pillar, idx) => {
                  const isActive = idx === activePillar;
                  return (
                    <button
                      key={pillar.code}
                      type="button"
                      onClick={() => setActivePillar(idx)}
                      className={`inline-flex items-center gap-2 rounded-[20px] border px-3.5 py-2 text-xs transition-all duration-300 ${
                        isActive
                          ? "border-ruhe-bronze bg-ruhe-bronze/20 text-white shadow-[0_6px_20px_rgba(177,139,100,0.2)]"
                          : "border-white/15 bg-white/[0.03] text-ruhe-sand/80 hover:border-white/30 hover:text-white"
                      }`}
                    >
                      <span className="font-mono text-[10px] text-ruhe-bronze">
                        {pillar.code}
                      </span>
                      <span className="font-medium tracking-wide">
                        {pillar.label}
                      </span>
                    </button>
                  );
                })}
              </div>

              <a
                href="#our-story"
                className="mt-7 inline-flex h-11 items-center rounded-[20px] border border-white/25 px-6 text-[11px] font-semibold uppercase tracking-[0.18em] text-ruhe-ivory transition hover:border-ruhe-bronze hover:bg-ruhe-bronze hover:text-white"
              >
                {content.ctaLabel}
              </a>
            </div>
          </div>

          {/* Right Elegant 3D Interactive Philosophy Stage */}
          <div className="philosophy-reveal lg:col-span-6">
            <div
              onPointerMove={handlePointerMove}
              onPointerLeave={handlePointerLeave}
              className="relative mx-auto w-full max-w-[520px] py-4"
              style={{ perspective: "1200px" }}
            >
              <div
                className="relative transition-transform duration-300 ease-out"
                style={{
                  transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
                  transformStyle: "preserve-3d",
                }}
              >
                {/* Back 3D Depth Frame */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-3 rounded-[10%] border border-ruhe-bronze/30 bg-gradient-to-br from-ruhe-bronze/10 via-transparent to-ruhe-midnight-slate/40"
                  style={{ transform: "translateZ(-26px)" }}
                />

                {/* Main 3D Surface Image Card */}
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[10%] border border-white/15 bg-ruhe-midnight-surface shadow-[0_28px_70px_rgba(0,0,0,0.65)]">
                  <img
                    src={content.image}
                    alt={content.imageAlt}
                    loading="lazy"
                    className="h-full w-full rounded-[10%] object-cover"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ruhe-midnight/90 via-ruhe-midnight/20 to-transparent"
                  />

                  {/* Top Corner Badge */}
                  <div className="absolute left-5 top-5 rounded-[10%] border border-white/20 bg-black/45 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.2em] text-ruhe-sand backdrop-blur-md">
                    RUHE · 3D ESSENCE
                  </div>
                </div>

                {/* Floating Foreground 3D Glass Plaque */}
                <div
                  className="relative mx-4 -mt-12 rounded-[10%] border border-ruhe-bronze/40 bg-ruhe-midnight-surface/90 p-5 shadow-[0_18px_45px_rgba(0,0,0,0.75)] backdrop-blur-md sm:mx-6"
                  style={{ transform: "translateZ(36px)" }}
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-[10px] font-semibold uppercase tracking-[0.24em] text-ruhe-bronze">
                      {currentPillar.code} · {currentPillar.label}
                    </span>
                    <span className="h-px flex-1 bg-white/10" />
                    <span className="text-[10px] uppercase tracking-[0.18em] text-ruhe-sand/60">
                      Company Core
                    </span>
                  </div>
                  <p className="mt-2 font-display text-lg leading-snug text-white sm:text-xl">
                    {currentPillar.caption}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
