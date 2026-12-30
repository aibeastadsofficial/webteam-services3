import Link from "next/link";
import { ArrowUpRight, MapPin, Mail, Phone } from "lucide-react";
import type { SiteSettings } from "@/types/agency";

const SERVICE_LINKS = [
  { label: "Website Development", href: "/services/website-development" },
  { label: "SEO Services", href: "/services/seo-services" },
  { label: "App Development", href: "/services/app-development" },
  { label: "Mobile Applications", href: "/services/mobile-applications" },
  { label: "AI Video Creation", href: "/services/ai-video-creation" },
  { label: "Software Development", href: "/services/software-development" },
  { label: "Digital Marketing", href: "/services/digital-marketing" },
  { label: "E-commerce Development", href: "/services/ecommerce-development" },
];

export function Footer({ settings }: { settings: SiteSettings }) {
  return (
    <footer
      data-nav-theme="dark"
      className="border-t border-white/10 bg-[#080C26] text-white"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12 py-16 sm:py-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Brand & Taglines */}
          <div className="lg:col-span-4 space-y-5">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <span
                className="flex h-7 w-7 items-center justify-center rounded-full"
                style={{
                  background:
                    "linear-gradient(135deg, #4868FF 0%, #5145CD 55%, #F5D6C4 100%)",
                }}
              >
                <span className="h-2.5 w-2.5 rounded-full bg-white" />
              </span>
              <span className="font-display text-lg font-semibold tracking-tight">
                {settings.agencyName}
              </span>
            </Link>

            <p className="text-sm font-medium text-[#FFE2B5]">
              {settings.tagline}
            </p>
            <p className="max-w-sm text-sm leading-relaxed text-[#C5C7D0]">
              {settings.secondaryTagline} Intelligent websites, mobile
              applications, AI video production, software systems, and digital
              growth solutions.
            </p>

            <div className="space-y-2.5 pt-2 text-xs text-[#C5C7D0]">
              <div className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 shrink-0 text-[#FFE2B5] mt-0.5" />
                <span>
                  {settings.officeAddress}, {settings.city}, {settings.state},{" "}
                  {settings.country}.
                </span>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[#4868FF]" />
                <a
                  href={`mailto:${settings.contactEmail}`}
                  className="hover:text-white transition-colors"
                >
                  {settings.contactEmail}
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#F5D6C4]" />
                <a
                  href={`tel:${settings.phone}`}
                  className="hover:text-white transition-colors"
                >
                  {settings.phone}
                </a>
              </div>
            </div>
          </div>

          {/* Services Column */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C5C7D0]">
              Services
            </h3>
            <ul className="space-y-2.5 text-sm text-white/80">
              {SERVICE_LINKS.map((s) => (
                <li key={s.href}>
                  <Link
                    href={s.href}
                    className="hover:text-[#FFE2B5] transition-colors"
                  >
                    {s.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Column */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C5C7D0]">
              Company
            </h3>
            <ul className="space-y-2.5 text-sm text-white/80">
              <li>
                <Link href="/" className="hover:text-[#FFE2B5] transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="hover:text-[#FFE2B5] transition-colors"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/portfolio"
                  className="hover:text-[#FFE2B5] transition-colors"
                >
                  Portfolio
                </Link>
              </li>
              <li>
                <Link
                  href="/technologies"
                  className="hover:text-[#FFE2B5] transition-colors"
                >
                  Technologies
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="hover:text-[#FFE2B5] transition-colors"
                >
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal & Direct Action */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C5C7D0]">
              Connect &amp; Legal
            </h3>
            <ul className="space-y-2.5 text-sm text-white/80">
              <li>
                <Link
                  href="/privacy-policy"
                  className="hover:text-[#FFE2B5] transition-colors"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/terms"
                  className="hover:text-[#FFE2B5] transition-colors"
                >
                  Terms &amp; Conditions
                </Link>
              </li>
              <li>
                <Link
                  href="/admin/login"
                  className="hover:text-[#FFE2B5] transition-colors"
                >
                  Admin Portal
                </Link>
              </li>
            </ul>

            <div className="pt-2">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-5 py-2.5 text-xs font-medium text-white transition hover:bg-white hover:text-[#080C26]"
              >
                <span>Get a Free Consultation</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-white/10 pt-8 text-xs text-[#C5C7D0] sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {settings.agencyName}. All rights
            reserved.
          </p>
          <p>
            {settings.officeAddress}, {settings.city}, {settings.state},{" "}
            {settings.country}
          </p>
        </div>
      </div>
    </footer>
  );
}
