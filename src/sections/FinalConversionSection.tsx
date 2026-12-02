"use client";

import { useRef, useEffect } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { ensureGsapRegistered } from "@/animations/gsap-presets";
import type { HomepageContent } from "@/types/ruheseele";

interface FinalConversionSectionProps {
  content: HomepageContent["finalConversion"];
  onOpenConsultation: () => void;
}

export default function FinalConversionSection({
  content,
  onOpenConsultation,
}: FinalConversionSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (prefersReduced || !innerRef.current) return;

    const { gsap } = ensureGsapRegistered();
    const ctx = gsap.context(() => {
      const els = innerRef.current!.querySelectorAll(".cta-reveal");
      gsap.fromTo(
        els,
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          stagger: 0.15,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 75%",
            toggleActions: "play none none none",
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [prefersReduced]);

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="bg-ruhe-midnight-surface py-16 md:py-24 relative overflow-hidden"
      aria-labelledby="final-cta-heading"
    >
      {/* Background texture — subtle radial highlight */}
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-20 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 60% 60% at 50% 50%, #B18B6440 0%, transparent 70%)",
        }}
      />

      {/* Decorative corner lines */}
      <span
        aria-hidden="true"
        className="absolute top-10 left-10 block w-20 h-px bg-ruhe-bronze/30"
      />
      <span
        aria-hidden="true"
        className="absolute top-10 left-10 block w-px h-20 bg-ruhe-bronze/30"
      />
      <span
        aria-hidden="true"
        className="absolute bottom-10 right-10 block w-20 h-px bg-ruhe-bronze/30"
      />
      <span
        aria-hidden="true"
        className="absolute bottom-10 right-10 block w-px h-20 bg-ruhe-bronze/30"
      />

      <div className="max-w-[1440px] mx-auto px-5 md:px-10 lg:px-20 relative z-10">
        <div ref={innerRef} className="max-w-3xl mx-auto text-center space-y-10">
          {/* Eyebrow */}
          <p className="cta-reveal font-sans text-xs tracking-[0.3em] uppercase text-ruhe-bronze">
            BEGIN YOUR JOURNEY
          </p>

          {/* Headline */}
          <h2
            id="final-cta-heading"
            className="cta-reveal font-display text-4xl md:text-6xl lg:text-7xl text-ruhe-ivory leading-[1.05]"
          >
            {content.headline}
          </h2>

          {/* Description */}
          <p className="cta-reveal font-sans text-base md:text-lg text-ruhe-sand/70 leading-relaxed max-w-xl mx-auto">
            {content.description}
          </p>

          {/* CTAs */}
          <div className="cta-reveal flex flex-col sm:flex-row gap-4 justify-center pt-4">
            {/* Primary */}
            <button
              onClick={onOpenConsultation}
              className="inline-flex items-center justify-center gap-3 rounded-[20px] px-10 py-4 bg-ruhe-bronze text-white font-sans text-xs tracking-[0.25em] uppercase hover:bg-ruhe-bronze/90 active:scale-[0.98] transition-all duration-200"
              aria-label="Open consultation form"
            >
              {content.primaryCta}
              <svg
                width="16"
                height="8"
                viewBox="0 0 16 8"
                fill="none"
                aria-hidden="true"
              >
                <path d="M12 1l3 3-3 3M15 4H1" stroke="currentColor" strokeWidth="1.2" />
              </svg>
            </button>

            {/* Secondary */}
            <a
              href="#contact"
              className="inline-flex items-center justify-center rounded-[20px] px-10 py-4 border border-ruhe-sand/30 text-ruhe-sand font-sans text-xs tracking-[0.25em] uppercase hover:border-ruhe-sand hover:text-ruhe-ivory transition-colors duration-200"
            >
              {content.secondaryCta}
            </a>
          </div>

          {/* Fine print */}
          <p className="cta-reveal font-sans text-xs text-ruhe-muted/50 pt-4">
            No commitment required · Respond within 24 hours
          </p>
        </div>
      </div>
    </section>
  );
}

