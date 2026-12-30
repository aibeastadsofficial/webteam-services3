import * as THREE from "three";

export type ScreenKind =
  | "hero"
  | "web"
  | "seo"
  | "app"
  | "mobile"
  | "ai-video"
  | "software"
  | "marketing";

export function createWidescreenWebsiteTexture(
  kind: ScreenKind
): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 640;
  const ctx = canvas.getContext("2d");

  if (!ctx) {
    return new THREE.CanvasTexture(canvas);
  }

  const isDark =
    kind === "ai-video" || kind === "software" || kind === "seo" || kind === "mobile";

  // Background gradient matching site palette
  const grad = ctx.createLinearGradient(0, 0, 1024, 640);
  if (isDark) {
    grad.addColorStop(0, "#080C26");
    grad.addColorStop(0.55, "#171B48");
    grad.addColorStop(1, "#0D1238");
  } else {
    grad.addColorStop(0, "#F8F7FA");
    grad.addColorStop(0.55, "#E5E0F2");
    grad.addColorStop(1, "#F5D6C4");
  }
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 1024, 640);

  // Atmospheric orb
  const orb = ctx.createRadialGradient(780, 170, 20, 780, 170, 320);
  orb.addColorStop(
    0,
    isDark ? "rgba(72, 104, 255, 0.42)" : "rgba(81, 69, 205, 0.2)"
  );
  orb.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = orb;
  ctx.fillRect(0, 0, 1024, 640);

  // Top browser chrome bar
  ctx.fillStyle = isDark ? "rgba(255,255,255,0.07)" : "rgba(255,255,255,0.72)";
  ctx.fillRect(0, 0, 1024, 58);
  ctx.strokeStyle = isDark ? "rgba(255,255,255,0.12)" : "rgba(23,23,28,0.08)";
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(0, 58);
  ctx.lineTo(1024, 58);
  ctx.stroke();

  // Browser window dots
  ["#F5D6C4", "#FFE2B5", "#4868FF"].forEach((col, i) => {
    ctx.fillStyle = col;
    ctx.beginPath();
    ctx.arc(34 + i * 22, 29, 6.5, 0, Math.PI * 2);
    ctx.fill();
  });

  // URL bar pill
  ctx.fillStyle = isDark ? "rgba(8,12,38,0.65)" : "rgba(23,23,28,0.06)";
  roundRect(ctx, 130, 14, 340, 30, 15);
  ctx.fill();
  ctx.fillStyle = isDark ? "rgba(255,255,255,0.75)" : "rgba(23,23,28,0.65)";
  ctx.font = "500 14px Inter, sans-serif";
  ctx.fillText("webteamservices.com  ·  IT & Software", 150, 34);

  // Brand title in navbar
  ctx.fillStyle = isDark ? "#FFFFFF" : "#17171C";
  ctx.font = "600 18px Inter, sans-serif";
  ctx.fillText("WEBTEAMSERVICES", 56, 108);

  // Pill badge
  ctx.fillStyle = isDark ? "rgba(255,226,181,0.16)" : "rgba(81,69,205,0.12)";
  roundRect(ctx, 56, 132, 310, 34, 17);
  ctx.fill();
  ctx.fillStyle = isDark ? "#FFE2B5" : "#5145CD";
  ctx.font = "600 14px Inter, sans-serif";
  const badgeMap: Record<ScreenKind, string> = {
    hero: "IT & SOFTWARE COMPANY WEBSITE",
    web: "WEB DESIGN & ARCHITECTURE",
    seo: "SEO VISIBILITY ENGINE",
    app: "CUSTOM APPLICATION SUITE",
    mobile: "CROSS-PLATFORM SOLUTIONS",
    "ai-video": "AI VIDEO & AUTOMATION",
    software: "ENTERPRISE ERP & SAAS",
    marketing: "DIGITAL GROWTH SYSTEMS",
  };
  ctx.fillText(badgeMap[kind], 74, 154);

  // Hero heading on website canvas
  ctx.fillStyle = isDark ? "#FFFFFF" : "#17171C";
  ctx.font = "600 46px Plus Jakarta Sans, Inter, sans-serif";
  const titles: Record<ScreenKind, [string, string]> = {
    hero: ["Enterprise IT &", "Software Solutions."],
    web: ["Websites That", "Make an Impact."],
    seo: ["Be Found.", "Be Chosen."],
    app: ["Powerful Apps.", "Seamless Systems."],
    mobile: ["Connected Web &", "Mobile Platforms."],
    "ai-video": ["AI Video &", "Smart Content."],
    software: ["Software Built", "Around Business."],
    marketing: ["Turn Attention", "Into Growth."],
  };
  ctx.fillText(titles[kind][0], 56, 224);
  ctx.fillText(titles[kind][1], 56, 276);

  // Subtitle
  ctx.fillStyle = isDark ? "#C5C7D0" : "rgba(23,23,28,0.7)";
  ctx.font = "400 17px Inter, sans-serif";
  ctx.fillText("Websites · Custom Software · Cloud · SEO · AI", 56, 316);

  // Right-side modular architecture preview panel
  ctx.fillStyle = isDark ? "rgba(255,255,255,0.08)" : "rgba(255,255,255,0.72)";
  roundRect(ctx, 560, 102, 412, 260, 26);
  ctx.fill();
  ctx.strokeStyle = isDark ? "rgba(255,255,255,0.16)" : "rgba(23,23,28,0.08)";
  ctx.lineWidth = 1.5;
  ctx.stroke();

  if (kind === "seo" || kind === "marketing") {
    const bars = [75, 110, 98, 145, 170, 195];
    bars.forEach((h, i) => {
      const g = ctx.createLinearGradient(0, 326 - h, 0, 326);
      g.addColorStop(0, "#4868FF");
      g.addColorStop(1, "#5145CD");
      ctx.fillStyle = g;
      roundRect(ctx, 594 + i * 58, 326 - h, 38, h, 10);
      ctx.fill();
    });
  } else {
    // Code & System Architecture blocks
    ctx.fillStyle = isDark ? "rgba(72,104,255,0.34)" : "rgba(81,69,205,0.16)";
    roundRect(ctx, 588, 130, 172, 92, 16);
    ctx.fill();
    ctx.fillStyle = isDark ? "rgba(255,226,181,0.22)" : "rgba(245,214,196,0.75)";
    roundRect(ctx, 774, 130, 170, 92, 16);
    ctx.fill();
    ctx.fillStyle = isDark ? "rgba(255,255,255,0.12)" : "rgba(23,23,28,0.08)";
    roundRect(ctx, 588, 236, 356, 98, 16);
    ctx.fill();

    ctx.fillStyle = isDark ? "#FFFFFF" : "#17171C";
    ctx.font = "600 15px Inter, sans-serif";
    ctx.fillText("Web Platforms", 608, 174);
    ctx.fillText("AI & Cloud", 794, 174);
    ctx.fillText("Custom Software · APIs · Databases", 608, 290);
  }

  // Bottom 3 IT service cards
  const cards = [
    { label: "01 · Website Development", sub: "Next.js · Three.js · UI/UX" },
    { label: "02 · Software & SaaS", sub: "CRM · ERP · Cloud APIs" },
    { label: "03 · SEO & AI Solutions", sub: "Search · AI Video · Growth" },
  ];
  cards.forEach((c, idx) => {
    const x = 56 + idx * 310;
    ctx.fillStyle = isDark ? "rgba(255,255,255,0.07)" : "rgba(255,255,255,0.76)";
    roundRect(ctx, x, 412, 292, 138, 22);
    ctx.fill();
    ctx.strokeStyle = isDark ? "rgba(255,255,255,0.14)" : "rgba(23,23,28,0.08)";
    ctx.stroke();

    ctx.fillStyle = isDark ? "#FFE2B5" : "#5145CD";
    ctx.font = "600 16px Inter, sans-serif";
    ctx.fillText(c.label, x + 22, 464);

    ctx.fillStyle = isDark ? "#C5C7D0" : "rgba(23,23,28,0.72)";
    ctx.font = "400 14px Inter, sans-serif";
    ctx.fillText(c.sub, x + 22, 498);
  });

  // Footer strip
  ctx.fillStyle = isDark ? "rgba(255,255,255,0.6)" : "rgba(23,23,28,0.65)";
  ctx.font = "500 15px Inter, sans-serif";
  ctx.fillText(
    "Ongole, Andhra Pradesh, India  ·  Building Digital Experiences Beyond Expectations.",
    56,
    598
  );

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  texture.needsUpdate = true;
  return texture;
}

