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
  createScreenTexture,
  createWidescreenWebsiteTexture,
} from "./ScreenTextures";

export type ShowcaseVariant =
  | "web"
  | "seo"
  | "app"
  | "mobile"
  | "ai-video"
  | "software"
  | "marketing"
  | "ring"
  | "about"
  | "technologies";

function LaptopStage({ scrollProgress }: { scrollProgress: number }) {
  const groupRef = useRef<THREE.Group>(null);
  const lidRef = useRef<THREE.Group>(null);
  const satellitesRef = useRef<THREE.Group>(null);

  const webTex = useMemo(() => createScreenTexture("web"), []);
  const appTex = useMemo(() => createScreenTexture("hero"), []);
  useEffect(() => {
    return () => {
      webTex.dispose();
      appTex.dispose();
    };
  }, [webTex, appTex]);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (groupRef.current) {
      groupRef.current.rotation.y =
        Math.sin(t * 0.35) * 0.28 + (scrollProgress - 0.5) * 0.9;
    }
    if (lidRef.current) {
      // Opens gradually during scrolling from 10deg to 105deg
      const openAngle = THREE.MathUtils.lerp(
        -0.1,
        -Math.PI * 0.56,
        Math.min(1, Math.max(0.25, scrollProgress * 1.15 + 0.35))
      );
      lidRef.current.rotation.x = THREE.MathUtils.lerp(
        lidRef.current.rotation.x,
        openAngle,
        0.08
      );
    }
    if (satellitesRef.current) {
      satellitesRef.current.rotation.y = t * 0.22;
    }
  });

  return (
    <group ref={groupRef} position={[0, -0.3, 0]}>
      {/* Base Chassis */}
      <RoundedBox args={[2.8, 0.1, 1.9]} radius={0.04} smoothness={4}>
        <meshStandardMaterial color="#D6D8E2" metalness={0.88} roughness={0.2} />
      </RoundedBox>
      {/* Keyboard subtle recess */}
      <mesh position={[0, 0.055, -0.1]}>
        <boxGeometry args={[2.3, 0.01, 0.95]} />
        <meshStandardMaterial color="#252736" roughness={0.6} />
      </mesh>

      {/* Hinged Lid */}
      <group ref={lidRef} position={[0, 0.05, -0.92]}>
        <group position={[0, 0, 0.92]}>
          <RoundedBox args={[2.76, 0.07, 1.86]} radius={0.03} smoothness={4}>
            <meshStandardMaterial
              color="#C5C7D0"
              metalness={0.9}
              roughness={0.18}
            />
          </RoundedBox>
          <mesh position={[0, -0.04, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <planeGeometry args={[2.56, 1.66]} />
            <meshPhysicalMaterial map={webTex} roughness={0.12} clearcoat={1} />
          </mesh>
        </group>
      </group>

      {/* Floating Website Category Panes */}
      <group ref={satellitesRef}>
        {[
          [-2.05, 0.95, 0.3],
          [2.05, 1.15, -0.25],
          [1.8, -0.15, 0.85],
        ].map(([x, y, z], idx) => (
          <Float key={idx} speed={1.4 + idx * 0.3} floatIntensity={0.25}>
            <mesh position={[x, y, z]} rotation={[0, -x * 0.25, 0]}>
              <boxGeometry args={[0.92, 0.64, 0.03]} />
              <meshPhysicalMaterial
                map={idx % 2 === 0 ? appTex : webTex}
                transparent
                opacity={0.92}
                roughness={0.1}
                clearcoat={1}
              />
            </mesh>
          </Float>
        ))}
      </group>

      <ContactShadows
        position={[0, -0.75, 0]}
        opacity={0.32}
        scale={7}
        blur={2.5}
        color="#5145CD"
      />
    </group>
  );
}

function SeoDashboardStage({ scrollProgress }: { scrollProgress: number }) {
  const groupRef = useRef<THREE.Group>(null);
  const seoTex = useMemo(() => createScreenTexture("seo"), []);
  useEffect(() => () => seoTex.dispose(), [seoTex]);

  const bars = [0.65, 0.95, 0.85, 1.25, 1.55, 1.85];

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (groupRef.current) {
      groupRef.current.rotation.y =
        Math.sin(t * 0.4) * 0.25 + (scrollProgress - 0.5) * 0.6;
      groupRef.current.rotation.x = Math.cos(t * 0.3) * 0.06;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Main Glass Analytics Panel */}
      <Float speed={1.3} floatIntensity={0.2}>
        <mesh position={[0, 0.05, -0.25]}>
          <boxGeometry args={[3.4, 2.2, 0.06]} />
          <meshPhysicalMaterial
            color="#E5E0F2"
            transparent
            opacity={0.36}
            transmission={0.75}
            roughness={0.08}
            ior={1.45}
            clearcoat={1}
          />
        </mesh>
        <mesh position={[0, 0.05, -0.21]}>
          <planeGeometry args={[3.2, 2.02]} />
          <meshBasicMaterial map={seoTex} transparent opacity={0.82} />
        </mesh>
      </Float>

      {/* 3D Animated Growth Pillars */}
      <group position={[-1.1, -0.78, 0.25]}>
        {bars.map((height, idx) => {
          const factor = 0.55 + Math.min(1, scrollProgress + 0.3) * 0.45;
          const h = height * factor;
          return (
            <mesh key={idx} position={[idx * 0.44, h / 2, 0]}>
              <boxGeometry args={[0.24, h, 0.24]} />
              <meshStandardMaterial
                color={idx > 3 ? "#4868FF" : "#5145CD"}
                emissive={idx > 3 ? "#4868FF" : "#5145CD"}
                emissiveIntensity={0.45}
                metalness={0.35}
                roughness={0.2}
              />
            </mesh>
          );
        })}
      </group>

      <ContactShadows
        position={[0, -1.55, 0]}
        opacity={0.32}
        scale={7}
        blur={2.4}
        color="#4868FF"
      />
    </group>
  );
}

