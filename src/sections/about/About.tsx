"use client";

import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion } from 'framer-motion';

export default function About() {
  const contentRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);

  const stats = [
    { number: '2024', label: 'Founded in Monaco' },
    { number: '850 HP', label: 'Flagship V12 Output' },
    { number: '25', label: 'Limited Series Allocations' },
    { number: '0.01s', label: 'Active Aero Latency' },
  ];

  useGSAP(() => {
    gsap.registerPlugin(ScrollTrigger);

    if (contentRef.current) {
      gsap.fromTo(
        contentRef.current.children,
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          stagger: 0.15,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: contentRef.current,
            start: 'top 80%',
          },
        }
      );
    }

    if (statsRef.current) {
      gsap.fromTo(
        statsRef.current.children,
        { opacity: 0, y: 50, scale: 0.95 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.9,
          stagger: 0.12,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: statsRef.current,
            start: 'top 80%',
          },
        }
      );
    }
  }, []);

  return (
    <section id="about" className="relative py-32 bg-black text-white border-t border-neutral-900">
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="grid gap-12 lg:grid-cols-12 items-center">
          {/* Left Column: Brand Vision */}
          <div ref={contentRef} className="lg:col-span-7 space-y-8">
            <span className="text-[11px] uppercase tracking-[0.25em] text-neutral-400 font-mono block">
              Manifesto & Origin
            </span>
            <h2 className="text-4xl md:text-6xl font-extrabold uppercase tracking-tight leading-[0.95]">
              Where Engineering <span className="text-neutral-500">Becomes Art</span>
            </h2>
            <p className="text-neutral-300 text-lg leading-relaxed font-light">
              OperaCars was founded in Monaco with a singular mandate: to eliminate the barrier between high-art automotive aesthetics and raw motorsport performance.
            </p>
            <p className="text-neutral-400 text-sm leading-relaxed font-light">
              Our team consists of former Formula 1 aerodynamicists, titanium metallurgists, and digital craftsmen. We do not manufacture volume vehicles. Every OperaCars allocation is hand-assembled over 1,200 hours, individually tailored to its owner’s exact telemetry profile.
            </p>

            <div className="pt-4 flex items-center space-x-6 border-t border-neutral-900">
              <div>
                <div className="text-white font-bold text-sm">Global Atelier HQ</div>
                <div className="text-neutral-500 text-xs font-mono uppercase tracking-wider mt-0.5">Port Hercules, Principality of Monaco</div>
              </div>
            </div>
          </div>

          {/* Right Column: Stats Grid */}
          <div ref={statsRef} className="lg:col-span-5 grid grid-cols-2 gap-4">
            {stats.map((st) => (
              <motion.div
                key={st.label}
                initial={{ scale: 1 }}
                whileHover={{ scale: 1.05, rotateX: 5, rotateY: 5 }}
                whileTap={{ scale: 0.98 }}
                className="p-6 rounded-2xl bg-neutral-950 border border-neutral-900"
                style={{
                  transition: 'transform 0.3s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
                  transformStyle: 'preserve-3d',
                }}
              >
                <div className="text-3xl font-black font-mono text-white mb-1">{st.number}</div>
                <div className="text-xs text-neutral-500 uppercase tracking-wider font-mono">{st.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}