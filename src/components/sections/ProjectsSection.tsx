"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import type { ProjectItem } from "@/types/agency";
import { SplitTextReveal } from "@/components/ui/SplitTextReveal";

export function ProjectsSection({ projects }: { projects: ProjectItem[] }) {
  return (
    <section
      data-nav-theme="dark"
      className="relative overflow-hidden bg-navy-cinema py-24 sm:py-32 text-white"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        <div className="mb-12 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="space-y-3">
            <span className="inline-block rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#FFE2B5]">
              Featured Portfolio · Demonstration Concepts
            </span>
            <SplitTextReveal
              text="Designed to Impress. Built to Perform."
              className="font-display text-4xl sm:text-5xl lg:text-6xl font-light tracking-[-0.035em]"
            />
          </div>

          <Link
            href="/portfolio"
            className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-6 py-3 text-xs font-semibold text-white transition hover:bg-white hover:text-[#080C26]"
          >
            <span>Explore Full Gallery</span>
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        {/* Horizontal Swipeable / Scrollable 3D Device Gallery */}
        <div className="flex gap-6 overflow-x-auto pb-6 snap-x snap-mandatory no-scrollbar">
          {projects.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className="snap-start shrink-0 w-[85vw] sm:w-[440px] lg:w-[480px]"
            >
              <Link
                href={`/portfolio/${project.slug}`}
                className="group block h-full rounded-[2rem] glass-dark p-5 transition-transform duration-500 hover:-translate-y-2"
              >
                <div className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-[#171B48]">
                  <img
                    src={project.imageUrl}
                    alt={project.title}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute top-3 left-3 flex items-center gap-2">
                    <span className="rounded-full bg-[#080C26]/80 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-white backdrop-blur-md">
                      {project.category}
                    </span>
                    {project.isDemonstration ? (
                      <span className="rounded-full bg-[#FFE2B5]/90 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-[#080C26]">
                        Demonstration Project
                      </span>
                    ) : null}
                  </div>
                </div>

                <div className="mt-5 space-y-3">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="font-display text-2xl font-medium text-white group-hover:text-[#FFE2B5] transition-colors">
                      {project.title}
                    </h3>
                    <ArrowUpRight className="h-5 w-5 shrink-0 text-[#C5C7D0] group-hover:text-[#FFE2B5] transition-colors" />
                  </div>

                  <p className="text-sm leading-relaxed text-[#C5C7D0] line-clamp-2">
                    {project.shortDesc}
                  </p>

                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {project.tags.slice(0, 4).map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-white/15 bg-white/5 px-2.5 py-1 text-[11px] text-white/80"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
