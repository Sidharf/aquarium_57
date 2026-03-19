"use client";

import { useCallback, useRef } from "react";
import { useFrame, ThreeEvent } from "@react-three/fiber";
import * as THREE from "three";
import { tankConfig } from "@/data/mock";

export function Plant() {
  const foliage = useRef<THREE.Group>(null);
  const swing = useRef(0);
  const vel = useRef(0);
  const drag = useRef(false);
  const lastX = useRef(0);
  const { width, height, depth } = tankConfig.interior;

  const x = width * 0.38;
  const baseY = -height / 2 + 0.22;
  const z = depth * 0.28;

  const onPointerDown = useCallback((e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation();
    drag.current = true;
    lastX.current = e.clientX;
    const el = e.nativeEvent.target as Element | null;
    el?.setPointerCapture?.(e.pointerId);
  }, []);

  const onPointerMove = useCallback((e: ThreeEvent<PointerEvent>) => {
    if (!drag.current) return;
    const dx = e.clientX - lastX.current;
    lastX.current = e.clientX;
    vel.current += dx * 0.0014;
    swing.current = THREE.MathUtils.clamp(swing.current + dx * 0.0045, -0.9, 0.9);
  }, []);

  const onPointerUp = useCallback((e: ThreeEvent<PointerEvent>) => {
    drag.current = false;
    try {
      const el = e.nativeEvent.target as Element | null;
      el?.releasePointerCapture?.(e.pointerId);
    } catch {
      /* ignore */
    }
    vel.current = -swing.current * 3.4;
  }, []);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (!foliage.current) return;
    if (!drag.current) {
      vel.current *= 0.91;
      swing.current += vel.current * 0.045;
      swing.current = THREE.MathUtils.clamp(swing.current, -0.9, 0.9);
    }
    const waterSway = Math.sin(t * 1.05) * 0.055;
    foliage.current.rotation.z = swing.current + waterSway;
    foliage.current.rotation.x = Math.sin(t * 0.88 + swing.current) * 0.045;
  });

  return (
    <group position={[x, baseY, z]}>
      <mesh
        position={[0, 0.35, 0]}
        castShadow
        receiveShadow
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerLeave={(e) => {
          if (drag.current) onPointerUp(e);
        }}
        onPointerOver={() => {
          document.body.style.cursor = "grab";
        }}
        onPointerOut={() => {
          if (!drag.current) document.body.style.cursor = "auto";
        }}
      >
        <cylinderGeometry args={[0.04, 0.06, 0.75, 10]} />
        <meshStandardMaterial color="#2d5c3a" roughness={0.75} />
      </mesh>
      <group ref={foliage} position={[0, 0.65, 0]}>
        {[0, 0.45, -0.35].map((rz, i) => (
          <mesh
            key={i}
            position={[Math.sin(rz) * 0.08, i * 0.12, Math.cos(rz) * 0.05]}
            rotation={[0.35 + i * 0.08, rz, 0.2]}
            castShadow
          >
            <sphereGeometry args={[0.22 + i * 0.04, 12, 10]} />
            <meshStandardMaterial
              color={i === 0 ? "#4CD3A1" : "#3a8f5c"}
              roughness={0.55}
              metalness={0.02}
            />
          </mesh>
        ))}
        <mesh position={[0.06, 0.35, 0.08]} rotation={[0.5, 0.2, -0.3]} castShadow>
          <coneGeometry args={[0.18, 0.55, 8]} />
          <meshStandardMaterial color="#3d9d62" roughness={0.5} />
        </mesh>
        <mesh position={[-0.1, 0.28, -0.05]} rotation={[0.4, -0.5, 0.25]} castShadow>
          <coneGeometry args={[0.14, 0.45, 8]} />
          <meshStandardMaterial color="#4CD3A1" roughness={0.48} />
        </mesh>
      </group>
    </group>
  );
}
