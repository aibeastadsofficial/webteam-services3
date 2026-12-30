import type {
  AIVideoItem,
  CompanyStat,
  MediaAsset,
  PageContent,
  ProjectItem,
  ServiceItem,
  SiteSettings,
  TeamMember,
  TestimonialItem,
} from "@/types/agency";

export const SEED_SETTINGS: SiteSettings = {
  id: "default",
  agencyName: "WEBTEAMSERVICES",
  tagline: "Building Digital Experiences Beyond Expectations.",
  secondaryTagline: "One Team. Endless Digital Possibilities.",
  heroIntro:
    "We build intelligent websites, powerful mobile applications, AI-driven content and digital solutions that transform businesses.",
  contactEmail: process.env.CONTACT_EMAIL_PLACEHOLDER || "hello@webteamservices.example",
  phone: process.env.CONTACT_PHONE_PLACEHOLDER || "+91 90000 00000",
  whatsappNumber: process.env.WHATSAPP_NUMBER_PLACEHOLDER || "919000000000",
  officeAddress: "Housing Board Colony, 4th Line",
  city: "Ongole",
  state: "Andhra Pradesh",
  country: "India",
  seoTitle:
    "WEBTEAMSERVICES — IT, Software Development, 3D Websites & AI Solutions in Ongole",
  seoDescription:
    "Website development company in Ongole, software development, SEO services, mobile app development, AI video creation, and digital marketing across Andhra Pradesh, India.",
  ogImage: "/images/project-3d.svg",
  socialLinks: {
    instagram: "https://instagram.com",
    dribbble: "https://dribbble.com",
    behance: "https://behance.net",
    linkedin: "https://linkedin.com",
    x: "https://x.com",
    github: "https://github.com",
    youtube: "https://youtube.com",
  },
  updatedAt: new Date().toISOString(),
};

export const SEED_STATS: CompanyStat[] = [
  {
    id: "stat-disciplines",
    label: "Core Digital Services",
    value: 7,
    suffix: "+",
    prefix: "",
    description: "Web, SEO, Apps, AI Video, Software & Digital Marketing",
    sortOrder: 1,
  },
  {
    id: "stat-stages",
    label: "Delivery Architecture",
    value: 6,
    suffix: "",
    prefix: "0",
    description: "Structured stages from discovery through launch & support",
    sortOrder: 2,
  },
  {
    id: "stat-tech",
    label: "Supported Technologies",
    value: 15,
    suffix: "+",
    prefix: "",
    description: "React, Next.js, Flutter, Python, Three.js, Postgres & Cloud",
    sortOrder: 3,
  },
  {
    id: "stat-languages",
    label: "AI Voiceover Languages",
    value: 3,
    suffix: "+",
    prefix: "",
    description: "Telugu, Hindi, English & multilingual localization workflows",
    sortOrder: 4,
  },
];

