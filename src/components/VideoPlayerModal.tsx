"use client";

import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Pause, Play, VolumeX, X } from "lucide-react";

interface VideoPlayerModalProps {
  isOpen: boolean;
  onClose: () => void;
  scenes: { image: string; caption: string }[];
}

export default function VideoPlayerModal({
  isOpen,
  onClose,
  scenes,
}: VideoPlayerModalProps) {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight")
        setIndex((prev) => (prev + 1) % scenes.length);
      if (e.key === "ArrowLeft")
        setIndex((prev) => (prev - 1 + scenes.length) % scenes.length);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen, onClose, scenes.length]);

  useEffect(() => {
    if (!isOpen || !playing) return;
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % scenes.length);
    }, 3800);
    return () => clearInterval(timer);
  }, [isOpen, playing, scenes.length]);

  if (!isOpen) return null;

  const current = scenes[index] || scenes[0];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Ruhe Experience Film Player"
      className="fixed inset-0 z-50 flex flex-col justify-between bg-ruhe-ink/95 p-5 text-white backdrop-blur-md md:p-10"
    >
      {/* Top Bar */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="font-display text-xl tracking-[0.14em] text-ruhe-ivory">
            RUHE FILM
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-[4px] border border-white/15 px-2.5 py-1 text-[11px] uppercase tracking-wider text-ruhe-sand">
            <VolumeX className="h-3.5 w-3.5" />
            Muted by default
          </span>
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label="Close Film Player"
          className="inline-flex h-11 w-11 items-center justify-center rounded-[20px] border border-white/20 text-white transition hover:bg-white hover:text-ruhe-charcoal"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      {/* Center Stage */}
      <div className="relative mx-auto my-6 aspect-video w-full max-w-5xl overflow-hidden rounded-[4px] border border-white/15 bg-black">
        <img
          src={current.image}
          alt={current.caption}
          className="h-full w-full object-cover transition-all duration-1000"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/20" />

        {/* Subtitle / Caption Overlay */}
        <div className="absolute inset-x-0 bottom-6 px-6 text-center">
          <p className="inline-block rounded-[4px] bg-black/55 px-4 py-2 text-sm text-ruhe-ivory backdrop-blur-sm md:text-base">
            {current.caption}
          </p>
        </div>
      </div>

      {/* Bottom Playback Controls */}
      <div className="mx-auto flex w-full max-w-5xl items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setPlaying((p) => !p)}
            aria-label={playing ? "Pause Reel" : "Play Reel"}
            className="inline-flex h-11 items-center gap-2 rounded-[20px] border border-white/25 px-4 text-xs font-medium uppercase tracking-[0.14em] text-white transition hover:bg-white hover:text-ruhe-charcoal"
          >
            {playing ? (
              <>
                <Pause className="h-4 w-4" /> Pause
              </>
            ) : (
              <>
                <Play className="h-4 w-4" /> Play
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() =>
              setIndex((prev) => (prev - 1 + scenes.length) % scenes.length)
            }
            aria-label="Previous Scene"
            className="inline-flex h-11 w-11 items-center justify-center rounded-[20px] border border-white/20 text-white transition hover:bg-white hover:text-ruhe-charcoal"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => setIndex((prev) => (prev + 1) % scenes.length)}
            aria-label="Next Scene"
            className="inline-flex h-11 w-11 items-center justify-center rounded-[20px] border border-white/20 text-white transition hover:bg-white hover:text-ruhe-charcoal"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>

        <div className="flex items-center gap-2">
          {scenes.map((s, idx) => (
            <button
              key={s.caption}
              type="button"
              onClick={() => setIndex(idx)}
              aria-label={`Scene ${idx + 1}`}
              className={`h-1.5 rounded-full transition-all ${
                idx === index ? "w-8 bg-ruhe-bronze" : "w-3 bg-white/30"
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