function MultiPhoneStage({
  kind,
  scrollProgress,
}: {
  kind: "app" | "mobile";
  scrollProgress: number;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const texA = useMemo(() => createScreenTexture("mobile"), []);
  const texB = useMemo(() => createWidescreenWebsiteTexture("app"), []);
  useEffect(() => {
    return () => {
      texA.dispose();
      texB.dispose();
    };
  }, [texA, texB]);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (groupRef.current) {
      groupRef.current.rotation.y =
        kind === "app"
          ? Math.sin(t * 0.35) * 0.28 + (scrollProgress - 0.5) * 0.8
          : t * 0.35 + scrollProgress * Math.PI * 1.3;
    }
  });

  if (kind === "app") {
    return (
      <group ref={groupRef}>
        <Float speed={1.4} floatIntensity={0.22}>
          {/* Primary Widescreen Application Interface */}
          <RoundedBox args={[2.85, 1.82, 0.09]} radius={0.08} smoothness={5}>
            <meshStandardMaterial color="#C5C7D0" metalness={0.88} roughness={0.18} />
          </RoundedBox>
          <mesh position={[0, 0, 0.05]}>
            <planeGeometry args={[2.68, 1.66]} />
            <meshPhysicalMaterial map={texB} roughness={0.12} clearcoat={1} />
          </mesh>

          {/* Secondary Floating SaaS / CRM Module */}
          <mesh position={[1.25, -0.45, 0.45]} rotation={[0, -0.25, 0]}>
            <boxGeometry args={[1.38, 0.9, 0.04]} />
            <meshPhysicalMaterial
              color="#FFFFFF"
              transparent
              opacity={0.45}
              transmission={0.72}
              roughness={0.08}
              clearcoat={1}
            />
          </mesh>
          <mesh position={[1.25, -0.45, 0.475]} rotation={[0, -0.25, 0]}>
            <planeGeometry args={[1.26, 0.78]} />
            <meshBasicMaterial map={texB} transparent opacity={0.88} />
          </mesh>
        </Float>
      </group>
    );
  }

  const phones = [
    { pos: [-1.35, -0.1, -0.35] as [number, number, number], rot: [0.06, 0.35, -0.06] as [number, number, number], tex: texA },
    { pos: [0, 0.15, 0.35] as [number, number, number], rot: [-0.04, 0, 0] as [number, number, number], tex: texA },
    { pos: [1.35, -0.15, -0.35] as [number, number, number], rot: [0.06, -0.35, 0.06] as [number, number, number], tex: texA },
  ];

  return (
    <group ref={groupRef}>
      {phones.map((p, i) => (
        <Float key={i} speed={1.4 + i * 0.2} floatIntensity={0.25}>
          <group position={p.pos} rotation={p.rot}>
            <RoundedBox args={[1.18, 2.36, 0.13]} radius={0.14} smoothness={5}>
              <meshStandardMaterial
                color={i === 1 ? "#E5E0F2" : "#242A5E"}
                metalness={0.88}
                roughness={0.18}
              />
            </RoundedBox>
            <mesh position={[0, 0, 0.07]}>
              <planeGeometry args={[1.05, 2.18]} />
              <meshPhysicalMaterial
                map={p.tex}
                roughness={0.12}
                clearcoat={1}
              />
            </mesh>
          </group>
        </Float>
      ))}
    </group>
  );
}

