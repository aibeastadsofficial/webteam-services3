import type { Metadata } from "next";
import { Inter, Manrope, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { getSiteSettings } from "@/lib/db";
import { SmoothScrollProvider } from "@/components/providers/SmoothScrollProvider";
import { CinematicLoader } from "@/components/ui/CinematicLoader";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { PageTransition } from "@/components/ui/PageTransition";
import { WhatsAppFloatingButton } from "@/components/ui/WhatsAppFloatingButton";

const jakarta = Plus_Jakarta_Sans({
  weight: ["300", "400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

const inter = Inter({
  weight: ["300", "400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const manrope = Manrope({
  weight: ["300", "400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

export async function generateMetadata(): Promise<Metadata> {
  const settings = getSiteSettings();
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

  return {
    metadataBase: new URL(baseUrl),
    title: {
      default: settings.seoTitle,
      template: `%s | ${settings.agencyName}`,
    },
    description: settings.seoDescription,
    keywords: [
      "Website development company in Ongole",
      "Software development company in Ongole",
      "SEO services in Ongole",
      "Mobile app development company",
      "AI video creation services",
      "Digital marketing company in Andhra Pradesh",
      "IT and software development services",
      "WEBTEAMSERVICES",
    ],
    alternates: {
      canonical: baseUrl,
    },
    openGraph: {
      title: settings.seoTitle,
      description: settings.seoDescription,
      type: "website",
      siteName: settings.agencyName,
      url: baseUrl,
      images: [settings.ogImage],
    },
    twitter: {
      card: "summary_large_image",
      title: settings.seoTitle,
      description: settings.seoDescription,
    },
  };
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const settings = getSiteSettings();

  return (
    <html
      lang="en"
      className={`${jakarta.variable} ${inter.variable} ${manrope.variable}`}
    >
      <body className="min-h-screen bg-[#F8F7FA] text-[#17171C] antialiased selection:bg-[#5145CD] selection:text-white">
        <SmoothScrollProvider>
          <CinematicLoader agencyName={settings.agencyName} />
          <Navbar settings={settings} />
          <PageTransition>
            <main className="min-h-screen">{children}</main>
          </PageTransition>
          <Footer settings={settings} />
          <WhatsAppFloatingButton settings={settings} />
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
