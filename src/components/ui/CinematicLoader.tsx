"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

export function CinematicLoader({ agencyName }: { agencyName: string }) {
  const [visible, setVisible] = useState(false);
  const [phase, setPhase] = useState<"orb" | "expand" | "logo" | "zoom">("orb");

  useEffect(() => {
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reduced) return;

    const seen = sessionStorage.getItem("wts_intro_seen");
    if (seen) return;

    setVisible(true);
    sessionStorage.setItem("wts_intro_seen", "1");

    const t1 = setTimeout(() => setPhase("expand"), 350);
    const t2 = setTimeout(() => setPhase("logo"), 780);
    const t3 = setTimeout(() => setPhase("zoom"), 1450);
    const t4 = setTimeout(() => setVisible(false), 1950);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
    };
  }, []);

  const skipIntro = () => {
    sessionStorage.setItem("wts_intro_seen", "1");
    setVisible(false);
  };

  return (
    <AnimatePresence>
      {visible ? (
        <motion.div
          key="wts-cinematic-loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.08 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[10000] flex items-center justify-center overflow-hidden bg-[#080C26] text-white"
        >
          {/* Ambient Peach, Lavender & Electric Blue Glow Spread */}
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 0, scale: 0.4 }}
            animate={{
              opacity: phase === "orb" ? 0.35 : 0.9,
              scale: phase === "zoom" ? 3.2 : phase === "expand" || phase === "logo" ? 1.45 : 0.65,
            }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-none absolute h-[72vmin] w-[72vmin] rounded-full blur-3xl"
            style={{
              background:
                "radial-gradient(circle at 35% 35%, rgba(245,214,196,0.65), rgba(229,224,242,0.45) 45%, rgba(72,104,255,0.45) 75%, transparent 100%)",
            }}
          />

          {/* Central Glowing Circular Ring */}
          <motion.div
            aria-hidden="true"
            initial={{ scale: 0.15, opacity: 0 }}
            animate={{
              scale:
                phase === "zoom"
                  ? 8
                  : phase === "logo"
                    ? 1.12
                    : phase === "expand"
                      ? 1
                      : 0.38,
              opacity: phase === "zoom" ? 0 : 1,
            }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex h-52 w-52 sm:h-64 sm:w-64 items-center justify-center rounded-full"
            style={{
              boxShadow:
                "0 0 60px 8px rgba(255, 226, 181, 0.35), 0 0 120px 24px rgba(72, 104, 255, 0.32), inset 0 0 36px rgba(229, 224, 242, 0.45)",
              border: "1.5px solid rgba(255, 226, 181, 0.65)",
              background:
                "radial-gradient(circle, rgba(255,226,181,0.16) 0%, rgba(81,69,205,0.08) 65%, transparent 100%)",
            }}
          />

          {/* WEBTEAMSERVICES Logo */}
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.96 }}
            animate={{
              opacity: phase === "logo" ? 1 : phase === "zoom" ? 0 : 0,
              y: phase === "logo" ? 0 : 10,
              scale: phase === "zoom" ? 1.25 : 1,
            }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-none absolute flex flex-col items-center gap-3 px-6 text-center"
          >
            <span className="font-display text-2xl sm:text-4xl md:text-5xl font-medium tracking-[-0.03em] text-white">
              {agencyName}
            </span>
            <span className="text-[11px] font-medium uppercase tracking-[0.28em] text-[#FFE2B5]/90">
              One Team · Endless Digital Possibilities
            </span>
          </motion.div>

          {/* Skip Button */}
          <button
            type="button"
            onClick={skipIntro}
            className="absolute bottom-8 right-8 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-medium tracking-wide text-white/85 backdrop-blur-md transition hover:bg-white/20 hover:text-white"
          >
            Skip Intro
          </button>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
