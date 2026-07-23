"use client";

import { useThree } from '@react-three/fiber';
import { useEffect } from 'react';
import { Color, FogExp2 } from 'three';

export function DesertEnvironment() {
  const { scene } = useThree();

  useEffect(() => {
    // Set background color to desert-like tone
    scene.background = new Color(0xf5f5dc); // Beige/sandy color
    scene.fog = new FogExp2(0xf5f5dc, 0.01); // Light fog for depth

    return () => {
      // Cleanup
      scene.background = null;
      scene.fog = null;
    };
  }, [scene]);

  return null;
}