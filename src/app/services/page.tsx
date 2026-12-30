import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { getSiteSettings, listServices } from "@/lib/db";
import { InteractiveServiceExplorer } from "@/components/sections/InteractiveServiceExplorer";
import { ContactSection } from "@/components/sections/ContactSection";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
  return {
    title: "Services — Website, SEO, Mobile Apps, AI Video & Software",
    description:
      "Explore WEBTEAMSERVICES capabilities: Website Development, SEO Services, App Development, Android & iOS Mobile Apps, AI Video Creation, Software Development, and Digital Marketing.",
    alternates: { canonical: `${baseUrl}/services` },
  };
}

export default function ServicesPage() {
  const settings = getSiteSettings();
  const services = listServices();

  return (
    <div className="pt-20">
      <section
        data-nav-theme="light"
        className="bg-hero-aurora py-16 sm:py-24 text-[#17171C]"
      >
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12 space-y-6">
          <span className="inline-block rounded-full glass-light px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#5145CD]">
            Complete Capabilities
          </span>
          <h1 className="font-display text-4xl sm:text-6xl lg:text-7xl font-light tracking-[-0.035em] max-w-4xl">
            Seven Core Disciplines.{" "}
            <span className="font-medium text-gradient-aurora">
              One Unified Team.
            </span>
          </h1>
          <p className="max-w-2xl text-base sm:text-lg text-[#17171C]/75 leading-relaxed">
            {settings.tagline} Explore each dedicated service experience below or
            jump directly into its 3D product showcase.
          </p>

          <div className="grid grid-cols-1 gap-5 pt-4 md:grid-cols-2 lg:grid-cols-3">
            {services.map((s) => (
              <Link
                key={s.id}
                href={`/services/${s.slug}`}
                className="group rounded-3xl glass-light p-7 flex flex-col justify-between gap-5 transition-transform duration-300 hover:-translate-y-1.5"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#5145CD]">
                      {s.number}
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-[#17171C]/50 group-hover:text-[#5145CD]" />
                  </div>
                  <h2 className="font-display text-2xl font-medium text-[#17171C]">
                    {s.title}
                  </h2>
                  <p className="text-sm text-[#17171C]/75 leading-relaxed">
                    {s.shortDesc}
                  </p>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {s.techStack.slice(0, 4).map((t) => (
                    <span
                      key={t}
                      className="rounded-full bg-white/70 px-2.5 py-1 text-[11px] font-medium text-[#17171C]/80"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <InteractiveServiceExplorer services={services} />
      <ContactSection settings={settings} services={services} />
    </div>
  );
}
