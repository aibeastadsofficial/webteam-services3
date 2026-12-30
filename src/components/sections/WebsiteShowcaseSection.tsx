"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";
import { MagneticButton } from "@/components/ui/MagneticButton";

gsap.registerPlugin(ScrollTrigger);

const ServiceShowcaseStage = dynamic(
  () => import("@/components/three/ServiceShowcaseStage"),
  { ssr: false }
);

const WEBSITE_CATEGORIES = [
  "Business Websites",
  "Corporate Websites",
  "E-commerce Websites",
  "Real Estate Websites",
  "Interior Design Websites",
  "Portfolio Websites",
  "Educational Websites",
  "Custom Web Applications",
];

export function WebsiteShowcaseSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0.35);
  const [activeCategory, setActiveCategory] = useState(WEBSITE_CATEGORIES[0]);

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
      data-nav-theme="light"
      className="relative overflow-hidden bg-lavender-silk py-24 sm:py-32 text-[#17171C]"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5 space-y-7">
            <span className="inline-block rounded-full glass-light px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#5145CD]">
              01 · Website Design &amp; Development
            </span>

            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-light tracking-[-0.035em] leading-[1.03]">
              Websites That{" "}
              <span className="font-medium text-gradient-aurora">
                Make an Impact.
              </span>
            </h2>

            <p className="text-base sm:text-lg leading-relaxed text-[#17171C]/75">
              From editorial brand flagships to high-converting e-commerce and
              custom web applications, every interface is crafted with realistic
              depth, effortless responsiveness, and clean engineering.
            </p>

            {/* Category selector pills */}
            <div className="flex flex-wrap gap-2">
              {WEBSITE_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={`rounded-full px-3.5 py-2 text-xs font-medium transition-all ${
                    activeCategory === cat
                      ? "bg-[#17171C] text-white shadow-md"
                      : "glass-light text-[#17171C]/80 hover:bg-white"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <p className="text-xs font-medium text-[#5145CD]">
              Selected Showcase Focus: {activeCategory}
            </p>

            <MagneticButton
              href="/services/website-development"
              className="inline-flex items-center gap-2.5 rounded-full bg-[#17171C] px-7 py-3.5 text-sm font-medium text-white transition-colors hover:bg-[#5145CD]"
            >
              <span>Explore Web Development</span>
              <ArrowUpRight className="h-4 w-4" />
            </MagneticButton>
          </div>

          <div className="lg:col-span-7">
            <div className="relative rounded-[2.25rem] glass-light p-3 sm:p-6">
              <ServiceShowcaseStage
                variant="web"
                scrollProgress={scrollProgress}
                theme="light"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
