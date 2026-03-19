"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { tankConfig } from "@/data/mock";

const COUNT = 2800;

export function WaterParticles() {
  const ref = useRef<THREE.Points>(null);
  const { width, height, depth } = tankConfig.interior;

  const { positions, phases } = useMemo(() => {
    const positions = new Float32Array(COUNT * 3);
    const phases = new Float32Array(COUNT);
    const hw = width * 0.42;
    const hh = height * 0.38;
    const hd = depth * 0.42;
    for (let i = 0; i < COUNT; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 2 * hw;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 2 * hh;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 2 * hd;
      phases[i] = Math.random() * Math.PI * 2;
    }
    return { positions, phases };
  }, [width, height, depth]);

  useFrame((state) => {
    if (!ref.current) return;
    const t = state.clock.elapsedTime;
    const pos = ref.current.geometry.attributes.position as THREE.BufferAttribute;
    const hw = width * 0.42;
    const hh = height * 0.38;
    const hd = depth * 0.42;
    for (let i = 0; i < COUNT; i++) {
      const ph = phases[i];
      const bx = Math.sin(t * 0.35 + ph) * 0.004;
      const by = Math.sin(t * 0.5 + ph * 1.3) * 0.006;
      const bz = Math.cos(t * 0.28 + ph * 0.7) * 0.004;
      let x = pos.getX(i) + bx;
      let y = pos.getY(i) + by + 0.0008;
      let z = pos.getZ(i) + bz;
      if (y > hh) y = -hh;
      if (x > hw) x = -hw;
      if (x < -hw) x = hw;
      if (z > hd) z = -hd;
      if (z < -hd) z = hd;
      pos.setXYZ(i, x, y, z);
    }
    pos.needsUpdate = true;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        color="#b8e8ff"
        size={0.018}
        transparent
        opacity={0.35}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
        sizeAttenuation
      />
    </points>
  );
}
