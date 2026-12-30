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

const SOFTWARE_CAPABILITIES = [
  "Custom Software Development",
  "CRM Software",
  "ERP Solutions",
  "Business Management Systems",
  "SaaS Platforms",
  "Cloud-Based Applications",
  "API Development",
  "Business Process Automation",
  "Database Management",
];

export function SoftwareDevSection() {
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
      data-nav-theme="light"
      className="relative overflow-hidden bg-lavender-silk py-24 sm:py-32 text-[#17171C]"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6 order-2 lg:order-1">
            <div className="rounded-[2.25rem] glass-light p-3 sm:p-6">
              <ServiceShowcaseStage
                variant="software"
                scrollProgress={scrollProgress}
                theme="light"
              />
            </div>
          </div>

          <div className="lg:col-span-6 order-1 lg:order-2 space-y-7">
            <span className="inline-block rounded-full glass-light px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#5145CD]">
              06 · Software Development &amp; AI Automation
            </span>

            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-light tracking-[-0.035em] leading-[1.03]">
              Software Built{" "}
              <span className="font-medium text-gradient-aurora">
                Around Your Business.
              </span>
            </h2>

            <p className="text-base sm:text-lg leading-relaxed text-[#17171C]/75">
              Interconnected cloud architectures, custom CRM &amp; ERP suites,
              AI workflow automation, and resilient relational databases designed
              specifically around your operational rules.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              {SOFTWARE_CAPABILITIES.map((cap) => (
                <div
                  key={cap}
                  className="rounded-2xl glass-light px-3.5 py-3 text-xs font-medium text-[#17171C]/85"
                >
                  {cap}
                </div>
              ))}
            </div>

            <MagneticButton
              href="/services/software-development"
              className="inline-flex items-center gap-2.5 rounded-full bg-[#17171C] px-7 py-3.5 text-sm font-medium text-white transition-colors hover:bg-[#5145CD]"
            >
              <span>Develop Your Software</span>
              <ArrowUpRight className="h-4 w-4" />
            </MagneticButton>
          </div>
        </div>
      </div>
    </section>
  );
}
