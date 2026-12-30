import type { Metadata } from "next";
import { getSiteSettings, listProjects, listServices } from "@/lib/db";
import { PortfolioGridClient } from "@/components/sections/PortfolioGridClient";
import { ContactSection } from "@/components/sections/ContactSection";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
  return {
    title: "Portfolio — Demonstration Projects & Case Studies",
    description:
      "Explore WEBTEAMSERVICES demonstration websites, mobile applications, custom software dashboards, and AI video showcase concepts.",
    alternates: { canonical: `${baseUrl}/portfolio` },
  };
}

export default function PortfolioPage() {
  const settings = getSiteSettings();
  const projects = listProjects();
  const services = listServices();

  return (
    <div className="pt-20">
      <section
        data-nav-theme="light"
        className="bg-hero-aurora py-16 sm:py-24 text-[#17171C]"
      >
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12 space-y-10">
          <div className="max-w-3xl space-y-4">
            <span className="inline-block rounded-full glass-light px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#5145CD]">
              Featured Portfolio
            </span>
            <h1 className="font-display text-4xl sm:text-6xl lg:text-7xl font-light tracking-[-0.035em]">
              Designed to Impress.{" "}
              <span className="font-medium text-gradient-aurora">
                Built to Perform.
              </span>
            </h1>
            <p className="text-base sm:text-lg text-[#17171C]/75 leading-relaxed">
              The concepts below are clearly labeled demonstration projects
              created to illustrate our architecture, UI/UX design, mobile,
              software, and AI video production standards until verified client
              launches are published.
            </p>
          </div>

          <PortfolioGridClient projects={projects} />
        </div>
      </section>

      <ContactSection settings={settings} services={services} />
    </div>
  );
}
