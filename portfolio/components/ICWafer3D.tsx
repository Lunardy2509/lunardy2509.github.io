// File: components/ICWafer3D.tsx
"use client";
import * as THREE from "three";
import { Canvas, useFrame } from "@react-three/fiber";
import { Stars } from "@react-three/drei";
import { useRef } from "react";

interface ICWafer3DProps {
  className?: string;
}

const Die = ({ angle, index, radius }: { angle: number; index: number; radius: number }) => {
  const x = Math.cos(angle) * radius;
  const y = Math.sin(angle) * radius;
  const isAmber = index % 3 === 0;

  return (
    <mesh
      position={[x, y, 0]}
      rotation={[0, 0, angle + Math.PI / 2]}
      userData={{ type: "die", index }}
    >
      <boxGeometry args={[0.28, 0.16, 0.02]} />
      <meshBasicMaterial color={isAmber ? 0xf59e0b : 0x22d3ee} />
      {[0, 1, 2, 3].map((j) => {
        const pAngle = angle + (j * Math.PI) / 2;
        return (
          <mesh
            key={j}
            position={[
              x + Math.cos(pAngle) * 0.17,
              y + Math.sin(pAngle) * 0.17,
              0.02,
            ]}
          >
            <boxGeometry args={[0.035, 0.035, 0.015]} />
            <meshBasicMaterial color={0x22d3ee} />
          </mesh>
        );
      })}
    </mesh>
  );
};

const WaferGroup = ({ onClick }: { onClick: (e: any) => void }) => {
  const meshRef = useRef<THREE.Group>(null);
  const clockRef = useRef(0);

  useFrame((_, delta) => {
    if (!meshRef.current) return;
    clockRef.current += delta;
    meshRef.current.rotation.y += 0.006;
    meshRef.current.rotation.z += 0.002;
    meshRef.current.position.y = Math.sin(clockRef.current * 0.8) * 0.05;
  });

  const dieCount = 12;
  const radius = 1.45;

  return (
    <group ref={meshRef} onClick={onClick}>
      {[...Array(dieCount)].map((_, i) => {
        const angle = (i / dieCount) * Math.PI * 2;
        return <Die key={i} angle={angle} index={i} radius={radius} />;
      })}
      <mesh rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.5, 0.62, 64]} />
        <meshBasicMaterial color={0x22d3ee} transparent opacity={0.25} />
      </mesh>
    </group>
  );
};

export default function ICWafer3D({ className }: ICWafer3DProps) {
  const handleClick = (event: any) => {
    if (event.object.userData.type === "die") {
      // die clicked; could open a detail view
    }
  };

  return (
    <div
      className={`relative w-full aspect-square max-w-md mx-auto ${className ?? ""} cursor-pointer`}
    >
      <Canvas
        className="block w-full h-full rounded-3xl bg-[#0b0f1a] border border-[#1e293b]/60 shadow-2xl shadow-circuit/20"
        camera={{ position: [0, 0, 5], fov: 45 }}
      >
        <Stars radius={100} depth={50} count={200} factor={4} saturation={0} speed={1} />
        <ambientLight intensity={0.6} />
        <pointLight position={[5, 5, 5]} color={0x22d3ee} intensity={1.2} />
        <pointLight position={[-5, -5, 5]} color={0xf59e0b} intensity={0.8} />
        <WaferGroup onClick={handleClick} />
      </Canvas>

      <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 mt-2">
        <div className="flex items-center gap-2 text-xs tracking-widest text-circuit/80 uppercase font-semibold">
          <span className="w-1 h-1 bg-circuit rounded-full animate-pulse" />
          Silicon Wafer · Digital & Analog Layouts
        </div>
      </div>
    </div>
  );
}
