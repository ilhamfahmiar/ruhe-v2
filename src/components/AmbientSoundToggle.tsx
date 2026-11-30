"use client";

import { useEffect, useRef, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";

export default function AmbientSoundToggle() {
  const [isPlaying, setIsPlaying] = useState(false);
  const ctxRef = useRef<AudioContext | null>(null);
  const gainRef = useRef<GainNode | null>(null);

  const toggleSound = () => {
    if (!isPlaying) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      if (!AudioCtx) return;

      if (!ctxRef.current) {
        const ctx = new AudioCtx();
        const masterGain = ctx.createGain();
        masterGain.gain.setValueAtTime(0.001, ctx.currentTime);
        masterGain.connect(ctx.destination);

        // Deep nocturnal harmonic chord (A2, E3, B3)
        [110, 164.81, 246.94].forEach((freq) => {
          const osc = ctx.createOscillator();
          osc.type = "sine";
          osc.frequency.setValueAtTime(freq, ctx.currentTime);
          const oscGain = ctx.createGain();
          oscGain.gain.setValueAtTime(0.025, ctx.currentTime);
          osc.connect(oscGain);
          oscGain.connect(masterGain);
          osc.start();
        });

        ctxRef.current = ctx;
        gainRef.current = masterGain;
      }

      if (ctxRef.current.state === "suspended") {
        ctxRef.current.resume();
      }
      gainRef.current?.gain.exponentialRampToValueAtTime(
        0.5,
        ctxRef.current.currentTime + 1.0
      );
      setIsPlaying(true);
    } else {
      if (ctxRef.current && gainRef.current) {
        gainRef.current.gain.exponentialRampToValueAtTime(
          0.0001,
          ctxRef.current.currentTime + 0.6
        );
      }
      setIsPlaying(false);
    }
  };

  useEffect(() => {
    return () => {
      ctxRef.current?.close();
    };
  }, []);

  return (
    <button
      type="button"
      onClick={toggleSound}
      aria-label={
        isPlaying ? "Mute night drive soundscape" : "Play night drive soundscape"
      }
      className="inline-flex items-center gap-2 rounded-full border border-[#d9b97c]/30 bg-white/5 px-3.5 py-1.5 text-xs font-medium text-[#cbd5e1] backdrop-blur-md transition hover:border-[#d9b97c]/70 hover:bg-white/10 hover:text-white"
    >
      {isPlaying ? (
        <>
          <Volume2 className="h-3.5 w-3.5 text-[#d9b97c]" />
          <span className="hidden sm:inline">Night Audio On</span>
        </>
      ) : (
        <>
          <VolumeX className="h-3.5 w-3.5 text-slate-400" />
          <span className="hidden sm:inline">Night Audio</span>
        </>
      )}
    </button>
  );
}
