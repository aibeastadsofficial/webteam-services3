"use client";

import { usePathname } from "next/navigation";
import { MessageCircle } from "lucide-react";
import type { SiteSettings } from "@/types/agency";

export function WhatsAppFloatingButton({
  settings,
}: {
  settings: SiteSettings;
}) {
  const pathname = usePathname();
  if (pathname?.startsWith("/admin")) return null;

  const digits = settings.whatsappNumber.replace(/\D/g, "") || "919000000000";
  const text = encodeURIComponent(
    `Hello ${settings.agencyName}, I would like to discuss a digital project.`
  );

  return (
    <a
      href={`https://wa.me/${digits}?text=${text}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Contact WEBTEAMSERVICES on WhatsApp"
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full border border-white/25 bg-[#171B48]/90 px-4 py-3 text-xs font-semibold text-white shadow-[0_14px_40px_-10px_rgba(8,12,38,0.65)] backdrop-blur-xl transition-transform hover:scale-105 hover:bg-[#4868FF]"
    >
      <MessageCircle className="h-4 w-4 text-[#FFE2B5]" />
      <span className="hidden sm:inline">WhatsApp Us</span>
    </a>
  );
}
