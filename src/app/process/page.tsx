import type { Metadata } from "next";
import { getSiteSettings, listServices } from "@/lib/db";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { ContactSection } from "@/components/sections/ContactSection";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Our Development Process",
  description:
    "Explore the WEBTEAMSERVICES six-stage software and digital development process from requirements to launch and support.",
};

export default function ProcessPage() {
  const settings = getSiteSettings();
  const services = listServices();

  return (
    <div className="pt-20">
      <section
        data-nav-theme="light"
        className="bg-hero-aurora py-16 sm:py-24 text-[#17171C]"
      >
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12 space-y-5">
          <span className="inline-block rounded-full glass-light px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#5145CD]">
            Delivery Architecture
          </span>
          <h1 className="font-display text-4xl sm:text-6xl font-light tracking-[-0.035em] max-w-4xl">
            Six Structured Stages.{" "}
            <span className="font-medium text-gradient-aurora">
              Zero Guesswork.
            </span>
          </h1>
          <p className="max-w-2xl text-base sm:text-lg text-[#17171C]/75 leading-relaxed">
            Every website, mobile app, software build, and AI media project
            follows a transparent engineering rhythm from discovery through
            post-launch support.
          </p>
        </div>
      </section>

      <ProcessSection />
      <ContactSection settings={settings} services={services} />
    </div>
  );
}
