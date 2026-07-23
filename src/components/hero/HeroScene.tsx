import { useEffect, Suspense } from 'react';
import { Canvas } from '@react-three/fiber';

// Import our custom Three.js components
import { DesertEnvironment } from '@/three/scenes/DesertEnvironment';
import { CarModel } from '@/three/scenes/CarModel';
import { ParticleSystem } from '@/three/scenes/ParticleSystem';

export default function HeroScene() {
  useEffect(() => {
    // Initialize Three.js scene with performance considerations
    return () => {
      // Cleanup will be handled by Three.js
    };
  }, []);

  return (
    <div className="absolute inset-0 w-full h-[100vh] pointer-events-none">
      <Canvas
        camera={{ position: [0, 1.5, 5], fov: 45 }}
        gl={{
          antialias: true,
          powerPreference: 'high-performance',
          preserveDrawingBuffer: false,
        }}
        style={{ width: '100%', height: '100%', position: 'absolute', top: 0, left: 0 }}
      >
        {/* Lights */}
        <ambientLight intensity={0.3} />
        <directionalLight position={[5, 10, 7]} intensity={1.2} castShadow />
        
        {/* Environment and Objects */}
        <Suspense fallback={null}>
          <DesertEnvironment />
          <CarModel position={[0, 0, 0]} rotation={[0, Math.PI * 0.5, 0]} />
          <ParticleSystem position={[0, 0, 0]} />
        </Suspense>
      </Canvas>
    </div>
  );
}
