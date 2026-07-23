"use client";

import { useRef, useState } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export default function Technology() {
  const [activeTech, setActiveTech] = useState(0);

  const headerRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  const techFeatures = [
    {
      index: '01',
      title: 'Aerospace Carbon Chassis',
      tag: 'Material Science',
      stat: '1,380 kg',
      statLabel: 'Total Monocoque Weight',
      desc: 'Formed from T1000 grade carbon fiber with titanium honeycomb reinforcement. Provides unmatched torsional stiffness of 65,000 Nm/degree.',
    },
    {
      index: '02',
      title: 'Quantum Torque Vectoring',
      tag: 'Powertrain',
      stat: '10,000 /s',
      statLabel: 'Wheel Adjustments per Sec',
      desc: 'Calculates ideal torque distribution 10,000 times per second per wheel. Eliminates understeer completely during high G-force cornering.',
    },
    {
      index: '03',
      title: 'Active Ground-Effect Aero',
      tag: 'Aerodynamics',
      stat: '1,200 kg',
      statLabel: 'Downforce @ 300 km/h',
      desc: 'Underbody venturis with dynamic active flaps continuously alter air velocity beneath the vehicle, creating vacuum suction to the tarmac.',
    },
    {
      index: '04',
      title: 'Holographic Neural HUD',
      tag: 'Avionics Interface',
      stat: '0.01 ms',
      statLabel: 'Display Latency',
      desc: 'Projects telemetry, braking points, and racing line directly onto the windshield in high-definition 3D space without driver distraction.',
    },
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

    if (gridRef.current) {
      gsap.fromTo(
        gridRef.current.children,
        { opacity: 0, y: 50, scale: 0.96 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.9,
          stagger: 0.12,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: gridRef.current,
            start: 'top 80%',
          },
        }
      );
    }
  }, []);

  return (
    <section id="technology" className="relative py-32 bg-black text-white border-t border-neutral-900">
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div ref={headerRef} className="max-w-3xl mb-20">
          <span className="text-[11px] uppercase tracking-[0.25em] text-neutral-400 font-mono">
            Propulsion & Materials
          </span>
          <h2 className="text-4xl md:text-6xl font-extrabold uppercase tracking-tight mt-3">
            Engineering <span className="text-neutral-600">Without Limits</span>
          </h2>
          <p className="text-neutral-400 text-base md:text-lg mt-4 leading-relaxed font-light">
            Every component in an OperaCars vehicle is designed as a standalone piece of industrial sculpture, built to push physics beyond conventional boundaries.
          </p>
        </div>

        {/* Feature Grid */}
        <div ref={gridRef} className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {techFeatures.map((tech, idx) => (
            <div
              key={tech.title}
              onMouseEnter={() => setActiveTech(idx)}
              className={`p-8 rounded-2xl border transition-all duration-300 flex flex-col justify-between cursor-pointer ${
                activeTech === idx
                  ? 'bg-neutral-950 border-white/20 scale-[1.02]'
                  : 'bg-neutral-950/40 border-neutral-900 hover:border-neutral-800'
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-8">
                  <span className="text-sm font-mono text-neutral-500">{tech.index}</span>
                  <span className="text-[10px] font-mono uppercase tracking-widest text-neutral-400 px-3 py-1 rounded-md bg-neutral-900 border border-neutral-800">
                    {tech.tag}
                  </span>
                </div>

                <h3 className="text-lg font-bold uppercase tracking-tight text-white mb-3">
                  {tech.title}
                </h3>
                <p className="text-neutral-400 text-sm leading-relaxed mb-6 font-light">
                  {tech.desc}
                </p>
              </div>

              <div className="pt-6 border-t border-neutral-900">
                <div className="text-xl font-bold text-white font-mono">{tech.stat}</div>
                <div className="text-[10px] uppercase tracking-wider text-neutral-500 mt-0.5">{tech.statLabel}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}


