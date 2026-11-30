"use client";

import { useState } from "react";
import Image from "next/image";
import { Sparkles } from "lucide-react";
import type { CustomerStory } from "@/types/ruheseele";

interface CustomerStoriesSectionProps {
  stories: CustomerStory[];
}

export default function CustomerStoriesSection({
  stories,
}: CustomerStoriesSectionProps) {
  const [active, setActive] = useState(0);

  return (
    <section
      id="stories"
      className="bg-ruhe-midnight-surface py-16 text-ruhe-ivory md:py-24"
      aria-label="Customer Stories"
    >
      <div className="mx-auto max-w-editorial px-5 md:px-10 lg:px-20">
        {/* Compact Header */}
        <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="font-sans text-[11px] uppercase tracking-[0.25em] text-ruhe-bronze">
              GUEST EXPERIENCES
            </p>
            <h2 className="mt-2 font-display text-3xl text-white md:text-5xl">
              Moments shared in their own words.
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-ruhe-sand/75">
            Real impressions from travelers who stepped away from the noise into an unhurried night journey.
          </p>
        </div>

        {/* Compact 3-Card Experience Grid */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {stories.map((story, idx) => {
            const isActive = idx === active;
            return (
              <article
                key={story.id}
                onClick={() => setActive(idx)}
                className={`group cursor-pointer rounded-[10%] border p-6 transition-all duration-300 ${
                  isActive
                    ? "border-ruhe-bronze/70 bg-ruhe-midnight-slate/90 shadow-[0_18px_45px_rgba(0,0,0,0.45)]"
                    : "border-white/10 bg-ruhe-midnight/60 hover:border-white/25 hover:bg-ruhe-midnight-slate/50"
                }`}
              >
                {/* Top: Thumbnail + Experience Tag */}
                <div className="flex items-center gap-4">
                  <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-[10%] border border-white/15">
                    <Image
                      src={story.image}
                      alt={story.imageAlt}
                      fill
                      className="rounded-[10%] object-cover transition-transform duration-500 group-hover:scale-105"
                      sizes="56px"
                    />
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-ruhe-bronze">
                      <Sparkles className="h-3 w-3 shrink-0" />
                      <span className="truncate">{story.journeyLabel}</span>
                    </div>
                    <p className="mt-1 truncate text-xs text-ruhe-sand/75">
                      {story.expectation}
                    </p>
                  </div>
                </div>

                {/* Quote */}
                <blockquote className="mt-5 font-display text-xl italic leading-snug text-ruhe-ivory/95 md:text-[22px]">
                  &ldquo;{story.quote}&rdquo;
                </blockquote>

                {/* Footer Attribution */}
                <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-3.5 text-xs">
                  <span className="font-medium tracking-wide text-white">
                    {story.author}
                  </span>
                  <span className="text-[11px] tracking-[0.2em] text-ruhe-bronze">
                    ★★★★★
                  </span>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
