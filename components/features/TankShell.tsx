"use client";

import { tankConfig } from "@/data/mock";

const glassProps = {
  transparent: true,
  opacity: 0.22,
  transmission: 0.92,
  thickness: 0.15,
  roughness: 0.08,
  metalness: 0,
  ior: 1.45,
  envMapIntensity: 0.9,
} as const;

export function TankShell() {
  const { width, height, depth } = tankConfig.interior;
  const hw = width / 2;
  const hh = height / 2;
  const hd = depth / 2;
  const t = 0.04;

  return (
    <group>
      <mesh position={[0, -hh, 0]} receiveShadow>
        <boxGeometry args={[width, t, depth]} />
        <meshStandardMaterial color="#e8dfd2" roughness={0.9} metalness={0.02} />
      </mesh>
      <mesh position={[0, 0, -hd]}>
        <boxGeometry args={[width, height, t]} />
        <meshPhysicalMaterial color="#c8e8f0" {...glassProps} />
      </mesh>
      <mesh position={[-hw, 0, 0]}>
        <boxGeometry args={[t, height, depth]} />
        <meshPhysicalMaterial color="#d2eef8" {...glassProps} />
      </mesh>
      <mesh position={[hw, 0, 0]}>
        <boxGeometry args={[t, height, depth]} />
        <meshPhysicalMaterial color="#d2eef8" {...glassProps} />
      </mesh>
      <mesh position={[0, 0, hd]}>
        <boxGeometry args={[width, height, t]} />
        <meshPhysicalMaterial
          color="#dff6ff"
          {...glassProps}
          opacity={0.14}
          transmission={0.97}
        />
      </mesh>
    </group>
  );
}
