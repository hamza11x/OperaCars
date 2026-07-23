"use client";

import { useEffect, useRef } from 'react';
import { useThree, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export function ParticleSystem({ position = [0, 0, 0] }: { position: [number, number, number] }) {
  const { scene } = useThree();
  const pointsRef = useRef<THREE.Points | null>(null);

  // Initialize particles
  useEffect(() => {
    // Create particle geometry
    const particleCount = 1000;
    const positions = new Float32Array(particleCount * 3);
    const sizes = new Float32Array(particleCount);

    for (let i = 0; i < particleCount; i++) {
      // Position particles in a volume around the center
      positions[i * 3] = (Math.random() - 0.5) * 20;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 10;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 20;

      // Random size for each particle
      sizes[i] = Math.random() * 0.5 + 0.1;
    }

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('size', new THREE.BufferAttribute(sizes, 1));

    // Create material for particles
    const material = new THREE.PointsMaterial({
      color: 0xffd700, // Gold color for particles
      sizeAttenuation: true,
      transparent: true,
      opacity: 0.8,
    });

    // Create points object
    const points = new THREE.Points(geometry, material);
    points.position.set(...position);
    pointsRef.current = points;
    scene.add(points);

    // Cleanup
    return () => {
      scene.remove(points);
      geometry.dispose();
      material.dispose();
      pointsRef.current = null;
    };
  }, [position, scene]);

  // Animation loop using useFrame at top level
  useFrame(() => {
    if (pointsRef.current) {
      // Rotate particle system slowly
      pointsRef.current.rotation.y += 0.0005;
      pointsRef.current.rotation.x += 0.0002;
    }
  });

  return null;
}