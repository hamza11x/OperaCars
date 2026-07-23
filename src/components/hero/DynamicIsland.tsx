"use client";

import { useEffect, useRef, useState } from 'react';
import { motion, useAnimation, useScroll } from 'framer-motion';

const FONT = '-apple-system, BlinkMacSystemFont, "SF Pro Text", "Helvetica Neue", sans-serif';

export default function DynamicIsland() {
  const [isHovered, setIsHovered] = useState(false);
  const [currentSection, setCurrentSection] = useState('Monaco Atelier');
  const [navVisible, setNavVisible] = useState(false);

  const wrapperRef = useRef(null);
  const pillRef = useRef(null);
  const hoverTimerRef = useRef<number | null>(null);
  const pillAnimation = useAnimation();

  const { scrollYProgress } = useScroll();

  // Map scroll progress to sections
  useEffect(() => {
    const handleChange = (latest: number) => {
      if (latest < 0.15) setCurrentSection('Monaco Atelier');
      else if (latest < 0.35) setCurrentSection('Fleet Architecture');
      else if (latest < 0.55) setCurrentSection('Quantum Engineering');
      else if (latest < 0.72) setCurrentSection('Track Telemetry');
      else if (latest < 0.88) setCurrentSection('Cinematic Archive');
      else if (latest < 0.96) setCurrentSection('Manifesto');
      else setCurrentSection('Concierge');
    };

    const unsubscribe = scrollYProgress.onChange(handleChange);
    return () => {
      unsubscribe();
    };
  }, [scrollYProgress]);

  const handleEnter = () => {
    if (hoverTimerRef.current) window.clearTimeout(hoverTimerRef.current);
    setIsHovered(true);

    // Start pill expansion via Framer Motion
    pillAnimation.start({
      width: Math.min(window.innerWidth * 0.88, 680),
      height: 56,
    });

    // Delay showing nav links
    hoverTimerRef.current = window.setTimeout(() => setNavVisible(true), 300);
  };

  const handleLeave = () => {
    if (hoverTimerRef.current) window.clearTimeout(hoverTimerRef.current);
    setNavVisible(false);

    // Delay pill collapse
    hoverTimerRef.current = window.setTimeout(() => {
      setIsHovered(false);
      pillAnimation.start({
        width: 272,
        height: 44,
      });
    }, 200);
  };

  // Entrance animation for the wrapper
  useEffect(() => {
    if (wrapperRef.current) {
      // Animation is handled by the animate prop on the wrapper
    }

    return () => {
      if (hoverTimerRef.current) window.clearTimeout(hoverTimerRef.current);
    };
  }, []);

  // Check for reduced motion preference
  const prefersReducedMotion = typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  return (
    <motion.div
      ref={wrapperRef}
      style={{
        opacity: prefersReducedMotion ? 1 : 0,
        pointerEvents: 'auto'
      }}
      animate={prefersReducedMotion ? {} : {
        y: [0, 10],
        opacity: [0, 1],
        transition: {
          duration: 1.2,
          delay: 3,
          ease: [0.4, 0, 0.2, 1]
        }
      }}
      className="fixed top-0 left-1/2 -translate-x-1/2 z-50"
    >
      <motion.div
        ref={pillRef}
        onMouseEnter={handleEnter}
        onMouseLeave={handleLeave}
        className="relative flex items-center overflow-hidden rounded-full px-5"
        style={{
          width: 272,
          height: 44,
          background: 'rgba(8, 8, 8, 0.88)',
          backdropFilter: prefersReducedMotion ? 'none' : 'blur(32px) saturate(180%)',
          WebkitBackdropFilter: prefersReducedMotion ? 'none' : 'blur(32px) saturate(180%)',
          border: '1px solid rgba(255,255,255,0.12)',
          boxShadow: '0 24px 64px rgba(0,0,0,0.96), inset 0 1px 0 rgba(255,255,255,0.06)',
          willChange: 'width, height'
        }}
        animate={pillAnimation}
        whileHover={{
          scale: 1.02,
          rotateX: 5,
          rotateY: 5
        }}
        whileTap={{
          scale: 0.98,
          rotate: 0
        }}
      >
        {/* Collapsed state */}
        <motion.div
          className="flex items-center justify-between w-full"
          style={{
            opacity: isHovered ? 0 : 1,
            transition: 'opacity 300ms ease',
            position: isHovered ? 'absolute' : 'relative',
            pointerEvents: isHovered ? 'none' : 'auto',
            fontFamily: FONT,
          }}
        >
          <div className="flex items-center gap-2.5">
            <div className="w-1.5 h-1.5 rounded-full bg-white/80 animate-pulse" />
            <span style={{ fontSize: '11px', fontWeight: 600, letterSpacing: '-0.01em' }} className="text-white uppercase">
              OPERA<span className="text-white/30 font-light ml-0.5">CARS</span>
            </span>
          </div>
          <span
            style={{ fontSize: '9px', fontWeight: 300, letterSpacing: '0.22em' }}
            className="uppercase text-white/35 truncate ml-3"
          >
            {currentSection}
          </span>
        </motion.div>

        {/* Expanded nav state */}
        <motion.div
          className="flex items-center justify-between w-full"
          style={{
            opacity: navVisible ? 1 : 0,
            transition: 'opacity 500ms ease',
            position: isHovered ? 'relative' : 'absolute',
            pointerEvents: navVisible ? 'auto' : 'none',
            fontFamily: FONT,
          }}
          animate={{ opacity: navVisible ? 1 : 0, transition: { duration: 0.5 } }}
        >
          {/* Brand */}
          <a href="#" style={{ fontSize: '12px', fontWeight: 600, letterSpacing: '-0.01em' }} className="text-white shrink-0 uppercase">
            OPERA<span className="text-white/30 font-light ml-0.5">CARS</span>
          </a>

          {/* Nav links */}
          <motion.nav
            className="hidden sm:flex items-center gap-7"
            initial={false}
            animate={navVisible ? 'visible' : 'hidden'}
            variants={{
              hidden: { opacity: 0, y: 10 },
              visible: {
                opacity: 1,
                y: 0,
                transition: {
                  type: 'spring',
                  stiffness: 260,
                  damping: 20,
                  staggerChildren: 0.05
                }
              }
            }}
          >
            {['Fleet', 'Tech', 'Telemetry', 'Archive', 'Manifesto'].map((item, i) => (
              <motion.a
                key={item}
                href={`#${['featured-cars', 'technology', 'performance', 'gallery', 'about'][i]}`}
                initial={false}
                animate={navVisible ? 'visible' : 'hidden'}
                variants={{
                  hidden: { opacity: 0, y: 10 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.3 } }
                }}
                style={{
                  fontSize: '10px',
                  fontWeight: 300,
                  letterSpacing: '0.18em',
                  transition: 'color 400ms ease',
                }}
                className="uppercase text-white/40 hover:text-white"
              >
                {item}
              </motion.a>
            ))}
          </motion.nav>

          {/* CTA pill */}
          <a
            href="#contact"
            className="shrink-0 rounded-full bg-white text-black hover:bg-white/90 transition-colors duration-500"
            style={{
              fontSize: '9px',
              fontWeight: 600,
              letterSpacing: '0.2em',
              padding: '7px 16px',
            }}
          >
            ALLOCATE
          </a>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}