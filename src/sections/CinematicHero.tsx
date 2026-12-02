"use client";

import { useEffect, useRef } from "react";
import { ArrowDown } from "lucide-react";
import { ensureGsapRegistered } from "@/animations/gsap-presets";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import type { HeroContent } from "@/types/ruheseele";

interface CinematicHeroProps {
  content: HeroContent;
}

export default function CinematicHero({ content }: CinematicHeroProps) {
  const rootRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion || !rootRef.current) return;

    const { gsap } = ensureGsapRegistered();
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.fromTo(
        ".hero-eyebrow",
        { opacity: 0, y: 14 },
        { opacity: 1, y: 0, duration: 0.8 },
        0.15
      )
        .fromTo(
          ".hero-headline",
          { clipPath: "inset(0 0 100% 0)", opacity: 0, y: 24 },
          { clipPath: "inset(0 0 0% 0)", opacity: 1, y: 0, duration: 1.2 },
          0.35
        )
        .fromTo(
          ".hero-desc",
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.8 },
          0.85
        )
        .fromTo(
          ".hero-cta",
          { opacity: 0, y: 14 },
          { opacity: 1, y: 0, duration: 0.6 },
          1.15
        );
    }, rootRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      id="hero"
      ref={rootRef}
      className="relative flex h-[100svh] min-h-[580px] w-full flex-col justify-between overflow-hidden bg-ruhe-midnight text-white"
    >
      {/* Full-bleed Atmospheric Backdrop */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-cover bg-center bg-no-repeat lg:bg-fixed"
        style={{ backgroundImage: `url('${content.backdropImage}')` }}
      />

      {/* Midnight Editorial Scrim */}
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(105deg, rgba(5, 7, 15, 0.88) 0%, rgba(8, 12, 24, 0.65) 52%, rgba(5, 7, 15, 0.5) 100%)",
        }}
      />

      {/* Top Spacer for Fixed Header */}
      <div className="h-20 shrink-0" />

      {/* Compact Content Container */}
      <div className="relative z-10 mx-auto w-full max-w-editorial px-5 md:px-10 lg:px-20">
        <div className="max-w-[640px] lg:max-w-[740px]">
          <p className="hero-eyebrow text-[11px] font-medium uppercase tracking-[0.26em] text-ruhe-sand md:text-xs">
            {content.eyebrow}
          </p>

          <h2 className="hero-headline mt-3 font-display text-[34px] font-normal leading-[1.06] tracking-[-0.015em] text-white sm:text-[42px] md:text-[50px] lg:text-[58px]">
            <span className="block">{content.headlineLine1}</span>
            <span className="block italic text-ruhe-ivory/95">
              {content.headlineLine2}
            </span>
          </h2>

          <p className="hero-desc mt-4 max-w-[500px] text-[14px] leading-[1.65] text-ruhe-ivory/85 md:text-[16px]">
            {content.description}
          </p>

          <div className="hero-cta mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
            <a
              href="#experiences"
              className="inline-flex h-11 items-center justify-center rounded-[20px] bg-ruhe-ivory px-7 text-[12px] font-semibold uppercase tracking-[0.18em] text-ruhe-midnight transition duration-300 hover:bg-ruhe-bronze hover:text-white lg:h-12"
            >
              {content.primaryCta}
            </a>
            <a
              href="#services"
              className="inline-flex h-11 items-center justify-center rounded-[20px] border border-white/45 px-7 text-[12px] font-medium uppercase tracking-[0.18em] text-white transition duration-300 hover:border-white hover:bg-white/10 lg:h-12"
            >
              {content.secondaryCta}
            </a>
          </div>

          {/* Social & trust links below CTAs */}
          <div className="mt-6 flex flex-wrap items-center gap-5">
            <a
              href="https://www.instagram.com/ruhe.officials/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram @ruhe.officials"
              className="flex items-center gap-2 text-[11px] uppercase tracking-[0.18em] text-ruhe-sand/75 transition hover:text-ruhe-sand"
            >
              {/* Instagram icon */}
              <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
              </svg>
              <span>@ruhe.officials</span>
            </a>
            <span className="h-3 w-px bg-white/20" aria-hidden="true" />
            <a
              href="#services"
              className="flex items-center gap-2 text-[11px] uppercase tracking-[0.18em] text-ruhe-sand/75 transition hover:text-ruhe-sand"
            >
              {/* Ticket icon */}
              <svg viewBox="0 0 24 24" className="h-4 w-4 fill-none stroke-current stroke-[1.5]" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 5v2m0 4v2m0 4v2M5 5a2 2 0 00-2 2v3a2 2 0 110 4v3a2 2 0 002 2h14a2 2 0 002-2v-3a2 2 0 110-4V7a2 2 0 00-2-2H5z" />
              </svg>
              <span>Book Journey</span>
            </a>
            <span className="h-3 w-px bg-white/20" aria-hidden="true" />
            <a
              href="#our-story"
              className="flex items-center gap-2 text-[11px] uppercase tracking-[0.18em] text-ruhe-sand/75 transition hover:text-ruhe-sand"
            >
              {/* Compass icon */}
              <svg viewBox="0 0 24 24" className="h-4 w-4 fill-none stroke-current stroke-[1.5]" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 2a10 10 0 110 20A10 10 0 0112 2zm0 0v2m0 16v2M2 12h2m16 0h2" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M14.5 9.5l-5 2-2 5 5-2 2-5z" />
              </svg>
              <span>Our Story</span>
            </a>
          </div>
        </div>
      </div>

      {/* Scroll Indicator at Bottom-Center — Always Visible inside 100svh */}
      <div className="relative z-10 flex justify-center pb-5 pt-2 md:pb-7">
        <a
          href="#philosophy"
          aria-label="Scroll to Philosophy"
          className="flex flex-col items-center gap-1.5 text-[11px] uppercase tracking-[0.22em] text-ruhe-sand/85 transition hover:text-white"
        >
          <span>Scroll</span>
          <ArrowDown className="h-4 w-4 animate-bounce" />
        </a>
      </div>
    </section>
  );
}

