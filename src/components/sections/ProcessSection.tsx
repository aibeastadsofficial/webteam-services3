"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const PROCESS_STAGES = [
  {
    step: "01",
    title: "Understand Your Requirements",
    desc: "Deep discovery of your business goals, target audience, workflows, and technical scope.",
    accent: "#4868FF",
  },
  {
    step: "02",
    title: "Research & Strategy",
    desc: "Information architecture, competitive benchmarking, SEO mapping, and technology selection.",
    accent: "#5145CD",
  },
  {
    step: "03",
    title: "UI/UX Design",
    desc: "Minimalist spatial interfaces, glassmorphic components, interactive prototypes, and mobile-first typography.",
    accent: "#F5D6C4",
  },
  {
    step: "04",
    title: "Development",
    desc: "Clean full-stack engineering across Next.js, Three.js, Flutter, Python, Node.js, and cloud databases.",
    accent: "#4868FF",
  },
  {
    step: "05",
    title: "Testing & Optimization",
    desc: "Cross-device responsiveness, Core Web Vitals tuning, security checks, and reduced-motion accessibility.",
    accent: "#FFE2B5",
  },
  {
    step: "06",
    title: "Launch & Support",
    desc: "Production deployment, analytics instrumentation, team training, and dependable ongoing maintenance.",
    accent: "#E5E0F2",
  },
];

export function ProcessSection({ compact = false }: { compact?: boolean }) {
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 80%", "end 30%"],
  });
  const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section
      ref={containerRef}
      data-nav-theme="dark"
      className="relative overflow-hidden bg-navy-cinema py-24 sm:py-32 text-white"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        <div className="mb-16 max-w-2xl space-y-4">
          <span className="inline-block rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#FFE2B5]">
            Our Development Process
          </span>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-light tracking-[-0.035em] leading-[1.03]">
            Six Stages From{" "}
            <span className="font-medium text-gradient-champagne">
              Concept to Scale.
            </span>
          </h2>
          {!compact ? (
            <p className="text-base sm:text-lg text-[#C5C7D0]">
              Every digital product follows a transparent, milestone-driven
              engineering rhythm.
            </p>
          ) : null}
        </div>

        {/* Animated Light Trail Timeline */}
        <div className="relative">
          {/* Desktop Connecting Light Trail */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute left-0 right-0 top-10 h-[2px] bg-white/10"
          >
            <motion.div
              style={{ scaleX: lineScale, transformOrigin: "left" }}
              className="h-full w-full bg-gradient-to-r from-[#5145CD] via-[#4868FF] to-[#FFE2B5]"
            />
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-6">
            {PROCESS_STAGES.map((stage, idx) => (
              <motion.div
                key={stage.step}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className="relative flex flex-col gap-4"
              >
                {/* Glowing 3D-like Stage Orb */}
                <div className="relative z-10 flex h-20 w-20 items-center justify-center rounded-full glass-dark">
                  <div
                    className="flex h-12 w-12 items-center justify-center rounded-full font-display text-sm font-semibold text-[#080C26]"
                    style={{
                      background: `radial-gradient(circle at 30% 30%, #FFFFFF 0%, ${stage.accent} 75%)`,
                      boxShadow: `0 0 28px ${stage.accent}88`,
                    }}
                  >
                    {stage.step}
                  </div>
                </div>

                <div className="rounded-3xl glass-dark p-5 flex-1 space-y-2">
                  <h3 className="font-display text-lg font-medium text-white leading-snug">
                    {stage.title}
                  </h3>
                  <p className="text-xs leading-relaxed text-[#C5C7D0]">
                    {stage.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
