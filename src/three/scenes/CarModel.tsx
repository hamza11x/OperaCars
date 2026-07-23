"use client";

import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export function CarModel({
  position = [0, 0, 0],
  rotation = [0, 0, 0],
}: {
  position?: [number, number, number];
  rotation?: [number, number, number];
}) {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (groupRef.current) {
      const t = state.clock.getElapsedTime();
      groupRef.current.position.y = position[1] + Math.sin(t * 1.5) * 0.05;
    }
  });

  return (
    <group ref={groupRef} position={position} rotation={rotation}>
      {/* Main Car Body - Sleek Metallic Supercar Chassis */}
      <mesh position={[0, 0.4, 0]} castShadow receiveShadow>
        <boxGeometry args={[2.2, 0.5, 4.5]} />
        <meshPhysicalMaterial
          color="#111115"
          metalness={0.9}
          roughness={0.1}
          clearcoat={1.0}
          clearcoatRoughness={0.1}
        />
      </mesh>

      {/* Cabin Roof / Windshield */}
      <mesh position={[0, 0.8, -0.2]} castShadow>
        <boxGeometry args={[1.8, 0.45, 2.2]} />
        <meshPhysicalMaterial
          color="#050508"
          transmission={0.6}
          opacity={0.9}
          transparent
          roughness={0.05}
          ior={1.5}
        />
      </mesh>

      {/* Wheels */}
      {/* Front Left */}
      <mesh position={[-1.15, 0.35, 1.4]} rotation={[0, 0, Math.PI / 2]} castShadow>
        <cylinderGeometry args={[0.35, 0.35, 0.3, 32]} />
        <meshStandardMaterial color="#1a1a1a" roughness={0.4} metalness={0.8} />
      </mesh>
      {/* Front Right */}
      <mesh position={[1.15, 0.35, 1.4]} rotation={[0, 0, Math.PI / 2]} castShadow>
        <cylinderGeometry args={[0.35, 0.35, 0.3, 32]} />
        <meshStandardMaterial color="#1a1a1a" roughness={0.4} metalness={0.8} />
      </mesh>
      {/* Rear Left */}
      <mesh position={[-1.15, 0.35, -1.4]} rotation={[0, 0, Math.PI / 2]} castShadow>
        <cylinderGeometry args={[0.35, 0.35, 0.3, 32]} />
        <meshStandardMaterial color="#1a1a1a" roughness={0.4} metalness={0.8} />
      </mesh>
      {/* Rear Right */}
      <mesh position={[1.15, 0.35, -1.4]} rotation={[0, 0, Math.PI / 2]} castShadow>
        <cylinderGeometry args={[0.35, 0.35, 0.3, 32]} />
        <meshStandardMaterial color="#1a1a1a" roughness={0.4} metalness={0.8} />
      </mesh>

      {/* LED Headlights */}
      <mesh position={[-0.8, 0.45, 2.26]}>
        <boxGeometry args={[0.4, 0.1, 0.05]} />
        <meshBasicMaterial color="#00e5ff" />
      </mesh>
      <mesh position={[0.8, 0.45, 2.26]}>
        <boxGeometry args={[0.4, 0.1, 0.05]} />
        <meshBasicMaterial color="#00e5ff" />
      </mesh>

      {/* Tail Light Strip */}
      <mesh position={[0, 0.5, -2.26]}>
        <boxGeometry args={[2.0, 0.08, 0.05]} />
        <meshBasicMaterial color="#ff0044" />
      </mesh>

      {/* Underglow Golden Light */}
      <pointLight position={[0, 0.1, 0]} color="#ffd700" intensity={2} distance={5} />
    </group>
  );
}