"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { tankConfig } from "@/data/mock";

/** Clownfish palette — biased to bottom-right near plant. */
export function OrangeFish() {
  const group = useRef<THREE.Group>(null);
  const { width, height, depth } = tankConfig.interior;

  useFrame((state) => {
    if (!group.current) return;
    const t = state.clock.elapsedTime;
    const targetX = width * 0.32 + Math.sin(t * 0.55) * 0.25;
    const targetY = -height * 0.35 + Math.cos(t * 0.48) * 0.12;
    const targetZ = depth * 0.22 + Math.sin(t * 0.4) * 0.18;

    group.current.position.lerp(
      new THREE.Vector3(targetX, targetY, targetZ),
      0.018
    );
    group.current.rotation.y = Math.sin(t * 1.2) * 0.6;
    group.current.rotation.z = Math.sin(t * 2.3) * 0.12;
  });

  return (
    <group ref={group} position={[width * 0.3, -height * 0.35, depth * 0.2]}>
      <mesh castShadow scale={[1.2, 0.78, 0.72]}>
        <sphereGeometry args={[0.14, 20, 16]} />
        <meshStandardMaterial
          color="#FF8A65"
          roughness={0.42}
          metalness={0.08}
        />
      </mesh>
      {[0.05, 0.11, -0.04].map((oy, i) => (
        <mesh key={i} position={[0, oy, 0.09]} scale={[1.15, 0.06, 0.85]}>
          <boxGeometry args={[0.22, 1, 0.18]} />
          <meshStandardMaterial color="#f5f5f5" roughness={0.35} />
        </mesh>
      ))}
      <mesh position={[0.16, 0, 0]} rotation={[0, 0, -Math.PI / 2]} castShadow>
        <coneGeometry args={[0.08, 0.14, 10]} />
        <meshStandardMaterial color="#FF8A65" roughness={0.4} />
      </mesh>
    </group>
  );
}
