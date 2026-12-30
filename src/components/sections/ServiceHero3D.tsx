"use client";

import dynamic from "next/dynamic";
import type { ShowcaseVariant } from "@/components/three/ServiceShowcaseStage";

const ServiceShowcaseStage = dynamic(
  () => import("@/components/three/ServiceShowcaseStage"),
  {
    ssr: false,
    loading: () => (
      <div className="h-[340px] sm:h-[430px] lg:h-[490px] w-full flex items-center justify-center">
        <div className="h-44 w-44 rounded-full bg-gradient-to-tr from-[#5145CD]/30 via-[#4868FF]/25 to-[#F5D6C4]/40 blur-2xl animate-pulse" />
      </div>
    ),
  }
);

export function ServiceHero3D({
  variant,
  theme,
}: {
  variant: ShowcaseVariant;
  theme: "light" | "dark";
}) {
  return (
    <ServiceShowcaseStage
      variant={variant}
      scrollProgress={0.55}
      theme={theme}
    />
  );
}
