import type { Metadata } from "next";
import { getPageContent, getSiteSettings, listServices } from "@/lib/db";
import { ContactSection } from "@/components/sections/ContactSection";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const page = getPageContent("contact");
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
  return {
    title: page?.seoTitle || "Contact WEBTEAMSERVICES — Ongole, Andhra Pradesh",
    description:
      page?.seoDescription ||
      "Get in touch with WEBTEAMSERVICES at Housing Board Colony, 4th Line, Ongole, Andhra Pradesh for websites, apps, software, SEO, AI video, and marketing.",
    alternates: { canonical: `${baseUrl}/contact` },
  };
}

export default function ContactPage() {
  const settings = getSiteSettings();
  const services = listServices();

  return (
    <div className="pt-16">
      <ContactSection settings={settings} services={services} />
    </div>
  );
}