function AiVideoStage({ scrollProgress }: { scrollProgress: number }) {
  const groupRef = useRef<THREE.Group>(null);
  const ringRef = useRef<THREE.Mesh>(null);
  const vidTex = useMemo(() => createScreenTexture("ai-video"), []);
  useEffect(() => () => vidTex.dispose(), [vidTex]);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (groupRef.current) {
      groupRef.current.rotation.y =
        Math.sin(t * 0.35) * 0.28 + (scrollProgress - 0.5) * 0.7;
    }
    if (ringRef.current) {
      ringRef.current.rotation.z = t * 0.25;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Glowing Backdrop Ring */}
      <mesh ref={ringRef} position={[0, 0, -0.8]}>
        <torusGeometry args={[1.95, 0.035, 20, 96]} />
        <meshStandardMaterial
          color="#4868FF"
          emissive="#5145CD"
          emissiveIntensity={1.6}
        />
      </mesh>

      {/* Center Widescreen Video Frame */}
      <Float speed={1.5} floatIntensity={0.22}>
        <mesh position={[0, 0.05, 0.2]}>
          <boxGeometry args={[2.7, 1.58, 0.06]} />
          <meshPhysicalMaterial
            map={vidTex}
            roughness={0.1}
            clearcoat={1}
            metalness={0.2}
          />
        </mesh>
      </Float>

      {/* Flanking Vertical Reels Screens */}
      {[-1.75, 1.75].map((x, idx) => (
        <Float key={idx} speed={1.8} floatIntensity={0.3}>
          <mesh position={[x, -0.1, -0.1]} rotation={[0, -x * 0.25, 0]}>
            <boxGeometry args={[0.92, 1.55, 0.05]} />
            <meshPhysicalMaterial
              map={vidTex}
              transparent
              opacity={0.9}
              clearcoat={1}
            />
          </mesh>
        </Float>
      ))}

      <Sparkles
        count={48}
        scale={6.5}
        size={2.5}
        speed={0.4}
        color="#FFE2B5"
        opacity={0.65}
      />
    </group>
  );
}

