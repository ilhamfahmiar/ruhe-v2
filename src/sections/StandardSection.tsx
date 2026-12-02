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
      const cards = sectionRef.current!.querySelectorAll(".standard-card");
      cards.forEach((card, idx) => {
        gsap.fromTo(
          card,
          { opacity: 0, y: 40 },
          {
            opacity: 1,
            y: 0,
            duration: 0.75,
            delay: (idx % 2) * 0.1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: card,
              start: "top 86%",
              end: "bottom 15%",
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
      className="bg-ruhe-midnight py-16 text-ruhe-ivory md:py-24"
    >
      <div className="mx-auto max-w-[1440px] px-5 md:px-10 lg:px-20">
        {/* Compact Section Header */}
        <div className="mb-10 flex flex-col justify-between gap-4 md:mb-12 md:flex-row md:items-end">
          <div>
            <p className="mb-2 font-sans text-xs uppercase tracking-[0.25em] text-ruhe-bronze">
              THE STANDARD
            </p>
            <h2 className="font-display text-3xl leading-[1.08] text-white md:text-5xl">
              {headline}
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-ruhe-sand/75">
            Four pillars that define every RUHE journey—from route curation to personal hospitality.
          </p>
        </div>

        {/* Compact 2x2 Luxury Editorial Grid */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {standards.map((s) => (
            <article
              key={s.number}
              className="standard-card group overflow-hidden rounded-[10%] border border-white/10 bg-ruhe-midnight-surface/55 transition-colors duration-300 hover:border-ruhe-bronze/40"
            >
              <div className="relative aspect-[16/9] w-full overflow-hidden">
                <Image
                  src={s.image}
                  alt={s.imageAlt}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ruhe-midnight via-ruhe-midnight/30 to-transparent" />
                <span className="absolute left-5 top-4 rounded-[10%] border border-white/20 bg-black/40 px-3 py-1 font-mono text-[11px] tracking-[0.2em] text-ruhe-bronze backdrop-blur-sm">
                  {s.number}
                </span>
              </div>

              <div className="p-6 md:p-7">
                <h3 className="font-display text-2xl leading-tight text-white md:text-3xl">
                  {s.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-ruhe-sand/80 md:text-[15px]">
                  {s.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
