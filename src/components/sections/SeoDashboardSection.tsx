"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, Info } from "lucide-react";
import { MagneticButton } from "@/components/ui/MagneticButton";

gsap.registerPlugin(ScrollTrigger);

const ServiceShowcaseStage = dynamic(
  () => import("@/components/three/ServiceShowcaseStage"),
  { ssr: false }
);

const SEO_SERVICES = [
  "On-Page SEO",
  "Off-Page SEO",
  "Technical SEO",
  "Local SEO",
  "Keyword Research",
  "Competitor Analysis",
  "Content Optimization",
  "Google Business Profile Optimization",
];

const ILLUSTRATIVE_METRICS = [
  { label: "Organic Traffic Growth", pct: 78 },
  { label: "Keyword Visibility", pct: 68 },
  { label: "Core Web Vitals Score", pct: 94 },
  { label: "Technical Audit Health", pct: 91 },
  { label: "Conversion Flow", pct: 72 },
  { label: "Backlink Authority", pct: 64 },
];

export function SeoDashboardSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0.5);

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
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Left: 3D Glass SEO Dashboard + Illustrative Telemetry */}
          <div className="lg:col-span-6 space-y-5">
            <div className="rounded-[2.25rem] glass-dark p-3 sm:p-5">
              <ServiceShowcaseStage
                variant="seo"
                scrollProgress={scrollProgress}
                theme="dark"
                className="h-[310px] sm:h-[360px] lg:h-[380px]"
              />

              {/* Illustrative SEO Chart Overlay */}
              <div className="mt-3 rounded-2xl border border-white/10 bg-[#080C26]/70 p-4 sm:p-5 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#E5E0F2]">
                    Search Telemetry Preview
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#4868FF]/20 px-2.5 py-0.5 text-[10px] font-medium text-[#FFE2B5]">
                    <Info className="h-3 w-3" />
                    Illustrative Visualization (Not Guaranteed Results)
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {ILLUSTRATIVE_METRICS.map((m, idx) => (
                    <div key={m.label} className="space-y-1">
                      <div className="flex justify-between text-[11px] text-[#C5C7D0]">
                        <span>{m.label}</span>
                        <span className="text-white/90">Demo</span>
                      </div>
                      <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${m.pct}%` }}
                          viewport={{ once: true, amount: 0.3 }}
                          transition={{ duration: 0.85, delay: idx * 0.06 }}
                          className="h-full rounded-full bg-gradient-to-r from-[#5145CD] via-[#4868FF] to-[#FFE2B5]"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right: Editorial Copy & Capabilities */}
          <div className="lg:col-span-6 space-y-7">
            <span className="inline-block rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#FFE2B5]">
              02 · SEO &amp; Digital Visibility
            </span>

            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-light tracking-[-0.035em] leading-[1.03]">
              Be Found.{" "}
              <span className="font-medium text-gradient-champagne">
                Be Chosen.
              </span>
            </h2>

            <p className="text-base sm:text-lg leading-relaxed text-[#C5C7D0]">
              We pair technical site architecture, semantic markup, and local
              Google Business Profile optimization with disciplined keyword
              research—helping qualified customers discover your brand
              organically without hollow promises.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {SEO_SERVICES.map((item) => (
                <div
                  key={item}
                  className="rounded-2xl glass-dark px-4 py-3 text-sm text-white/90"
                >
                  {item}
                </div>
              ))}
            </div>

            <MagneticButton
              href="/services/seo-services"
              className="inline-flex items-center gap-2.5 rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-[#080C26] transition-colors hover:bg-[#FFE2B5]"
            >
              <span>Improve Your Search Visibility</span>
              <ArrowUpRight className="h-4 w-4" />
            </MagneticButton>
          </div>
        </div>
      </div>
    </section>
  );
}
