"use client";

import { useRef, useEffect } from "react";
import Image from "next/image";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { ensureGsapRegistered } from "@/animations/gsap-presets";
import type { StandardItem } from "@/types/ruheseele";

interface StandardSectionProps {
  headline: string;
  standards: StandardItem[];
}

export default function StandardSection({ headline, standards }: StandardSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (prefersReduced || !sectionRef.current) return;

    const { gsap } = ensureGsapRegistered();
    const ctx = gsap.context(() => {
      const rows = sectionRef.current!.querySelectorAll(".standard-row");
      rows.forEach((row) => {
        const imgEl = row.querySelector(".standard-img-wrap");
        const textEl = row.querySelector(".standard-text");

        gsap.fromTo(
          imgEl,
          { opacity: 0, y: 48 },
          {
            opacity: 1,
            y: 0,
            duration: 0.85,
            ease: "power3.out",
            scrollTrigger: {
              trigger: row,
              start: "top 82%",
              end: "bottom 20%",
              toggleActions: "play none none reverse",
            },
          }
        );

        gsap.fromTo(
          textEl,
          { opacity: 0, y: 48 },
          {
            opacity: 1,
            y: 0,
            duration: 0.85,
            ease: "power3.out",
            delay: 0.12,
            scrollTrigger: {
              trigger: row,
              start: "top 82%",
              end: "bottom 20%",
              toggleActions: "play none none reverse",
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [prefersReduced]);

  return (
    <section
      ref={sectionRef}
      id="standards"
      className="bg-ruhe-midnight py-24 text-ruhe-ivory md:py-36"
    >
      <div className="max-w-[1440px] mx-auto px-5 md:px-10 lg:px-20">
        {/* Section header */}
        <div className="mb-20 md:mb-28">
          <p className="font-sans text-xs tracking-[0.25em] uppercase text-ruhe-bronze mb-4">
            THE STANDARD
          </p>
          <h2 className="font-display text-4xl md:text-6xl lg:text-7xl text-white leading-[1.05] max-w-xl">
            {headline}
          </h2>
        </div>

        {/* Standards alternating layout */}
        <div className="space-y-20 md:space-y-28">
          {standards.map((s, i) => (
            <div
              key={s.number}
              className={`standard-row flex flex-col md:flex-row gap-10 md:gap-16 items-center ${
                i % 2 === 1 ? "md:flex-row-reverse" : ""
              }`}
            >
              {/* Image */}
              <div className="standard-img-wrap w-full md:w-1/2 aspect-[4/3] relative overflow-hidden rounded-[10%] border border-white/10">
                <Image
                  src={s.image}
                  alt={s.imageAlt}
                  fill
                  className="rounded-[10%] object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
                {/* Number overlay */}
                <span className="absolute top-4 left-4 font-display text-6xl text-white/25 select-none leading-none">
                  {s.number}
                </span>
              </div>

              {/* Text */}
              <div className="standard-text w-full md:w-1/2 space-y-5">
                <div className="flex items-start gap-4">
                  <span className="font-sans text-xs tracking-[0.2em] text-ruhe-bronze pt-1">
                    {s.number}
                  </span>
                  <h3 className="font-display text-3xl md:text-4xl lg:text-5xl text-white leading-[1.1]">
                    {s.title}
                  </h3>
                </div>
                <p className="font-sans text-base md:text-lg text-ruhe-sand/80 leading-relaxed max-w-md">
                  {s.description}
                </p>
                {/* Decorative rule */}
                <div className="w-12 h-px bg-ruhe-bronze" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
