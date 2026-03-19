"use client";

import { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import { AquariumProvider } from "./AquariumState";
import { TankScene } from "./TankScene";

export default function AquariumExperience() {
  return (
    <AquariumProvider>
      <Canvas
        shadows
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: false }}
        camera={{ position: [3.85, 1.35, 4.6], fov: 42, near: 0.1, far: 80 }}
        className="h-full w-full touch-none"
      >
        <color attach="background" args={["#0a1628"]} />
        <fog attach="fog" args={["#0a1628", 12, 28]} />
        <Suspense fallback={null}>
          <TankScene />
        </Suspense>
        <OrbitControls
          enablePan={false}
          minPolarAngle={0.75}
          maxPolarAngle={Math.PI / 2 - 0.06}
          minDistance={3.8}
          maxDistance={9}
          target={[0, -0.15, 0]}
        />
      </Canvas>
    </AquariumProvider>
  );
}
