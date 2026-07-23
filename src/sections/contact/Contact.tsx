"use client";

import { useRef, useState } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export default function Contact() {
  const [selectedModel, setSelectedModel] = useState('Apex GT (V12)');
  const [submitted, setSubmitted] = useState(false);

  const headerRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLFormElement>(null);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    location: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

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

    if (formRef.current) {
      gsap.fromTo(
        formRef.current,
        { opacity: 0, y: 50, scale: 0.97 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 1.1,
          ease: 'power4.out',
          scrollTrigger: {
            trigger: formRef.current,
            start: 'top 80%',
          },
        }
      );
    }
  }, []);

  return (
    <section id="contact" className="relative py-32 bg-black text-white border-t border-neutral-900">
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="max-w-3xl mx-auto">
          {/* Header */}
          <div ref={headerRef} className="text-center mb-16">
            <span className="text-[11px] uppercase tracking-[0.25em] text-neutral-400 font-mono">
              Private Concierge
            </span>
            <h2 className="text-4xl md:text-6xl font-extrabold uppercase tracking-tight mt-3">
              Reserve Your <span className="text-neutral-500">Allocation</span>
            </h2>
            <p className="text-neutral-400 text-base mt-4 max-w-xl mx-auto leading-relaxed font-light">
              Allocations are strictly limited per model year. Submit your acquisition inquiry to connect with our Private Client Atelier in Monaco.
            </p>
          </div>

          {submitted ? (
            <div className="p-12 rounded-2xl bg-neutral-950 border border-neutral-800 text-center max-w-xl mx-auto">
              <div className="w-12 h-12 rounded-full bg-white text-black flex items-center justify-center text-xl font-bold mx-auto mb-6">
                ✓
              </div>
              <h3 className="text-2xl font-bold uppercase tracking-tight text-white mb-3">
                Allocation Inquiry Received
              </h3>
              <p className="text-neutral-400 text-sm leading-relaxed mb-8">
                Thank you, <span className="text-white font-semibold">{formData.name || 'Valued Client'}</span>. Your priority request for the <span className="text-white font-mono">{selectedModel}</span> has been transmitted to our Monaco Concierge.
              </p>
              <button
                onClick={() => setSubmitted(false)}
                className="px-8 py-3 rounded-full bg-neutral-900 hover:bg-neutral-800 text-white text-xs font-mono uppercase tracking-widest border border-neutral-800 transition-colors"
              >
                Submit Additional Request
              </button>
            </div>
          ) : (
            <form ref={formRef} onSubmit={handleSubmit} className="p-8 md:p-12 rounded-2xl bg-neutral-950 border border-neutral-900 space-y-8">
              {/* Model Selection Tabs */}
              <div>
                <label className="block text-[10px] font-mono text-neutral-400 uppercase tracking-widest mb-3">
                  1. Select Machine Allocation
                </label>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  {[
                    'Apex GT (V12)',
                    'Velocity X (V8)',
                    'Aurora S (Electric)',
                    'Hyperion R (Prototype)',
                  ].map((model) => (
                    <button
                      key={model}
                      type="button"
                      onClick={() => setSelectedModel(model)}
                      className={`p-3 rounded-xl text-[11px] font-mono uppercase tracking-wider text-center transition-all duration-300 border ${
                        selectedModel === model
                          ? 'bg-white text-black border-white font-semibold'
                          : 'bg-neutral-900/60 text-neutral-400 border-neutral-800 hover:text-white'
                      }`}
                    >
                      {model}
                    </button>
                  ))}
                </div>
              </div>

              {/* Form Input Fields */}
              <div>
                <label className="block text-[10px] font-mono text-neutral-400 uppercase tracking-widest mb-3">
                  2. Private Client Details
                </label>
                <div className="grid gap-4 md:grid-cols-2">
                  <div>
                    <input
                      type="text"
                      required
                      placeholder="Full Name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-3.5 rounded-xl bg-neutral-900/60 border border-neutral-800 text-white text-xs focus:outline-none focus:border-white transition-colors placeholder:text-neutral-600"
                    />
                  </div>
                  <div>
                    <input
                      type="email"
                      required
                      placeholder="Private Email Address"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-3.5 rounded-xl bg-neutral-900/60 border border-neutral-800 text-white text-xs focus:outline-none focus:border-white transition-colors placeholder:text-neutral-600"
                    />
                  </div>
                  <div>
                    <input
                      type="tel"
                      placeholder="Contact Telephone"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-4 py-3.5 rounded-xl bg-neutral-900/60 border border-neutral-800 text-white text-xs focus:outline-none focus:border-white transition-colors placeholder:text-neutral-600"
                    />
                  </div>
                  <div>
                    <input
                      type="text"
                      placeholder="Residence / City"
                      value={formData.location}
                      onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                      className="w-full px-4 py-3.5 rounded-xl bg-neutral-900/60 border border-neutral-800 text-white text-xs focus:outline-none focus:border-white transition-colors placeholder:text-neutral-600"
                    />
                  </div>
                </div>
              </div>

              {/* Special Customization Notes */}
              <div>
                <textarea
                  rows={3}
                  placeholder="Bespoke customization requirements (optional)..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-4 py-3.5 rounded-xl bg-neutral-900/60 border border-neutral-800 text-white text-xs focus:outline-none focus:border-white transition-colors placeholder:text-neutral-600 resize-none"
                />
              </div>

              {/* Submit Action */}
              <button
                type="submit"
                className="w-full py-4 rounded-xl bg-white hover:bg-neutral-200 text-black font-semibold text-xs uppercase tracking-[0.2em] transition-all duration-300"
              >
                Submit Allocation Request →
              </button>
            </form>
          )}

          {/* Contact Details Footnote */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16 text-center text-neutral-500 text-[11px] font-mono">
            <div className="p-4 rounded-xl bg-neutral-950 border border-neutral-900">
              <span className="text-white block mb-1">ATELIER DIRECT</span>
              <span>concierge@operacars.com</span>
            </div>
            <div className="p-4 rounded-xl bg-neutral-950 border border-neutral-900">
              <span className="text-white block mb-1">HEADQUARTERS</span>
              <span>Port Hercules, Monaco</span>
            </div>
            <div className="p-4 rounded-xl bg-neutral-950 border border-neutral-900">
              <span className="text-white block mb-1">TELEMETRY LINE</span>
              <span>+377 98 00 12 00</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}


