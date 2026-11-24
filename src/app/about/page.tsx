import React from 'react';
import Link from 'next/link';
import { Shield, Sparkles, Award, Globe, ArrowRight } from 'lucide-react';
import { BRAND_NAME, BRAND_STORY } from '@/data/products';

export default function AboutPage() {
  return (
    <div className="min-h-screen py-16 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
      
      {/* Editorial Header */}
      <div className="space-y-4 border-b border-white/10 pb-12">
        <span className="text-[10px] font-mono tracking-widest-xl uppercase text-metallic font-semibold">
          MAISON ARCHIVE & PHILOSOPHY
        </span>
        <h1 className="font-display font-black text-4xl sm:text-6xl uppercase text-white tracking-tight leading-tight">
          THE <span className="text-chrome">KROMA</span> MANIFESTO
        </h1>
        <p className="text-sm sm:text-base text-metallic-light font-light leading-relaxed max-w-2xl">
          Founded at the convergence of modern Indian streetwear and architectural luxury. Permanent silhouettes, uncompromising textile density, and complete transparency through Cash on Delivery.
        </p>
      </div>

      {/* Manifesto Body */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
        <div className="md:col-span-6 space-y-6 text-xs sm:text-sm text-metallic-light leading-relaxed font-light">
          <p>
            {BRAND_STORY.manifesto}
          </p>
          <p>
            While fast-fashion brands race to copy disposable micro-trends, KROMA constructs garments that endure. Our garments are built with 780 GSM bonded Melton virgin wool, 280 GSM combed organic cotton, and hand-cast surgical titanium fasteners that never rust or corrode.
          </p>
          <p>
            We celebrate the bold, discerning Indian patron who demands international couture craftsmanship tailored specifically for our posture, climate, and modern streetwear aesthetic.
          </p>
        </div>

        <div className="md:col-span-6 aspect-[3/4] overflow-hidden bg-charcoal border border-white/10">
          <img
            src="https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=1200&auto=format&fit=crop"
            alt="KROMA Atelier Campaign"
            className="w-full h-full object-cover object-top filter brightness-90"
          />
        </div>
      </div>

      {/* Pillars Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-10 border-t border-white/10">
        {BRAND_STORY.pillars.map((pillar, i) => (
          <div key={i} className="bg-obsidian-900 p-6 sm:p-8 border border-white/10 space-y-3">
            <span className="text-[10px] font-mono text-metallic font-bold">
              PILLAR 0{i + 1}
            </span>
            <h3 className="font-display font-bold text-base uppercase text-white">
              {pillar.title}
            </h3>
            <p className="text-xs text-metallic-light leading-relaxed font-sans">
              {pillar.body}
            </p>
          </div>
        ))}
      </div>

      {/* Atelier Locations */}
      <div className="bg-obsidian-950 p-8 sm:p-12 border border-white/15 space-y-6 font-mono text-xs">
        <h3 className="font-display font-bold text-lg uppercase tracking-wider text-white">
          Atelier Presence & Logistics
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-metallic-light">
          <div>
            <h4 className="text-white font-bold uppercase mb-1">New Delhi Flagship</h4>
            <p>DLF Phase 5, Gurugram & Connaught Place Suite</p>
            <p className="text-metallic-dark mt-1">Design Studio & Quality Control</p>
          </div>
          <div>
            <h4 className="text-white font-bold uppercase mb-1">Milan Studio</h4>
            <p>Via Montenapoleone 8, Milan</p>
            <p className="text-metallic-dark mt-1">Textile Sourcing & Tailoring Consultation</p>
          </div>
          <div>
            <h4 className="text-white font-bold uppercase mb-1">Pan-India Courier</h4>
            <p>Integrated with BlueDart, Delhivery & XpressBees</p>
            <p className="text-emerald-400 mt-1">100% Cash On Delivery Ready</p>
          </div>
        </div>
      </div>

    </div>
  );
}
