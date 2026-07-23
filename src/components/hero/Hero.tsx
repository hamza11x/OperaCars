import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import HeroVideo from './HeroVideo';
import HeroScene from './HeroScene';
import HeroText from './HeroText';
import DynamicIsland from './DynamicIsland';

// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
  const heroRef = useRef<HTMLDivElement>(null);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);

  useEffect(() => {
    // Initialize GSAP timeline for hero animations
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: heroRef.current,
        start: 'top top',
        end: 'bottom bottom',
        scrub: true,
        pin: true,
        anticipatePin: 1,
      },
    });

    timelineRef.current = tl;

    // Add animations to timeline here - will be implemented based on storyboard
    // Scene 00: The Void (0s - 3s)
    // Scene 01: Brand Introduction (3s - 6s)
    // Scene 02: The Machine Appears (6s - 12s)
    // Scene 03: Acceleration (12s - 20s)
    // Scene 04: The Horizon (20s - 28s)
    // Scene 05: OperaCars Reveal (28s - 35s)
    // Scene 06: Dynamic Island Appears (35s - 40s)
    // Scene 07: Transition To Website (40s+)

    return () => {
      tl.kill();
    };
  }, []);

  return (
    <div ref={heroRef} className="relative w-full h-[100vh] overflow-hidden">
      {/* Video Layer */}
      <HeroVideo />
      
      {/* WebGL Layer */}
      <HeroScene />
      
      {/* Text Layer */}
      <HeroText />
      
      {/* Dynamic Island */}
      <DynamicIsland />
    </div>
  );
}
