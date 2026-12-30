import type { Metadata } from "next";
import { getPageContent, getSiteSettings, listServices } from "@/lib/db";
import { TechnologiesSection } from "@/components/sections/TechnologiesSection";
import { ContactSection } from "@/components/sections/ContactSection";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const page = getPageContent("technologies");
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
  return {
    title: page?.seoTitle || "Technologies We Use — WEBTEAMSERVICES",
    description:
      page?.seoDescription ||
      "Modern React, Next.js, TypeScript, Python, Node.js, Flutter, React Native, Three.js, MySQL, PostgreSQL, Firebase, Supabase, AI, and Cloud technologies.",
    alternates: { canonical: `${baseUrl}/technologies` },
  };
}

const TECH_GROUPS = [
  {
    group: "Frontend & Interactive 3D",
    items: ["React", "Next.js", "TypeScript", "JavaScript", "Three.js"],
    desc: "Fast, accessible, SEO-ready web interfaces paired with GPU-accelerated 3D visuals.",
  },
  {
    group: "Mobile & Cross-Platform",
    items: ["Flutter", "React Native"],
    desc: "Smooth Android and iOS experiences built from unified, maintainable codebases.",
  },
  {
    group: "Backend & Intelligent Automation",
    items: ["Python", "Node.js", "Artificial Intelligence"],
    desc: "Scalable APIs, custom ERP/CRM business logic, and AI media or workflow automation.",
  },
  {
    group: "Databases & Cloud Infrastructure",
    items: ["PostgreSQL", "MySQL", "Supabase", "Firebase", "Cloud Technologies"],
    desc: "Structured relational data integrity, real-time sync, and resilient cloud hosting.",
  },
];

export default function TechnologiesPage() {
  const settings = getSiteSettings();
  const services = listServices();

  return (
    <div className="pt-20">
      <TechnologiesSection compact={false} />

      <section
        data-nav-theme="dark"
        className="bg-navy-cinema py-20 sm:py-28 text-white"
      >
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12 space-y-10">
          <div className="max-w-2xl space-y-3">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#FFE2B5]">
              Architecture Breakdown
            </span>
            <h2 className="font-display text-3xl sm:text-5xl font-light">
              Every Layer Engineered for Longevity.
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {TECH_GROUPS.map((g) => (
              <div key={g.group} className="rounded-3xl glass-dark p-7 space-y-4">
                <h3 className="font-display text-2xl font-medium text-white">
                  {g.group}
                </h3>
                <p className="text-sm text-[#C5C7D0] leading-relaxed">
                  {g.desc}
                </p>
                <div className="flex flex-wrap gap-2 pt-1">
                  {g.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 text-xs font-medium text-[#FFE2B5]"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ContactSection settings={settings} services={services} />
    </div>
  );
}
