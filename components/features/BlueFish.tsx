"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { tankConfig } from "@/data/mock";
import { useAquarium } from "./AquariumState";

export function BlueFish() {
  const group = useRef<THREE.Group>(null);
  const eyeL = useRef<THREE.Mesh>(null);
  const eyeR = useRef<THREE.Mesh>(null);
  const { blueFishExcitedUntil, triggerBlueFishExcited } = useAquarium();

  useFrame((state) => {
    if (!group.current) return;
    const t = state.clock.elapsedTime;
    const now = performance.now();
    const excited = now < blueFishExcitedUntil;
    const wiggle = excited ? Math.sin(t * 22) * 0.35 : Math.sin(t * 1.8) * 0.08;

    group.current.position.x += (Math.sin(t * 0.37 + 1.2) * 0.0022) * (excited ? 2.2 : 1);
    group.current.position.y += (Math.cos(t * 0.31 + 0.4) * 0.0018) * (excited ? 2 : 1);
    group.current.position.z += (Math.sin(t * 0.29 + 2) * 0.0016) * (excited ? 2 : 1);

    const { width, height, depth } = tankConfig.interior;
    const bx = width * 0.28;
    const by = height * 0.22;
    const bz = depth * 0.25;
    group.current.position.x = THREE.MathUtils.clamp(
      group.current.position.x,
      -bx,
      bx
    );
    group.current.position.y = THREE.MathUtils.clamp(
      group.current.position.y,
      -by * 0.3,
      by
    );
    group.current.position.z = THREE.MathUtils.clamp(
      group.current.position.z,
      -bz,
      bz
    );

    group.current.rotation.z = wiggle;
    const look = Math.sin(t * 0.4);
    group.current.rotation.y = look * 0.5;

    const eyeScale = excited ? 1.45 : 1;
    if (eyeL.current) eyeL.current.scale.setScalar(eyeScale);
    if (eyeR.current) eyeR.current.scale.setScalar(eyeScale);
  });

  return (
    <group ref={group} position={[0.1, 0.05, 0.15]}>
      <group
        onClick={(e) => {
          e.stopPropagation();
          triggerBlueFishExcited();
        }}
        onPointerOver={() => {
          document.body.style.cursor = "pointer";
        }}
        onPointerOut={() => {
          document.body.style.cursor = "auto";
        }}
      >
        <mesh castShadow scale={[1.35, 0.85, 0.75]}>
          <sphereGeometry args={[0.22, 24, 18]} />
          <meshStandardMaterial
            color="#0d1f4a"
            roughness={0.35}
            metalness={0.15}
          />
        </mesh>
        <mesh position={[0.24, 0, 0]} rotation={[0, 0, -Math.PI / 2]} castShadow>
          <coneGeometry args={[0.12, 0.22, 12]} />
          <meshStandardMaterial color="#f5d54a" roughness={0.4} metalness={0.1} />
        </mesh>
        <mesh position={[-0.02, 0.12, 0.05]} rotation={[0.6, 0, 0]} castShadow>
          <boxGeometry args={[0.14, 0.04, 0.08]} />
          <meshStandardMaterial color="#f5d54a" roughness={0.45} />
        </mesh>
        <mesh position={[-0.02, -0.12, 0.05]} rotation={[-0.6, 0, 0]} castShadow>
          <boxGeometry args={[0.14, 0.04, 0.08]} />
          <meshStandardMaterial color="#f5d54a" roughness={0.45} />
        </mesh>
        <mesh ref={eyeL} position={[0.14, 0.06, 0.14]}>
          <sphereGeometry args={[0.045, 12, 12]} />
          <meshStandardMaterial color="#ffffff" roughness={0.2} />
        </mesh>
        <mesh ref={eyeR} position={[0.14, -0.06, 0.14]}>
          <sphereGeometry args={[0.045, 12, 12]} />
          <meshStandardMaterial color="#ffffff" roughness={0.2} />
        </mesh>
        <mesh position={[0.16, 0.06, 0.15]}>
          <sphereGeometry args={[0.022, 8, 8]} />
          <meshStandardMaterial color="#050505" roughness={0.1} />
        </mesh>
        <mesh position={[0.16, -0.06, 0.15]}>
          <sphereGeometry args={[0.022, 8, 8]} />
          <meshStandardMaterial color="#050505" roughness={0.1} />
        </mesh>
      </group>
    </group>
  );
}
