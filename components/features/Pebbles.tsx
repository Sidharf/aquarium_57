"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { tankConfig } from "@/data/mock";

const N = 420;

export function Pebbles() {
  const ref = useRef<THREE.InstancedMesh>(null);
  const { width, depth } = tankConfig.interior;
  const y = -tankConfig.interior.height / 2 + 0.14;

  const base = useMemo(() => {
    const scales = new Float32Array(N);
    const rots = new Float32Array(N);
    const x = new Float32Array(N);
    const z = new Float32Array(N);
    for (let i = 0; i < N; i++) {
      x[i] = (Math.random() - 0.5) * width * 0.88;
      z[i] = (Math.random() - 0.5) * depth * 0.88;
      scales[i] = 0.06 + Math.random() * 0.09;
      rots[i] = Math.random() * Math.PI * 2;
    }
    return { scales, rots, x, z };
  }, [width, depth]);

  const dummy = useMemo(() => new THREE.Object3D(), []);

  useFrame((state) => {
    if (!ref.current) return;
    const t = state.clock.elapsedTime * 0.15;
    for (let i = 0; i < N; i++) {
      dummy.position.set(base.x[i], y + Math.sin(t + i) * 0.002, base.z[i]);
      dummy.rotation.set(
        base.rots[i] + t * 0.05,
        base.rots[i] * 0.7,
        base.rots[i] * 0.3
      );
      dummy.scale.setScalar(base.scales[i]);
      dummy.updateMatrix();
      ref.current.setMatrixAt(i, dummy.matrix);
    }
    ref.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={ref} args={[undefined, undefined, N]} castShadow receiveShadow>
      <dodecahedronGeometry args={[1, 0]} />
      <meshStandardMaterial
        color="#c9b08a"
        roughness={0.92}
        metalness={0.05}
        envMapIntensity={0.4}
      />
    </instancedMesh>
  );
}
