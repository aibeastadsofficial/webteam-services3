import type { Metadata } from "next";
import { getSiteSettings } from "@/lib/db";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Privacy Policy for WEBTEAMSERVICES — how we collect, use, and protect enquiry and contact information.",
};

export default function PrivacyPolicyPage() {
  const settings = getSiteSettings();

  return (
    <section
      data-nav-theme="light"
      className="bg-hero-aurora pt-32 pb-24 text-[#17171C]"
    >
      <div className="mx-auto max-w-3xl px-5 sm:px-8 space-y-8">
        <div className="space-y-3">
          <span className="inline-block rounded-full glass-light px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#5145CD]">
            Legal &amp; Privacy
          </span>
          <h1 className="font-display text-4xl sm:text-5xl font-light tracking-[-0.03em]">
            Privacy Policy
          </h1>
          <p className="text-sm text-[#17171C]/65">
            {settings.agencyName} · {settings.officeAddress}, {settings.city},{" "}
            {settings.state}, {settings.country}
          </p>
        </div>

        <div className="rounded-3xl glass-light p-7 sm:p-10 space-y-6 text-sm sm:text-base leading-relaxed text-[#17171C]/80">
          <div className="space-y-2">
            <h2 className="font-display text-xl font-medium text-[#17171C]">
              1. Information We Collect
            </h2>
            <p>
              When you submit a project enquiry on {settings.agencyName}, we
              collect the contact and project details you provide—such as your
              name, phone number, email address, company name, business
              category, selected services, estimated budget, and project
              description.
            </p>
          </div>

          <div className="space-y-2">
            <h2 className="font-display text-xl font-medium text-[#17171C]">
              2. How We Use Information
            </h2>
            <p>
              We use submitted information strictly to evaluate your project
              requirements, respond to consultations via email, phone, or
              WhatsApp, prepare technical proposals, and deliver requested IT
              and software services. We never sell personal data to third
              parties.
            </p>
          </div>

          <div className="space-y-2">
            <h2 className="font-display text-xl font-medium text-[#17171C]">
              3. Data Security &amp; Retention
            </h2>
            <p>
              Enquiry records are stored in protected server environments with
              role-restricted admin access. You may request deletion or update
              of your enquiry data at any time by contacting{" "}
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
