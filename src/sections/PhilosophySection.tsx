"use client";

import { useEffect, useRef } from "react";
import { ensureGsapRegistered } from "@/animations/gsap-presets";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import type { PhilosophyContent } from "@/types/ruheseele";

interface PhilosophySectionProps {
  content: PhilosophyContent;
}

export default function PhilosophySection({ content }: PhilosophySectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;

    const { gsap } = ensureGsapRegistered();
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".philosophy-text",
        { opacity: 0, y: 28 },
        {
          opacity: 1,
          y: 0,
          duration: 0.9,
          ease: "power2.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 78%",
            once: true,
          },
        }
      );

      gsap.fromTo(
        ".philosophy-image",
        { clipPath: "inset(8% 0% 8% 0%)", scale: 1.05, opacity: 0.7 },
        {
          clipPath: "inset(0% 0% 0% 0%)",
          scale: 1,
          opacity: 1,
          duration: 1.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 75%",
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      id="philosophy"
      ref={sectionRef}
      className="bg-ruhe-midnight py-[88px] text-ruhe-ivory lg:py-[140px]"
    >
      <div className="mx-auto max-w-editorial px-5 md:px-10 lg:px-20">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Editorial Column (~460px text width) */}
          <div className="philosophy-text lg:col-span-6">
            <div className="max-w-[460px]">
              <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-ruhe-bronze md:text-xs">
                {content.eyebrow}
              </p>
              <h2 className="mt-5 font-display text-[36px] font-normal leading-[1.12] tracking-[-0.01em] text-white md:text-[48px] lg:text-[56px]">
                {content.headline}
              </h2>
              <p className="mt-7 text-[15px] leading-[1.75] text-ruhe-sand/80 md:text-[17px]">
                {content.description}
              </p>
              <a
                href="#our-story"
                className="mt-10 inline-flex h-12 items-center rounded-[10%] border border-white/25 px-6 text-[12px] font-semibold uppercase tracking-[0.18em] text-ruhe-ivory transition hover:border-ruhe-bronze hover:bg-ruhe-bronze hover:text-white"
              >
                {content.ctaLabel}
              </a>
            </div>
          </div>

          {/* Right 4:5 Portrait Photograph */}
          <div className="lg:col-span-6">
            <div className="philosophy-image aspect-[4/5] w-full overflow-hidden rounded-[10%] border border-white/10 bg-ruhe-midnight-surface">
              <img
                src={content.image}
                alt={content.imageAlt}
                loading="lazy"
                className="h-full w-full rounded-[10%] object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

