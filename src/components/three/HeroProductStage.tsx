"use client";

import { Suspense, useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  ContactShadows,
  Float,
  RoundedBox,
  Sparkles,
  useGLTF,
} from "@react-three/drei";
import * as THREE from "three";
import { StudioEnvironment, useViewportPerformance } from "./StudioEnvironment";
import {
  createWidescreenWebsiteTexture,
  type ScreenKind,
} from "./ScreenTextures";

function RingGlbMesh({ color }: { color: string }) {
  const { scene } = useGLTF("/models/wts-ring.glb");
  const cloned = useMemo(() => {
    const copy = scene.clone();
    copy.traverse((child) => {
      if ((child as THREE.Mesh).isMesh) {
        (child as THREE.Mesh).material = new THREE.MeshStandardMaterial({
          color,
          emissive: color,
          emissiveIntensity: 0.9,
          metalness: 0.7,
          roughness: 0.2,
        });
      }
    });
    return copy;
  }, [scene, color]);

  return <primitive object={cloned} scale={1.18} />;
}

useGLTF.preload("/models/wts-ring.glb");

function HeroComposite({
  screenKind,
  scrollProgress,
  theme,
  pointerOffset,
}: {
  screenKind: ScreenKind;
  scrollProgress: number;
  theme: "light" | "dark";
  pointerOffset: React.MutableRefObject<{ x: number; y: number }>;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const ringGroupRef = useRef<THREE.Group>(null);
  const glassRef = useRef<THREE.Mesh>(null);
  const badgeRef = useRef<THREE.Mesh>(null);
  const serverNodeRef = useRef<THREE.Mesh>(null);

  const webTexture = useMemo(
    () => createWidescreenWebsiteTexture(screenKind),
    [screenKind]
  );

  useEffect(() => {
    return () => {
      webTexture.dispose();
    };
  }, [webTexture]);

  useFrame(({ clock, camera }) => {
    const t = clock.getElapsedTime();
    const targetRotY =
      Math.sin(t * 0.42) * 0.34 +
      scrollProgress * Math.PI * 1.15 +
      pointerOffset.current.x * 0.48;
    const targetRotX =
      Math.sin(t * 0.52) * 0.08 +
      scrollProgress * 0.28 +
      pointerOffset.current.y * 0.28;

    if (groupRef.current) {
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        targetRotY,
        0.07
      );
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        targetRotX,
        0.07
      );
    }

    if (ringGroupRef.current) {
      ringGroupRef.current.rotation.z = t * 0.22;
      ringGroupRef.current.rotation.x =
        Math.PI * 0.36 + Math.sin(t * 0.4) * 0.12;
      ringGroupRef.current.rotation.y = -t * 0.15;
    }

    if (glassRef.current) {
      glassRef.current.position.z = 0.58 + Math.sin(t * 0.9) * 0.06;
    }

    if (badgeRef.current) {
      badgeRef.current.rotation.y = -t * 0.6;
      badgeRef.current.rotation.x = t * 0.25;
    }

    if (serverNodeRef.current) {
      serverNodeRef.current.rotation.y = t * 0.45;
      serverNodeRef.current.position.y = 0.85 + Math.sin(t * 1.1) * 0.08;
    }

    const camX = Math.sin(scrollProgress * Math.PI * 0.5) * 0.8;
    const camZ = 6.3 - scrollProgress * 0.6;
    camera.position.x = THREE.MathUtils.lerp(camera.position.x, camX, 0.06);
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, camZ, 0.06);
    camera.lookAt(0, 0, 0);
  });

  const accentColor = theme === "dark" ? "#FFE2B5" : "#4868FF";
  const ringColor = theme === "dark" ? "#4868FF" : "#5145CD";

  return (
    <>
      <group ref={groupRef}>
        <Float speed={1.5} rotationIntensity={0.1} floatIntensity={0.26}>
          {/* Flagship Widescreen IT Company Studio Display / Web Portal */}
          <group position={[-0.1, 0.05, 0]}>
            <RoundedBox args={[3.22, 2.08, 0.11]} radius={0.09} smoothness={6}>
              <meshStandardMaterial
                color={theme === "dark" ? "#1E234F" : "#C5C7D0"}
                metalness={0.92}
                roughness={0.16}
              />
            </RoundedBox>

            {/* Minimalist Studio Stand Neck & Base */}
            <mesh position={[0, -1.24, -0.06]}>
              <boxGeometry args={[0.38, 0.52, 0.06]} />
              <meshStandardMaterial
                color={theme === "dark" ? "#262C63" : "#C5C7D0"}
                metalness={0.88}
                roughness={0.2}
              />
            </mesh>
            <RoundedBox
              args={[1.1, 0.05, 0.65]}
              radius={0.02}
              smoothness={4}
              position={[0, -1.5, 0.04]}
            >
              <meshStandardMaterial
                color={theme === "dark" ? "#1E234F" : "#D4D6E0"}
                metalness={0.9}
                roughness={0.18}
              />
            </RoundedBox>

            {/* Live IT & Software Website Screen */}
            <mesh position={[0, 0, 0.062]}>
              <planeGeometry args={[3.04, 1.9]} />
              <meshPhysicalMaterial
                map={webTexture}
                roughness={0.12}
                metalness={0.04}
                clearcoat={1}
                clearcoatRoughness={0.06}
              />
            </mesh>
          </group>

          {/* Floating Transparent SaaS & Cloud Glass Window */}
          <mesh
            ref={glassRef}
            position={[1.18, -0.35, 0.58]}
            rotation={[0, -0.22, 0]}
          >
            <boxGeometry args={[1.48, 0.96, 0.035]} />
            <meshPhysicalMaterial
              color={theme === "dark" ? "#E5E0F2" : "#FFFFFF"}
              transparent
              opacity={0.44}
              transmission={0.75}
              thickness={0.4}
              roughness={0.08}
              ior={1.48}
              clearcoat={1}
            />
          </mesh>
          <mesh position={[1.18, -0.35, 0.605]} rotation={[0, -0.22, 0]}>
            <planeGeometry args={[1.34, 0.84]} />
            <meshBasicMaterial map={webTexture} transparent opacity={0.85} />
          </mesh>

          {/* Floating Cloud / Server Architecture Glass Cube */}
          <mesh ref={serverNodeRef} position={[1.42, 0.85, 0.42]}>
            <boxGeometry args={[0.42, 0.42, 0.42]} />
            <meshPhysicalMaterial
              color={accentColor}
              transparent
              opacity={0.55}
              transmission={0.65}
              roughness={0.1}
              clearcoat={1}
            />
          </mesh>

          {/* Glowing WEBTEAMSERVICES Core Emblem */}
          <mesh ref={badgeRef} position={[-1.58, -0.68, 0.52]}>
            <octahedronGeometry args={[0.28, 0]} />
            <meshStandardMaterial
              color={accentColor}
              emissive={accentColor}
              emissiveIntensity={1.4}
              metalness={0.4}
              roughness={0.15}
            />
          </mesh>
        </Float>

        {/* Orbital Glowing Ring (.glb mesh + halo) */}
        <group ref={ringGroupRef}>
          <Suspense fallback={null}>
            <RingGlbMesh color={ringColor} />
          </Suspense>
          <mesh scale={1.18}>
            <torusGeometry args={[1.85, 0.015, 16, 96]} />
            <meshBasicMaterial color={accentColor} transparent opacity={0.55} />
          </mesh>
        </group>
      </group>

      {theme === "dark" ? (
        <Sparkles
          count={38}
          scale={6.5}
          size={2.2}
          speed={0.35}
          color="#FFE2B5"
          opacity={0.55}
        />
      ) : null}

      <ContactShadows
        position={[0, -2.05, 0]}
        opacity={theme === "dark" ? 0.55 : 0.28}
        scale={8.5}
        blur={2.6}
        far={4}
        color={theme === "dark" ? "#080C26" : "#5145CD"}
      />
    </>
  );
}

