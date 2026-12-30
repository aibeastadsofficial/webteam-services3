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

const APP_CATEGORIES = [
  "E-commerce Applications",
  "Business Management",
  "Booking Applications",
  "Healthcare Applications",
  "Educational Applications",
  "CRM Applications",
  "Enterprise Applications",
];

const APP_CAPABILITIES = [
  "Custom Web Applications",
  "Cross-Platform App Development",
  "SaaS & Cloud Dashboards",
  "API & Backend Integration",
  "Android & iOS Compatibility",
  "Database Architecture",
  "App Maintenance & Support",
];

export function MobileAppsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0.4);
  const [selectedApp, setSelectedApp] = useState(APP_CATEGORIES[0]);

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
              03 · App Development
            </span>

            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-light tracking-[-0.035em] leading-[1.03]">
              Powerful Apps.{" "}
              <span className="font-medium text-gradient-aurora">
                Seamless Experiences.
              </span>
            </h2>

            <p className="text-base sm:text-lg leading-relaxed text-[#17171C]/75">
              Custom full-stack application development built for e-commerce,
              business management, booking platforms, healthcare, education,
              CRM, and enterprise IT workflows—with cloud APIs and responsive
              cross-platform support.
            </p>

            {/* Interactive App Type Switcher */}
            <div className="flex flex-wrap gap-2">
              {APP_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedApp(cat)}
                  className={`rounded-full px-3.5 py-2 text-xs font-medium transition-all ${
                    selectedApp === cat
                      ? "bg-[#5145CD] text-white shadow-md"
                      : "glass-light text-[#17171C]/80 hover:bg-white"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Platform & Engineering Capabilities */}
            <div className="flex flex-wrap gap-2 pt-1">
              {APP_CAPABILITIES.map((cap) => (
                <span
                  key={cap}
                  className="rounded-xl border border-[#17171C]/10 bg-white/55 px-3 py-1.5 text-xs font-medium text-[#17171C]/80"
                >
                  {cap}
                </span>
              ))}
            </div>

            <div className="flex flex-wrap gap-3.5">
              <MagneticButton
                href="/services/app-development"
                className="inline-flex items-center gap-2.5 rounded-full bg-[#17171C] px-7 py-3.5 text-sm font-medium text-white transition-colors hover:bg-[#5145CD]"
              >
                <span>Explore App Development</span>
                <ArrowUpRight className="h-4 w-4" />
              </MagneticButton>

              <MagneticButton
                href="/services/ai-video-creation"
                className="inline-flex items-center gap-2 rounded-full glass-light px-6 py-3.5 text-sm font-medium text-[#17171C] hover:bg-white"
              >
                <span>Explore AI Videos</span>
              </MagneticButton>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-[2.25rem] glass-light p-3 sm:p-6">
              <ServiceShowcaseStage
                variant="app"
                scrollProgress={scrollProgress}
                theme="light"
              />
              <div className="mt-2 text-center text-xs font-medium text-[#5145CD]">
                Active Application Preview: {selectedApp}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
