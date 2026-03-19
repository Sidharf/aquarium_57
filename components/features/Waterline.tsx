"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { tankConfig } from "@/data/mock";

export function Waterline() {
  const meshRef = useRef<THREE.Mesh>(null);
  const matRef = useRef<THREE.MeshPhysicalMaterial>(null);
  const { width, height, depth } = tankConfig.interior;
  const y = height / 2 - 0.06;

  const geom = useMemo(() => {
    const g = new THREE.PlaneGeometry(width * 0.92, depth * 0.92, 64, 64);
    g.rotateX(-Math.PI / 2);
    return g;
  }, [width, depth]);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    const pos = geom.attributes.position as THREE.BufferAttribute;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const z = pos.getZ(i);
      const wave =
        Math.sin(x * 4 + t * 1.2) * 0.012 +
        Math.cos(z * 5 + t * 0.9) * 0.01;
      pos.setY(i, wave);
    }
    pos.needsUpdate = true;
    geom.computeVertexNormals();
    if (matRef.current) {
      matRef.current.clearcoat = 0.65 + Math.sin(t * 2.1) * 0.08;
    }
  });

  return (
    <group position={[0, y, 0]}>
      <mesh ref={meshRef} geometry={geom} receiveShadow>
        <meshPhysicalMaterial
          ref={matRef}
          color="#5DA9FF"
          transparent
          opacity={0.55}
          transmission={0.45}
          thickness={0.4}
          roughness={0.08}
          metalness={0}
          ior={1.33}
          clearcoat={0.7}
          clearcoatRoughness={0.15}
        />
      </mesh>
    </group>
  );
}
