import {
  getSiteSettings,
  listAIVideos,
  listProjects,
  listServices,
  listTeam,
  listTestimonials,
} from "@/lib/db";
import { AgencyJsonLd } from "@/components/seo/AgencyJsonLd";
import { HeroSection } from "@/components/sections/HeroSection";
import { InteractiveServiceExplorer } from "@/components/sections/InteractiveServiceExplorer";
import { WebsiteShowcaseSection } from "@/components/sections/WebsiteShowcaseSection";
import { SeoDashboardSection } from "@/components/sections/SeoDashboardSection";
import { MobileAppsSection } from "@/components/sections/MobileAppsSection";
import { AiVideoSection } from "@/components/sections/AiVideoSection";
import { SoftwareDevSection } from "@/components/sections/SoftwareDevSection";
import { DigitalMarketingSection } from "@/components/sections/DigitalMarketingSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { TechnologiesSection } from "@/components/sections/TechnologiesSection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { ContactSection } from "@/components/sections/ContactSection";

export const dynamic = "force-dynamic";

export default function HomePage() {
  const settings = getSiteSettings();
  const services = listServices();
  const projects = listProjects();
  const aiVideos = listAIVideos();
  const testimonials = listTestimonials();
  const team = listTeam();

  return (
    <>
      <AgencyJsonLd settings={settings} services={services} />
      <HeroSection settings={settings} />
      <InteractiveServiceExplorer services={services} />
      <WebsiteShowcaseSection />
      <SeoDashboardSection />
      <MobileAppsSection />
      <AiVideoSection videos={aiVideos} />
      <SoftwareDevSection />
      <DigitalMarketingSection />
      <ProjectsSection projects={projects} />
      <AboutSection team={team} compact />
      <ProcessSection compact />
      <TechnologiesSection compact />
      <TestimonialsSection testimonials={testimonials} />
      <ContactSection settings={settings} services={services} />
    </>
  );
}
