"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

type IntroPhase = "round-open" | "round-close" | "title";

export function CinematicLoader({ agencyName }: { agencyName: string }) {
  const [visible, setVisible] = useState(false);
  const [phase, setPhase] = useState<IntroPhase>("round-open");

  useEffect(() => {
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reduced) return;

    const seen = sessionStorage.getItem("wts_intro_v3_seen");
    if (seen) return;

    setVisible(true);
    sessionStorage.setItem("wts_intro_v3_seen", "1");

    const t1 = setTimeout(() => setPhase("round-close"), 650);
    const t2 = setTimeout(() => setPhase("title"), 1200);
    const t3 = setTimeout(() => setVisible(false), 2650);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, []);

  const skipIntro = () => {
    sessionStorage.setItem("wts_intro_v3_seen", "1");
    setVisible(false);
  };

  const displayWords =
    agencyName.toUpperCase() === "WEBTEAMSERVICES"
      ? ["Web", "Team", "Services"]
      : agencyName.split(" ");

  return (
    <AnimatePresence>
      {visible ? (
        <motion.div
          key="wts-cinematic-loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.05 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[10000] flex items-center justify-center overflow-hidden bg-[#080C26] text-white px-4"
        >
          {/* Ambient Peach, Lavender & Electric Blue Glow */}
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 0.2, scale: 0.45 }}
            animate={{
              opacity: phase === "title" ? 0.75 : phase === "round-close" ? 0.3 : 0.9,
              scale: phase === "title" ? 1.7 : phase === "round-close" ? 0.3 : 1.15,
            }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-none absolute h-[74vmin] w-[74vmin] rounded-full blur-3xl"
            style={{
              background:
                "radial-gradient(circle at 35% 35%, rgba(245,214,196,0.68), rgba(229,224,242,0.48) 45%, rgba(72,104,255,0.48) 75%, transparent 100%)",
            }}
          />

          {/* Step 1: Central Glowing Circular Ring (opens, then closes completely before title) */}
          <AnimatePresence>
            {phase !== "title" ? (
              <motion.div
                key="intro-round-ring"
                aria-hidden="true"
                initial={{ scale: 0.2, opacity: 0 }}
                animate={{
                  scale: phase === "round-close" ? 0 : 1.15,
                  opacity: phase === "round-close" ? 0 : 1,
                }}
                exit={{ scale: 0, opacity: 0 }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                className="relative flex h-60 w-60 sm:h-80 sm:w-80 items-center justify-center rounded-full"
                style={{
                  boxShadow:
                    "0 0 65px 10px rgba(255, 226, 181, 0.38), 0 0 130px 26px rgba(72, 104, 255, 0.36), inset 0 0 40px rgba(229, 224, 242, 0.45)",
                  border: "1.5px solid rgba(255, 226, 181, 0.72)",
                  background:
                    "radial-gradient(circle, rgba(255,226,181,0.18) 0%, rgba(81,69,205,0.12) 65%, transparent 100%)",
                }}
              />
            ) : null}
          </AnimatePresence>

          {/* Step 2: Appears ONLY after the round closes completely */}
          {phase === "title" ? (
            <motion.div
              key="intro-wordmark"
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="pointer-events-none absolute inset-x-0 flex flex-col items-center justify-center px-4 text-center"
            >
              <h1 className="font-display text-[13vw] sm:text-[10.5vw] lg:text-[8.5rem] font-semibold tracking-[-0.045em] leading-[0.94] flex flex-wrap items-center justify-center gap-x-[0.26em] text-gradient-champagne drop-shadow-[0_12px_40px_rgba(72,104,255,0.45)]">
                {displayWords.map((word, i) => (
                  <motion.span
                    key={word}
                    initial={{ y: 36, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{
                      duration: 0.45,
                      delay: i * 0.08,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    {word}
                  </motion.span>
                ))}
              </h1>

              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 0.92, y: 0 }}
                transition={{ duration: 0.4, delay: 0.25 }}
                className="mt-5 text-[11px] sm:text-xs font-medium uppercase tracking-[0.3em] text-[#FFE2B5]"
              >
                Building Digital Experiences Beyond Expectations
              </motion.p>
            </motion.div>
          ) : null}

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