export const SEED_SERVICES: ServiceItem[] = [
  {
    id: "srv-web",
    slug: "website-development",
    number: "01",
    title: "Website Design & Development",
    headline: "Websites That Make an Impact.",
    shortDesc:
      "Cinematic 3D websites, high-converting business sites, e-commerce platforms, and custom web applications.",
    fullDesc:
      "We engineer flagship websites combining minimalist editorial typography, smooth 3D WebGL storytelling, responsive mobile-first layouts, and technical SEO foundations across business, corporate, e-commerce, real estate, interior design, portfolio, educational, and custom web application categories.",
    ctaLabel: "Explore Web Development",
    iconName: "Globe",
    colorTheme: "pearl",
    features: [
      "Business, Corporate & Portfolio Websites",
      "High-Converting E-commerce Platforms",
      "Real Estate, Interior Design & Educational Portals",
      "UI/UX Design & Interactive 3D Web Experiences",
    ],
    deliverables: [
      "Custom UI/UX Design System",
      "Next.js & TypeScript Production Build",
      "Mobile-First Responsive Experience",
      "Technical SEO, Sitemap & Schema Markup",
    ],
    techStack: ["React", "Next.js", "TypeScript", "Three.js", "Tailwind CSS"],
    timeline: "3–8 Weeks",
    startingPrice: "Custom Scope",
    sortOrder: 1,
    isFeatured: true,
  },
  {
    id: "srv-seo",
    slug: "seo-services",
    number: "02",
    title: "Search Engine Optimization (SEO)",
    headline: "Be Found. Be Chosen.",
    shortDesc:
      "On-page, off-page, technical, and local SEO built around clean site architecture and search visibility best practices.",
    fullDesc:
      "Our SEO engineering pairs Core Web Vitals speed optimization, semantic HTML, structured JSON-LD data, and local Google Business Profile optimization with ongoing keyword research, competitor analysis, and ethical content optimization—without unrealistic guarantees.",
    ctaLabel: "Improve Your Search Visibility",
    iconName: "Search",
    colorTheme: "lavender",
    features: [
      "On-Page SEO & Content Optimization",
      "Off-Page SEO & Authority Building",
      "Technical SEO, Core Web Vitals & Schema",
      "Local SEO & Google Business Profile Optimization",
    ],
    deliverables: [
      "Technical Site & Speed Audit",
      "Keyword Research & Competitor Analysis",
      "Metadata, Canonical & Structured Data Setup",
      "Local Search & Reporting Framework",
    ],
    techStack: ["Next.js", "Structured Data", "Core Web Vitals", "Analytics"],
    timeline: "Ongoing Monthly",
    startingPrice: "Custom Scope",
    sortOrder: 2,
    isFeatured: true,
  },
  {
    id: "srv-app",
    slug: "app-development",
    number: "03",
    title: "App Development",
    headline: "Powerful Apps. Seamless Experiences.",
    shortDesc:
      "Custom web, cross-platform, booking, healthcare, educational, CRM, and enterprise applications engineered for scale.",
    fullDesc:
      "From customer-facing booking and e-commerce applications to internal CRM, healthcare, and enterprise platforms, we design and build full-stack applications with secure APIs, real-time synchronization, and intuitive user interfaces.",
    ctaLabel: "Build Your Application",
    iconName: "Layers",
    colorTheme: "peach",
    features: [
      "E-commerce & Booking Applications",
      "Business Management & CRM Applications",
      "Healthcare & Educational Platforms",
      "API & Cloud Backend Integration",
    ],
    deliverables: [
      "Product Architecture & Wireframes",
      "Frontend & Backend Application Codebase",
      "REST / GraphQL API & Database Schema",
      "Maintenance, Monitoring & Support",
    ],
    techStack: ["React", "Next.js", "Node.js", "Python", "PostgreSQL"],
    timeline: "6–12 Weeks",
    startingPrice: "Custom Scope",
    sortOrder: 3,
    isFeatured: true,
  },
  {
    id: "srv-mobile",
    slug: "mobile-applications",
    number: "04",
    title: "Android & iOS Mobile Applications",
    headline: "Mobile Experiences Built for Every Hand.",
    shortDesc:
      "Native-grade Android & iOS mobile apps built with Flutter and React Native, backed by reliable APIs and ongoing support.",
    fullDesc:
      "We craft smooth, responsive Android and iOS mobile applications using Flutter and React Native—combining refined mobile UI/UX, offline resilience, push notifications, payment workflows, and long-term app store maintenance.",
    ctaLabel: "Build Your Mobile App",
    iconName: "Smartphone",
    colorTheme: "indigo",
    features: [
      "Android & iOS App Development",
      "Flutter & React Native Cross-Platform Builds",
      "API, Push Notification & Cloud Integration",
      "App Store Release & Maintenance Support",
    ],
    deliverables: [
      "Mobile UI/UX Prototypes",
      "Android (.aab) & iOS (.ipa) Builds",
      "Secure Auth & API Integration",
      "Post-Launch Maintenance & Updates",
    ],
    techStack: ["Flutter", "React Native", "Firebase", "Supabase", "Node.js"],
    timeline: "6–14 Weeks",
    startingPrice: "Custom Scope",
    sortOrder: 4,
    isFeatured: true,
  },
  {
    id: "srv-ai-video",
    slug: "ai-video-creation",
    number: "05",
    title: "AI Video Creation",
    headline: "Imagination Meets Artificial Intelligence.",
    shortDesc:
      "Cinematic promotional videos, AI spokesperson explainers, product ads, social reels, and multilingual voiceovers in Telugu, Hindi & English.",
    fullDesc:
      "WEBTEAMSERVICES blends AI video generation, scriptwriting, visual direction, and multilingual voiceover synthesis to produce high-impact business promotional videos, product advertisements, Instagram reels, AI spokesperson intros, and brand stories in Telugu, Hindi, English, and more.",
    ctaLabel: "Create Your AI Video",
    iconName: "Film",
    colorTheme: "navy",
    features: [
      "Business Promotional & Corporate Intro Videos",
      "AI Spokesperson & Multilingual Voiceover (Telugu, Hindi, English)",
      "Product Advertisements & AI Product Visuals",
      "Instagram Reels & Cinematic Brand Stories",
    ],
    deliverables: [
      "Concept Script & Storyboard",
      "AI Visual Generation & Motion Editing",
      "Multilingual Voiceover & Subtitles",
      "Vertical (9:16) & Widescreen (16:9) Exports",
    ],
    techStack: ["Artificial Intelligence", "Generative Video", "Multilingual Audio"],
    timeline: "5–14 Days",
    startingPrice: "Custom Scope",
    sortOrder: 5,
    isFeatured: true,
  },
  {
    id: "srv-software",
    slug: "software-development",
    number: "06",
    title: "Software Development",
    headline: "Software Built Around Your Business.",
    shortDesc:
      "Custom software, CRM & ERP solutions, SaaS platforms, AI automation workflows, cloud apps, and resilient databases.",
    fullDesc:
      "We architect tailored software systems designed around your exact operational workflows—including custom CRM and ERP suites, SaaS products, AI automation solutions, cloud-hosted platforms, API ecosystems, and relational databases with MySQL and PostgreSQL.",
    ctaLabel: "Develop Your Software",
    iconName: "Cpu",
    colorTheme: "purple",
    features: [
      "Custom Software, CRM & ERP Solutions",
      "SaaS Platforms & Cloud-Based Applications",
      "Business Process & AI Automation Solutions",
      "API Development & Database Management",
    ],
    deliverables: [
      "System Architecture Blueprint",
      "Custom Modules & Role-Based Dashboards",
      "Automated Workflows & API Integrations",
      "PostgreSQL / MySQL Database & Cloud Deployment",
    ],
    techStack: ["Python", "Node.js", "PostgreSQL", "MySQL", "Cloud Technologies"],
    timeline: "8–16 Weeks",
    startingPrice: "Custom Scope",
    sortOrder: 6,
    isFeatured: true,
  },
  {
    id: "srv-marketing",
    slug: "digital-marketing",
    number: "07",
    title: "Digital Marketing",
    headline: "Turn Attention Into Growth.",
    shortDesc:
      "Performance-focused Meta Ads, Google Ads, social media marketing, lead generation, content marketing, and automation.",
    fullDesc:
      "Connect your brand with the right audience across Andhra Pradesh and global markets through targeted Meta Ads, Google Ads, social media campaigns, conversion-oriented landing pages, content strategy, and marketing automation funnels.",
    ctaLabel: "Launch Your Campaign",
    iconName: "TrendingUp",
    colorTheme: "peach",
    features: [
      "Meta Ads & Google Ads Management",
      "Social Media & Content Marketing",
      "Lead Generation & Brand Promotion",
      "Performance Marketing & Automation",
    ],
    deliverables: [
      "Campaign Strategy & Audience Targeting",
      "Ad Creatives & Conversion Landing Pages",
      "Pixel, Tag & Lead Tracking Setup",
      "Transparent Campaign Activity Reports",
    ],
    techStack: ["Meta Ads", "Google Ads", "Marketing Automation", "Analytics"],
    timeline: "Ongoing Monthly",
    startingPrice: "Custom Scope",
    sortOrder: 7,
    isFeatured: true,
  },
  {
    id: "srv-ecommerce",
    slug: "ecommerce-development",
    number: "08",
    title: "E-commerce Development",
    headline: "Storefronts Engineered to Convert.",
    shortDesc:
      "Scalable online stores, custom product configurators, secure checkout flows, inventory management, and conversion-focused UI/UX.",
    fullDesc:
      "We build modern e-commerce platforms tailored for D2C brands, retail catalogs, and multi-vendor marketplaces—combining fast Next.js storefronts, interactive 3D product previews, payment gateway integration, inventory dashboards, and technical SEO.",
    ctaLabel: "Build Your E-commerce Store",
    iconName: "ShoppingBag",
    colorTheme: "lavender",
    features: [
      "Custom Storefronts & D2C Brand Shops",
      "Interactive 3D Product Showcases",
      "Checkout, Cart & Order Management",
      "Inventory, Analytics & Payment Integration",
    ],
    deliverables: [
      "Conversion-Focused UI/UX Design",
      "Next.js E-commerce Architecture",
      "Product Catalog & Admin Management",
      "SEO Schema, Speed & Mobile Optimization",
    ],
    techStack: ["Next.js", "React", "TypeScript", "PostgreSQL", "Three.js"],
    timeline: "4–10 Weeks",
    startingPrice: "Custom Scope",
    sortOrder: 8,
    isFeatured: true,
  },
];

