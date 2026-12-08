// File: components/ICWafer3D.tsx
"use client";
import * as THREE from "three";
import { Canvas, useFrame } from "@react-three/fiber";
import { Stars } from "@react-three/drei";
import { useEffect, useMemo, useRef } from "react";
import { useTheme } from "./ThemeProvider";

interface ICWafer3DProps {
  className?: string;
  variant?: "background" | "card";
}

interface DieData {
  x: number;
  y: number;
  isAmber: boolean;
  scale: number;
}

const WaferAssembly = ({
  isDark,
  pointerRef,
}: {
  isDark: boolean;
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
}) => {
  const groupRef = useRef<THREE.Group>(null);
  const outerRingRef = useRef<THREE.Mesh>(null);
  const innerRingRef = useRef<THREE.Mesh>(null);
  const clockRef = useRef(0);

  const primaryColor = isDark ? "#22d3ee" : "#0891b2";
  const accentColor = isDark ? "#f59e0b" : "#d97706";
  const discColor = isDark ? "#0d1626" : "#e2e8f0";
  const lineColor = isDark ? "#1e3a5f" : "#94a3b8";

  // Build an authentic circular silicon wafer grid of dies
  const dies = useMemo<DieData[]>(() => {
    const items: DieData[] = [];
    const waferRadius = 2.05;
    const stepX = 0.44;
    const stepY = 0.34;
    let idx = 0;

    for (let gx = -5; gx <= 5; gx++) {
      for (let gy = -6; gy <= 6; gy++) {
        const x = gx * stepX;
        const y = gy * stepY;
        const dist = Math.hypot(x, y);
        if (dist <= waferRadius - 0.22) {
          items.push({
            x,
            y,
            isAmber: (idx + gx * 2 + gy) % 5 === 0,
            scale: 1,
          });
          idx++;
        }
      }
    }
    return items;
  }, []);

  useFrame((_, delta) => {
    if (!groupRef.current) return;
    clockRef.current += delta;

    // Gentle continuous tilt + smooth pointer parallax
    const targetRotX = -0.52 + pointerRef.current.y * 0.16;
    const targetRotY =
      Math.sin(clockRef.current * 0.25) * 0.22 + pointerRef.current.x * 0.22;

    groupRef.current.rotation.x = THREE.MathUtils.lerp(
      groupRef.current.rotation.x,
      targetRotX,
      0.04
    );
    groupRef.current.rotation.y = THREE.MathUtils.lerp(
      groupRef.current.rotation.y,
      targetRotY,
      0.04
    );
    groupRef.current.rotation.z += delta * 0.09;
    groupRef.current.position.y = Math.sin(clockRef.current * 0.65) * 0.1;

    if (outerRingRef.current) {
      outerRingRef.current.rotation.z -= delta * 0.14;
    }
    if (innerRingRef.current) {
      innerRingRef.current.rotation.z += delta * 0.18;
    }
  });

  return (
    <group ref={groupRef} scale={1.18}>
      {/* Silicon wafer substrate disc */}
      <mesh position={[0, 0, -0.04]}>
        <circleGeometry args={[2.18, 72]} />
        <meshStandardMaterial
          color={discColor}
          metalness={0.65}
          roughness={0.35}
          transparent
          opacity={isDark ? 0.72 : 0.45}
        />
      </mesh>

      {/* Wafer outer bevel rings */}
      <mesh position={[0, 0, -0.02]}>
        <ringGeometry args={[2.14, 2.22, 96]} />
        <meshBasicMaterial
          color={primaryColor}
          transparent
          opacity={isDark ? 0.55 : 0.45}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Orbital accent rings */}
      <mesh ref={outerRingRef} position={[0, 0, 0.08]}>
        <ringGeometry args={[2.52, 2.545, 96]} />
        <meshBasicMaterial
          color={primaryColor}
          transparent
          opacity={isDark ? 0.28 : 0.22}
          side={THREE.DoubleSide}
        />
      </mesh>

      <mesh ref={innerRingRef} position={[0, 0, -0.14]}>
        <ringGeometry args={[2.85, 2.87, 96]} />
        <meshBasicMaterial
          color={accentColor}
          transparent
          opacity={isDark ? 0.2 : 0.16}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Wafer alignment notch indicator */}
      <mesh position={[0, -2.16, 0.01]}>
        <boxGeometry args={[0.18, 0.06, 0.03]} />
        <meshBasicMaterial color={accentColor} transparent opacity={0.8} />
      </mesh>

      {/* Subtle reticle crosshair lines */}
      <mesh position={[0, 0, -0.015]}>
        <planeGeometry args={[4.2, 0.008]} />
        <meshBasicMaterial color={lineColor} transparent opacity={0.45} />
      </mesh>
      <mesh position={[0, 0, -0.015]}>
        <planeGeometry args={[0.008, 4.2]} />
        <meshBasicMaterial color={lineColor} transparent opacity={0.45} />
      </mesh>

      {/* Die grid across wafer */}
      {dies.map((die, i) => (
        <group key={i} position={[die.x, die.y, 0.01]}>
          <mesh>
            <boxGeometry args={[0.34, 0.24, 0.025]} />
            <meshStandardMaterial
              color={die.isAmber ? accentColor : primaryColor}
              emissive={die.isAmber ? accentColor : primaryColor}
              emissiveIntensity={isDark ? 0.32 : 0.15}
              metalness={0.4}
              roughness={0.35}
              transparent
              opacity={isDark ? 0.72 : 0.45}
            />
          </mesh>
          {/* Die corner bond pads */}
          {[
            [-0.12, 0.075],
            [0.12, 0.075],
            [-0.12, -0.075],
            [0.12, -0.075],
          ].map(([px, py], j) => (
            <mesh key={j} position={[px, py, 0.02]}>
              <boxGeometry args={[0.03, 0.03, 0.012]} />
              <meshBasicMaterial
                color={die.isAmber ? primaryColor : accentColor}
                transparent
                opacity={isDark ? 0.85 : 0.5}
              />
            </mesh>
          ))}
        </group>
      ))}
    </group>
  );
};

