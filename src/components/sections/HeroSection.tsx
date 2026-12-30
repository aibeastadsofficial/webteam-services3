"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDownRight, ArrowUpRight, Sparkles } from "lucide-react";
import type { SiteSettings } from "@/types/agency";
import { MagneticButton } from "@/components/ui/MagneticButton";

gsap.registerPlugin(ScrollTrigger);

const HeroProductStage = dynamic(
  () => import("@/components/three/HeroProductStage"),
  {
    ssr: false,
    loading: () => (
      <div className="h-[380px] sm:h-[480px] lg:h-[580px] w-full flex items-center justify-center">
        <div className="h-56 w-56 rounded-full bg-gradient-to-tr from-[#E5E0F2] via-[#F5D6C4]/70 to-[#4868FF]/30 blur-2xl animate-pulse" />
      </div>
    ),
  }
);

export function HeroSection({ settings }: { settings: SiteSettings }) {
  const sectionRef = useRef<HTMLElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: el,
        start: "top top",
        end: "bottom top",
        scrub: true,
        onUpdate: (self) => setScrollProgress(self.progress),
      });
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      data-nav-theme="light"
      className="relative min-h-screen overflow-hidden bg-hero-aurora pt-28 pb-16 sm:pt-32 sm:pb-24 flex items-center"
    >
      {/* Animated atmospheric glow orbs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-[-10%] h-[460px] w-[460px] rounded-full bg-[#F5D6C4]/65 blur-[110px] animate-aurora-drift"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-[-10%] left-[-8%] h-[440px] w-[440px] rounded-full bg-[#E5E0F2]/90 blur-[110px]"
      />

      <div className="relative z-10 mx-auto w-full max-w-[1380px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-6">
          {/* Left Side Editorial Typography */}
          <div className="lg:col-span-6 space-y-7">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="inline-flex items-center gap-2.5 rounded-full glass-light px-4 py-1.5"
            >
              <Sparkles className="h-3.5 w-3.5 text-[#5145CD]" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#17171C]/80">
                IT &amp; Software Development Company · {settings.tagline}
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="font-display text-5xl sm:text-6xl lg:text-[4.6rem] xl:text-[5.25rem] font-light tracking-[-0.04em] leading-[0.98] text-[#17171C]"
            >
              Your Vision.
              <span className="block font-medium text-gradient-aurora">
                Our Technology.
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.14 }}
              className="max-w-xl text-base sm:text-lg font-normal leading-relaxed text-[#17171C]/75"
            >
              {settings.heroIntro}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.24 }}
              className="flex flex-wrap items-center gap-3.5 pt-1"
            >
              <MagneticButton
                href="#services-explorer"
                className="inline-flex items-center gap-2.5 rounded-full bg-[#17171C] px-7 py-3.5 text-sm font-medium text-white shadow-[0_18px_40px_-14px_rgba(23,23,28,0.45)] transition-colors hover:bg-[#5145CD]"
              >
                <span>Explore Our Services</span>
                <ArrowDownRight className="h-4 w-4" />
              </MagneticButton>

              <MagneticButton
                href="#contact-section"
                className="inline-flex items-center gap-2 rounded-full glass-light px-7 py-3.5 text-sm font-medium text-[#17171C] transition-colors hover:bg-white"
              >
                <span>Start Your Project</span>
                <ArrowUpRight className="h-4 w-4 text-[#5145CD]" />
              </MagneticButton>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.36 }}
              className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-3 text-xs text-[#17171C]/60"
            >
              <span className="font-medium text-[#17171C]/80">
                {settings.secondaryTagline}
              </span>
              <span>·</span>
              <span>
                {settings.city}, {settings.state}, {settings.country}
              </span>
            </motion.div>
          </div>

          {/* Right Side Floating 3D Product Composite */}
          <div className="lg:col-span-6">
            <HeroProductStage
              screenKind="hero"
              scrollProgress={scrollProgress}
              theme="light"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
