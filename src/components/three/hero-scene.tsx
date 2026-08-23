"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial, Sphere } from "@react-three/drei";
import { Suspense, useMemo, useRef } from "react";
import * as THREE from "three";
import { useMediaQuery } from "@/hooks/use-media-query";

function GlowingOrb() {
  return (
    <Float speed={1.6} rotationIntensity={0.6} floatIntensity={1.2}>
      <Sphere args={[1.35, 64, 64]} scale={1.05}>
        <MeshDistortMaterial
          color="#7c3aed"
          attach="material"
          distort={0.38}
          speed={2.2}
          roughness={0.15}
          metalness={0.55}
        />
      </Sphere>
      <Sphere args={[1.55, 32, 32]}>
        <meshBasicMaterial color="#06b6d4" transparent opacity={0.08} wireframe />
      </Sphere>
    </Float>
  );
}

function OrbitRings() {
  const group = useRef<THREE.Group>(null);
  useFrame((_, delta) => {
    if (group.current) group.current.rotation.z += delta * 0.25;
  });

  return (
    <group ref={group} rotation={[0.6, 0.3, 0]}>
      <mesh>
        <torusGeometry args={[2.1, 0.012, 16, 120]} />
        <meshBasicMaterial color="#67e8f9" transparent opacity={0.55} />
      </mesh>
      <mesh rotation={[Math.PI / 2.4, 0.4, 0]}>
        <torusGeometry args={[2.45, 0.01, 16, 120]} />
        <meshBasicMaterial color="#a78bfa" transparent opacity={0.4} />
      </mesh>
    </group>
  );
}

function FloatingCards() {
  const cards = useMemo(
    () => [
      { pos: [-2.2, 1.1, 0.4] as const, color: "#2563eb" },
      { pos: [2.1, -0.6, 0.2] as const, color: "#06b6d4" },
      { pos: [1.6, 1.4, -0.3] as const, color: "#7c3aed" },
    ],
    [],
  );

  return (
    <>
      {cards.map((card, i) => (
        <Float key={i} speed={1.2 + i * 0.2} floatIntensity={1.4} rotationIntensity={0.4}>
          <mesh position={card.pos} rotation={[0.3, -0.4, 0.1]}>
            <boxGeometry args={[0.9, 0.55, 0.06]} />
            <meshStandardMaterial
              color={card.color}
              emissive={card.color}
              emissiveIntensity={0.35}
              metalness={0.6}
              roughness={0.25}
              transparent
              opacity={0.85}
            />
          </mesh>
        </Float>
      ))}
    </>
  );
}

function Scene() {
  return (
    <>
      <ambientLight intensity={0.35} />
      <pointLight position={[4, 3, 4]} intensity={40} color="#a78bfa" />
      <pointLight position={[-3, -2, 2]} intensity={28} color="#22d3ee" />
      <GlowingOrb />
      <OrbitRings />
      <FloatingCards />
    </>
  );
}

export function HeroScene() {
  const reduceMotion = useMediaQuery("(prefers-reduced-motion: reduce)");
  const isMobile = useMediaQuery("(max-width: 768px)");

  if (reduceMotion) {
    return (
      <div className="relative flex h-full min-h-[320px] items-center justify-center">
        <div className="size-56 animate-pulse-glow rounded-full bg-gradient-to-br from-violet-600/50 via-blue-600/40 to-cyan-400/40 blur-sm" />
        <div className="absolute size-40 rounded-full bg-gradient-to-br from-violet-500 to-cyan-400 opacity-80" />
      </div>
    );
  }

  return (
    <div className="relative h-[360px] w-full md:h-[520px]">
      <Canvas
        dpr={[1, isMobile ? 1.25 : 1.75]}
        camera={{ position: [0, 0, 5.2], fov: 42 }}
        gl={{ antialias: true, alpha: true }}
      >
        <Suspense fallback={null}>
          <Scene />
        </Suspense>
      </Canvas>
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_35%,rgba(5,5,5,0.65)_100%)]" />
    </div>
  );
}
