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

  // Background gradient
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

  // Top studio glow orb
  const orb = ctx.createRadialGradient(580, 180, 20, 580, 180, 340);
  orb.addColorStop(
    0,
    isDark ? "rgba(72, 104, 255, 0.45)" : "rgba(81, 69, 205, 0.22)"
  );
  orb.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = orb;
  ctx.fillRect(0, 0, 768, 1024);

  // Header brand bar
  ctx.fillStyle = isDark ? "rgba(255,255,255,0.85)" : "#17171C";
  ctx.font = "600 22px Inter, sans-serif";
  ctx.fillText("WEBTEAMSERVICES", 56, 86);

  // Pill badge
  ctx.fillStyle = isDark ? "rgba(255,226,181,0.16)" : "rgba(81,69,205,0.12)";
  roundRect(ctx, 56, 126, 280, 42, 21);
  ctx.fill();
  ctx.fillStyle = isDark ? "#FFE2B5" : "#5145CD";
  ctx.font = "600 18px Inter, sans-serif";
  const badgeMap: Record<ScreenKind, string> = {
    hero: "DIGITAL LAUNCH SUITE",
    web: "WEB ARCHITECTURE",
    seo: "SEO VISIBILITY (DEMO)",
    app: "APPLICATION SUITE",
    mobile: "IOS & ANDROID APPS",
    "ai-video": "AI VIDEO STUDIO",
    software: "CLOUD ERP & SAAS",
    marketing: "GROWTH ENGINE",
  };
  ctx.fillText(badgeMap[kind], 80, 153);

  // Main headline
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

  // Glass UI panel card inside screen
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

  // Draw specialized charts / elements per screen kind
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
    // Glowing play circle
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
    // Modular glass blocks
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

  // Bottom status row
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