export function createScreenTexture(kind: ScreenKind): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 768;
  canvas.height = 1024;
  const ctx = canvas.getContext("2d");

  if (!ctx) {
    return new THREE.CanvasTexture(canvas);
  }

  const isDark =
    kind === "ai-video" || kind === "software" || kind === "seo" || kind === "mobile";

  const grad = ctx.createLinearGradient(0, 0, 768, 1024);
  if (isDark) {
    grad.addColorStop(0, "#080C26");
    grad.addColorStop(0.55, "#171B48");
    grad.addColorStop(1, "#0B1033");
  } else {
    grad.addColorStop(0, "#F8F7FA");
    grad.addColorStop(0.55, "#E5E0F2");
    grad.addColorStop(1, "#F5D6C4");
  }
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 768, 1024);

  const orb = ctx.createRadialGradient(580, 180, 20, 580, 180, 340);
  orb.addColorStop(
    0,
    isDark ? "rgba(72, 104, 255, 0.45)" : "rgba(81, 69, 205, 0.22)"
  );
  orb.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = orb;
  ctx.fillRect(0, 0, 768, 1024);

  ctx.fillStyle = isDark ? "rgba(255,255,255,0.85)" : "#17171C";
  ctx.font = "600 22px Inter, sans-serif";
  ctx.fillText("WEBTEAMSERVICES", 56, 86);

  ctx.fillStyle = isDark ? "rgba(255,226,181,0.16)" : "rgba(81,69,205,0.12)";
  roundRect(ctx, 56, 126, 290, 42, 21);
  ctx.fill();
  ctx.fillStyle = isDark ? "#FFE2B5" : "#5145CD";
  ctx.font = "600 18px Inter, sans-serif";
  const badgeMap: Record<ScreenKind, string> = {
    hero: "IT & SOFTWARE SUITE",
    web: "WEB ARCHITECTURE",
    seo: "SEO VISIBILITY (DEMO)",
    app: "APPLICATION SUITE",
    mobile: "IOS & ANDROID APPS",
    "ai-video": "AI VIDEO STUDIO",
    software: "CLOUD ERP & SAAS",
    marketing: "GROWTH ENGINE",
  };
  ctx.fillText(badgeMap[kind], 80, 153);

  ctx.fillStyle = isDark ? "#FFFFFF" : "#17171C";
  ctx.font = "600 54px Plus Jakarta Sans, Inter, sans-serif";
  const titles: Record<ScreenKind, [string, string]> = {
    hero: ["Your Vision.", "Our Technology."],
    web: ["Websites That", "Make an Impact."],
    seo: ["Be Found.", "Be Chosen."],
    app: ["Powerful Apps.", "Seamless UX."],
    mobile: ["Android & iOS", "Experiences."],
    "ai-video": ["AI Video", "Production."],
    software: ["Software Built", "Around You."],
    marketing: ["Turn Attention", "Into Growth."],
  };
  ctx.fillText(titles[kind][0], 56, 248);
  ctx.fillText(titles[kind][1], 56, 314);

  ctx.fillStyle = isDark
    ? "rgba(255, 255, 255, 0.08)"
    : "rgba(255, 255, 255, 0.72)";
  roundRect(ctx, 56, 380, 656, 360, 32);
  ctx.fill();
  ctx.strokeStyle = isDark
    ? "rgba(255,255,255,0.18)"
    : "rgba(23,23,28,0.1)";
  ctx.lineWidth = 2;
  ctx.stroke();

  if (kind === "seo" || kind === "marketing") {
    const heights = [110, 155, 140, 200, 245, 285];
    heights.forEach((h, i) => {
      const barGrad = ctx.createLinearGradient(0, 690 - h, 0, 690);
      barGrad.addColorStop(0, "#4868FF");
      barGrad.addColorStop(1, "#5145CD");
      ctx.fillStyle = barGrad;
      roundRect(ctx, 108 + i * 94, 690 - h, 56, h, 14);
      ctx.fill();
    });
  } else if (kind === "ai-video") {
    ctx.strokeStyle = "#FFE2B5";
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(384, 560, 86, 0, Math.PI * 2);
    ctx.stroke();

    ctx.fillStyle = "#FFFFFF";
    ctx.beginPath();
    ctx.moveTo(362, 524);
    ctx.lineTo(426, 560);
    ctx.lineTo(362, 596);
    ctx.closePath();
    ctx.fill();
  } else {
    ctx.fillStyle = isDark ? "rgba(72,104,255,0.32)" : "rgba(81,69,205,0.16)";
    roundRect(ctx, 92, 420, 280, 128, 22);
    ctx.fill();
    ctx.fillStyle = isDark ? "rgba(255,226,181,0.22)" : "rgba(245,214,196,0.65)";
    roundRect(ctx, 396, 420, 280, 128, 22);
    ctx.fill();
    ctx.fillStyle = isDark ? "rgba(255,255,255,0.12)" : "rgba(23,23,28,0.08)";
    roundRect(ctx, 92, 574, 584, 126, 22);
    ctx.fill();
  }

  ctx.fillStyle = isDark ? "rgba(255,255,255,0.65)" : "rgba(23,23,28,0.7)";
  ctx.font = "500 20px Inter, sans-serif";
  ctx.fillText("Ongole · Andhra Pradesh · India", 56, 840);
  ctx.fillStyle = isDark ? "#FFE2B5" : "#5145CD";
  ctx.fillText("One Team. Endless Digital Possibilities.", 56, 886);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  texture.needsUpdate = true;
  return texture;
}

function roundRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}
