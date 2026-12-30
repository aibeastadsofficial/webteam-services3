import type { Metadata } from "next";
import { getSiteSettings } from "@/lib/db";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description:
    "Terms and Conditions governing website use, project proposals, and software services provided by WEBTEAMSERVICES.",
};

export default function TermsPage() {
  const settings = getSiteSettings();

  return (
    <section
      data-nav-theme="light"
      className="bg-hero-aurora pt-32 pb-24 text-[#17171C]"
    >
      <div className="mx-auto max-w-3xl px-5 sm:px-8 space-y-8">
        <div className="space-y-3">
          <span className="inline-block rounded-full glass-light px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#5145CD]">
            Legal Terms
          </span>
          <h1 className="font-display text-4xl sm:text-5xl font-light tracking-[-0.03em]">
            Terms &amp; Conditions
          </h1>
          <p className="text-sm text-[#17171C]/65">
            {settings.agencyName} · {settings.officeAddress}, {settings.city},{" "}
            {settings.state}, {settings.country}
          </p>
        </div>

        <div className="rounded-3xl glass-light p-7 sm:p-10 space-y-6 text-sm sm:text-base leading-relaxed text-[#17171C]/80">
          <div className="space-y-2">
            <h2 className="font-display text-xl font-medium text-[#17171C]">
              1. Scope of Digital Services
            </h2>
            <p>
              All website design, software engineering, mobile app development,
              SEO, AI video creation, and digital marketing engagements are
              governed by mutually agreed written scope proposals, timelines,
              and milestone deliverables.
            </p>
          </div>

          <div className="space-y-2">
            <h2 className="font-display text-xl font-medium text-[#17171C]">
              2. Demonstration Content &amp; Analytics
            </h2>
            <p>
              Sample portfolio case studies, illustrative SEO telemetry, and AI
              video previews displayed on this website are demonstration
              concepts illustrating technical capabilities and do not guarantee
              specific search engine rankings or revenue outcomes.
            </p>
          </div>

          <div className="space-y-2">
            <h2 className="font-display text-xl font-medium text-[#17171C]">
              3. Intellectual Property &amp; Contact
            </h2>
            <p>
              Upon full settlement of agreed project milestones, custom code
              and approved deliverables transfer according to the project
              agreement. Questions regarding these terms can be directed to{" "}
              <a
                href={`mailto:${settings.contactEmail}`}
                className="text-[#5145CD] underline"
              >
                {settings.contactEmail}
              </a>
              .
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
