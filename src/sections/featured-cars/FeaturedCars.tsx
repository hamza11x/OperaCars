"use client";

import { useRef, useState } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion } from 'framer-motion';
import { CARS_DATA, Car } from '@/data/cars';

export default function FeaturedCars() {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [selectedCar, setSelectedCar] = useState<Car | null>(null);

  const sectionRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  const categories = ['All', 'V12', 'V8 Turbo', 'Electric', 'Hypercar'];

  const filteredCars = activeCategory === 'All'
    ? CARS_DATA
    : CARS_DATA.filter((car) => car.category === activeCategory);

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
      const cards = gridRef.current.children;
      gsap.fromTo(
        cards,
        { opacity: 0, y: 70, scale: 0.96 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 1,
          stagger: 0.15,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: gridRef.current,
            start: 'top 80%',
          },
        }
      );
    }
  }, [activeCategory]);

  return (
    <section ref={sectionRef} id="featured-cars" className="relative py-32 bg-black text-white border-t border-neutral-900">
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        {/* Section Header */}
        <div ref={headerRef} className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
          <div>
            <span className="text-[11px] uppercase tracking-[0.25em] text-neutral-400 font-mono">
              Fleet Architecture
            </span>
            <h2 className="text-4xl md:text-6xl font-extrabold uppercase tracking-tight mt-3">
              Featured <span className="text-neutral-600">Collection</span>
            </h2>
          </div>

          {/* Minimal Category Filter Tabs */}
          <div className="flex flex-wrap gap-2 bg-neutral-950 p-1 rounded-full border border-neutral-900">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-5 py-2 rounded-full text-[11px] font-mono uppercase tracking-wider transition-all duration-300 ${
                  activeCategory === cat
                    ? 'bg-white text-black font-semibold'
                    : 'text-neutral-400 hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Cars Grid */}
        <div ref={gridRef} className="grid gap-10 md:grid-cols-2">
          {filteredCars.map((car) => (
            <motion.div
              key={car.id}
              initial={{ scale: 1 }}
              whileHover={{ scale: 1.03, rotateX: 5, rotateY: 5 }}
              whileTap={{ scale: 0.98, rotateX: 0, rotateY: 0 }}
              className="car-card relative bg-neutral-950 border border-neutral-900 hover:border-neutral-700 rounded-2xl overflow-hidden flex flex-col"
              style={{
                transition: 'transform 0.3s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
                transformStyle: 'preserve-3d',
              }}
            >
              {/* Image Container */}
              <div className="relative h-72 md:h-80 w-full overflow-hidden bg-neutral-900">
                <img
                  src={car.image}
                  alt={car.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-transparent to-transparent opacity-80" />

                {/* Minimal Badge */}
                <div className="absolute top-5 left-5 px-3 py-1 bg-black/60 backdrop-blur-md border border-white/10 rounded-md text-[10px] font-mono tracking-widest text-neutral-300 uppercase">
                  {car.badge}
                </div>

                {/* Price */}
                <div className="absolute bottom-5 right-5 text-xl font-bold tracking-tight text-white font-mono">
                  {car.price}
                </div>

                {/* Hover Overlay with Info */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileHover={{ opacity: 1, y: 0, transition: { duration: 0.3 } }}
                  whileTap={{ scale: 0.98 }}
                  className="absolute inset-0 flex flex-col items-center justify-center bg-black/60 backdrop-blur-sm backdrop-blur pointer-events-none"
                >
                  <div className="text-center space-y-2">
                    <h4 className="text-xl font-semibold text-white">{car.name}</h4>
                    <div className="flex space-x-4 text-neutral-300 text-sm">
                      <div>
                        <div className="text-xs text-neutral-500 uppercase">HP</div>
                        <div className="font-mono">{car.horsepower}</div>
                      </div>
                      <div>
                        <div className="text-xs text-neutral-500 uppercase">0-100</div>
                        <div className="font-mono">{car.acceleration}s</div>
                      </div>
                      <div>
                        <div className="text-xs text-neutral-500 uppercase">TOP</div>
                        <div className="font-mono">{car.topSpeed}km/h</div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </div>

              {/* Card Body */}
              <div className="p-8 flex-1 flex flex-col justify-between">
                <div>
                  <div className="text-[11px] font-mono text-neutral-500 uppercase tracking-widest mb-1">
                    {car.subtitle}
                  </div>
                  <h3 className="text-3xl font-extrabold uppercase tracking-tight text-white group-hover:text-neutral-300 transition-colors">
                    {car.name}
                  </h3>
                  <p className="text-neutral-400 text-sm mt-3 leading-relaxed line-clamp-2">
                    {car.description}
                  </p>
                </div>

                {/* Technical Specs */}
                <div className="grid grid-cols-3 gap-4 pt-6 mt-6 border-t border-neutral-900 text-center">
                  <div>
                    <div className="text-lg font-bold text-white font-mono">{car.horsepower} <span className="text-xs text-neutral-500 font-normal">HP</span></div>
                    <div className="text-[10px] text-neutral-500 uppercase tracking-wider mt-0.5">Power</div>
                  </div>
                  <div>
                    <div className="text-lg font-bold text-white font-mono">{car.acceleration}s</div>
                    <div className="text-[10px] text-neutral-500 uppercase tracking-wider mt-0.5">0-100 km/h</div>
                  </div>
                  <div>
                    <div className="text-lg font-bold text-white font-mono">{car.topSpeed} <span className="text-xs text-neutral-500 font-normal">km/h</span></div>
                    <div className="text-[10px] text-neutral-500 uppercase tracking-wider mt-0.5">Top Speed</div>
                  </div>
                </div>

                <button
                  onClick={() => setSelectedCar(car)}
                  className="w-full mt-6 py-3 rounded-xl bg-neutral-900 hover:bg-white hover:text-black text-neutral-300 font-medium text-[11px] uppercase tracking-widest transition-all duration-300 border border-neutral-800"
                >
                  View Specifications →
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Minimal Spec Modal */}
      {selectedCar && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md animate-fade-in">
          <div className="relative w-full max-w-3xl bg-neutral-950 border border-neutral-800 rounded-2xl overflow-hidden shadow-2xl">
            <button
              onClick={() => setSelectedCar(null)}
              className="absolute top-6 right-6 z-20 w-8 h-8 rounded-full bg-neutral-900 hover:bg-neutral-800 text-white flex items-center justify-center text-sm border border-neutral-700 transition-colors"
            >
              ✕
            </button>

            <div className="grid md:grid-cols-2">
              <div className="relative h-64 md:h-full bg-neutral-900 min-h-[280px]">
                <img
                  src={selectedCar.image}
                  alt={selectedCar.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-transparent to-transparent md:bg-gradient-to-r" />
              </div>

              <div className="p-8">
                <span className="text-[10px] font-mono text-neutral-400 uppercase tracking-widest">
                  {selectedCar.category} Spec Sheet
                </span>
                <h3 className="text-3xl font-extrabold uppercase text-white tracking-tight mt-1">
                  {selectedCar.name}
                </h3>
                <p className="text-neutral-400 text-sm mt-3 leading-relaxed">
                  {selectedCar.description}
                </p>

                <div className="grid grid-cols-2 gap-4 my-6 p-4 bg-neutral-900/40 rounded-xl border border-neutral-900">
                  <div>
                    <div className="text-[10px] text-neutral-500 uppercase">Engine Unit</div>
                    <div className="text-xs font-semibold text-white mt-0.5">{selectedCar.engine}</div>
                  </div>
                  <div>
                    <div className="text-[10px] text-neutral-500 uppercase">Peak Torque</div>
                    <div className="text-xs font-semibold text-white mt-0.5 font-mono">{selectedCar.torque} Nm</div>
                  </div>
                  <div>
                    <div className="text-[10px] text-neutral-500 uppercase">Dry Weight</div>
                    <div className="text-xs font-semibold text-white mt-0.5 font-mono">{selectedCar.weight} kg</div>
                  </div>
                  <div>
                    <div className="text-[10px] text-neutral-500 uppercase">Valuation</div>
                    <div className="text-xs font-bold text-white mt-0.5 font-mono">{selectedCar.price}</div>
                  </div>
                </div>

                <a
                  href="#contact"
                  onClick={() => setSelectedCar(null)}
                  className="block w-full py-3.5 rounded-xl bg-white hover:bg-neutral-200 text-black font-semibold text-center text-xs uppercase tracking-widest transition-all duration-300"
                >
                  Reserve Allocation
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}