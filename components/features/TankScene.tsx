"use client";

import { Environment, ContactShadows } from "@react-three/drei";
import { TankShell } from "./TankShell";
import { TankGlassScum } from "./TankGlassScum";
import { Waterline } from "./Waterline";
import { WaterParticles } from "./WaterParticles";
import { BubbleField } from "./BubbleField";
import { Pebbles } from "./Pebbles";
import { Shipwreck } from "./Shipwreck";
import { TankFilter } from "./TankFilter";
import { BlueFish } from "./BlueFish";
import { OrangeFish } from "./OrangeFish";
import { Plant } from "./Plant";

function SceneContent() {
  return (
    <>
      <ambientLight intensity={0.38} color="#b8d4ff" />
      <directionalLight
        position={[4, 8, 5]}
        intensity={1.35}
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-camera-far={20}
        shadow-camera-left={-5}
        shadow-camera-right={5}
        shadow-camera-top={5}
        shadow-camera-bottom={-5}
        color="#fff8ee"
      />
      <pointLight position={[-2, 1.5, 2]} intensity={0.45} color="#3EC6B6" />
      <Environment preset="city" />
      <TankShell />
      <TankGlassScum />
      <WaterParticles />
      <BubbleField />
      <Waterline />
      <Pebbles />
      <Shipwreck />
      <TankFilter />
      <BlueFish />
      <OrangeFish />
      <Plant />
      <ContactShadows
        position={[0, -1.18, 0]}
        opacity={0.35}
        scale={12}
        blur={2.4}
        far={4}
      />
    </>
  );
}

/** R3F subtree — scum driver needs filter context from parent provider. */
export function TankScene() {
  return <SceneContent />;
}
