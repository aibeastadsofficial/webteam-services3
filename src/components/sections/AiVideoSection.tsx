"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { AnimatePresence, motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, Languages, Play, X } from "lucide-react";
import type { AIVideoItem } from "@/types/agency";
import { MagneticButton } from "@/components/ui/MagneticButton";

gsap.registerPlugin(ScrollTrigger);

const ServiceShowcaseStage = dynamic(
  () => import("@/components/three/ServiceShowcaseStage"),
  { ssr: false }
);

const AI_VIDEO_CATEGORIES = [
  "Business Promotional Videos",
  "AI Spokesperson Videos",
  "Product Advertisements",
  "Instagram Reels",
  "Social Media Advertisements",
  "Corporate Introduction Videos",
  "AI-Generated Product Visuals",
  "Multilingual Voiceover Videos",
  "Cinematic Brand Stories",
];

const SUPPORTED_LANGUAGES = ["Telugu", "Hindi", "English", "Regional & Global"];

export function AiVideoSection({ videos }: { videos: AIVideoItem[] }) {
  const sectionRef = useRef<HTMLElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0.5);
  const [activeVideo, setActiveVideo] = useState<AIVideoItem | null>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: el,
        start: "top bottom",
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
      data-nav-theme="dark"
      className="relative overflow-hidden bg-navy-cinema py-24 sm:py-32 text-white"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12 space-y-14">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6 space-y-7">
            <span className="inline-block rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#FFE2B5]">
              05 · AI Video Creation
            </span>

            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-light tracking-[-0.035em] leading-[1.03]">
              Imagination Meets{" "}
              <span className="font-medium text-gradient-champagne">
                Artificial Intelligence.
              </span>
            </h2>

            <p className="text-base sm:text-lg leading-relaxed text-[#C5C7D0]">
              Studio-grade AI promotional films, AI spokespersons, product
              commercials, and vertical social reels—crafted with multilingual
              voiceovers in Telugu, Hindi, English, and more.
            </p>

            {/* Languages Pill Bar */}
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#FFE2B5] mr-1">
                <Languages className="h-4 w-4" />
                Voiceovers:
              </span>
              {SUPPORTED_LANGUAGES.map((lang) => (
                <span
                  key={lang}
                  className="rounded-full border border-[#4868FF]/40 bg-[#4868FF]/15 px-3 py-1 text-xs font-medium text-white"
                >
                  {lang}
                </span>
              ))}
            </div>

            {/* 9 AI Video Categories */}
            <div className="flex flex-wrap gap-2">
              {AI_VIDEO_CATEGORIES.map((cat) => (
                <span
                  key={cat}
                  className="rounded-full glass-dark px-3.5 py-1.5 text-xs text-white/85"
                >
                  {cat}
                </span>
              ))}
            </div>

            <MagneticButton
              href="/services/ai-video-creation"
              className="inline-flex items-center gap-2.5 rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-[#080C26] transition-colors hover:bg-[#FFE2B5]"
            >
              <span>Create Your AI Video</span>
              <ArrowUpRight className="h-4 w-4" />
            </MagneticButton>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-[2.25rem] glass-dark p-3 sm:p-5">
              <ServiceShowcaseStage
                variant="ai-video"
                scrollProgress={scrollProgress}
                theme="dark"
              />
            </div>
          </div>
        </div>

        {/* Interactive 3D Video Preview Cards */}
        {videos.length > 0 ? (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {videos.map((vid, idx) => (
              <motion.button
                key={vid.id}
                type="button"
                onClick={() => setActiveVideo(vid)}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                whileHover={{ y: -6, rotateY: 4 }}
                className="group relative overflow-hidden rounded-3xl glass-dark p-4 text-left transition-all"
              >
                <div className="relative aspect-video overflow-hidden rounded-2xl bg-[#171B48]">
                  <img
                    src={vid.thumbnailUrl}
                    alt={vid.title}
                    className="h-full w-full object-cover opacity-85 transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 flex items-center justify-center bg-[#080C26]/35">
                    <span className="flex h-12 w-12 items-center justify-center rounded-full border border-[#FFE2B5]/60 bg-white/15 backdrop-blur-md transition-transform duration-300 group-hover:scale-110">
                      <Play className="h-4 w-4 fill-white text-white ml-0.5" />
                    </span>
                  </div>
                  <span className="absolute bottom-2 right-2 rounded-full bg-[#080C26]/80 px-2.5 py-0.5 text-[10px] font-medium text-white">
                    {vid.duration}
                  </span>
                </div>

                <div className="mt-4 space-y-1.5">
                  <div className="flex items-center justify-between gap-2 text-[10px] font-semibold uppercase tracking-wider text-[#FFE2B5]">
                    <span>{vid.category}</span>
                    {vid.isDemonstration ? (
                      <span className="text-[#C5C7D0]">Demo</span>
                    ) : null}
                  </div>
                  <h3 className="font-display text-base font-medium text-white">
                    {vid.title}
                  </h3>
                  <p className="text-xs text-[#C5C7D0] line-clamp-2">
                    {vid.description}
                  </p>
                  <span className="inline-block pt-1 text-[11px] font-medium text-[#4868FF]">
                    Language: {vid.language}
                  </span>
                </div>
              </motion.button>
            ))}
          </div>
        ) : null}
      </div>

      {/* Video Preview Modal */}
      <AnimatePresence>
        {activeVideo ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-[#080C26]/85 p-4 backdrop-blur-xl"
            onClick={() => setActiveVideo(null)}
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl rounded-3xl glass-dark p-6 sm:p-8 space-y-5"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#FFE2B5]">
                    {activeVideo.category} · {activeVideo.language}
                  </span>
                  <h3 className="mt-1 font-display text-2xl font-medium text-white">
                    {activeVideo.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveVideo(null)}
                  aria-label="Close video preview"
                  className="rounded-full border border-white/20 p-2 text-white/80 hover:bg-white/10"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {activeVideo.videoUrl ? (
                <video
                  src={activeVideo.videoUrl}
                  controls
                  autoPlay
                  className="aspect-video w-full rounded-2xl bg-black"
                />
              ) : (
                <div className="relative aspect-video overflow-hidden rounded-2xl bg-[#171B48] flex items-center justify-center">
                  <img
                    src={activeVideo.thumbnailUrl}
                    alt={activeVideo.title}
                    className="h-full w-full object-cover opacity-50"
                  />
                  <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center space-y-3 bg-gradient-to-t from-[#080C26] via-transparent to-transparent">
                    <span className="rounded-full border border-[#FFE2B5]/40 bg-[#080C26]/70 px-4 py-1.5 text-xs font-medium text-[#FFE2B5]">
                      Demonstration Concept Preview
                    </span>
                    <p className="max-w-md text-sm text-white/90">
                      {activeVideo.description}
                    </p>
                  </div>
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                <span className="text-xs text-[#C5C7D0]">
                  Available in Telugu, Hindi, English &amp; custom voice tracks.
                </span>
                <MagneticButton
                  href="/contact"
                  onClick={() => setActiveVideo(null)}
                  className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-xs font-semibold text-[#080C26]"
                >
                  <span>Request Custom AI Video</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </MagneticButton>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  );
}
