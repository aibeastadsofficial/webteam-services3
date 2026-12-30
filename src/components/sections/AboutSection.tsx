"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";
import type { TeamMember } from "@/types/agency";
import { MagneticButton } from "@/components/ui/MagneticButton";

gsap.registerPlugin(ScrollTrigger);

const ServiceShowcaseStage = dynamic(
  () => import("@/components/three/ServiceShowcaseStage"),
  { ssr: false }
);

const VALUES = [
  {
    title: "Mission",
    body: "Combine clean software engineering, spatial 3D aesthetics, and practical AI automation so growing businesses compete at global standards.",
  },
  {
    title: "Vision",
    body: "Establish WEBTEAMSERVICES in Ongole, Andhra Pradesh as a trusted technology partner delivering websites, apps, software, and AI media.",
  },
  {
    title: "Creative & Technical Craft",
    body: "Every build prioritizes human readability, mobile-first ergonomics, maintainable architecture, and attentive post-launch customer support.",
  },
];

export function AboutSection({
  team,
  compact = false,
}: {
  team: TeamMember[];
  compact?: boolean;
}) {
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
      className="relative overflow-hidden bg-lavender-silk py-24 sm:py-32 text-[#17171C]"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12 space-y-16">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6 space-y-7">
            <span className="inline-block rounded-full glass-light px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#5145CD]">
              About WEBTEAMSERVICES
            </span>

            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-light tracking-[-0.035em] leading-[1.03]">
              Technology{" "}
              <span className="font-medium text-gradient-aurora">
                With Purpose.
              </span>
            </h2>

            <p className="text-base sm:text-lg leading-relaxed text-[#17171C]/75">
              Headquartered at Housing Board Colony, 4th Line, Ongole, Andhra
              Pradesh, WEBTEAMSERVICES unites technology, visual craft, and
              artificial intelligence to elevate how businesses connect with
              their customers online.
            </p>

            <div className="grid grid-cols-1 gap-4">
              {VALUES.map((v) => (
                <div key={v.title} className="rounded-2xl glass-light p-5">
                  <h3 className="text-sm font-semibold text-[#5145CD]">
                    {v.title}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-[#17171C]/75">
                    {v.body}
                  </p>
                </div>
              ))}
            </div>

            {compact ? (
              <MagneticButton
                href="/about"
                className="inline-flex items-center gap-2.5 rounded-full bg-[#17171C] px-7 py-3.5 text-sm font-medium text-white transition-colors hover:bg-[#5145CD]"
              >
                <span>Discover Our Story</span>
                <ArrowUpRight className="h-4 w-4" />
              </MagneticButton>
            ) : null}
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-[2.25rem] glass-light p-3 sm:p-6">
              <ServiceShowcaseStage
                variant="about"
                scrollProgress={scrollProgress}
                theme="light"
              />
            </div>
          </div>
        </div>

        {/* Core Studio Disciplines */}
        {team.length > 0 ? (
          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {team.map((pillar) => (
              <div key={pillar.id} className="rounded-3xl glass-light p-6 space-y-3">
                <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#5145CD]">
                  {pillar.role}
                </span>
                <h3 className="font-display text-2xl font-medium text-[#17171C]">
                  {pillar.name}
                </h3>
                <p className="text-sm leading-relaxed text-[#17171C]/75">
                  {pillar.bio}
                </p>
                <div className="pt-2 text-xs font-medium text-[#17171C]/60">
                  {pillar.specialty}
                </div>
              </div>
            ))}
          </div>
        ) : null}
      </div>
    </section>
  );
}
