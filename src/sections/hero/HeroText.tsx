"use client";

import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const SF = '-apple-system, BlinkMacSystemFont, "SF Pro Display", "Helvetica Neue", sans-serif';

export default function HeroText() {
  const containerRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);

  useGSAP(() => {
    gsap.registerPlugin(ScrollTrigger);

    const tl = gsap.timeline({ delay: 3.2, defaults: { ease: 'power4.out' } });

    // Title blurs in slowly
    tl.fromTo(titleRef.current,
      { opacity: 0, y: 50, filter: 'blur(14px)' },
      { opacity: 1, y: 0, filter: 'blur(0px)', duration: 2.2 },
      0
    );

    // Subtitle rises softly after
    tl.fromTo(subtitleRef.current,
      { opacity: 0, y: 24 },
      { opacity: 1, y: 0, duration: 1.8 },
      0.6
    );

    // Scroll parallax — entire hero fades out as user scrolls
    if (containerRef.current) {
      gsap.to(containerRef.current, {
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 2.5,
        },
        y: -140,
        opacity: 0,
        ease: 'none',
      });
    }
  }, []);

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 flex flex-col items-start justify-end pb-24 sm:pb-32 px-10 sm:px-16 z-30"
    >
      {/* 1. Title */}
      <h1
        ref={titleRef}
        style={{
          fontFamily: SF,
          fontWeight: 800,
          fontSize: 'clamp(4rem, 11vw, 10.5rem)',
          letterSpacing: '-0.045em',
          lineHeight: 0.92,
          color: '#ffffff',
          opacity: 0,
        }}
      >
        OPERA CARS
      </h1>

      {/* 2. Subtitle — one line, very thin */}
      <p
        ref={subtitleRef}
        style={{
          fontFamily: SF,
          fontWeight: 300,
          fontSize: 'clamp(0.65rem, 1vw, 0.85rem)',
          letterSpacing: '0.28em',
          color: 'rgba(255,255,255,0.38)',
          marginTop: '20px',
          textTransform: 'uppercase',
          opacity: 0,
        }}
      >
        Where engineering becomes art
      </p>
    </div>
  );
}