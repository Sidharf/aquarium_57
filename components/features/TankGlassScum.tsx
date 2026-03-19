"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { tankConfig } from "@/data/mock";
import { useAquarium } from "./AquariumState";

const { interior } = tankConfig;
const frontZ = interior.depth / 2 + 0.02;

export function TankGlassScum() {
  const matRef = useRef<THREE.MeshStandardMaterial>(null);
  const scumRef = useRef(0);
  const { filterOn } = useAquarium();

  const noiseTex = useMemo(() => {
    const c = document.createElement("canvas");
    c.width = 256;
    c.height = 256;
    const g = c.getContext("2d")!;
    const id = g.createImageData(256, 256);
    for (let i = 0; i < id.data.length; i += 4) {
      const v = Math.random() * 180 + 40;
      id.data[i] = 40;
      id.data[i + 1] = Math.min(255, v + 40);
      id.data[i + 2] = 50;
      id.data[i + 3] = 255;
    }
    g.putImageData(id, 0, 0);
    const t = new THREE.CanvasTexture(c);
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.repeat.set(3, 3);
    return t;
  }, []);

  useFrame((_, delta) => {
    if (filterOn) {
      scumRef.current = Math.max(
        0,
        scumRef.current - tankConfig.filter.scumClearSpeed * delta
      );
    } else {
      const rate = 1 / tankConfig.filter.scumCoverSeconds;
      scumRef.current = Math.min(1, scumRef.current + rate * delta);
    }
    if (matRef.current) {
      matRef.current.opacity = 0.08 + scumRef.current * 0.72;
    }
  });

  return (
    <mesh position={[0, 0, frontZ]} renderOrder={2}>
      <planeGeometry args={[interior.width * 1.002, interior.height * 1.002]} />
      <meshStandardMaterial
        ref={matRef}
        map={noiseTex}
        color="#5a8a4a"
        transparent
        opacity={0.08}
        depthWrite={false}
        roughness={1}
        metalness={0}
      />
    </mesh>
  );
}