export const SEED_PROJECTS: ProjectItem[] = [
  {
    id: "proj-web-dev",
    slug: "aura-web-development-demo",
    title: "Aura Corporate Web Platform",
    client: "Demonstration Concept — WEBTEAMSERVICES",
    category: "Web Development",
    year: "2026",
    isDemonstration: true,
    shortDesc:
      "Demonstration interactive 3D corporate & editorial website featuring smooth WebGL storytelling and responsive glassmorphic UI.",
    challenge:
      "Illustrate how modern IT and enterprise brands can replace static brochure templates with an Apple-style product launch web experience.",
    solution:
      "Built an interactive React Three Fiber showcase synchronized with GSAP ScrollTrigger, semantic Next.js App Router pages, and clean Core Web Vitals.",
    outcome:
      "Demonstration project showcasing WEBTEAMSERVICES capabilities in custom Web Development, UI/UX design, and technical SEO.",
    metrics: [
      { label: "Project Status", value: "Demo" },
      { label: "Category", value: "Web Dev" },
      { label: "Stack", value: "Next.js 16" },
    ],
    imageUrl: "/images/project-3d.svg",
    hoverVideoUrl: "",
    galleryImages: ["/images/project-3d.svg", "/images/project-ecommerce.svg"],
    beforeImageUrl: "/images/project-3d.svg",
    afterImageUrl: "/images/project-ecommerce.svg",
    beforeLabel: "Wireframe Architecture",
    afterLabel: "Interactive 3D Website",
    liveUrl: "",
    tags: ["Next.js", "Three.js", "Web Development", "UI/UX Design"],
    isFeatured: true,
    sortOrder: 1,
  },
  {
    id: "proj-app-dev",
    slug: "cloudops-app-development-demo",
    title: "CloudOps Business & CRM App",
    client: "Demonstration Concept — WEBTEAMSERVICES",
    category: "App Development",
    year: "2026",
    isDemonstration: true,
    shortDesc:
      "Demonstration custom business application unifying client portals, booking workflows, CRM pipelines, and cloud API dashboards.",
    challenge:
      "Illustrate how growing businesses can centralize client delivery, role-based permissions, and workflow automation in one scalable application.",
    solution:
      "Engineered a modular Next.js, Python, and Node.js application architecture backed by PostgreSQL, REST APIs, and responsive dashboards.",
    outcome:
      "Interactive demonstration illustrating our end-to-end App Development, database modeling, and cloud engineering workflow.",
    metrics: [
      { label: "Project Status", value: "Demo" },
      { label: "Category", value: "App Dev" },
      { label: "Stack", value: "Python · Node.js" },
    ],
    imageUrl: "/images/project-fintech.svg",
    hoverVideoUrl: "",
    galleryImages: ["/images/project-fintech.svg", "/images/project-3d.svg"],
    beforeImageUrl: "",
    afterImageUrl: "",
    beforeLabel: "Before",
    afterLabel: "After",
    liveUrl: "",
    tags: ["App Development", "Python", "Node.js", "PostgreSQL", "CRM"],
    isFeatured: true,
    sortOrder: 2,
  },
  {
    id: "proj-ai-videos",
    slug: "lumina-ai-videos-demo",
    title: "Lumina Multilingual AI Videos",
    client: "Demonstration Concept — WEBTEAMSERVICES",
    category: "AI Videos",
    year: "2026",
    isDemonstration: true,
    shortDesc:
      "Demonstration AI video production pipeline creating product promos, AI spokesperson explainers, and reels in Telugu, Hindi, and English.",
    challenge:
      "Enable regional and national brands to launch studio-grade product ads and social reels across multiple languages rapidly.",
    solution:
      "Combined AI-generated product visuals, cinematic motion pacing, and synchronized multilingual voiceovers for 16:9 and 9:16 formats.",
    outcome:
      "Demonstration showcase highlighting WEBTEAMSERVICES AI Videos & multilingual content production capabilities.",
    metrics: [
      { label: "Project Status", value: "Demo" },
      { label: "Languages", value: "TE · HI · EN" },
      { label: "Formats", value: "16:9 & 9:16" },
    ],
    imageUrl: "/images/project-3d.svg",
    hoverVideoUrl: "",
    galleryImages: ["/images/project-3d.svg", "/images/project-ecommerce.svg"],
    beforeImageUrl: "",
    afterImageUrl: "",
    beforeLabel: "Before",
    afterLabel: "After",
    liveUrl: "",
    tags: ["AI Videos", "Telugu & Hindi", "Spokesperson", "Reels"],
    isFeatured: true,
    sortOrder: 3,
  },
  {
    id: "proj-seo",
    slug: "vanguard-seo-architecture-demo",
    title: "Vanguard Technical SEO System",
    client: "Demonstration Concept — WEBTEAMSERVICES",
    category: "SEO",
    year: "2026",
    isDemonstration: true,
    shortDesc:
      "Demonstration technical SEO, semantic schema, Core Web Vitals, and local search architecture built for clean organic discoverability.",
    challenge:
      "Showcase how structured JSON-LD data, semantic HTML, internal linking, and local Google Business optimization improve crawlability.",
    solution:
      "Implemented dynamic sitemaps, canonical metadata, structured service/local schemas, and illustrative search visibility telemetry.",
    outcome:
      "Demonstration project illustrating ethical Technical, On-Page, and Local SEO engineering practices.",
    metrics: [
      { label: "Project Status", value: "Demo" },
      { label: "Category", value: "SEO" },
      { label: "Focus", value: "Technical + Local" },
    ],
    imageUrl: "/images/project-fintech.svg",
    hoverVideoUrl: "",
    galleryImages: ["/images/project-fintech.svg", "/images/project-3d.svg"],
    beforeImageUrl: "",
    afterImageUrl: "",
    beforeLabel: "Before",
    afterLabel: "After",
    liveUrl: "",
    tags: ["SEO", "Technical SEO", "Local SEO", "Structured Data"],
    isFeatured: true,
    sortOrder: 4,
  },
  {
    id: "proj-digital-marketing",
    slug: "pulse-digital-marketing-demo",
    title: "Pulse Performance Ad Funnel",
    client: "Demonstration Concept — WEBTEAMSERVICES",
    category: "Digital Marketing",
    year: "2026",
    isDemonstration: true,
    shortDesc:
      "Demonstration Meta Ads, Google Ads, social media creative, and automated lead-capture landing system.",
    challenge:
      "Demonstrate how cohesive ad creatives, conversion landing pages, and lead routing connect attention directly to qualified enquiries.",
    solution:
      "Designed multi-channel campaign structures, pixel/event tracking blueprints, and automated WhatsApp & CRM enquiry routing.",
    outcome:
      "Demonstration concept illustrating full-funnel Digital Marketing and campaign creative engineering.",
    metrics: [
      { label: "Project Status", value: "Demo" },
      { label: "Channels", value: "Meta · Google" },
      { label: "Focus", value: "Lead Gen" },
    ],
    imageUrl: "/images/project-ecommerce.svg",
    hoverVideoUrl: "",
    galleryImages: ["/images/project-ecommerce.svg", "/images/project-fintech.svg"],
    beforeImageUrl: "",
    afterImageUrl: "",
    beforeLabel: "Before",
    afterLabel: "After",
    liveUrl: "",
    tags: ["Digital Marketing", "Meta Ads", "Google Ads", "Automation"],
    isFeatured: true,
    sortOrder: 5,
  },
  {
    id: "proj-ecommerce",
    slug: "velora-ecommerce-storefront-demo",
    title: "Velora 3D E-commerce Storefront",
    client: "Demonstration Concept — WEBTEAMSERVICES",
    category: "E-commerce",
    year: "2026",
    isDemonstration: true,
    shortDesc:
      "Demonstration D2C e-commerce platform combining interactive 3D product inspection, fast catalog filtering, and streamlined checkout.",
    challenge:
      "Illustrate how retail and D2C brands can elevate online shopping beyond flat grids with smooth 3D presentation and fast mobile checkout.",
    solution:
      "Built a responsive Next.js catalog storefront with interactive product views, structured product metadata, and admin inventory management.",
    outcome:
      "Demonstration project illustrating custom E-commerce Development and conversion-focused UI/UX.",
    metrics: [
      { label: "Project Status", value: "Demo" },
      { label: "Category", value: "E-commerce" },
      { label: "Stack", value: "Next.js · 3D" },
    ],
    imageUrl: "/images/project-ecommerce.svg",
    hoverVideoUrl: "",
    galleryImages: ["/images/project-ecommerce.svg", "/images/project-3d.svg"],
    beforeImageUrl: "/images/project-3d.svg",
    afterImageUrl: "/images/project-ecommerce.svg",
    beforeLabel: "Wireframe",
    afterLabel: "3D Storefront",
    liveUrl: "",
    tags: ["E-commerce", "Next.js", "Three.js", "Storefront UI"],
    isFeatured: true,
    sortOrder: 6,
  },
];

