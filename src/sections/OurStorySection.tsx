"use client";

import { useRef, useEffect } from "react";
import Image from "next/image";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { ensureGsapRegistered } from "@/animations/gsap-presets";
import type { HomepageContent } from "@/types/ruheseele";

interface OurStorySectionProps {
  content: HomepageContent["ourStory"];
}

export default function OurStorySection({ content }: OurStorySectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLDivElement>(null);
  const teamRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (prefersReduced || !sectionRef.current) return;

    const { gsap } = ensureGsapRegistered();
    const ctx = gsap.context(() => {
      gsap.fromTo(
        textRef.current,
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 75%",
            toggleActions: "play none none none",
          },
        }
      );

      gsap.fromTo(
        imgRef.current,
        { opacity: 0, scale: 1.04 },
        {
          opacity: 1,
          scale: 1,
          duration: 1.2,
          ease: "power3.out",
          delay: 0.2,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 75%",
            toggleActions: "play none none none",
          },
        }
      );

      const teamCards = teamRef.current?.querySelectorAll(".team-card");
      if (teamCards && teamCards.length) {
        gsap.fromTo(
          teamCards,
          { opacity: 0, y: 32 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            stagger: 0.15,
            ease: "power3.out",
            scrollTrigger: {
              trigger: teamRef.current,
              start: "top 85%",
              toggleActions: "play none none none",
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [prefersReduced]);

  return (
    <section
      ref={sectionRef}
      id="our-story"
      className="overflow-hidden bg-ruhe-midnight py-24 text-ruhe-ivory md:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 md:px-10 lg:px-20">
        {/* Main 2-col editorial */}
        <div className="mb-20 grid grid-cols-1 items-center gap-12 md:mb-24 md:grid-cols-2 md:gap-20">
          {/* Text side */}
          <div ref={textRef} className="space-y-6">
            <p className="font-sans text-xs uppercase tracking-[0.25em] text-ruhe-bronze">
              {content.eyebrow}
            </p>
            <h2 className="font-display text-4xl leading-[1.05] text-white md:text-6xl lg:text-7xl">
              {content.headline}
            </h2>
            <p className="max-w-md font-sans text-base leading-relaxed text-ruhe-sand/80 md:text-lg">
              {content.description}
            </p>

            {/* RUHE Signature */}
            <div className="pt-2">
              <img
                src={content.signatureImage}
                alt="RUHE Signature"
                className="h-12 w-auto rounded-[10%] object-contain opacity-95 sm:h-14"
              />
            </div>

            <div className="pt-2">
              <a
                href="#contact"
                className="inline-flex h-12 items-center gap-3 rounded-[10%] border border-white/25 px-6 font-sans text-xs uppercase tracking-[0.25em] text-ruhe-ivory transition-colors duration-300 hover:border-ruhe-bronze hover:bg-ruhe-bronze hover:text-white"
              >
                {content.ctaLabel}
                <svg
                  width="16"
                  height="8"
                  viewBox="0 0 16 8"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M12 1l3 3-3 3M15 4H1"
                    stroke="currentColor"
                    strokeWidth="1.2"
                  />
                </svg>
              </a>
            </div>
          </div>

          {/* Image side */}
          <div
            ref={imgRef}
            className="relative aspect-[4/3] overflow-hidden rounded-[10%] border border-white/10"
          >
            <Image
              src={content.image}
              alt="Ruhe story — atmospheric journey"
              fill
              className="rounded-[10%] object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
            <div className="absolute inset-0 bg-ruhe-midnight/20" />
          </div>
        </div>

        {/* 3 Core Values: Creativity, Innovation, Unique + Summary Quote */}
        <div className="mb-20 rounded-[10%] border border-white/10 bg-ruhe-midnight-surface/65 p-8 md:p-12">
          <div className="mb-10 flex flex-col justify-between gap-4 border-b border-white/10 pb-8 md:flex-row md:items-end">
            <div>
              <p className="font-sans text-[11px] uppercase tracking-[0.25em] text-ruhe-bronze">
                CORE IDENTITY
              </p>
              <h3 className="mt-2 font-display text-3xl text-white md:text-4xl">
                Three Pillars of RUHE
              </h3>
            </div>
            <p className="max-w-lg font-display text-xl italic text-ruhe-sand md:text-2xl">
              &ldquo;{content.valuesQuote}&rdquo;
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {content.coreValues.map((val) => (
              <div
                key={val.number}
                className="space-y-3 rounded-[10%] border border-white/10 bg-ruhe-midnight/50 p-6"
              >
                <span className="font-sans text-xs tracking-[0.22em] text-ruhe-bronze">
                  {val.number}
                </span>
                <h4 className="font-display text-2xl text-white md:text-3xl">
                  {val.title}
                </h4>
                <p className="text-sm leading-relaxed text-ruhe-sand/80">
                  {val.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Team grid */}
        {content.team && content.team.length > 0 && (
          <div ref={teamRef}>
            <div className="mb-14 flex items-center gap-6">
              <div className="h-px flex-1 bg-ruhe-sand/20" />
              <p className="whitespace-nowrap font-sans text-xs uppercase tracking-[0.3em] text-ruhe-sand/70">
                THE TEAM
              </p>
              <div className="h-px flex-1 bg-ruhe-sand/20" />
            </div>

            <div className="grid grid-cols-1 gap-10 sm:grid-cols-3">
              {content.team.map((member) => (
                <div
                  key={member.name}
                  className="team-card group space-y-5 text-center"
                >
                  <div className="relative mx-auto h-28 w-28 overflow-hidden rounded-[10%] border-2 border-ruhe-sand/30 transition-colors duration-300 group-hover:border-ruhe-bronze">
                    <Image
                      src={member.image}
                      alt={member.name}
                      fill
                      className="rounded-[10%] object-cover"
                      sizes="112px"
                    />
                  </div>
                  <div>
                    <p className="font-display text-xl text-white">
                      {member.name}
                    </p>
                    <p className="mt-1 font-sans text-xs uppercase tracking-[0.15em] text-ruhe-sand/70">
                      {member.role}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Vision / Mission / What We Do / What We Work — elegant icon cards, below Team */}
        <div className="mt-24 grid grid-cols-1 gap-6 md:grid-cols-2">
          {/* Vision card */}
          <div className="group relative overflow-hidden rounded-[10%] border border-ruhe-bronze/30 bg-gradient-to-br from-ruhe-midnight-surface/80 to-ruhe-midnight/60 p-8 shadow-[0_12px_40px_rgba(0,0,0,0.5)] transition-all duration-500 hover:border-ruhe-bronze/60 md:p-10">
            <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-[10%] border border-ruhe-bronze/40 bg-ruhe-bronze/15">
              <svg viewBox="0 0 24 24" className="h-6 w-6 fill-none stroke-ruhe-bronze stroke-[1.5]">
                <path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            </div>
            <p className="mb-2 font-sans text-[11px] uppercase tracking-[0.28em] text-ruhe-bronze">VISION</p>
            <p className="font-display text-xl leading-snug text-white md:text-2xl">{content.vision}</p>
            <div className="mt-6 h-px w-12 bg-ruhe-bronze/60" />
          </div>

          {/* Mission card */}
          <div className="group relative overflow-hidden rounded-[10%] border border-ruhe-sand/20 bg-gradient-to-br from-ruhe-midnight-surface/70 to-ruhe-midnight/55 p-8 shadow-[0_12px_40px_rgba(0,0,0,0.5)] transition-all duration-500 hover:border-ruhe-sand/40 md:p-10">
            <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-[10%] border border-ruhe-sand/30 bg-ruhe-sand/10">
              <svg viewBox="0 0 24 24" className="h-6 w-6 fill-none stroke-ruhe-sand stroke-[1.5]">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
              </svg>
            </div>
            <p className="mb-2 font-sans text-[11px] uppercase tracking-[0.28em] text-ruhe-sand">MISSION</p>
            <p className="font-display text-xl leading-snug text-white md:text-2xl">{content.mission}</p>
            <div className="mt-6 h-px w-12 bg-ruhe-sand/40" />
          </div>

          {/* What We Do card */}
          <div className="group relative overflow-hidden rounded-[10%] border border-white/10 bg-ruhe-midnight/50 p-8 shadow-[0_8px_28px_rgba(0,0,0,0.4)] transition-all duration-500 hover:border-white/25 md:p-10">
            <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-[10%] border border-white/15 bg-white/5">
              <svg viewBox="0 0 24 24" className="h-6 w-6 fill-none stroke-ruhe-ivory/70 stroke-[1.5]">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 6.75V15m6-6v8.25m.503 3.498l4.875-2.437c.381-.19.622-.58.622-1.006V4.82c0-.836-.88-1.38-1.628-1.006l-3.869 1.934c-.317.159-.69.159-1.006 0L9.503 3.252a1.125 1.125 0 00-1.006 0L3.622 5.689C3.24 5.88 3 6.27 3 6.695V19.18c0 .836.88 1.38 1.628 1.006l3.869-1.934c.317-.159.69-.159 1.006 0l4.994 2.497c.317.158.69.158 1.006 0z" />
              </svg>
            </div>
            <p className="mb-2 font-sans text-[11px] uppercase tracking-[0.28em] text-ruhe-ivory/50">WHAT WE DO</p>
            <p className="text-[15px] leading-relaxed text-ruhe-sand/85">{content.whatWeDo}</p>
            <div className="mt-6 h-px w-12 bg-white/15" />
          </div>

          {/* What We Work card */}
          <div className="group relative overflow-hidden rounded-[10%] border border-white/10 bg-ruhe-midnight/50 p-8 shadow-[0_8px_28px_rgba(0,0,0,0.4)] transition-all duration-500 hover:border-white/25 md:p-10">
            <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-[10%] border border-white/15 bg-white/5">
              <svg viewBox="0 0 24 24" className="h-6 w-6 fill-none stroke-ruhe-ivory/70 stroke-[1.5]">
                <path strokeLinecap="round" strokeLinejoin="round" d="M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.563.563 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z" />
              </svg>
            </div>
            <p className="mb-2 font-sans text-[11px] uppercase tracking-[0.28em] text-ruhe-ivory/50">WHAT WE WORK</p>
            <p className="text-[15px] leading-relaxed text-ruhe-sand/85">{content.whatWeWork}</p>
            <div className="mt-6 h-px w-12 bg-white/15" />
          </div>
        </div>
      </div>
    </section>
  );
}
