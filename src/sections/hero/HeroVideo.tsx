"use client";

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export default function HeroVideo() {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const container = containerRef.current;
    if (!container) return;

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: container,
        start: 'top top',
        end: 'bottom top',
        scrub: true,
      },
    });

    if (videoRef.current) {
      tl.to(videoRef.current, {
        scale: 1.15,
        y: 60,
        opacity: 0.35,
        ease: 'none',
      }, 0);
    }

    if (overlayRef.current) {
      tl.to(overlayRef.current, {
        opacity: 0.95,
        ease: 'none',
      }, 0);
    }

    if (videoRef.current) {
      videoRef.current.play().catch(() => {});
    }

    return () => {
      tl.kill();
    };
  }, []);

  return (
    <div ref={containerRef} className="absolute inset-0 w-full h-[100vh] overflow-hidden bg-black z-0">
      {/* Local Video Asset Background */}
      <video
        ref={videoRef}
        className="object-cover w-full h-[100vh] relative z-10 opacity-55 mix-blend-luminosity scale-105"
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
      >
        <source src="/assets/videos/hero-desert.mp4" type="video/mp4" />
      </video>

      {/* Editorial Dark Gradient & Vignette Overlay */}
      <div 
        ref={overlayRef}
        className="absolute inset-0 z-20 bg-gradient-to-t from-black via-black/40 to-black/90 pointer-events-none opacity-80" 
      />
      <div className="absolute inset-0 z-20 bg-gradient-to-r from-black/80 via-transparent to-black/80 pointer-events-none" />
    </div>
  );
}