export const SEED_AI_VIDEOS: AIVideoItem[] = [
  {
    id: "aiv-promo",
    title: "Brand Launch Film — AI Product Showcase",
    category: "Business Promotional Video",
    language: "English & Telugu",
    duration: "0:45",
    thumbnailUrl: "/images/project-3d.svg",
    videoUrl: "",
    description:
      "Demonstration concept showcasing cinematic AI product lighting, sleek voiceover narration, and animated brand typography.",
    isDemonstration: true,
    isFeatured: true,
    sortOrder: 1,
  },
  {
    id: "aiv-spokesperson",
    title: "Multilingual AI Spokesperson Explainer",
    category: "AI Spokesperson Video",
    language: "Telugu · Hindi · English",
    duration: "1:00",
    thumbnailUrl: "/images/project-fintech.svg",
    videoUrl: "",
    description:
      "Demonstration presenter-led software explainer localized simultaneously for Telugu, Hindi, and English audiences.",
    isDemonstration: true,
    isFeatured: true,
    sortOrder: 2,
  },
  {
    id: "aiv-reels",
    title: "Vertical E-Commerce Social Reel",
    category: "Instagram Reels & Social Ads",
    language: "Hindi & English",
    duration: "0:25",
    thumbnailUrl: "/images/project-ecommerce.svg",
    videoUrl: "",
    description:
      "Demonstration 9:16 high-retention product commercial tailored for Meta Ads and Instagram Reels.",
    isDemonstration: true,
    isFeatured: true,
    sortOrder: 3,
  },
  {
    id: "aiv-corporate",
    title: "Corporate Architecture & Story Film",
    category: "Corporate Introduction Video",
    language: "English",
    duration: "1:15",
    thumbnailUrl: "/images/project-mobile.svg",
    videoUrl: "",
    description:
      "Demonstration corporate overview film combining AI-generated architectural scenes and synchronized kinetic captions.",
    isDemonstration: true,
    isFeatured: true,
    sortOrder: 4,
  },
];

