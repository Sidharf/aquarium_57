"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { tankConfig } from "@/data/mock";

const N = 120;

export function BubbleField() {
  const ref = useRef<THREE.InstancedMesh>(null);
  const { width, height, depth } = tankConfig.interior;

  const data = useMemo(() => {
    const speeds = new Float32Array(N);
    const x0 = new Float32Array(N);
    const z0 = new Float32Array(N);
    const y0 = new Float32Array(N);
    for (let i = 0; i < N; i++) {
      speeds[i] = 0.35 + Math.random() * 0.55;
      x0[i] = (Math.random() - 0.5) * width * 0.75;
      z0[i] = (Math.random() - 0.5) * depth * 0.75;
      y0[i] = -height * 0.45 + Math.random() * height * 0.9;
    }
    return { speeds, x0, z0, y0 };
  }, [width, height, depth]);

  const m = useMemo(() => new THREE.Object3D(), []);

  useFrame((state) => {
    if (!ref.current) return;
    const t = state.clock.elapsedTime;
    const top = height * 0.45;
    const bottom = -height * 0.48;
    for (let i = 0; i < N; i++) {
      let y =
        data.y0[i] +
        ((t * data.speeds[i] + i) % (top - bottom + 0.5)) * 0.12;
      if (y > top) y = bottom;
      const wobble = Math.sin(t * 2 + i) * 0.02;
      m.position.set(data.x0[i] + wobble, y, data.z0[i] + Math.cos(t + i) * 0.02);
      const s = 0.04 + (i % 7) * 0.006;
      m.scale.setScalar(s);
      m.updateMatrix();
      ref.current.setMatrixAt(i, m.matrix);
    }
    ref.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={ref} args={[undefined, undefined, N]} frustumCulled={false}>
      <sphereGeometry args={[1, 10, 10]} />
      <meshPhysicalMaterial
        color="#e8fbff"
        transparent
        opacity={0.45}
        transmission={0.6}
        thickness={0.2}
        roughness={0}
        metalness={0}
      />
    </instancedMesh>
  );
}
