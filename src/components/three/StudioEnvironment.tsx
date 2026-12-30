"use client";

import { useEffect, useState } from "react";
import { Environment, Lightformer } from "@react-three/drei";

export function useViewportPerformance(
  ref: React.RefObject<HTMLElement | null>
): {
  inView: boolean;
  canUseWebGL: boolean;
  reducedMotion: boolean;
} {
  const [inView, setInView] = useState(true);
  const [canUseWebGL, setCanUseWebGL] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener("change", onChange);

    // Check WebGL availability & basic hardware capability
    try {
      const canvas = document.createElement("canvas");
      const gl =
        canvas.getContext("webgl2") ||
        canvas.getContext("webgl") ||
        canvas.getContext("experimental-webgl");
      const lowCores =
        typeof navigator.hardwareConcurrency === "number" &&
        navigator.hardwareConcurrency <= 2;
      setCanUseWebGL(Boolean(gl) && !lowCores && !mq.matches);
    } catch {
      setCanUseWebGL(false);
    }

    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting);
      },
      { rootMargin: "200px 0px" }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [ref]);

  return { inView, canUseWebGL, reducedMotion };
}

export function StudioEnvironment({
  theme = "light",
}: {
  theme?: "light" | "dark";
}) {
  return (
    <>
      <ambientLight intensity={theme === "dark" ? 0.55 : 0.85} />
      <directionalLight
        position={[5, 8, 6]}
        intensity={theme === "dark" ? 1.5 : 1.75}
        color={theme === "dark" ? "#E5E0F2" : "#FFFFFF"}
      />
      <pointLight
        position={[-5, 3, 4]}
        intensity={theme === "dark" ? 2.4 : 1.4}
        color="#4868FF"
      />
      <pointLight
        position={[4, -2, 3]}
        intensity={theme === "dark" ? 1.9 : 1.6}
        color={theme === "dark" ? "#FFE2B5" : "#F5D6C4"}
      />
      <Environment resolution={256}>
        <group rotation={[-Math.PI / 3, 0, 1]}>
          <Lightformer
            form="circle"
            intensity={theme === "dark" ? 3.5 : 4.2}
            color="#FFE2B5"
            scale={8}
            position={[0, 5, -9]}
          />
          <Lightformer
            form="rect"
            intensity={theme === "dark" ? 2.8 : 2.4}
            color="#E5E0F2"
            scale={[10, 4, 1]}
            position={[-6, 2, 4]}
          />
          <Lightformer
            form="rect"
            intensity={theme === "dark" ? 3.2 : 1.9}
            color="#4868FF"
            scale={[8, 4, 1]}
            position={[6, -1, 3]}
          />
          <Lightformer
            form="ring"
            intensity={1.8}
            color="#F5D6C4"
            scale={6}
            position={[0, -4, 4]}
          />
        </group>
      </Environment>
    </>
  );
}
