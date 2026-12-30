import type { ServiceItem, SiteSettings } from "@/types/agency";

export function AgencyJsonLd({
  settings,
  services = [],
}: {
  settings: SiteSettings;
  services?: ServiceItem[];
}) {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": ["Organization", "LocalBusiness", "ProfessionalService"],
    name: settings.agencyName,
    description: settings.seoDescription,
    slogan: settings.tagline,
    url: baseUrl,
    email: settings.contactEmail,
    telephone: settings.phone,
    areaServed: [
      { "@type": "City", name: "Ongole" },
      { "@type": "State", name: "Andhra Pradesh" },
      { "@type": "Country", name: "India" },
    ],
    address: {
      "@type": "PostalAddress",
      streetAddress: settings.officeAddress,
      addressLocality: settings.city,
      addressRegion: settings.state,
      addressCountry: settings.country,
    },
    sameAs: Object.values(settings.socialLinks).filter(Boolean),
    hasOfferCatalog:
      services.length > 0
        ? {
            "@type": "OfferCatalog",
            name: "WEBTEAMSERVICES Digital & IT Solutions",
            itemListElement: services.map((s) => ({
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: s.title,
                description: s.shortDesc,
                url: `${baseUrl}/services/${s.slug}`,
              },
            })),
          }
        : undefined,
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
    />
  );
}
