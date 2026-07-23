import { useRef, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export default function HeroText() {
  const textRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll();

  // Create different animation ranges for each section
  const futureTextOpacity = useTransform(
    scrollYProgress,
    [0, 0.2, 0.3],
    [0, 1, 0] // Fade in/out for first section
  );

  const futureTextScale = useTransform(
    scrollYProgress,
    [0, 0.2, 0.3],
    [0.95, 1, 0.95] // Scale pulse
  );

  const engineeredTextY = useTransform(
    scrollYProgress,
    [0.3, 0.5, 0.6],
    [100, 0, 0] // Slide up from below
  );

  const engineeredTextOpacity = useTransform(
    scrollYProgress,
    [0.3, 0.5, 0.6],
    [0, 1, 1] // Fade in
  );

  const opercarsTitleOpacity = useTransform(
    scrollYProgress,
    [0.6, 0.8, 0.9],
    [0, 1, 1] // Fade in and stay
  );

  const opercarsTitleScale = useTransform(
    scrollYProgress,
    [0.6, 0.8, 0.9],
    [0.8, 1, 1] // Scale up
  );

  const opercarsSubtitleOpacity = useTransform(
    scrollYProgress,
    [0.65, 0.85, 0.95],
    [0, 1, 1] // Fade in slightly later
  );

  const opercarsSubtitleY = useTransform(
    scrollYProgress,
    [0.65, 0.85, 0.95],
    [20, 0, 0] // Move up
  );

  return (
    <motion.div
      ref={textRef}
      className="absolute inset-0 w-full h-[100vh] flex flex-col items-center justify-center pointer-events-none text-white text-center"
    >
      {/* Scene 01: Brand Introduction - Future Text */}
      <motion.h1
        className="future-text text-4xl font-opera-bold tracking-widest uppercase"
        style={{
          opacity: futureTextOpacity,
          scale: futureTextScale,
          filter: `blur(${Math.max(0, 4 * (1 - futureTextOpacity.get()))}px)`,
        }}
        transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      >
        THE FUTURE OF AUTOMOTIVE EXPERIENCE
      </motion.h1>

      {/* Scene 02: Acceleration - Engineered Text */}
      <motion.div
        className="engineered-text text-5xl font-opera-black tracking-wider mt-8"
        style={{
          opacity: engineeredTextOpacity,
          y: engineeredTextY,
        }}
        transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      >
        ENGINEERED<br/><span className="block">WITHOUT LIMITS</span>
      </motion.div>

      {/* Scene 03: OperaCars Reveal */}
      <motion.h2
        className="opercars-title text-9xl font-opera-black mt-12 leading-none"
        style={{
          opacity: opercarsTitleOpacity,
          scale: opercarsTitleScale,
        }}
        transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      >
        OPERCARS
      </motion.h2>

      <motion.p
        className="opercars-subtitle text-3xl font-opera-light mt-6 max-w-md"
        style={{
          opacity: opercarsSubtitleOpacity,
          y: opercarsSubtitleY,
        }}
        transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      >
        Where engineering<br/>becomes art.
      </motion.p>
    </motion.div>
  );
}