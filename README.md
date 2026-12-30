# WEBTEAMSERVICES — Cinematic 3D IT & Software Development Website

Production-ready, mobile-first Next.js 16 + React Three Fiber + GSAP ScrollTrigger website for **WEBTEAMSERVICES** (*Building Digital Experiences Beyond Expectations. One Team. Endless Digital Possibilities.*), headquartered at **Housing Board Colony, 4th Line, Ongole, Andhra Pradesh, India**.

---

## Tech Stack

- **Frontend**: Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS v4
- **3D & Motion**: Three.js, React Three Fiber (`@react-three/fiber`), Drei (`@react-three/drei`), optimized local `.glb` assets (`public/models/`), GSAP ScrollTrigger, Framer Motion, Lenis Smooth Scroll, Lucide Icons
- **Backend & Persistence**: Next.js Route Handlers (`/api/*`), zero-config SQLite via `node:sqlite` (`data/webteamservices.db`, with automatic memory fallback on read-only serverless filesystems), plus ready-to-use PostgreSQL / Supabase schema (`supabase/schema.sql`)
- **Validation & Security**: Zod validation, sliding-window IP rate limiting, honeypot spam protection, HTTP-only signed JWT admin sessions (`jose`), optional SMTP email notifications (`nodemailer`), WhatsApp enquiry handoff

---

## Pages Included

1. `/` — Home (Interactive Apple-style 3D product launch experience)
2. `/about` — About Us (*Technology With Purpose.*)
3. `/services` + `/services/website-development` — Website Design & Development
4. `/services/seo-services` — Search Engine Optimization (SEO)
5. `/services/app-development` — App Development
6. `/services/mobile-applications` — Android & iOS Mobile Applications
7. `/services/ai-video-creation` — AI Video Creation (Telugu, Hindi, English & multilingual)
8. `/services/software-development` — Software Development (CRM, ERP, SaaS, AI Automation)
9. `/services/digital-marketing` — Digital Marketing (Meta Ads, Google Ads, Lead Generation)
10. `/portfolio` + `/portfolio/[slug]` — Featured Portfolio & Case Studies (clearly labeled Demonstration Projects)
11. `/technologies` — Interactive Technology Ecosystem
12. `/contact` — Contact Us & Multi-Service Enquiry Form
13. `/privacy-policy` — Privacy Policy
14. `/terms` & `/terms-and-conditions` — Terms & Conditions
15. `/admin` & `/admin/login` — Protected Admin CMS Dashboard

---

## Local Installation

1. **Prerequisites**: Node.js `>= 22.0.0` (includes built-in `node:sqlite`).
2. **Install dependencies**:
   ```bash
   npm install
   ```
3. **Configure environment variables**:
   Copy `.env.example` to `.env.local` and set strong values:
   ```bash
   cp .env.example .env.local
   ```
   Key variables:
   - `ADMIN_EMAIL` & `ADMIN_PASSWORD` — Admin CMS login credentials
   - `JWT_SECRET` — Long random string for signing admin session cookies
   - `NEXT_PUBLIC_SITE_URL` — Canonical site URL (e.g., `https://webteamservices.com`)
   - `CONTACT_EMAIL_PLACEHOLDER`, `CONTACT_PHONE_PLACEHOLDER`, `WHATSAPP_NUMBER_PLACEHOLDER` — Editable defaults (can also be updated live in `/admin` → **Company & Socials**)
   - Optional SMTP (`SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `ENQUIRY_NOTIFY_EMAIL`)
4. **(Optional) Regenerate optimized `.glb` 3D assets**:
   ```bash
   node scripts/generate-glb.mjs
   ```
5. **Run development server**:
   ```bash
   npm run dev
   ```
   Open `http://localhost:3000` (and `/admin/login` for the CMS).

---

## Database Setup

### Zero-Config Local SQLite (Default)
On first request, `src/lib/db.ts` automatically creates `data/webteamservices.db` and seeds services, demonstration projects, AI video showcase items, company settings, and page SEO metadata.

### Optional Supabase / PostgreSQL
If deploying to serverless environments with persistent multi-region database storage:
1. Create a Supabase project.
2. Execute `supabase/schema.sql` inside the Supabase SQL Editor.
3. Add `NEXT_PUBLIC_SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` to `.env.local` / Vercel Environment Variables.

---

## Production Build & Vercel Deployment

1. Verify TypeScript and production bundle locally:
   ```bash
   npx tsc --noEmit
   npm run build
   npm run start
   ```
2. Deploy to Vercel:
   - Connect your Git repository in Vercel or run `vercel --prod`.
   - Set `ADMIN_EMAIL`, `ADMIN_PASSWORD`, `JWT_SECRET`, and `NEXT_PUBLIC_SITE_URL` in Vercel Project Settings → Environment Variables.
   - Do not expose private keys (`JWT_SECRET`, `SUPABASE_SERVICE_ROLE_KEY`, `SMTP_PASS`) in `NEXT_PUBLIC_*` variables.
