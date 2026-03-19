"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { tankConfig } from "@/data/mock";
import { useAquarium } from "./AquariumState";

/** Interactive 3D filter — top-left footprint; cap toggles scum control. */
export function TankFilter() {
  const group = useRef<THREE.Group>(null);
  const capRef = useRef<THREE.Mesh>(null);
  const { filterOn, toggleFilter } = useAquarium();

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (capRef.current) {
      capRef.current.rotation.y = filterOn ? Math.sin(t * 0.8) * 0.08 : 0;
    }
  });

  const w = 0.22;
  const h = 0.95;
  const x = -tankConfig.interior.width / 2 + 0.38;
  const y = tankConfig.interior.height / 2 - h / 2 - 0.12;
  const z = tankConfig.interior.depth / 2 - 0.35;

  return (
    <group ref={group} position={[x, y, z]}>
      <mesh castShadow receiveShadow position={[0, -h * 0.15, 0]}>
        <cylinderGeometry args={[w * 0.55, w * 0.62, h * 0.7, 32]} />
        <meshStandardMaterial
          color="#b8c4cc"
          metalness={0.85}
          roughness={0.25}
        />
      </mesh>
      <mesh
        ref={capRef}
        castShadow
        position={[0, h * 0.38, 0]}
        onClick={(e) => {
          e.stopPropagation();
          toggleFilter();
        }}
        onPointerOver={() => {
          document.body.style.cursor = "pointer";
        }}
        onPointerOut={() => {
          document.body.style.cursor = "auto";
        }}
      >
        <cylinderGeometry args={[w * 0.52, w * 0.52, 0.14, 32]} />
        <meshStandardMaterial
          color={filterOn ? "#3EC6B6" : "#9aa6ad"}
          metalness={0.4}
          roughness={0.35}
          emissive={filterOn ? "#1a5048" : "#000000"}
          emissiveIntensity={filterOn ? 0.35 : 0}
        />
      </mesh>
      <mesh position={[0, h * 0.52, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[w * 0.18, 0.03, 12, 24]} />
        <meshStandardMaterial color="#2a3439" metalness={0.6} roughness={0.4} />
      </mesh>
    </group>
  );
}