// Intentionally empty by default: no fabricated client names, ratings, or testimonials.
// Verified client testimonials can be published anytime through the Admin Dashboard.
export const SEED_TESTIMONIALS: TestimonialItem[] = [];

export const SEED_TEAM: TeamMember[] = [
  {
    id: "pillar-web",
    name: "Web & 3D Engineering",
    role: "Frontend, WebGL & UI/UX",
    bio: "Crafting responsive Next.js platforms, interactive Three.js product showcases, and editorial user interfaces.",
    imageUrl: "/images/project-3d.svg",
    specialty: "Next.js · React · Three.js · GSAP",
    sortOrder: 1,
  },
  {
    id: "pillar-apps",
    name: "Mobile & Software Systems",
    role: "Android, iOS, CRM & SaaS",
    bio: "Building dependable cross-platform apps, cloud backends, custom CRM/ERP software, and relational databases.",
    imageUrl: "/images/project-mobile.svg",
    specialty: "Flutter · React Native · Python · PostgreSQL",
    sortOrder: 2,
  },
  {
    id: "pillar-ai",
    name: "AI Media & Growth",
    role: "AI Video, SEO & Digital Marketing",
    bio: "Combining generative AI video production, multilingual voiceovers, technical SEO, and targeted ad campaigns.",
    imageUrl: "/images/project-fintech.svg",
    specialty: "AI Video · SEO · Meta & Google Ads",
    sortOrder: 3,
  },
];

