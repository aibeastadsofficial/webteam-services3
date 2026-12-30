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
import { createScreenTexture, type ScreenKind } from "./ScreenTextures";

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

  return <primitive object={cloned} scale={1.15} />;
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

  const screenTexture = useMemo(
    () => createScreenTexture(screenKind),
    [screenKind]
  );

  useEffect(() => {
    return () => {
      screenTexture.dispose();
    };
  }, [screenTexture]);

  useFrame(({ clock, camera }) => {
    const t = clock.getElapsedTime();
    const targetRotY =
      t * 0.28 + scrollProgress * Math.PI * 1.4 + pointerOffset.current.x * 0.55;
    const targetRotX =
      Math.sin(t * 0.55) * 0.1 +
      scrollProgress * 0.35 +
      pointerOffset.current.y * 0.35;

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
      ringGroupRef.current.rotation.x = Math.PI * 0.36 + Math.sin(t * 0.4) * 0.12;
      ringGroupRef.current.rotation.y = -t * 0.15;
    }

    if (glassRef.current) {
      glassRef.current.position.z = 0.56 + Math.sin(t * 0.9) * 0.06;
    }

    if (badgeRef.current) {
      badgeRef.current.rotation.y = -t * 0.6;
    }

    // Subtle scroll-controlled camera orbit
    const camX = Math.sin(scrollProgress * Math.PI * 0.5) * 0.85;
    const camZ = 6.2 - scrollProgress * 0.65;
    camera.position.x = THREE.MathUtils.lerp(camera.position.x, camX, 0.06);
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, camZ, 0.06);
    camera.lookAt(0, 0, 0);
  });

  const accentColor = theme === "dark" ? "#FFE2B5" : "#4868FF";
  const ringColor = theme === "dark" ? "#4868FF" : "#5145CD";

  return (
    <>
      <group ref={groupRef}>
        <Float speed={1.5} rotationIntensity={0.12} floatIntensity={0.28}>
          {/* Metallic-edged Flagship Smartphone */}
          <group position={[-0.25, 0, 0]}>
            <RoundedBox args={[1.64, 3.16, 0.16]} radius={0.16} smoothness={6}>
              <meshStandardMaterial
                color={theme === "dark" ? "#1E234F" : "#C5C7D0"}
                metalness={0.92}
                roughness={0.16}
              />
            </RoundedBox>

            {/* Glass Display */}
            <mesh position={[0, 0, 0.085]}>
              <planeGeometry args={[1.48, 2.96]} />
              <meshPhysicalMaterial
                map={screenTexture}
                roughness={0.12}
                metalness={0.05}
                clearcoat={1}
                clearcoatRoughness={0.06}
              />
            </mesh>
          </group>

          {/* Floating Transparent Website Glass Panel */}
          <mesh ref={glassRef} position={[0.88, 0.25, 0.56]} rotation={[0, -0.24, 0]}>
            <boxGeometry args={[1.75, 1.25, 0.04]} />
            <meshPhysicalMaterial
              color={theme === "dark" ? "#E5E0F2" : "#FFFFFF"}
              transparent
              opacity={0.42}
              transmission={0.75}
              thickness={0.4}
              roughness={0.08}
              ior={1.48}
              clearcoat={1}
            />
          </mesh>

          {/* Floating Website Interface Card Inside Glass */}
          <mesh position={[0.88, 0.25, 0.59]} rotation={[0, -0.24, 0]}>
            <planeGeometry args={[1.55, 1.05]} />
            <meshBasicMaterial
              map={screenTexture}
              transparent
              opacity={0.82}
            />
          </mesh>

          {/* Glowing WEBTEAMSERVICES Core Emblem */}
          <mesh ref={badgeRef} position={[-1.08, -0.68, 0.55]}>
            <octahedronGeometry args={[0.32, 0]} />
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
        position={[0, -2.25, 0]}
        opacity={theme === "dark" ? 0.55 : 0.28}
        scale={8}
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
      {/* Ambient radial halo behind 3D model */}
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
          camera={{ position: [0, 0.15, 6.2], fov: 38 }}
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
        /* Lightweight CSS fallback for low-power or reduced-motion devices */
        <div className="flex h-full w-full items-center justify-center p-6">
          <div
            className={`relative flex h-72 w-56 flex-col justify-between rounded-[2rem] p-6 shadow-2xl transition-transform duration-700 ${
              theme === "dark"
                ? "glass-dark text-white"
                : "glass-light text-[#17171C]"
            }`}
          >
            <div className="flex items-center justify-between text-[10px] font-semibold uppercase tracking-[0.2em] opacity-70">
              <span>WEBTEAMSERVICES</span>
              <span className="h-2 w-2 rounded-full bg-[#4868FF]" />
            </div>
            <div className="space-y-2">
              <p className="font-display text-2xl font-medium">
                Interactive 3D Suite
              </p>
              <p className="text-xs opacity-75">
                Websites · Apps · SEO · AI Video · Software
              </p>
            </div>
            <div className="h-16 rounded-2xl bg-gradient-to-r from-[#4868FF]/30 via-[#5145CD]/25 to-[#F5D6C4]/40" />
          </div>
        </div>
      )}
    </div>
  );
}
