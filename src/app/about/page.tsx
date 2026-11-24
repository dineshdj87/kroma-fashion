import React from 'react';
import Link from 'next/link';
import { ShieldCheck, Sparkles, Award, Truck, ArrowRight } from 'lucide-react';
import { BRAND_NAME, BRAND_STORY } from '@/data/products';

export default function AboutPage() {
  return (
    <div className="min-h-screen py-16 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
      
      {/* Header */}
      <div className="space-y-4 border-b border-gray-200 pb-10 text-center sm:text-left">
        <span className="text-[11px] font-mono tracking-widest uppercase text-gray-500 font-semibold">
          About KROMA
        </span>
        <h1 className="font-display font-bold text-3xl sm:text-5xl text-gray-900 tracking-tight leading-tight">
          Modern Indian Streetwear & Thoughtful Tailoring
        </h1>
        <p className="text-sm sm:text-base text-gray-600 font-normal leading-relaxed max-w-2xl">
          Founded in New Delhi, KROMA was created to bridge high-end architectural fashion with everyday streetwear. We focus on heavy, durable fabrics, clean silhouettes, and total customer trust with 100% Cash on Delivery across India.
        </p>
      </div>

      {/* Main Story Body */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
        <div className="md:col-span-6 space-y-5 text-sm text-gray-600 leading-relaxed">
          <p>
            {BRAND_STORY.manifesto}
          </p>
          <p>
            Fast fashion makes compromises to produce cheap clothes that lose their shape after two washes. At KROMA, we took the opposite approach. We source 280 GSM combed organic cotton for our oversized t-shirts, 450+ GSM French terry for our hoodies, and premium wool blends for our structured outerwear.
          </p>
          <p>
            Every piece is cut specifically for Indian weather and proportions, giving you confidence and effortless everyday style without the crazy luxury markup.
          </p>
          <div className="pt-2">
            <Link
              href="/collections/men"
              className="inline-flex items-center space-x-2 px-6 py-3 bg-black text-white text-xs font-mono font-bold uppercase tracking-wider rounded-md hover:bg-gray-800 transition-colors"
            >
              <span>Explore New Collection</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        <div className="md:col-span-6 aspect-[4/5] overflow-hidden rounded-lg bg-gray-100 border border-gray-200">
          <img
            src="https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=1200&auto=format&fit=crop"
            alt="KROMA Brand Editorial"
            className="w-full h-full object-cover object-top"
          />
        </div>
      </div>

      {/* Pillars Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-8 border-t border-gray-200">
        {BRAND_STORY.pillars.map((pillar, i) => (
          <div key={i} className="bg-gray-50 p-6 rounded-lg border border-gray-200 space-y-2">
            <span className="text-[10px] font-mono text-gray-400 font-bold">
              0{i + 1}
            </span>
            <h3 className="font-display font-bold text-base text-gray-900">
              {pillar.title}
            </h3>
            <p className="text-xs text-gray-600 leading-relaxed">
              {pillar.body}
            </p>
          </div>
        ))}
      </div>

      {/* Presence & Logistics */}
      <div className="bg-gray-50 p-8 sm:p-10 rounded-lg border border-gray-200 space-y-6">
        <h3 className="font-display font-bold text-lg text-gray-900">
          Where We Operate
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-xs text-gray-600">
          <div>
            <h4 className="text-gray-900 font-bold uppercase mb-1">Design Studio</h4>
            <p>DLF Phase 5, Gurugram, Delhi NCR</p>
            <p className="text-gray-500 mt-1">Design, sampling, and fit testing</p>
          </div>
          <div>
            <h4 className="text-gray-900 font-bold uppercase mb-1">Production Hubs</h4>
            <p>Tiruppur, Ludhiana & Jaipur</p>
            <p className="text-gray-500 mt-1">Ethical textile manufacturing</p>
          </div>
          <div>
            <h4 className="text-gray-900 font-bold uppercase mb-1">Pan-India Delivery</h4>
            <p>BlueDart, Delhivery & XpressBees</p>
            <p className="text-emerald-700 font-medium mt-1">100% Cash On Delivery Available</p>
          </div>
        </div>
      </div>

    </div>
  );
}