export default function ICWafer3D({
  className,
  variant = "background",
}: ICWafer3DProps) {
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const pointerRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const handlePointerMove = (e: MouseEvent) => {
      pointerRef.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointerRef.current.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener("mousemove", handlePointerMove, { passive: true });
    return () => window.removeEventListener("mousemove", handlePointerMove);
  }, []);

  if (variant === "background") {
    return (
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 w-full h-full overflow-hidden ${className ?? ""}`}
      >
        <Canvas
          className="block w-full h-full"
          dpr={[1, 1.75]}
          gl={{ alpha: true, antialias: true, powerPreference: "high-performance" }}
          camera={{ position: [0, 0, 6.2], fov: 44 }}
        >
          {isDark && (
            <Stars
              radius={80}
              depth={40}
              count={320}
              factor={3}
              saturation={0}
              fade
              speed={0.6}
            />
          )}
          <ambientLight intensity={isDark ? 0.65 : 0.9} />
          <pointLight
            position={[6, 6, 6]}
            color={isDark ? 0x22d3ee : 0x0891b2}
            intensity={1.5}
          />
          <pointLight
            position={[-6, -5, 5]}
            color={isDark ? 0xf59e0b : 0xd97706}
            intensity={1.1}
          />
          <WaferAssembly isDark={isDark} pointerRef={pointerRef} />
        </Canvas>
      </div>
    );
  }

  return (
    <div
      className={`relative w-full aspect-square max-w-md mx-auto ${className ?? ""}`}
    >
      <Canvas
        className="block w-full h-full rounded-3xl bg-card border border-border shadow-2xl shadow-circuit/20"
        dpr={[1, 1.75]}
        gl={{ alpha: true, antialias: true }}
        camera={{ position: [0, 0, 5.5], fov: 45 }}
      >
        {isDark && (
          <Stars radius={100} depth={50} count={200} factor={4} saturation={0} speed={1} />
        )}
        <ambientLight intensity={0.65} />
        <pointLight position={[5, 5, 5]} color={0x22d3ee} intensity={1.2} />
        <pointLight position={[-5, -5, 5]} color={0xf59e0b} intensity={0.8} />
        <WaferAssembly isDark={isDark} pointerRef={pointerRef} />
      </Canvas>
    </div>
  );
}
