"use client";

import { useRef, useState } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion } from 'framer-motion';

export default function Gallery() {
  const [activeTab, setActiveTab] = useState<string>('All');
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const headerRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  const galleryItems = [
    {
      id: 1,
      title: 'Apex GT Silhouette',
      category: 'Exterior',
      url: 'https://images.unsplash.com/photo-1617788138017-80ad40651399?q=80&w=1200&auto=format&fit=crop',
      description: 'The Apex GT showcases our signature V12 aggression with aerodynamic perfection.',
    },
    {
      id: 2,
      title: 'Aerospace Cockpit Architecture',
      category: 'Interior',
      url: 'https://images.unsplash.com/photo-1544829099-b9a0c07fad1a?q=80&w=1200&auto=format&fit=crop',
      description: 'Driver-focused cockpit inspired by fighter jet ergonomics with carbon fiber detailing.',
    },
    {
      id: 3,
      title: 'Solid-State Battery Core',
      category: 'Engineering',
      url: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=1200&auto=format&fit=crop',
      description: 'Quad-motor solid-state EV system delivering 1,200 horsepower with instant torque vectoring.',
    },
    {
      id: 4,
      title: 'Monaco Harbor Showcase',
      category: 'Exterior',
      url: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?q=80&w=1200&auto=format&fit=crop',
      description: 'Limited edition Hyperion R displayed against the Monaco skyline at golden hour.',
    },
    {
      id: 5,
      title: 'Active Rear Diffuser Wing',
      category: 'Engineering',
      url: 'https://images.unsplash.com/photo-1580273916550-e323be2ae537?q=80&w=1200&auto=format&fit=crop',
      description: 'Active aerodynamics generating over 800kg of downforce at top speed for track stability.',
    },
    {
      id: 6,
      title: 'Carbon Weave Trim Detail',
      category: 'Interior',
      url: 'https://images.unsplash.com/photo-1563720223185-11003d516935?q=80&w=1200&auto=format&fit=crop',
      description: 'Hand-laid carbon fiber weave with Alcantara accents for ultimate luxury-touch balance.',
    },
  ];

  const categories = ['All', 'Exterior', 'Interior', 'Engineering'];

  const filteredItems = activeTab === 'All'
    ? galleryItems
    : galleryItems.filter((item) => item.category === activeTab);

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
        { opacity: 0, y: 60, scale: 0.95 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 1,
          stagger: 0.12,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: gridRef.current,
            start: 'top 80%',
          },
        }
      );
    }
  }, [activeTab]);

  return (
    <section id="gallery" className="relative py-32 bg-black text-white border-t border-neutral-900">
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div ref={headerRef} className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
          <div>
            <span className="text-[11px] uppercase tracking-[0.25em] text-neutral-400 font-mono">
              Cinematic Archive
            </span>
            <h2 className="text-4xl md:text-6xl font-extrabold uppercase tracking-tight mt-3">
              Visual <span className="text-neutral-600">Archive</span>
            </h2>
          </div>

          <div className="flex flex-wrap gap-2 bg-neutral-950 p-1 rounded-full border border-neutral-900">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveTab(cat)}
                className={`px-5 py-2 rounded-full text-[11px] font-mono uppercase tracking-wider transition-all duration-300 ${
                  activeTab === cat
                    ? 'bg-white text-black font-semibold'
                    : 'text-neutral-400 hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Photo Grid */}
        <div ref={gridRef} className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredItems.map((item) => (
            <motion.div
              key={item.id}
              initial={{ scale: 1 }}
              whileHover={{ scale: 1.03, rotateX: 3, rotateY: 3 }}
              whileTap={{ scale: 0.98 }}
              className="group relative h-80 rounded-2xl overflow-hidden bg-neutral-950 border border-neutral-900 cursor-pointer"
              style={{
                transition: 'transform 0.3s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
                transformStyle: 'preserve-3d',
              }}
            >
              <img
                src={item.url}
                alt={item.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-300" />

              <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between z-10">
                <div>
                  <span className="text-[10px] font-mono text-neutral-400 uppercase tracking-widest block mb-1">
                    {item.category}
                  </span>
                  <h3 className="text-base font-bold uppercase text-white tracking-tight">
                    {item.title}
                  </h3>
                </div>
              </div>

              {/* Hover Reveal Panel */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileHover={{ opacity: 1, y: 0, transition: { duration: 0.3 } }}
                className="absolute inset-0 flex flex-col items-center justify-center bg-black/60 backdrop-blur-sm pointer-events-none text-center text-sm"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  textAlign: 'center',
                  padding: '1rem',
                }}
              >
                <p className="max-w-md">{item.description}</p>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {selectedImage && (
        <div
          onClick={() => setSelectedImage(null)}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md cursor-pointer animate-fade-in"
        >
          <div className="relative max-w-5xl max-h-[85vh] rounded-2xl overflow-hidden border border-neutral-800">
            <img src={selectedImage} alt="Gallery view" className="w-full h-full object-contain max-h-[80vh]" />
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute top-4 right-4 w-8 h-8 rounded-full bg-black/80 text-white flex items-center justify-center text-sm border border-white/20"
            >
              ✕
            </button>
          </div>
        </div>
      )}
    </section>
  );
}