export const SEED_MEDIA: MediaAsset[] = [
  {
    id: "med-1",
    title: "3D Spatial Commerce Visual",
    url: "/images/project-ecommerce.svg",
    type: "image",
    category: "Portfolio",
    altText: "WEBTEAMSERVICES 3D E-commerce Showcase",
    createdAt: new Date().toISOString(),
  },
  {
    id: "med-2",
    title: "Mobile App Suite Visual",
    url: "/images/project-mobile.svg",
    type: "image",
    category: "Portfolio",
    altText: "WEBTEAMSERVICES Android and iOS App Showcase",
    createdAt: new Date().toISOString(),
  },
  {
    id: "med-3",
    title: "Cloud Software Dashboard Visual",
    url: "/images/project-fintech.svg",
    type: "image",
    category: "Portfolio",
    altText: "WEBTEAMSERVICES Custom Software Dashboard Showcase",
    createdAt: new Date().toISOString(),
  },
  {
    id: "med-4",
    title: "AI Video & Interactive 3D Visual",
    url: "/images/project-3d.svg",
    type: "image",
    category: "AI Video",
    altText: "WEBTEAMSERVICES AI Video Creation Showcase",
    createdAt: new Date().toISOString(),
  },
];

export const SEED_PAGES: PageContent[] = [
  {
    slug: "home",
    title: "Home",
    eyebrow: "WEBTEAMSERVICES · Ongole, Andhra Pradesh",
    headline: "Your Vision. Our Technology.",
    subheadline:
      "We build intelligent websites, powerful mobile applications, AI-driven content and digital solutions that transform businesses.",
    content: {
      primaryTagline: "Building Digital Experiences Beyond Expectations.",
      secondaryTagline: "One Team. Endless Digital Possibilities.",
    },
    seoTitle:
      "WEBTEAMSERVICES — Cinematic 3D Websites, Software, Mobile Apps & AI Video",
    seoDescription:
      "Website development company in Ongole providing software development, SEO services, mobile app development, AI video creation, and digital marketing.",
    updatedAt: new Date().toISOString(),
  },
  {
    slug: "about",
    title: "About Us",
    eyebrow: "Technology With Purpose",
    headline: "One Team. Endless Digital Possibilities.",
    subheadline:
      "Based in Ongole, Andhra Pradesh, WEBTEAMSERVICES unites software engineering, interactive 3D design, AI video creation, and performance marketing.",
    content: {
      mission:
        "Empower businesses of every scale with modern websites, tailored software, mobile apps, and AI-powered media that elevate how customers experience their brand.",
      vision:
        "To deliver globally competitive digital engineering and creative craft from Ongole, Andhra Pradesh to ambitious organizations everywhere.",
    },
    seoTitle: "About WEBTEAMSERVICES — IT & Software Development in Ongole",
    seoDescription:
      "Learn about WEBTEAMSERVICES in Housing Board Colony, 4th Line, Ongole — our mission, engineering expertise, creative approach, and digital solutions.",
    updatedAt: new Date().toISOString(),
  },
  {
    slug: "technologies",
    title: "Technologies",
    eyebrow: "Engineering Ecosystem",
    headline: "Modern Stack. Built to Scale.",
    subheadline:
      "We build exclusively with proven, maintainable web, mobile, database, cloud, and AI technologies.",
    content: {},
    seoTitle: "Technologies We Use — WEBTEAMSERVICES",
    seoDescription:
      "React, Next.js, TypeScript, Python, Node.js, Flutter, React Native, Three.js, MySQL, PostgreSQL, Firebase, Supabase, AI, and Cloud technologies.",
    updatedAt: new Date().toISOString(),
  },
  {
    slug: "contact",
    title: "Contact Us",
    eyebrow: "Start Your Project",
    headline: "Your Next Big Idea Starts Here.",
    subheadline:
      "Let's build something extraordinary together. Reach out to our team in Ongole or connect instantly via WhatsApp.",
    content: {},
    seoTitle: "Contact WEBTEAMSERVICES — Ongole, Andhra Pradesh",
    seoDescription:
      "Contact WEBTEAMSERVICES at Housing Board Colony, 4th Line, Ongole, Andhra Pradesh for website, software, mobile app, SEO, AI video, and digital marketing enquiries.",
    updatedAt: new Date().toISOString(),
  },
];
