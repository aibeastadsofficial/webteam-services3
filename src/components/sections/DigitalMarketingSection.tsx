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

const MARKETING_SERVICES = [
  "Meta Ads",
  "Google Ads",
  "Social Media Marketing",
  "Lead Generation",
  "Content Marketing",
  "Brand Promotion",
  "Performance Marketing",
  "Marketing Automation",
];

export function DigitalMarketingSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0.4);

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
      className="relative overflow-hidden bg-hero-aurora py-24 sm:py-32 text-[#17171C]"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6 space-y-7">
            <span className="inline-block rounded-full glass-light px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#5145CD]">
              07 · Digital Marketing
            </span>

            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-light tracking-[-0.035em] leading-[1.03]">
              Turn Attention{" "}
              <span className="font-medium text-gradient-aurora">
                Into Growth.
              </span>
            </h2>

            <p className="text-base sm:text-lg leading-relaxed text-[#17171C]/75">
              Connect creative storytelling with measurable acquisition across
              Meta Ads, Google Search, social campaigns, lead generation funnels,
              and automated customer follow-ups.
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {MARKETING_SERVICES.map((item) => (
                <div
                  key={item}
                  className="rounded-2xl glass-light px-3.5 py-3 text-xs font-medium text-[#17171C]/85"
                >
                  {item}
                </div>
              ))}
            </div>

            <MagneticButton
              href="/services/digital-marketing"
              className="inline-flex items-center gap-2.5 rounded-full bg-[#17171C] px-7 py-3.5 text-sm font-medium text-white transition-colors hover:bg-[#5145CD]"
            >
              <span>Scale With Digital Marketing</span>
              <ArrowUpRight className="h-4 w-4" />
            </MagneticButton>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-[2.25rem] glass-light p-3 sm:p-6">
              <ServiceShowcaseStage
                variant="marketing"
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
