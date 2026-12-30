"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const TECHNOLOGIES = [
  { name: "React", category: "Frontend" },
  { name: "Next.js", category: "Full-Stack" },
  { name: "TypeScript", category: "Language" },
  { name: "JavaScript", category: "Language" },
  { name: "Python", category: "Backend & AI" },
  { name: "Node.js", category: "Backend" },
  { name: "Flutter", category: "Mobile" },
  { name: "React Native", category: "Mobile" },
  { name: "Three.js", category: "3D WebGL" },
  { name: "MySQL", category: "Database" },
  { name: "PostgreSQL", category: "Database" },
  { name: "Firebase", category: "Cloud & Auth" },
  { name: "Supabase", category: "Postgres Platform" },
  { name: "Artificial Intelligence", category: "AI & Automation" },
  { name: "Cloud Technologies", category: "Infrastructure" },
];

export function TechnologiesSection({ compact = true }: { compact?: boolean }) {
  const [activeTech, setActiveTech] = useState(TECHNOLOGIES[1]);

  return (
    <section
      data-nav-theme="light"
      className="relative overflow-hidden bg-hero-aurora py-24 sm:py-32 text-[#17171C]"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5 space-y-6">
            <span className="inline-block rounded-full glass-light px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#5145CD]">
              Technologies We Use
            </span>

            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-light tracking-[-0.035em] leading-[1.03]">
              Built With{" "}
              <span className="font-medium text-gradient-aurora">
                Proven Modern Stack.
              </span>
            </h2>

            <p className="text-base sm:text-lg leading-relaxed text-[#17171C]/75">
              Every website, mobile app, AI pipeline, and enterprise backend is
              built exclusively using modern, actively supported technologies.
            </p>

            <div className="rounded-3xl glass-light p-6 space-y-2">
              <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#5145CD]">
                {activeTech.category}
              </span>
              <div className="font-display text-3xl font-medium text-[#17171C]">
                {activeTech.name}
              </div>
              <p className="text-xs text-[#17171C]/70">
                Supported across WEBTEAMSERVICES engineering engagements.
              </p>
            </div>

            {compact ? (
              <Link
                href="/technologies"
                className="inline-flex items-center gap-2 rounded-full bg-[#17171C] px-6 py-3.5 text-sm font-medium text-white transition-colors hover:bg-[#5145CD]"
              >
                <span>Explore Full Tech Stack</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            ) : null}
          </div>

          {/* Orbital Ecosystem */}
          <div className="lg:col-span-7">
            <div className="relative mx-auto flex min-h-[420px] sm:min-h-[500px] max-w-[560px] items-center justify-center">
              {/* Outer Orbit Rings */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute h-[340px] w-[340px] sm:h-[440px] sm:w-[440px] rounded-full border border-[#5145CD]/20"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute h-[230px] w-[230px] sm:h-[290px] sm:w-[290px] rounded-full border border-[#4868FF]/25"
              />

              {/* Central Core WEBTEAMSERVICES Logo */}
              <div
                className="relative z-10 flex h-32 w-32 sm:h-36 sm:w-36 flex-col items-center justify-center rounded-full text-center shadow-2xl"
                style={{
                  background:
                    "linear-gradient(135deg, #080C26 0%, #171B48 60%, #5145CD 100%)",
                  boxShadow: "0 0 55px rgba(72, 104, 255, 0.35)",
                }}
              >
                <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#FFE2B5]">
                  Core
                </span>
                <span className="font-display text-xs sm:text-sm font-semibold text-white mt-0.5">
                  WEBTEAMSERVICES
                </span>
              </div>

              {/* Floating Orbital Tech Nodes */}
              <div className="absolute inset-0 flex flex-wrap items-center justify-center gap-2.5 p-4 sm:hidden">
                {TECHNOLOGIES.map((tech) => (
                  <button
                    key={tech.name}
                    type="button"
                    onClick={() => setActiveTech(tech)}
                    className={`rounded-full px-3.5 py-2 text-xs font-medium transition ${
                      activeTech.name === tech.name
                        ? "bg-[#5145CD] text-white"
                        : "glass-light text-[#17171C]"
                    }`}
                  >
                    {tech.name}
                  </button>
                ))}
              </div>

              <div className="hidden sm:block absolute inset-0">
                {TECHNOLOGIES.map((tech, idx) => {
                  const angle = (idx / TECHNOLOGIES.length) * Math.PI * 2;
                  const radius = idx % 2 === 0 ? 215 : 148;
                  const x = Math.cos(angle) * radius;
                  const y = Math.sin(angle) * radius;
                  const isActive = activeTech.name === tech.name;

                  return (
                    <motion.button
                      key={tech.name}
                      type="button"
                      onClick={() => setActiveTech(tech)}
                      animate={{
                        y: [y - 4, y + 4, y - 4],
                      }}
                      transition={{
                        duration: 4 + (idx % 3),
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                      style={{
                        left: `calc(50% + ${x}px)`,
                        top: `calc(50% + ${y}px)`,
                        transform: "translate(-50%, -50%)",
                      }}
                      className={`absolute z-20 whitespace-nowrap rounded-full px-3.5 py-1.5 text-xs font-medium transition-all ${
                        isActive
                          ? "bg-[#17171C] text-white scale-110 shadow-xl"
                          : "glass-light text-[#17171C] hover:scale-105 hover:bg-white"
                      }`}
                    >
                      {tech.name}
                    </motion.button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
