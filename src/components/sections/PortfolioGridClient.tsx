"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { ProjectItem } from "@/types/agency";

const CATEGORIES = [
  "All",
  "Website Development",
  "IT Software",
  "Software Dashboard",
  "AI Video",
  "E-commerce",
  "Digital Marketing",
];

export function PortfolioGridClient({
  projects,
}: {
  projects: ProjectItem[];
}) {
  const [active, setActive] = useState("All");

  const filtered =
    active === "All"
      ? projects
      : projects.filter((p) => p.category === active);

  return (
    <div className="space-y-10">
      <div className="flex flex-wrap gap-2">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setActive(cat)}
            className={`rounded-full px-4 py-2 text-xs font-medium transition-all ${
              active === cat
                ? "bg-[#17171C] text-white shadow-md"
                : "glass-light text-[#17171C]/80 hover:bg-white"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-3xl glass-light p-10 text-center text-sm text-[#17171C]/70">
          No demonstration projects in this category yet. Check back soon or add
          one in the Admin CMS.
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-7 md:grid-cols-2">
          {filtered.map((project) => (
            <Link
              key={project.id}
              href={`/portfolio/${project.slug}`}
              className="group rounded-[2rem] glass-light p-5 transition-transform duration-300 hover:-translate-y-1.5"
            >
              <div className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-[#171B48]">
                <img
                  src={project.imageUrl}
                  alt={project.title}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute top-3 left-3 flex flex-wrap gap-2">
                  <span className="rounded-full bg-[#080C26]/80 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-white backdrop-blur-md">
                    {project.category}
                  </span>
                  {project.isDemonstration ? (
                    <span className="rounded-full bg-[#FFE2B5] px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-[#080C26]">
                      Demonstration Project
                    </span>
                  ) : null}
                </div>
              </div>

              <div className="mt-5 space-y-3">
                <div className="flex items-start justify-between gap-4">
                  <h2 className="font-display text-2xl sm:text-3xl font-medium text-[#17171C] group-hover:text-[#5145CD] transition-colors">
                    {project.title}
                  </h2>
                  <ArrowUpRight className="h-5 w-5 shrink-0 text-[#17171C]/40 group-hover:text-[#5145CD]" />
                </div>

                <p className="text-sm text-[#17171C]/75 leading-relaxed">
                  {project.shortDesc}
                </p>

                <div className="flex flex-wrap gap-1.5 pt-1">
                  {project.tags.map((t) => (
                    <span
                      key={t}
                      className="rounded-full bg-white/75 px-3 py-1 text-[11px] font-medium text-[#17171C]/80"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
