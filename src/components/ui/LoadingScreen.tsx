"use client";

import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';

const SF = '-apple-system, BlinkMacSystemFont, "SF Pro Display", "Helvetica Neue", sans-serif';

export default function LoadingScreen() {
  const containerRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const wordORef = useRef<HTMLSpanElement>(null);
  const wordPRef = useRef<HTMLSpanElement>(null);
  const wordERef = useRef<HTMLSpanElement>(null);
  const wordRRef = useRef<HTMLSpanElement>(null);
  const wordARef = useRef<HTMLSpanElement>(null);
  const word2CRef = useRef<HTMLSpanElement>(null);
  const word2ARef = useRef<HTMLSpanElement>(null);
  const word2RRef = useRef<HTMLSpanElement>(null);
  const word2SRef = useRef<HTMLSpanElement>(null);
  const bottomBarRef = useRef<HTMLDivElement>(null);
  const taglineRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    document.body.style.overflow = 'hidden';

    const letters1 = [wordORef, wordPRef, wordERef, wordRRef, wordARef];
    const letters2 = [word2CRef, word2ARef, word2RRef, word2SRef];

    const master = gsap.timeline({
      onComplete: () => {
        document.body.style.overflow = '';
        if (containerRef.current) {
          gsap.to(containerRef.current, {
            yPercent: -100,
            duration: 1.8,
            ease: 'power4.inOut',
            onComplete: () => setVisible(false),
          });
        }
      },
    });

    // 1. Dot breathes in center
    master.fromTo(dotRef.current,
      { scale: 0, opacity: 0 },
      { scale: 1, opacity: 1, duration: 0.6, ease: 'back.out(3)' }
    );

    // 2. Dot pulses once
    master.to(dotRef.current, {
      scale: 1.6, opacity: 0.4, duration: 0.4, ease: 'power2.out',
      yoyo: true, repeat: 1,
    });

    // 3. Dot fades out, horizontal line shoots across
    master.to(dotRef.current, { scale: 0, opacity: 0, duration: 0.25, ease: 'power3.in' });
    master.fromTo(lineRef.current,
      { scaleX: 0, opacity: 1 },
      { scaleX: 1, opacity: 1, duration: 0.6, ease: 'expo.out', transformOrigin: 'left center' },
      '<'
    );

    // 4. Line fades, OPERA letters fall in staggered with blur
    master.to(lineRef.current, { opacity: 0, duration: 0.3, ease: 'power2.in' }, '+=0.1');
    master.fromTo(
      letters1.map(r => r.current),
      { y: 80, opacity: 0, filter: 'blur(20px)' },
      {
        y: 0, opacity: 1, filter: 'blur(0px)',
        duration: 1.1, ease: 'power4.out',
        stagger: 0.07,
      },
      '<0.1'
    );

    // 5. CARS letters come from below with delay
    master.fromTo(
      letters2.map(r => r.current),
      { y: 60, opacity: 0, filter: 'blur(16px)' },
      {
        y: 0, opacity: 1, filter: 'blur(0px)',
        duration: 1.0, ease: 'power4.out',
        stagger: 0.06,
      },
      '-=0.7'
    );

    // 6. Tagline fades in
    master.fromTo(taglineRef.current,
      { opacity: 0, y: 10 },
      { opacity: 1, y: 0, duration: 1.0, ease: 'power3.out' },
      '-=0.4'
    );

    // 7. Hold, then exit
    master.to({}, { duration: 0.6 });

    // 8. Letters scatter upward on exit
    master.to(
      [...letters1, ...letters2].map(r => r.current),
      {
        y: -120, opacity: 0, filter: 'blur(30px)',
        duration: 0.9, ease: 'power3.in',
        stagger: { amount: 0.3, from: 'center' },
      }
    );
    master.to(taglineRef.current,
      { opacity: 0, y: -20, duration: 0.5, ease: 'power2.in' },
      '<'
    );

    // Bottom bar progress line — runs alongside everything
    const obj = { value: 0 };
    gsap.to(obj, {
      value: 100,
      duration: master.totalDuration() - 1.0,
      ease: 'power2.inOut',
      delay: 0.1,
      onUpdate: () => setProgress(Math.floor(obj.value)),
    });

    return () => {
      master.kill();
      document.body.style.overflow = '';
    };
  }, []);

  if (!visible) return null;

  const renderLetters = (refs: React.RefObject<HTMLSpanElement | null>[], chars: string) =>
    chars.split('').map((ch, i) => (
      <span
        key={i}
        ref={refs[i]}
        style={{
          display: 'inline-block',
          opacity: 0,
          fontFamily: SF,
          fontWeight: 800,
          fontSize: 'clamp(4rem, 13vw, 13rem)',
          letterSpacing: '-0.04em',
          lineHeight: 1,
        }}
      >
        {ch}
      </span>
    ));

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-[200] bg-black flex flex-col items-center justify-center overflow-hidden"
    >
      {/* Breathing dot */}
      <div
        ref={dotRef}
        className="absolute w-2 h-2 rounded-full bg-white"
        style={{ opacity: 0 }}
      />

      {/* Horizontal sweep line */}
      <div
        ref={lineRef}
        className="absolute w-full h-px bg-white/40"
        style={{ transform: 'scaleX(0)', opacity: 0 }}
      />

      {/* Wordmark */}
      <div className="flex flex-col items-center select-none">
        <div className="flex items-end leading-none">
          {renderLetters([wordORef, wordPRef, wordERef, wordRRef, wordARef], 'OPERA')}
        </div>
        <div className="flex items-end leading-none -mt-2 sm:-mt-3">
          {renderLetters([word2CRef, word2ARef, word2RRef, word2SRef], 'CARS')}
        </div>

        {/* Tagline */}
        <div
          ref={taglineRef}
          style={{
            opacity: 0,
            fontFamily: SF,
            fontWeight: 300,
            fontSize: '10px',
            letterSpacing: '0.35em',
            color: 'rgba(255,255,255,0.35)',
            marginTop: '28px',
          }}
          className="uppercase"
        >
          Where engineering becomes art
        </div>
      </div>

      {/* Ghost progress number — bottom right */}
      <div
        className="absolute bottom-0 right-0 leading-none select-none pointer-events-none"
        style={{
          fontSize: 'clamp(8rem, 22vw, 22rem)',
          fontWeight: 900,
          color: 'rgba(255,255,255,0.04)',
          letterSpacing: '-0.06em',
          fontFamily: SF,
          lineHeight: 0.8,
          paddingRight: '0.04em',
          paddingBottom: '0.02em',
        }}
      >
        {String(progress).padStart(2, '0')}
      </div>

      {/* Bottom progress line */}
      <div ref={bottomBarRef} className="absolute bottom-0 left-0 right-0 h-px bg-white/6">
        <div
          className="h-full bg-white/25"
          style={{ width: `${progress}%`, transition: 'none' }}
        />
      </div>
    </div>
  );
}
