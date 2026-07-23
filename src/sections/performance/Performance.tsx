"use client";

import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export default function Performance() {
  const headerRef = useRef<HTMLDivElement>(null);
  const lapCardRef = useRef<HTMLDivElement>(null);
  const metricsRef = useRef<HTMLDivElement>(null);

  const speedRef = useRef<HTMLDivElement>(null);
  const powerRef = useRef<HTMLDivElement>(null);

  const metrics = [
    { title: '0-100 km/h Acceleration', value: '1.85s', percent: 98, detail: 'Launch Control Active • Quad Electric Vectoring' },
    { title: 'Ground-Effect Downforce', value: '1,200 kg', percent: 92, detail: 'Active Venturi Suction @ 300 km/h' },
    { title: 'Braking Deceleration', value: '2.40 G', percent: 95, detail: 'Carbon-Ceramic Matrix Brake System' },
    { title: 'Cornering Lateral G', value: '2.15 G', percent: 90, detail: 'Dynamic Active Anti-Roll Bar Control' },
  ];

  useGSAP(() => {
    gsap.registerPlugin(ScrollTrigger);

    if (headerRef.current) {
      gsap.fromTo(
        headerRef.current,
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: headerRef.current,
            start: 'top 85%',
          },
        }
      );
    }

    if (lapCardRef.current) {
      gsap.fromTo(
        lapCardRef.current,
        { opacity: 0, scale: 0.95, y: 50 },
        {
          opacity: 1,
          scale: 1,
          y: 0,
          duration: 1.1,
          ease: 'power4.out',
          scrollTrigger: {
            trigger: lapCardRef.current,
            start: 'top 80%',
          },
        }
      );
    }

    // Animated speed counter
    if (speedRef.current) {
      const obj = { val: 0 };
      gsap.to(obj, {
        val: 410,
        duration: 1.8,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: speedRef.current,
          start: 'top 85%',
        },
        onUpdate: () => {
          if (speedRef.current) {
            speedRef.current.innerText = `${Math.floor(obj.val)} km/h`;
          }
        },
      });
    }

    // Animated power counter
    if (powerRef.current) {
      const obj = { val: 0 };
      gsap.to(obj, {
        val: 1200,
        duration: 2,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: powerRef.current,
          start: 'top 85%',
        },
        onUpdate: () => {
          if (powerRef.current) {
            powerRef.current.innerText = `${Math.floor(obj.val).toLocaleString()} HP`;
          }
        },
      });
    }

    if (metricsRef.current) {
      const metricItems = metricsRef.current.querySelectorAll('.metric-item');
      gsap.fromTo(
        metricItems,
        { opacity: 0, x: 40 },
        {
          opacity: 1,
          x: 0,
          duration: 0.9,
          stagger: 0.15,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: metricsRef.current,
            start: 'top 80%',
          },
        }
      );

      const progressBars = metricsRef.current.querySelectorAll('.metric-bar');
      progressBars.forEach((bar) => {
        const targetWidth = bar.getAttribute('data-width') || '0%';
        gsap.fromTo(
          bar,
          { width: '0%' },
          {
            width: targetWidth,
            duration: 1.4,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: metricsRef.current,
              start: 'top 75%',
            },
          }
        );
      });
    }
  }, []);

  return (
    <section id="performance" className="relative py-32 bg-black text-white border-t border-neutral-900">
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div ref={headerRef} className="flex flex-col lg:flex-row lg:items-end justify-between mb-20 gap-8">
          <div>
            <span className="text-[11px] uppercase tracking-[0.25em] text-neutral-400 font-mono">
              Telemetry & Benchmarks
            </span>
            <h2 className="text-4xl md:text-6xl font-extrabold uppercase tracking-tight mt-3">
              Track <span className="text-neutral-600">Benchmark Record</span>
            </h2>
          </div>
          <div className="text-[11px] font-mono text-neutral-500 uppercase tracking-widest">
            Nordschleife Verified • Street Compound
          </div>
        </div>

        {/* Dashboard Grid */}
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Lap Record Main Display */}
          <div ref={lapCardRef} className="lg:col-span-6 p-8 md:p-12 rounded-2xl bg-neutral-950 border border-neutral-900 flex flex-col justify-between relative overflow-hidden">
            <div>
              <div className="text-[11px] font-mono uppercase tracking-widest text-neutral-400 mb-6">
                Nürburgring Nordschleife Lap Time
              </div>
              
              <div className="text-6xl sm:text-7xl md:text-8xl font-black tracking-tighter font-mono text-white leading-none">
                6:18.<span className="text-neutral-500">42</span>
              </div>
              <p className="text-neutral-400 text-sm mt-6 max-w-md leading-relaxed font-light">
                Official production vehicle lap record. Engineered for sustained thermal discharge without performance degradation over consecutive laps.
              </p>
            </div>

            <div className="grid grid-cols-3 gap-4 pt-8 mt-10 border-t border-neutral-900">
              <div>
                <div className="text-[10px] font-mono text-neutral-500 uppercase tracking-wider">Top Velocity</div>
                <div ref={speedRef} className="text-xl font-bold font-mono text-white mt-1">410 km/h</div>
              </div>
              <div>
                <div className="text-[10px] font-mono text-neutral-500 uppercase tracking-wider">Peak Power</div>
                <div ref={powerRef} className="text-xl font-bold font-mono text-white mt-1">1,200 HP</div>
              </div>
              <div>
                <div className="text-[10px] font-mono text-neutral-500 uppercase tracking-wider">Power/Weight</div>
                <div className="text-xl font-bold font-mono text-white mt-1">0.72 HP/kg</div>
              </div>
            </div>
          </div>

          {/* Metric Progress Bars */}
          <div ref={metricsRef} className="lg:col-span-6 space-y-6 flex flex-col justify-center">
            {metrics.map((metric) => (
              <div key={metric.title} className="metric-item p-6 rounded-2xl bg-neutral-950 border border-neutral-900">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-semibold uppercase tracking-tight text-white">{metric.title}</span>
                  <span className="text-base font-bold font-mono text-white">{metric.value}</span>
                </div>
                <div className="w-full h-1.5 bg-neutral-900 rounded-full overflow-hidden mb-2">
                  <div
                    className="metric-bar h-full bg-white rounded-full"
                    data-width={`${metric.percent}%`}
                    style={{ width: '0%' }}
                  />
                </div>
                <div className="text-[10px] font-mono text-neutral-500">{metric.detail}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}




