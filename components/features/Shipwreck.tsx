"use client";

import { Text } from "@react-three/drei";
import { tankConfig } from "@/data/mock";

/** Broken hull on bottom-left with “seabench” lettering per spec. */
export function Shipwreck() {
  const { width, height, depth } = tankConfig.interior;
  const x = -width / 2 + 0.55;
  const y = -height / 2 + 0.28;
  const z = -depth / 2 + 0.42;

  return (
    <group position={[x, y, z]} rotation={[0.12, 0.45, -0.25]}>
      <mesh castShadow receiveShadow>
        <boxGeometry args={[1.15, 0.22, 0.55]} />
        <meshStandardMaterial
          color="#4a3f36"
          roughness={0.88}
          metalness={0.08}
        />
      </mesh>
      <mesh
        position={[0.15, 0.18, 0]}
        rotation={[0, 0, -0.35]}
        castShadow
        receiveShadow
      >
        <boxGeometry args={[0.75, 0.18, 0.42]} />
        <meshStandardMaterial color="#5c4d42" roughness={0.9} metalness={0.05} />
      </mesh>
      <mesh position={[-0.42, 0.05, 0.12]} rotation={[0.2, 0.3, 0.1]} castShadow>
        <boxGeometry args={[0.35, 0.45, 0.08]} />
        <meshStandardMaterial color="#3d3530" roughness={0.95} />
      </mesh>
      <mesh position={[0.35, -0.02, -0.08]} rotation={[-0.4, -0.2, 0.5]} castShadow>
        <cylinderGeometry args={[0.04, 0.07, 0.55, 8]} />
        <meshStandardMaterial color="#6a5a4e" roughness={0.85} />
      </mesh>
      <Text
        position={[0.02, 0.12, 0.29]}
        rotation={[-Math.PI / 2, 0, 0.05]}
        fontSize={0.11}
        color="#0a0a0a"
        anchorX="center"
        anchorY="middle"
        outlineWidth={0.008}
        outlineColor="#1a1a1a"
      >
        seabench
      </Text>
    </group>
  );
}