export default function HeroProductStage({
  screenKind = "hero",
  scrollProgress = 0,
  theme = "light",
  className = "",
}: {
  screenKind?: ScreenKind;
  scrollProgress?: number;
  theme?: "light" | "dark";
  className?: string;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const pointerOffset = useRef({ x: 0, y: 0 });
  const { inView, canUseWebGL } = useViewportPerformance(containerRef);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    pointerOffset.current = { x: nx, y: ny };
  };

  const handlePointerLeave = () => {
    pointerOffset.current = { x: 0, y: 0 };
  };

  return (
    <div
      ref={containerRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={`relative h-[380px] sm:h-[480px] lg:h-[580px] w-full select-none touch-pan-y ${className}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-6 rounded-full blur-3xl transition-colors duration-700"
        style={{
          background:
            theme === "dark"
              ? "radial-gradient(circle, rgba(72,104,255,0.42) 0%, rgba(81,69,205,0.22) 55%, transparent 75%)"
              : "radial-gradient(circle, rgba(245,214,196,0.75) 0%, rgba(229,224,242,0.55) 55%, transparent 75%)",
        }}
      />

      {canUseWebGL ? (
        <Canvas
          dpr={[1, 1.75]}
          frameloop={inView ? "always" : "demand"}
          camera={{ position: [0, 0.15, 6.3], fov: 38 }}
          gl={{
            antialias: true,
            alpha: true,
            powerPreference: "high-performance",
          }}
        >
          <StudioEnvironment theme={theme} />
          <HeroComposite
            screenKind={screenKind}
            scrollProgress={scrollProgress}
            theme={theme}
            pointerOffset={pointerOffset}
          />
        </Canvas>
      ) : (
        <div className="flex h-full w-full items-center justify-center p-6">
          <div
            className={`relative flex h-60 w-80 flex-col justify-between rounded-3xl p-6 shadow-2xl transition-transform duration-700 ${
              theme === "dark"
                ? "glass-dark text-white"
                : "glass-light text-[#17171C]"
            }`}
          >
            <div className="flex items-center justify-between text-[10px] font-semibold uppercase tracking-[0.2em] opacity-70">
              <span>WEBTEAMSERVICES</span>
              <span className="h-2 w-2 rounded-full bg-[#4868FF]" />
            </div>
            <div className="space-y-1.5">
              <p className="font-display text-2xl font-medium">
                IT &amp; Software Solutions
              </p>
              <p className="text-xs opacity-75">
                Websites · Custom Software · Cloud · SEO · AI · Apps
              </p>
            </div>
            <div className="h-14 rounded-2xl bg-gradient-to-r from-[#4868FF]/30 via-[#5145CD]/25 to-[#F5D6C4]/40" />
          </div>
        </div>
      )}
    </div>
  );
}