function SoftwareArchitectureStage({
  scrollProgress,
}: {
  scrollProgress: number;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const softTex = useMemo(() => createScreenTexture("software"), []);
  useEffect(() => () => softTex.dispose(), [softTex]);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (groupRef.current) {
      groupRef.current.rotation.y = t * 0.28 + scrollProgress * 1.1;
      groupRef.current.rotation.x = Math.sin(t * 0.35) * 0.14;
    }
  });

  const nodes: [number, number, number][] = [
    [0, 0, 0],
    [-1.4, 0.85, 0.35],
    [1.45, 0.75, -0.3],
    [-1.25, -0.85, -0.35],
    [1.3, -0.75, 0.4],
  ];

  return (
    <group ref={groupRef}>
      {/* Central Software Core Screen */}
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[1.5, 1.5, 1.5]} />
        <meshPhysicalMaterial
          color="#4868FF"
          transparent
          opacity={0.38}
          transmission={0.78}
          roughness={0.08}
          ior={1.5}
          clearcoat={1}
        />
      </mesh>
      <mesh position={[0, 0, 0.76]}>
        <planeGeometry args={[1.28, 1.28]} />
        <meshBasicMaterial map={softTex} transparent opacity={0.85} />
      </mesh>

      {/* Satellite Glass Cubes & Database Cylinders */}
      {nodes.slice(1).map((pos, idx) => (
        <Float key={idx} speed={1.5 + idx * 0.2} floatIntensity={0.2}>
          <mesh position={pos}>
            {idx % 2 === 0 ? (
              <cylinderGeometry args={[0.32, 0.32, 0.56, 28]} />
            ) : (
              <boxGeometry args={[0.56, 0.56, 0.56]} />
            )}
            <meshPhysicalMaterial
              color={idx % 2 === 0 ? "#FFE2B5" : "#E5E0F2"}
              metalness={0.45}
              roughness={0.18}
              clearcoat={1}
            />
          </mesh>
          {/* Connection Pulse */}
          <mesh position={[pos[0] * 0.5, pos[1] * 0.5, pos[2] * 0.5]}>
            <sphereGeometry args={[0.06, 12, 12]} />
            <meshBasicMaterial color="#4868FF" />
          </mesh>
        </Float>
      ))}
    </group>
  );
}

function MarketingStage({ scrollProgress }: { scrollProgress: number }) {
  const groupRef = useRef<THREE.Group>(null);
  const mktTex = useMemo(() => createScreenTexture("marketing"), []);
  useEffect(() => () => mktTex.dispose(), [mktTex]);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (groupRef.current) {
      groupRef.current.rotation.y =
        Math.sin(t * 0.4) * 0.25 + (scrollProgress - 0.5) * 0.7;
    }
  });

  return (
    <group ref={groupRef}>
      <Float speed={1.4} floatIntensity={0.25}>
        <mesh position={[0, 0, 0]}>
          <boxGeometry args={[2.5, 1.85, 0.08]} />
          <meshPhysicalMaterial map={mktTex} roughness={0.12} clearcoat={1} />
        </mesh>
        <mesh position={[1.45, 0.55, 0.45]} rotation={[0, -0.3, 0]}>
          <boxGeometry args={[1.05, 0.85, 0.05]} />
          <meshPhysicalMaterial
            color="#F5D6C4"
            transparent
            opacity={0.75}
            roughness={0.12}
            clearcoat={1}
          />
        </mesh>
        <mesh position={[-1.4, -0.45, 0.4]} rotation={[0, 0.3, 0]}>
          <torusGeometry args={[0.42, 0.09, 16, 48]} />
          <meshStandardMaterial
            color="#4868FF"
            emissive="#5145CD"
            emissiveIntensity={0.8}
          />
        </mesh>
      </Float>
    </group>
  );
}

function GlowingRingGlb() {
  const { scene } = useGLTF("/models/wts-ring.glb");
  const cloned = useMemo(() => {
    const copy = scene.clone();
    copy.traverse((child) => {
      if ((child as THREE.Mesh).isMesh) {
        (child as THREE.Mesh).material = new THREE.MeshStandardMaterial({
          color: "#FFE2B5",
          emissive: "#4868FF",
          emissiveIntensity: 1.15,
          metalness: 0.75,
          roughness: 0.14,
        });
      }
    });
    return copy;
  }, [scene]);
  return <primitive object={cloned} scale={1.12} />;
}

