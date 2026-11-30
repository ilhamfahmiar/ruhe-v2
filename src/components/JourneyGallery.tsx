"use client";

import { useState } from "react";
import { X, ChevronLeft, ChevronRight, Camera } from "lucide-react";

interface GalleryImage {
  src: string;
  alt: string;
  caption: string;
  size?: "wide" | "normal";
}

const JOURNEY_GALLERY: GalleryImage[] = [
  {
    src: "/images/IMG_1332.jpg",
    alt: "Ruhe Night Journey — Inside the Car",
    caption: "Menikmati ketenangan berkendara di malam hari",
    size: "wide",
  },
  {
    src: "/images/IMG_1275.jpg",
    alt: "Ruhe Night Drive — Moment of Calm",
    caption: "Setiap perjalanan menjadi ruang refleksi yang tenang",
  },
  {
    src: "/images/IMG_1285.jpg",
    alt: "Ruhe Night Drive — Serenity in Motion",
    caption: "Temaram lampu jalan dan keheningan kabin",
  },
  {
    src: "/images/IMG_1253.jpg",
    alt: "Ruhe Night Drive — The Road Ahead",
    caption: "Menyusuri jalanan malam tanpa tergesa",
  },
  {
    src: "/images/DSC02534.jpg",
    alt: "Ruhe Night Journey — Captured Memories",
    caption: "Kebersamaan hangat yang membekas di setiap kilometer",
    size: "wide",
  },
];

export default function JourneyGallery() {
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const openLightbox = (idx: number) => setLightboxIdx(idx);
  const closeLightbox = () => setLightboxIdx(null);
  const prev = () =>
    setLightboxIdx((i) =>
      i === null
        ? null
        : (i - 1 + JOURNEY_GALLERY.length) % JOURNEY_GALLERY.length
    );
  const next = () =>
    setLightboxIdx((i) => (i === null ? null : (i + 1) % JOURNEY_GALLERY.length));

  const current = lightboxIdx !== null ? JOURNEY_GALLERY[lightboxIdx] : null;

  return (
    <section
      id="gallery"
      className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8"
    >
      <div className="mb-10 text-center">
        <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-[#d9b97c]">
          <Camera className="h-4 w-4" />
          Captured Night Journeys
        </span>
        <h2 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl">
          Moments on the Night Road
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-sm text-slate-300">
          Dokumentasi nyata perjalanan berkendara bersama Ruhe — ketenangan,
          cahaya malam, dan kenangan yang membekas.
        </p>
      </div>

      {/* Nocturnal Masonry Grid */}
      <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">
        {JOURNEY_GALLERY.map((img, idx) => (
          <button
            key={img.src}
            type="button"
            onClick={() => openLightbox(idx)}
            aria-label={`View ${img.alt}`}
            className={`group relative overflow-hidden rounded-2xl border border-white/10 bg-[#050b24] shadow-xl transition hover:-translate-y-1 hover:border-[#d9b97c]/50 focus:outline-none ${
              img.size === "wide" ? "col-span-2" : ""
            }`}
          >
            <div
              className={`relative w-full overflow-hidden ${
                img.size === "wide" ? "aspect-[21/9]" : "aspect-square"
              }`}
            >
              <img
                src={img.src}
                alt={img.alt}
                className="h-full w-full object-cover brightness-90 transition-all duration-500 group-hover:scale-105 group-hover:brightness-100"
              />
              <div className="absolute inset-0 flex flex-col items-center justify-end bg-gradient-to-t from-[#030712]/85 via-transparent to-transparent p-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                <p className="text-center text-xs font-medium text-[#f8fafc] drop-shadow sm:text-sm">
                  {img.caption}
                </p>
              </div>
            </div>
          </button>
        ))}
      </div>

      {/* Nocturnal Lightbox */}
      {current && lightboxIdx !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#030712]/92 p-4 backdrop-blur-lg"
          role="dialog"
          aria-modal="true"
          aria-label="Journey Photo Lightbox"
          onClick={closeLightbox}
        >
          <div
            className="relative flex w-full max-w-4xl flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={closeLightbox}
              aria-label="Close lightbox"
              className="absolute -top-11 right-0 rounded-full border border-white/15 bg-white/10 p-2 text-white transition hover:bg-white/25"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="relative w-full overflow-hidden rounded-2xl border border-white/15 bg-[#050b24]">
              <img
                src={current.src}
                alt={current.alt}
                className="max-h-[75vh] w-full object-contain"
              />
            </div>

            <div className="mt-4 flex w-full items-center justify-between gap-6">
              <button
                type="button"
                onClick={prev}
                aria-label="Previous photo"
                className="rounded-full border border-white/20 bg-white/10 p-3 text-white transition hover:border-[#d9b97c] hover:bg-white/20"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>

              <div className="text-center">
                <p className="text-sm font-semibold text-white">
                  {current.caption}
                </p>
                <p className="mt-0.5 font-mono text-xs text-[#d9b97c]">
                  {lightboxIdx + 1} / {JOURNEY_GALLERY.length}
                </p>
              </div>

              <button
                type="button"
                onClick={next}
                aria-label="Next photo"
                className="rounded-full border border-white/20 bg-white/10 p-3 text-white transition hover:border-[#d9b97c] hover:bg-white/20"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
