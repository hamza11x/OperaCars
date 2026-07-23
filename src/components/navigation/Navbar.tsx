"use client";

import { useEffect, useState } from 'react';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? 'py-4 bg-black/90 backdrop-blur-md border-b border-white/10'
          : 'py-6 bg-gradient-to-b from-black/80 to-transparent'
      }`}
    >
      <div className="container mx-auto px-6 md:px-12 flex items-center justify-between">
        {/* Brand Emblem */}
        <a href="#" className="flex items-center space-x-3 group">
          <span className="text-lg font-black uppercase tracking-tighter text-white">
            OPERA<span className="text-neutral-500 font-light ml-0.5">CARS</span>
          </span>
        </a>

        {/* Navigation Links */}
        <nav className="hidden md:flex items-center space-x-10 text-[11px] font-mono tracking-[0.25em] uppercase text-neutral-400">
          <a href="#featured-cars" className="hover:text-white transition-colors">
            Fleet
          </a>
          <a href="#technology" className="hover:text-white transition-colors">
            Engineering
          </a>
          <a href="#performance" className="hover:text-white transition-colors">
            Telemetry
          </a>
          <a href="#gallery" className="hover:text-white transition-colors">
            Archive
          </a>
          <a href="#about" className="hover:text-white transition-colors">
            Manifesto
          </a>
        </nav>

        {/* Action Button */}
        <div>
          <a
            href="#contact"
            className="px-6 py-2.5 rounded-full bg-white hover:bg-neutral-200 text-black font-semibold text-[11px] uppercase tracking-[0.2em] transition-all duration-300"
          >
            Allocation
          </a>
        </div>
      </div>
    </header>
  );
}

