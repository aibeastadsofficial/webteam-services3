"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";
import type { ServiceItem } from "@/types/agency";
import type { ScreenKind } from "@/components/three/ScreenTextures";

gsap.registerPlugin(ScrollTrigger);

const HeroProductStage = dynamic(
  () => import("@/components/three/HeroProductStage"),
  { ssr: false }
);

const SLUG_TO_SHORT_LABEL: Record<string, string> = {
  "website-development": "Website Dev",
  "seo-services": "SEO Growth",
  "app-development": "App Development",
  "mobile-applications": "Enterprise Apps",
  "ai-video-creation": "AI Videos",
  "software-development": "Software Dev",
  "digital-marketing": "Digital Growth",
  "ecommerce-development": "E-commerce",
};

const SLUG_TO_SCREEN: Record<string, ScreenKind> = {
  "website-development": "web",
  "seo-services": "seo",
  "app-development": "app",
  "mobile-applications": "mobile",
  "ai-video-creation": "ai-video",
  "software-development": "software",
  "digital-marketing": "marketing",
  "ecommerce-development": "web",
};

export function InteractiveServiceExplorer({
  services,
}: {
  services: ServiceItem[];
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(0);

  const items = services.slice(0, 8);
  const current = items[activeIndex] || items[0];

  useEffect(() => {
    const el = containerRef.current;
    if (!el || items.length === 0) return;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: el,
        start: "top center",
        end: "bottom center",
        scrub: true,
        onUpdate: (self) => {
          setScrollProgress(self.progress);
          const idx = Math.min(
            items.length - 1,
            Math.max(0, Math.floor(self.progress * items.length))
          );
          setActiveIndex(idx);
        },
      });
    }, el);

    return () => ctx.revert();
  }, [items.length]);

  if (!current) return null;

  const isDark =
    current.colorTheme === "navy" ||
    current.colorTheme === "indigo" ||
    current.colorTheme === "purple";

  const bgClass =
    current.colorTheme === "navy"
      ? "bg-[#080C26] text-white"
      : current.colorTheme === "indigo"
        ? "bg-[#171B48] text-white"
        : current.colorTheme === "purple"
          ? "bg-[#14153D] text-white"
          : current.colorTheme === "peach"
            ? "bg-gradient-to-br from-[#F8F7FA] via-[#F5D6C4]/55 to-[#E5E0F2]/80 text-[#17171C]"
            : current.colorTheme === "lavender"
              ? "bg-gradient-to-br from-[#F8F7FA] to-[#E5E0F2] text-[#17171C]"
              : "bg-[#F8F7FA] text-[#17171C]";

  return (
    <section
      id="services-explorer"
      ref={containerRef}
      data-nav-theme={isDark ? "dark" : "light"}
      className={`relative py-20 sm:py-28 transition-colors duration-700 ${bgClass}`}
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="space-y-2">
            <span
              className={`text-xs font-semibold uppercase tracking-[0.22em] ${
                isDark ? "text-[#FFE2B5]" : "text-[#5145CD]"
              }`}
            >
              Interactive Services Explorer
            </span>
            <h2 className="font-display text-3xl sm:text-5xl font-light tracking-[-0.03em]">
              One Continuous Launch Experience.
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {items.map((srv, idx) => {
              const selected = idx === activeIndex;
              return (
                <button
                  key={srv.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-all ${
                    selected
                      ? isDark
                        ? "bg-white text-[#080C26]"
                        : "bg-[#17171C] text-white"
                      : isDark
                        ? "border border-white/15 bg-white/5 text-white/75 hover:bg-white/15"
                        : "border border-[#17171C]/12 bg-white/60 text-[#17171C]/75 hover:bg-white"
                  }`}
                >
                  {srv.number} · {SLUG_TO_SHORT_LABEL[srv.slug] || srv.title}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          {/* Left: Continuous 3D Morphing Product Stage */}
          <div className="lg:col-span-6 order-2 lg:order-1">
            <HeroProductStage
              screenKind={SLUG_TO_SCREEN[current.slug] || "hero"}
              scrollProgress={scrollProgress}
              theme={isDark ? "dark" : "light"}
            />
          </div>

          {/* Right: Editorial Service Reveal */}
          <div className="lg:col-span-6 order-1 lg:order-2 space-y-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -14 }}
                transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
                className="space-y-6"
              >
                <div className="flex items-center gap-3">
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-semibold ${
                      isDark
                        ? "bg-[#4868FF]/25 text-[#FFE2B5]"
                        : "bg-[#5145CD]/10 text-[#5145CD]"
                    }`}
                  >
                    {current.number} — {current.title}
                  </span>
                </div>

                <h3 className="font-display text-4xl sm:text-5xl lg:text-6xl font-light tracking-[-0.03em] leading-[1.04]">
                  {current.headline || current.title}
                </h3>

                <p
                  className={`text-base sm:text-lg leading-relaxed ${
                    isDark ? "text-[#C5C7D0]" : "text-[#17171C]/75"
                  }`}
                >
                  {current.shortDesc}
                </p>

                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                  {current.features.map((feat) => (
                    <li
                      key={feat}
                      className={`rounded-2xl px-4 py-3 text-xs sm:text-sm font-medium ${
                        isDark ? "glass-dark text-white/90" : "glass-light text-[#17171C]"
                      }`}
                    >
                      {feat}
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <Link
                    href={`/services/${current.slug}`}
                    className={`inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm font-medium transition-colors ${
                      isDark
                        ? "bg-white text-[#080C26] hover:bg-[#FFE2B5]"
                        : "bg-[#17171C] text-white hover:bg-[#5145CD]"
                    }`}
                  >
                    <span>{current.ctaLabel || "Explore Service"}</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>

                  <Link
                    href="/contact"
                    className={`text-sm font-medium underline-offset-4 hover:underline ${
                      isDark ? "text-[#FFE2B5]" : "text-[#5145CD]"
                    }`}
                  >
                    Request a Scope Quote
                  </Link>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
