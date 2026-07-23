"use client";

import { Canvas } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import { useEffect, useState, Suspense } from 'react';
import { DesertEnvironment } from '@/three/scenes/DesertEnvironment';
import { CarModel } from '@/three/scenes/CarModel';
import { ParticleSystem } from '@/three/scenes/ParticleSystem';

export default function HeroScene() {
  const [dpr, setDpr] = useState(() => {
    if (typeof window !== 'undefined') {
      return Math.min(window.devicePixelRatio, 2);
    }
    return 1;
  });

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const handleResize = () => {
        setDpr(Math.min(window.devicePixelRatio, 2));
      };
      window.addEventListener('resize', handleResize);
      return () => window.removeEventListener('resize', handleResize);
    }
  }, []);

  return (
    <div className="absolute inset-0 pointer-events-none">
      <Canvas
        className="w-full h-[100vh]"
        camera={{ position: [0, 2, 8], fov: 45 }}
        dpr={dpr}
        shadows
      >
        {/* Lights */}
        <ambientLight intensity={0.3} color={0xffffff} />
        <directionalLight
          position={[5, 10, 7]}
          intensity={1.5}
          castShadow
          shadow-mapSize-width={2048}
          shadow-mapSize-height={2048}
          shadow-camera-near={0.5}
          shadow-camera-far={50}
          shadow-camera-left={-10}
          shadow-camera-right={10}
          shadow-camera-top={10}
          shadow-camera-bottom={-10}
        />

        <Suspense fallback={null}>
          {/* Environment */}
          <DesertEnvironment />

          {/* Main Car Model */}
          <CarModel position={[0, 0, 0]} rotation={[0, Math.PI * 0.5, 0]} />

          {/* Particle Effects */}
          <ParticleSystem position={[0, 0, 0]} />
        </Suspense>

        {/* Controls for development - remove in production */}
        {/* <OrbitControls enablePan={false} enableZoom={false} /> */}
      </Canvas>
    </div>
  );
}