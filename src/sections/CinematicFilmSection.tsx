"use client";

import { useState, useRef, useCallback } from "react";
import { ChevronLeft, ChevronRight, Play } from "lucide-react";
import type { FilmContent } from "@/types/ruheseele";

interface CinematicFilmSectionProps {
  content: FilmContent;
  onWatchFilm: () => void;
}

export default function CinematicFilmSection({
  content,
  onWatchFilm,
}: CinematicFilmSectionProps) {
  const [active, setActive] = useState(0);
  const dragStartX = useRef<number | null>(null);
  const isDragging = useRef(false);
  const scenes = content.scenes;
  const total = scenes.length;

  const prev = useCallback(() => setActive((i) => (i - 1 + total) % total), [total]);
  const next = useCallback(() => setActive((i) => (i + 1) % total), [total]);

  // ── Unified pointer events (mouse drag + stylus + touch via Pointer Events API) ──
  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    // capture pointer so pointermove/up fire even when cursor leaves element
    (e.currentTarget as HTMLDivElement).setPointerCapture(e.pointerId);
    dragStartX.current = e.clientX;
    isDragging.current = false;
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (dragStartX.current === null) return;
    if (Math.abs(e.clientX - dragStartX.current) > 6) isDragging.current = true;
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (dragStartX.current === null) return;
    const diff = e.clientX - dragStartX.current;
    dragStartX.current = null;
    if (!isDragging.current) return; // was a tap, not drag
    if (diff > 30) prev();
    else if (diff < -30) next();
  };

  const handlePointerCancel = () => {
    dragStartX.current = null;
    isDragging.current = false;
  };

  // Compute shortest circular offset from active index
  const getOffset = (idx: number) => {
    let diff = idx - active;
    if (diff > total / 2) diff -= total;
    if (diff < -total / 2) diff += total;
    return diff;
  };

  return (
    <section
      id="film"
      className="relative overflow-hidden bg-ruhe-midnight-surface py-[88px] text-ruhe-ivory lg:py-[130px]"
    >
      {/* Subtle midnight radial ambient */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          background:
            "radial-gradient(ellipse 65% 50% at 50% 45%, rgba(177, 139, 100, 0.14) 0%, transparent 72%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-editorial px-5 md:px-10 lg:px-20">
        {/* Header Row */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-ruhe-bronze md:text-xs">
              {content.eyebrow} · MOMENT ALBUM
            </p>
            <h2 className="mt-3 max-w-2xl font-display text-[34px] font-normal leading-[1.1] text-white md:text-[50px] lg:text-[58px]">
              {content.title}
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={prev}
              aria-label="Previous moment photo"
              className="inline-flex h-11 w-11 items-center justify-center rounded-[10%] border border-white/20 bg-white/5 text-white transition hover:border-ruhe-bronze hover:bg-ruhe-bronze/20"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Next moment photo"
              className="inline-flex h-11 w-11 items-center justify-center rounded-[10%] border border-white/20 bg-white/5 text-white transition hover:border-ruhe-bronze hover:bg-ruhe-bronze/20"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={onWatchFilm}
              className="ml-2 inline-flex h-11 items-center gap-2.5 rounded-[10%] bg-ruhe-ivory px-5 text-[11px] font-semibold uppercase tracking-[0.18em] text-ruhe-midnight transition hover:bg-ruhe-bronze hover:text-white"
            >
              <Play className="h-3.5 w-3.5 fill-current" />
              <span>{content.ctaLabel}</span>
            </button>
          </div>
        </div>

        {/* 3D Photo Album Stage — pointer capture drag & touch swipe */}
        <div
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerCancel}
          className="relative mt-12 h-[340px] w-full touch-none select-none cursor-grab active:cursor-grabbing sm:h-[420px] lg:h-[480px]"
          style={{ perspective: "1400px" }}
        >
          <div
            className="relative flex h-full w-full items-center justify-center"
            style={{ transformStyle: "preserve-3d" }}
          >
            {scenes.map((scene, idx) => {
              const offset = getOffset(idx);
              const abs = Math.abs(offset);
              const isCenter = offset === 0;
              const translateX = offset * 52;
              const translateZ = -abs * 150;
              const rotateY = offset * -24;
              const scale = isCenter ? 1 : Math.max(0.72, 1 - abs * 0.14);
              const opacity =
                abs > 2 ? 0 : isCenter ? 1 : Math.max(0.38, 1 - abs * 0.32);

              return (
                <div
                  key={scene.image + idx}
                  onClick={() => {
                    if (!isDragging.current) setActive(idx);
                  }}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") setActive(idx);
                  }}
                  aria-label={`Moment ${idx + 1}: ${scene.caption}`}
                  className="absolute w-[78%] max-w-[620px] transition-all duration-700 ease-out sm:w-[64%] lg:w-[54%]"
                  style={{
                    transform: `translate3d(${translateX}%, 0, ${translateZ}px) rotateY(${rotateY}deg) scale(${scale})`,
                    opacity,
                    zIndex: 20 - abs,
                  }}
                >
                  <div
                    className={`relative aspect-[16/10] w-full overflow-hidden rounded-[10%] border transition-all duration-500 ${
                      isCenter
                        ? "border-ruhe-bronze/60 shadow-[0_28px_70px_rgba(0,0,0,0.75)]"
                        : "border-white/10 shadow-[0_18px_40px_rgba(0,0,0,0.55)]"
                    }`}
                  >
                    <img
                      src={scene.image}
                      alt={scene.caption}
                      loading="lazy"
                      draggable={false}
                      className="h-full w-full rounded-[10%] object-cover"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ruhe-midnight/85 via-transparent to-transparent"
                    />
                    <span className="absolute left-5 top-4 rounded-[10%] border border-white/20 bg-black/40 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.2em] text-ruhe-sand backdrop-blur-sm">
                      Moment {String(idx + 1).padStart(2, "0")}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Active Moment Caption & Album Indicator */}
        <div className="mt-6 flex flex-col items-center gap-4 text-center">
          <p className="max-w-xl font-display text-xl italic text-ruhe-ivory/90 md:text-2xl">
            {scenes[active]?.caption}
          </p>
          <div className="flex items-center gap-2.5">
            {scenes.map((_, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setActive(idx)}
                aria-label={`Go to moment ${idx + 1}`}
                className={`h-1.5 rounded-[10%] transition-all duration-300 ${
                  idx === active
                    ? "w-8 bg-ruhe-bronze"
                    : "w-2 bg-white/25 hover:bg-white/50"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
