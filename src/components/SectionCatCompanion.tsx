"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";

type CatPhase =
  | "hidden"
  | "entering"
  | "sitting-transition"
  | "seated"
  | "exiting";

const SCROLL_SETTLE_MS = 550; // wait after scroll stops before cat enters
const ENTER_DURATION_MS = 900; // walk from off-screen right to 40px from right
const EXIT_DURATION_MS = 500; // walk from 40px back off-screen right
const SIT_TRANSITION_MS = 1150; // cat_sit.gif duration before static cat_sitting.png
const PRELOADER_WAIT_MS = 3800; // wait for initial preloader to finish before first entrance

export default function SectionCatCompanion() {
  const prefersReduced = useReducedMotion();
  const [phase, setPhase] = useState<CatPhase>("hidden");
  const [activeSectionIdx, setActiveSectionIdx] = useState<number>(0);

  const phaseRef = useRef<CatPhase>("hidden");
  const settleTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const transitionTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const sitTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const readyRef = useRef(false);

  const setCatPhase = (next: CatPhase) => {
    phaseRef.current = next;
    setPhase(next);
  };

  const clearAllTimers = () => {
    if (settleTimerRef.current) {
      clearTimeout(settleTimerRef.current);
      settleTimerRef.current = null;
    }
    if (transitionTimerRef.current) {
      clearTimeout(transitionTimerRef.current);
      transitionTimerRef.current = null;
    }
    if (sitTimerRef.current) {
      clearTimeout(sitTimerRef.current);
      sitTimerRef.current = null;
    }
  };

  // Preload cat assets
  useEffect(() => {
    const imgs = [
      "/images/walking_cat.gif",
      "/images/cat_sit.gif",
      "/images/cat_sitting.png",
    ];
    imgs.forEach((src) => {
      const img = new window.Image();
      img.src = src;
    });
  }, []);

  useEffect(() => {
    if (prefersReduced) return;

    const getVisibleSectionIndex = (): number => {
      const sections = Array.from(document.querySelectorAll("main > section"));
      if (sections.length === 0) return -1;

      const viewportMid = window.innerHeight * 0.55;
      let bestIdx = -1;
      let bestScore = -1;

      sections.forEach((sec, idx) => {
        const rect = sec.getBoundingClientRect();
        // Check if section intersects viewport
        const visibleTop = Math.max(0, rect.top);
        const visibleBottom = Math.min(window.innerHeight, rect.bottom);
        const visibleHeight = Math.max(0, visibleBottom - visibleTop);

        if (rect.top <= viewportMid && rect.bottom >= viewportMid) {
          bestIdx = idx;
          bestScore = Infinity;
        } else if (visibleHeight > bestScore) {
          bestScore = visibleHeight;
          bestIdx = idx;
        }
      });

      return bestIdx;
    };

    const startEntrance = () => {
      const idx = getVisibleSectionIndex();
      if (idx === -1) return;
      setActiveSectionIdx(idx);

      clearAllTimers();
      setCatPhase("entering");

      // After reaching 40px from right, switch to sitting transition
      transitionTimerRef.current = setTimeout(() => {
        setCatPhase("sitting-transition");

        // After cat_sit.gif finishes, hold seated pose
        sitTimerRef.current = setTimeout(() => {
          setCatPhase("seated");
        }, SIT_TRANSITION_MS);
      }, ENTER_DURATION_MS);
    };

    const startExit = () => {
      clearAllTimers();
      const current = phaseRef.current;

      if (current === "hidden" || current === "exiting") {
        // Still schedule next entrance once scroll settles
        settleTimerRef.current = setTimeout(startEntrance, SCROLL_SETTLE_MS);
        return;
      }

      setCatPhase("exiting");
      transitionTimerRef.current = setTimeout(() => {
        setCatPhase("hidden");
      }, EXIT_DURATION_MS);

      settleTimerRef.current = setTimeout(startEntrance, SCROLL_SETTLE_MS);
    };

    // Wait for preloader to finish before first entrance
    const initialTimer = setTimeout(() => {
      readyRef.current = true;
      startEntrance();
    }, PRELOADER_WAIT_MS);

    let lastScrollY = window.scrollY;

    const handleScroll = () => {
      if (!readyRef.current) return;
      const currentY = window.scrollY;
      if (Math.abs(currentY - lastScrollY) < 3) return;
      lastScrollY = currentY;
      startExit();
    };

    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      clearTimeout(initialTimer);
      clearAllTimers();
      window.removeEventListener("scroll", handleScroll);
    };
  }, [prefersReduced]);

  if (prefersReduced) return null;

  const isOffScreen = phase === "hidden" || phase === "exiting";
  const isWalking = phase === "entering" || phase === "exiting";

  const catSrc = isWalking
    ? "/images/walking_cat.gif"
    : phase === "sitting-transition"
    ? "/images/cat_sit.gif"
    : "/images/cat_sitting.png";

  // Face left when walking in from right edge; face right when walking out to right edge
  const flipX = phase === "exiting" ? "scaleX(1)" : "scaleX(-1)";

  return (
    <div
      aria-hidden="true"
      data-active-section={activeSectionIdx}
      className="pointer-events-none fixed bottom-3 z-40 select-none"
      style={{
        right: isOffScreen ? "-140px" : "40px",
        opacity: phase === "hidden" ? 0 : 1,
        transitionProperty: "right, opacity",
        transitionDuration:
          phase === "entering"
            ? `${ENTER_DURATION_MS}ms, 250ms`
            : phase === "exiting"
            ? `${EXIT_DURATION_MS}ms, 400ms`
            : "300ms, 250ms",
        transitionTimingFunction:
          phase === "entering"
            ? "cubic-bezier(0.22, 1, 0.36, 1)"
            : "ease-in",
      }}
    >
      <img
        src={catSrc}
        alt=""
        className="h-16 w-auto object-contain sm:h-20"
        style={{
          transform: flipX,
          filter:
            "brightness(0) drop-shadow(0 0 10px rgba(233, 227, 216, 0.32))",
        }}
      />
    </div>
  );
}