function CinematicRingStage({
  scrollProgress,
}: {
  scrollProgress: number;
}) {
  const ringRef = useRef<THREE.Group>(null);
  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (ringRef.current) {
      ringRef.current.rotation.y = t * 0.24 + scrollProgress * 1.2;
      ringRef.current.rotation.x = Math.sin(t * 0.35) * 0.14;
    }
  });

  return (
    <>
      <group ref={ringRef} position={[0, 0.28, 0]}>
        <Suspense fallback={null}>
          <GlowingRingGlb />
        </Suspense>
        <mesh>
          <torusGeometry args={[2.08, 0.022, 20, 110]} />
          <meshBasicMaterial color="#FFE2B5" transparent opacity={0.85} />
        </mesh>
        <mesh>
          <torusGeometry args={[2.25, 0.008, 12, 96]} />
          <meshBasicMaterial color="#4868FF" transparent opacity={0.45} />
        </mesh>
      </group>

      {/* Reflective Floor Plane */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -2.05, 0]}>
        <circleGeometry args={[5.5, 64]} />
        <meshStandardMaterial
          color="#0B1033"
          metalness={0.92}
          roughness={0.14}
          transparent
          opacity={0.75}
        />
      </mesh>

      <Sparkles
        count={44}
        scale={7}
        size={2.2}
        speed={0.3}
        color="#FFE2B5"
        opacity={0.5}
      />
    </>
  );
}

function AboutSculptureStage({
  scrollProgress,
}: {
  scrollProgress: number;
}) {
  const ref = useRef<THREE.Group>(null);
  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (ref.current) {
      ref.current.rotation.y = t * 0.25 + scrollProgress * 1.0;
      ref.current.rotation.z = Math.sin(t * 0.3) * 0.15;
    }
  });

  return (
    <group ref={ref}>
      <Float speed={1.5} floatIntensity={0.3}>
        <mesh>
          <torusKnotGeometry args={[1.05, 0.28, 128, 24]} />
          <meshPhysicalMaterial
            color="#E5E0F2"
            metalness={0.35}
            roughness={0.1}
            transmission={0.62}
            thickness={0.7}
            ior={1.45}
            clearcoat={1}
          />
        </mesh>
      </Float>
      <ContactShadows
        position={[0, -1.9, 0]}
        opacity={0.28}
        scale={6}
        blur={2.4}
        color="#5145CD"
      />
    </group>
  );
}

export default function ServiceShowcaseStage({
  variant,
  scrollProgress = 0.5,
  theme = "light",
  className = "",
}: {
  variant: ShowcaseVariant;
  scrollProgress?: number;
  theme?: "light" | "dark";
  className?: string;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { inView, canUseWebGL } = useViewportPerformance(containerRef);

  return (
    <div
      ref={containerRef}
      className={`relative h-[340px] sm:h-[430px] lg:h-[490px] w-full select-none touch-pan-y ${className}`}
    >
      {canUseWebGL ? (
        <Canvas
          dpr={[1, 1.65]}
          frameloop={inView ? "always" : "demand"}
          camera={{ position: [0, 0.2, 5.6], fov: 40 }}
          gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        >
          <StudioEnvironment theme={theme} />
          {variant === "web" ? (
            <LaptopStage scrollProgress={scrollProgress} />
          ) : variant === "seo" ? (
            <SeoDashboardStage scrollProgress={scrollProgress} />
          ) : variant === "app" || variant === "mobile" ? (
            <MultiPhoneStage kind={variant} scrollProgress={scrollProgress} />
          ) : variant === "ai-video" ? (
            <AiVideoStage scrollProgress={scrollProgress} />
          ) : variant === "software" ? (
            <SoftwareArchitectureStage scrollProgress={scrollProgress} />
          ) : variant === "marketing" ? (
            <MarketingStage scrollProgress={scrollProgress} />
          ) : variant === "ring" || variant === "technologies" ? (
            <CinematicRingStage scrollProgress={scrollProgress} />
          ) : (
            <AboutSculptureStage scrollProgress={scrollProgress} />
          )}
        </Canvas>
      ) : (
        <div className="flex h-full w-full items-center justify-center p-6">
          <div
            className={`flex h-64 w-64 items-center justify-center rounded-full border ${
              theme === "dark"
                ? "glass-dark border-white/20 text-white"
                : "glass-light border-[#5145CD]/20 text-[#17171C]"
            }`}
          >
            <div className="text-center space-y-1 px-6">
              <span className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#4868FF]">
                WEBTEAMSERVICES
              </span>
              <p className="font-display text-xl font-medium capitalize">
                {variant.replace("-", " ")} Showcase
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
