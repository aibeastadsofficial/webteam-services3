"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, ChevronDown, Menu, X } from "lucide-react";
import type { SiteSettings } from "@/types/agency";
import { MagneticButton } from "@/components/ui/MagneticButton";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services", hasDropdown: true },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Technologies", href: "/technologies" },
  { label: "Contact", href: "/contact" },
];

const SERVICE_SUBLINKS = [
  { label: "Website Design & Development", href: "/services/website-development" },
  { label: "Search Engine Optimization (SEO)", href: "/services/seo-services" },
  { label: "App Development", href: "/services/app-development" },
  { label: "Android & iOS Mobile Apps", href: "/services/mobile-applications" },
  { label: "AI Video Creation", href: "/services/ai-video-creation" },
  { label: "Software Development", href: "/services/software-development" },
  { label: "Digital Marketing", href: "/services/digital-marketing" },
  { label: "E-commerce Development", href: "/services/ecommerce-development" },
];

export function Navbar({ settings }: { settings: SiteSettings }) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [isDarkSection, setIsDarkSection] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  useEffect(() => {
    const detectNavTheme = () => {
      setScrolled(window.scrollY > 24);
      const probeY = 76;
      const darkSections = document.querySelectorAll<HTMLElement>(
        "[data-nav-theme='dark']"
      );
      let overDark = false;
      darkSections.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top <= probeY && rect.bottom >= probeY) {
          overDark = true;
        }
      });
      setIsDarkSection(overDark);
    };

    detectNavTheme();
    window.addEventListener("scroll", detectNavTheme, { passive: true });
    window.addEventListener("resize", detectNavTheme, { passive: true });
    return () => {
      window.removeEventListener("scroll", detectNavTheme);
      window.removeEventListener("resize", detectNavTheme);
    };
  }, [pathname]);

  useEffect(() => {
    setMobileOpen(false);
    setServicesOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  if (pathname?.startsWith("/admin")) {
    return null;
  }

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 px-4 pt-3 sm:px-6 sm:pt-4 pointer-events-none">
        <div
          className={`pointer-events-auto mx-auto flex max-w-[1380px] items-center justify-between rounded-full px-4 py-2.5 sm:px-6 sm:py-3 transition-all duration-300 ${
            isDarkSection
              ? "bg-[#080C26]/72 text-white border border-white/15 shadow-[0_18px_44px_-18px_rgba(0,0,0,0.6)] backdrop-blur-xl"
              : scrolled
                ? "bg-[#F8F7FA]/80 text-[#17171C] border border-[#17171C]/10 shadow-[0_18px_44px_-18px_rgba(23,27,72,0.14)] backdrop-blur-xl"
                : "bg-white/55 text-[#17171C] border border-white/60 shadow-[0_10px_30px_-15px_rgba(23,27,72,0.08)] backdrop-blur-lg"
          }`}
        >
          {/* Left: Company Logo */}
          <Link
            href="/"
            className="group flex items-center gap-2.5 focus:outline-none"
          >
            <span
              className="relative flex h-7 w-7 items-center justify-center rounded-full"
              style={{
                background:
                  "linear-gradient(135deg, #4868FF 0%, #5145CD 55%, #F5D6C4 100%)",
                boxShadow: "0 0 18px rgba(72, 104, 255, 0.45)",
              }}
            >
              <span className="h-2.5 w-2.5 rounded-full bg-white/95 transition-transform duration-300 group-hover:scale-110" />
            </span>
            <span className="font-display text-sm sm:text-base font-semibold tracking-[-0.02em] whitespace-nowrap">
              {settings.agencyName}
            </span>
          </Link>

          {/* Center: Navigation Links */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-7"
          >
            {NAV_LINKS.map((item) => {
              const active =
                item.href === "/"
                  ? pathname === "/"
                  : pathname?.startsWith(item.href);

              if (item.hasDropdown) {
                return (
                  <div
                    key={item.href}
                    className="relative"
                    onMouseEnter={() => setServicesOpen(true)}
                    onMouseLeave={() => setServicesOpen(false)}
                  >
                    <Link
                      href={item.href}
                      className={`inline-flex items-center gap-1 text-[13px] font-medium tracking-[-0.01em] transition-colors ${
                        active
                          ? isDarkSection
                            ? "text-[#FFE2B5]"
                            : "text-[#5145CD]"
                          : isDarkSection
                            ? "text-white/85 hover:text-white"
                            : "text-[#17171C]/80 hover:text-[#17171C]"
                      }`}
                    >
                      <span>{item.label}</span>
                      <ChevronDown className="h-3.5 w-3.5 opacity-70" />
                    </Link>

                    <AnimatePresence>
                      {servicesOpen ? (
                        <motion.div
                          initial={{ opacity: 0, y: 8, scale: 0.98 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: 6, scale: 0.98 }}
                          transition={{ duration: 0.18 }}
                          className={`absolute left-1/2 top-full mt-3 w-72 -translate-x-1/2 rounded-2xl p-2 ${
                            isDarkSection
                              ? "bg-[#0F1436]/95 border border-white/15 text-white shadow-2xl backdrop-blur-xl"
                              : "bg-white/95 border border-[#17171C]/10 text-[#17171C] shadow-2xl backdrop-blur-xl"
                          }`}
                        >
                          {SERVICE_SUBLINKS.map((sub) => (
                            <Link
                              key={sub.href}
                              href={sub.href}
                              className={`block rounded-xl px-3.5 py-2.5 text-xs font-medium transition-colors ${
                                pathname === sub.href
                                  ? isDarkSection
                                    ? "bg-[#4868FF]/25 text-[#FFE2B5]"
                                    : "bg-[#E5E0F2] text-[#5145CD]"
                                  : isDarkSection
                                    ? "text-white/80 hover:bg-white/10 hover:text-white"
                                    : "text-[#17171C]/80 hover:bg-[#F8F7FA] hover:text-[#17171C]"
                              }`}
                            >
                              {sub.label}
                            </Link>
                          ))}
                        </motion.div>
                      ) : null}
                    </AnimatePresence>
                  </div>
                );
              }

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`relative text-[13px] font-medium tracking-[-0.01em] transition-colors ${
                    active
                      ? isDarkSection
                        ? "text-[#FFE2B5]"
                        : "text-[#5145CD]"
                      : isDarkSection
                        ? "text-white/85 hover:text-white"
                        : "text-[#17171C]/80 hover:text-[#17171C]"
                  }`}
                >
                  {item.label}
                  {active ? (
                    <motion.span
                      layoutId="wts-nav-pill"
                      className={`absolute -bottom-1.5 left-0 right-0 h-[2px] rounded-full ${
                        isDarkSection ? "bg-[#FFE2B5]" : "bg-[#5145CD]"
                      }`}
                    />
                  ) : null}
                </Link>
              );
            })}
          </nav>

          {/* Right: Get a Quote + Mobile Toggle */}
          <div className="flex items-center gap-2.5">
            <MagneticButton
              href="/contact"
              className={`hidden sm:inline-flex items-center gap-1.5 rounded-full px-5 py-2 text-xs font-semibold tracking-[-0.01em] transition-all ${
                isDarkSection
                  ? "bg-white text-[#080C26] hover:bg-[#FFE2B5]"
                  : "bg-[#17171C] text-white hover:bg-[#5145CD]"
              }`}
            >
              <span>Get a Quote</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </MagneticButton>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              className={`inline-flex lg:hidden h-10 w-10 items-center justify-center rounded-full border transition-colors ${
                isDarkSection
                  ? "border-white/20 bg-white/10 text-white hover:bg-white/20"
                  : "border-[#17171C]/15 bg-white/80 text-[#17171C] hover:bg-[#17171C] hover:text-white"
              }`}
            >
              {mobileOpen ? (
                <X className="h-4 w-4" />
              ) : (
                <Menu className="h-4 w-4" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Premium Full-Screen Mobile Navigation Menu */}
      <AnimatePresence>
        {mobileOpen ? (
          <motion.div
            initial={{ opacity: 0, clipPath: "circle(0% at 92% 6%)" }}
            animate={{ opacity: 1, clipPath: "circle(150% at 92% 6%)" }}
            exit={{ opacity: 0, clipPath: "circle(0% at 92% 6%)" }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-40 flex flex-col justify-between bg-navy-cinema px-6 pb-8 pt-24 text-white lg:hidden overflow-y-auto"
          >
            <nav aria-label="Mobile Navigation" className="flex flex-col gap-1">
              {NAV_LINKS.map((item, idx) => {
                const active =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname?.startsWith(item.href);
                return (
                  <motion.div
                    key={item.href}
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.08 + idx * 0.045 }}
                  >
                    <Link
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className={`group flex items-baseline justify-between border-b border-white/10 py-3.5 font-display text-3xl font-light tracking-tight ${
                        active ? "text-[#FFE2B5]" : "text-white"
                      }`}
                    >
                      <span>{item.label}</span>
                      <span className="text-xs font-medium tracking-widest text-[#C5C7D0]">
                        0{idx + 1}
                      </span>
                    </Link>
                  </motion.div>
                );
              })}
            </nav>

            <div className="mt-6 space-y-5">
              <div className="flex flex-wrap gap-2">
                {SERVICE_SUBLINKS.map((sub) => (
                  <Link
                    key={sub.href}
                    href={sub.href}
                    onClick={() => setMobileOpen(false)}
                    className="rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs text-white/80 hover:border-[#4868FF] hover:text-white"
                  >
                    {sub.label}
                  </Link>
                ))}
              </div>

              <Link
                href="/contact"
                onClick={() => setMobileOpen(false)}
                className="flex w-full items-center justify-between rounded-full bg-white px-6 py-4 text-sm font-semibold text-[#080C26]"
              >
                <span>Get a Quote — Start Your Project</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>

              <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-[#C5C7D0]">
                <span>
                  {settings.officeAddress}, {settings.city}, {settings.state}
                </span>
                <a
                  href={`mailto:${settings.contactEmail}`}
                  className="hover:text-white"
                >
                  {settings.contactEmail}
                </a>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
