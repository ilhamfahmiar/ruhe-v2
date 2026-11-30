"use client";

import { useEffect, useMemo, useState } from "react";

interface Star {
  id: number;
  x: number;
  y: number;
  size: number;
  opacity: number;
}

const MIN_WALK_MS = 1600;       // minimum walk time before sitting when page is ready
const SIT_TRANSITION_MS = 1150; // duration of cat_sit.gif
const GAZE_HOLD_MS = 1500;      // hold seated pose before fading out
const FADE_DURATION_MS = 700;

export default function RuhePreloader() {
  const [visible, setVisible] = useState(true);
  const [fading, setFading] = useState(false);
  const [pageReady, setPageReady] = useState(false);
  const [minWalkDone, setMinWalkDone] = useState(false);
  const [fullySeated, setFullySeated] = useState(false);

  const stars = useMemo<Star[]>(() => {
    const list: Star[] = [];
    for (let i = 0; i < 64; i++) {
      const seed1 = ((i * 73 + 19) % 97) / 97;
      const seed2 = ((i * 41 + 7) % 89) / 89;
      const seed3 = ((i * 29 + 13) % 53) / 53;
      list.push({
        id: i,
        x: seed1 * 100,
        y: 6 + seed2 * 86,
        size: i % 5 === 0 ? 2.6 : i % 2 === 0 ? 1.8 : 1.2,
        opacity: 0.35 + seed3 * 0.65,
      });
    }
    return list;
  }, []);

  // 1. Preload cat assets & detect when home page is ready
  useEffect(() => {
    const imgWalk = new window.Image();
    imgWalk.src = "/images/walking_cat.gif";
    const imgSit = new window.Image();
    imgSit.src = "/images/cat_sit.gif";
    const imgSeated = new window.Image();
    imgSeated.src = "/images/cat_sitting.png";

    const minTimer = setTimeout(() => setMinWalkDone(true), MIN_WALK_MS);
    const markReady = () => setPageReady(true);

    if (document.readyState === "complete") {
      markReady();
    } else {
      window.addEventListener("load", markReady, { once: true });
    }

    const safetyTimer = setTimeout(markReady, 6000);

    return () => {
      clearTimeout(minTimer);
      clearTimeout(safetyTimer);
      window.removeEventListener("load", markReady);
    };
  }, []);

  const isSitting = pageReady && minWalkDone;

  // 2. Transition cat_sit.gif -> static cat_sitting.png, hold, then fade
  useEffect(() => {
    if (!isSitting) return;

    const seatedTimer = setTimeout(() => {
      setFullySeated(true);
    }, SIT_TRANSITION_MS);

    const fadeTimer = setTimeout(() => {
      setFading(true);
    }, SIT_TRANSITION_MS + GAZE_HOLD_MS);

    const hideTimer = setTimeout(() => {
      setVisible(false);
    }, SIT_TRANSITION_MS + GAZE_HOLD_MS + FADE_DURATION_MS);

    return () => {
      clearTimeout(seatedTimer);
      clearTimeout(fadeTimer);
      clearTimeout(hideTimer);
    };
  }, [isSitting]);

  if (!visible) return null;

  const catSrc = !isSitting
    ? "/images/walking_cat.gif"
    : fullySeated
    ? "/images/cat_sitting.png"
    : "/images/cat_sit.gif";

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-[100] select-none overflow-hidden transition-opacity duration-700 ${
        fading ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
      style={{
        background:
          "radial-gradient(ellipse 85% 60% at 50% 35%, #0b1020 0%, #05070f 55%, #020307 100%)",
      }}
    >
      {/* ============================================================
          TOP 50%: STATIC MIDNIGHT STARRY SKY (no animation)
          ============================================================ */}
      <div className="relative h-1/2 w-full overflow-hidden">
        {stars.map((s) => (
          <span
            key={s.id}
            className="absolute rounded-full bg-white"
            style={{
              left: `${s.x}%`,
              top: `${s.y}%`,
              width: `${s.size}px`,
              height: `${s.size}px`,
              opacity: s.opacity,
              boxShadow:
                s.size > 2
                  ? "0 0 6px rgba(255,255,255,0.8)"
                  : undefined,
            }}
          />
        ))}
      </div>

      {/* ============================================================
          ELEGANT STRAIGHT GRAY FOOTING LINE WITH SUBTLE SHADOW BLUR
          ============================================================ */}
      <div className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2">
        {/* Soft ambient shadow blur beneath the footing line */}
        <div
          className="mx-auto h-3 w-[88%] max-w-5xl rounded-full blur-md"
          style={{
            background:
              "linear-gradient(90deg, transparent 0%, rgba(148, 156, 170, 0.22) 20%, rgba(168, 176, 190, 0.32) 50%, rgba(148, 156, 170, 0.22) 80%, transparent 100%)",
          }}
        />
        {/* Crisp straight gray line */}
        <div
          className="mx-auto -mt-2 h-[1.5px] w-[92%] max-w-6xl"
          style={{
            background:
              "linear-gradient(90deg, transparent 0%, rgba(130, 138, 152, 0.45) 12%, rgba(165, 173, 186, 0.85) 50%, rgba(130, 138, 152, 0.45) 88%, transparent 100%)",
            boxShadow:
              "0 0 10px rgba(165, 173, 186, 0.35), 0 3px 14px rgba(120, 130, 148, 0.25)",
          }}
        />
      </div>

      {/* ============================================================
          CAT SILHOUETTE CENTERED ON THE STRAIGHT GRAY LINE
          walking_cat.gif -> cat_sit.gif -> cat_sitting.png
          ============================================================ */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-[82%]">
        <img
          src={catSrc}
          alt="RUHE Cat Silhouette"
          className="h-24 w-auto object-contain sm:h-32"
          style={{
            filter:
              "brightness(0) drop-shadow(0 0 12px rgba(190, 205, 230, 0.28))",
          }}
        />
      </div>
    </div>
  );
}
