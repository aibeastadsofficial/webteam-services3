"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  CheckCircle2,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from "lucide-react";
import type { ServiceItem, SiteSettings } from "@/types/agency";
import { MagneticButton } from "@/components/ui/MagneticButton";

gsap.registerPlugin(ScrollTrigger);

const ServiceShowcaseStage = dynamic(
  () => import("@/components/three/ServiceShowcaseStage"),
  { ssr: false }
);

const BUDGET_RANGES = [
  "Under ₹25,000 / Starter",
  "₹25,000 – ₹75,000",
  "₹75,000 – ₹2,00,000",
  "₹2,00,000+ / Enterprise",
  "Flexible / Need Guidance",
];

const BUSINESS_CATEGORIES = [
  "Startup / SaaS",
  "Retail & E-commerce",
  "Real Estate & Interiors",
  "Healthcare & Clinics",
  "Education & EdTech",
  "Corporate / Enterprise",
  "Local Business / Services",
  "Creator / Media Brand",
];

export function ContactSection({
  settings,
  services,
}: {
  settings: SiteSettings;
  services: ServiceItem[];
}) {
  const sectionRef = useRef<HTMLElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0.5);

  const defaultServiceList =
    services.length > 0
      ? services.map((s) => s.title)
      : [
          "Website Design & Development",
          "Search Engine Optimization (SEO)",
          "App Development",
          "Android & iOS Mobile Applications",
          "AI Video Creation",
          "Software Development",
          "Digital Marketing",
        ];

  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [businessCategory, setBusinessCategory] = useState(
    BUSINESS_CATEGORIES[0]
  );
  const [selectedServices, setSelectedServices] = useState<string[]>([
    defaultServiceList[0],
  ]);
  const [budget, setBudget] = useState(BUDGET_RANGES[1]);
  const [description, setDescription] = useState("");
  const [websiteHoneypot, setWebsiteHoneypot] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: el,
        start: "top bottom",
        end: "bottom top",
        scrub: true,
        onUpdate: (self) => setScrollProgress(self.progress),
      });
    }, el);
    return () => ctx.revert();
  }, []);

  const toggleService = (title: string) => {
    setSelectedServices((prev) =>
      prev.includes(title) ? prev.filter((s) => s !== title) : [...prev, title]
    );
  };

  const whatsappDigits =
    settings.whatsappNumber.replace(/\D/g, "") || "919000000000";
  const whatsappUrl = `https://wa.me/${whatsappDigits}?text=${encodeURIComponent(
    `Hello ${settings.agencyName}, I would like a free consultation regarding: ${
      selectedServices.join(", ") || "Digital Services"
    }.`
  )}`;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    if (selectedServices.length === 0) {
      setErrorMsg("Please select at least one required service.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName,
          phone,
          email,
          company,
          businessCategory,
          services: selectedServices,
          service: selectedServices.join(", "),
          budget,
          description,
          website: websiteHoneypot,
        }),
      });
      const json = await res.json();
      if (!res.ok) {
        setErrorMsg(json.error || "Unable to submit enquiry.");
      } else {
        setSubmitted(true);
      }
    } catch {
      setErrorMsg("Network error while submitting enquiry. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="contact-section"
      ref={sectionRef}
      data-nav-theme="dark"
      className="relative overflow-hidden bg-navy-cinema py-24 sm:py-32 text-white"
    >
      {/* Background atmospheric glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 h-[540px] w-[540px] rounded-full bg-[#4868FF]/20 blur-[140px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-10 right-[-10%] h-[420px] w-[420px] rounded-full bg-[#FFE2B5]/12 blur-[120px]"
      />

      <div className="relative z-10 mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12 space-y-16">
        {/* Top Glowing Circular Ring + Final Cinematic CTA */}
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6 space-y-6">
            <span className="inline-block rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#FFE2B5]">
              Start Your Next Chapter
            </span>

            <h2 className="font-display text-4xl sm:text-6xl lg:text-[4.2rem] font-light tracking-[-0.035em] leading-[1.02]">
              Your Next Big Idea{" "}
              <span className="font-medium text-gradient-champagne">
                Starts Here.
              </span>
            </h2>

            <p className="text-lg sm:text-xl text-[#C5C7D0]">
              Let&apos;s build something extraordinary together.
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <MagneticButton
                href="#enquiry-form"
                className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-[#080C26] transition-colors hover:bg-[#FFE2B5]"
              >
                <span>Get a Free Consultation</span>
              </MagneticButton>

              <MagneticButton
                href={whatsappUrl}
                external
                className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-7 py-3.5 text-sm font-medium text-white backdrop-blur-md transition-colors hover:bg-[#4868FF]"
              >
                <MessageCircle className="h-4 w-4 text-[#FFE2B5]" />
                <span>Contact Us on WhatsApp</span>
              </MagneticButton>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 text-xs text-[#C5C7D0]">
              <div className="rounded-2xl glass-dark p-4 space-y-1">
                <MapPin className="h-4 w-4 text-[#FFE2B5]" />
                <div className="font-semibold text-white">Location</div>
                <p>
                  {settings.officeAddress}, {settings.city}, {settings.state},{" "}
                  {settings.country}
                </p>
              </div>

              <div className="rounded-2xl glass-dark p-4 space-y-1">
                <Phone className="h-4 w-4 text-[#4868FF]" />
                <div className="font-semibold text-white">Phone</div>
                <a
                  href={`tel:${settings.phone}`}
                  className="hover:text-white block"
                >
                  {settings.phone}
                </a>
              </div>

              <div className="rounded-2xl glass-dark p-4 space-y-1">
                <Mail className="h-4 w-4 text-[#F5D6C4]" />
                <div className="font-semibold text-white">Email</div>
                <a
                  href={`mailto:${settings.contactEmail}`}
                  className="hover:text-white block break-all"
                >
                  {settings.contactEmail}
                </a>
              </div>
            </div>
          </div>

          {/* 3D Glowing Ring & Reflection */}
          <div className="lg:col-span-6">
            <ServiceShowcaseStage
              variant="ring"
              scrollProgress={scrollProgress}
              theme="dark"
              className="h-[340px] sm:h-[420px] lg:h-[460px]"
            />
          </div>
        </div>

        {/* Project Enquiry Form */}
        <div
          id="enquiry-form"
          className="rounded-[2.25rem] glass-dark p-6 sm:p-10 lg:p-12"
        >
          {submitted ? (
            <div className="py-10 text-center space-y-4">
              <CheckCircle2 className="mx-auto h-12 w-12 text-[#FFE2B5]" />
              <h3 className="font-display text-3xl font-medium text-white">
                Enquiry Received
              </h3>
              <p className="mx-auto max-w-lg text-sm text-[#C5C7D0]">
                Thank you, {fullName}. Your project brief has been saved
                securely for our {settings.city} team. You can also continue the
                conversation immediately on WhatsApp.
              </p>
              <div className="flex flex-wrap justify-center gap-3 pt-2">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-xs font-semibold text-[#080C26]"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Continue on WhatsApp</span>
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setDescription("");
                  }}
                  className="rounded-full border border-white/20 px-6 py-3 text-xs font-medium text-white hover:bg-white/10"
                >
                  Submit Another Enquiry
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between border-b border-white/10 pb-5">
                <div>
                  <h3 className="font-display text-2xl sm:text-3xl font-light text-white">
                    Project Enquiry Brief
                  </h3>
                  <p className="text-xs sm:text-sm text-[#C5C7D0]">
                    Select one or multiple services and share your goals.
                  </p>
                </div>
                <span className="text-[11px] uppercase tracking-[0.2em] text-[#FFE2B5]">
                  WEBTEAMSERVICES · {settings.city}
                </span>
              </div>

              {/* Honeypot field */}
              <input
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={websiteHoneypot}
                onChange={(e) => setWebsiteHoneypot(e.target.value)}
                className="hidden"
                aria-hidden="true"
              />

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                <label className="space-y-2 text-xs font-medium text-[#C5C7D0]">
                  <span>Full Name *</span>
                  <input
                    required
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Your full name"
                    className="w-full rounded-2xl border border-white/15 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-white/35 focus:border-[#4868FF] focus:outline-none"
                  />
                </label>

                <label className="space-y-2 text-xs font-medium text-[#C5C7D0]">
                  <span>Phone Number *</span>
                  <input
                    required
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 90000 00000"
                    className="w-full rounded-2xl border border-white/15 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-white/35 focus:border-[#4868FF] focus:outline-none"
                  />
                </label>

                <label className="space-y-2 text-xs font-medium text-[#C5C7D0]">
                  <span>Email Address *</span>
                  <input
                    required
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@company.com"
                    className="w-full rounded-2xl border border-white/15 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-white/35 focus:border-[#4868FF] focus:outline-none"
                  />
                </label>

                <label className="space-y-2 text-xs font-medium text-[#C5C7D0]">
                  <span>Company Name</span>
                  <input
                    type="text"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="Organization or brand name"
                    className="w-full rounded-2xl border border-white/15 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-white/35 focus:border-[#4868FF] focus:outline-none"
                  />
                </label>

                <label className="space-y-2 text-xs font-medium text-[#C5C7D0]">
                  <span>Business Category</span>
                  <select
                    value={businessCategory}
                    onChange={(e) => setBusinessCategory(e.target.value)}
                    className="w-full rounded-2xl border border-white/15 bg-[#0F1436] px-4 py-3 text-sm text-white focus:border-[#4868FF] focus:outline-none"
                  >
                    {BUSINESS_CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="space-y-2 text-xs font-medium text-[#C5C7D0]">
                  <span>Estimated Budget *</span>
                  <select
                    value={budget}
                    onChange={(e) => setBudget(e.target.value)}
                    className="w-full rounded-2xl border border-white/15 bg-[#0F1436] px-4 py-3 text-sm text-white focus:border-[#4868FF] focus:outline-none"
                  >
                    {BUDGET_RANGES.map((b) => (
                      <option key={b} value={b}>
                        {b}
                      </option>
                    ))}
                  </select>
                </label>
              </div>

              {/* Multi-Select Required Services */}
              <div className="space-y-2.5">
                <span className="block text-xs font-medium text-[#C5C7D0]">
                  Required Services * (Select one or more)
                </span>
                <div className="flex flex-wrap gap-2">
                  {defaultServiceList.map((title) => {
                    const checked = selectedServices.includes(title);
                    return (
                      <button
                        key={title}
                        type="button"
                        onClick={() => toggleService(title)}
                        className={`rounded-full px-4 py-2 text-xs font-medium transition-all ${
                          checked
                            ? "bg-white text-[#080C26] shadow-md"
                            : "border border-white/15 bg-white/5 text-white/80 hover:bg-white/10"
                        }`}
                      >
                        {checked ? "✓ " : "+ "}
                        {title}
                      </button>
                    );
                  })}
                </div>
              </div>

              <label className="block space-y-2 text-xs font-medium text-[#C5C7D0]">
                <span>Project Description *</span>
                <textarea
                  required
                  rows={4}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Share your objectives, features, timeline, or languages (e.g., Telugu, Hindi, English for AI videos)..."
                  className="w-full rounded-2xl border border-white/15 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-white/35 focus:border-[#4868FF] focus:outline-none"
                />
              </label>

              {errorMsg ? (
                <p className="rounded-xl border border-red-400/30 bg-red-500/15 px-4 py-2.5 text-xs text-red-200">
                  {errorMsg}
                </p>
              ) : null}

              <div className="flex flex-wrap items-center justify-between gap-4">
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center gap-2.5 rounded-full bg-white px-8 py-4 text-sm font-semibold text-[#080C26] transition-colors hover:bg-[#FFE2B5] disabled:opacity-50"
                >
                  <Send className="h-4 w-4" />
                  <span>
                    {submitting ? "Sending Enquiry..." : "Submit Project Enquiry"}
                  </span>
                </button>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-xs font-medium text-[#FFE2B5] hover:underline"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Or send brief directly on WhatsApp</span>
                </a>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
