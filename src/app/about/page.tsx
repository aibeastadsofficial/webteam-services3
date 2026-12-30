import type { Metadata } from "next";
import {
  getPageContent,
  getSiteSettings,
  listServices,
  listStats,
  listTeam,
} from "@/lib/db";
import { AboutSection } from "@/components/sections/AboutSection";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { ContactSection } from "@/components/sections/ContactSection";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const page = getPageContent("about");
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
  return {
    title: page?.seoTitle || "About WEBTEAMSERVICES — Ongole, Andhra Pradesh",
    description:
      page?.seoDescription ||
      "Learn about WEBTEAMSERVICES in Ongole, Andhra Pradesh — building websites, mobile apps, software, SEO, AI video, and digital marketing.",
    alternates: { canonical: `${baseUrl}/about` },
  };
}

export default function AboutPage() {
  const settings = getSiteSettings();
  const stats = listStats();
  const team = listTeam();
  const services = listServices();
  const page = getPageContent("about");

  return (
    <div className="pt-20">
      <section
        data-nav-theme="light"
        className="bg-hero-aurora py-16 sm:py-24 text-[#17171C]"
      >
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12 space-y-6">
          <span className="inline-block rounded-full glass-light px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#5145CD]">
            {page?.eyebrow || "Technology With Purpose"}
          </span>
          <h1 className="font-display text-4xl sm:text-6xl lg:text-7xl font-light tracking-[-0.035em] max-w-4xl">
            {page?.headline || "One Team. Endless Digital Possibilities."}
          </h1>
          <p className="max-w-2xl text-base sm:text-lg leading-relaxed text-[#17171C]/75">
            {page?.subheadline ||
              "Based at Housing Board Colony, 4th Line, Ongole, Andhra Pradesh, WEBTEAMSERVICES blends software engineering, interactive 3D craft, and AI creativity."}
          </p>

          <div className="grid grid-cols-2 gap-4 pt-6 sm:grid-cols-4">
            {stats.map((s) => (
              <div key={s.id} className="rounded-3xl glass-light p-5 space-y-1">
                <div className="font-display text-3xl sm:text-4xl font-medium text-[#5145CD]">
                  {s.prefix}
                  {s.value}
                  {s.suffix}
                </div>
                <div className="text-xs font-semibold text-[#17171C]">
                  {s.label}
                </div>
                <p className="text-[11px] text-[#17171C]/65">{s.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <AboutSection team={team} />
      <ProcessSection />
      <ContactSection settings={settings} services={services} />
    </div>
  );
}
