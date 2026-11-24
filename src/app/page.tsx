'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  Star,
  CheckCircle2,
  ChevronRight,
  ShieldCheck,
  RotateCcw,
  Truck
} from 'lucide-react';
import {
  PRODUCTS,
  CUSTOMER_TESTIMONIALS
} from '@/data/products';
import { ProductCard } from '@/components/ProductCard';

export default function HomePage() {
  const trendingTees = PRODUCTS.slice(0, 8);
  const bestSellers = PRODUCTS.filter((p) => p.isBestSeller).slice(0, 4);

  return (
    <div className="bg-white text-[#2e2e2e]">
      
      {/* 1. KWABEY HERO BANNER 1: EXPLORE BOXY FULL SLEEVES */}
      <section className="relative w-full overflow-hidden bg-gray-900 aspect-[4/5] sm:aspect-[4/5]">
        <img
          src="https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=1200&auto=format&fit=crop"
          alt="Explore Boxy Full Sleeves T-Shirt"
          className="w-full h-full object-cover object-center filter brightness-90"
        />

        {/* Text Overlay matching Kwabey step_4.png */}
        <div className="absolute inset-0 p-5 flex flex-col justify-between pointer-events-none">
          <div className="space-y-0.5">
            <span className="text-white text-base sm:text-lg font-extrabold uppercase tracking-tight block">
              EXPLORE
            </span>
            <h1 className="text-3xl sm:text-4xl font-black uppercase tracking-tight text-[#ffe600] leading-none">
              BOXY FULL SLEEVES
            </h1>
            <span className="text-white text-base sm:text-lg font-extrabold uppercase tracking-tight block">
              T-SHIRT
            </span>
          </div>

          <div className="pointer-events-auto pb-2">
            <Link
              href="/collections/men"
              className="inline-block px-5 py-2.5 bg-[#018849] hover:bg-[#016f3c] text-white text-xs font-extrabold uppercase tracking-wider rounded shadow-md"
            >
              Shop Collection →
            </Link>
          </div>
        </div>
      </section>

      {/* 2. KWABEY HERO BANNER 2: STREETWEAR GRAPHIC TEES */}
      <section className="relative w-full overflow-hidden bg-black aspect-[16/10]">
        <img
          src="https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?q=80&w=1000&auto=format&fit=crop"
          alt="Streetwear Heavyweight Tees"
          className="w-full h-full object-cover object-center opacity-85"
        />
        <div className="absolute inset-0 p-5 flex flex-col justify-end bg-gradient-to-t from-black/80 via-transparent to-transparent">
          <span className="text-[10px] bg-[#ffd100] text-black font-extrabold uppercase px-2 py-0.5 rounded w-max mb-1">
            LIMITED EDITION
          </span>
          <h2 className="text-xl sm:text-2xl font-black uppercase text-white leading-tight">
            280 GSM RICH COTTON DROPS
          </h2>
          <p className="text-[11px] text-gray-200 mt-0.5">
            Dropped shoulders & architectural posture. 100% Cash On Delivery.
          </p>
        </div>
      </section>

      {/* 3. TRUST STRIP (Kwabey 4-Up Badges) */}
      <section className="bg-[#f8f9fa] border-y border-gray-200 py-2.5 px-3">
        <div className="grid grid-cols-2 gap-2 text-center text-[10px] font-bold text-black uppercase">
          <div className="p-1.5 bg-white border border-gray-200 rounded-sm">
            100% Rich Cotton (280 GSM)
          </div>
          <div className="p-1.5 bg-white border border-gray-200 rounded-sm text-[#018849]">
            ✓ 100% Cash On Delivery
          </div>
          <div className="p-1.5 bg-white border border-gray-200 rounded-sm">
            14-Day Doorstep Exchange
          </div>
          <div className="p-1.5 bg-white border border-gray-200 rounded-sm">
            Fast BlueDart Express
          </div>
        </div>
      </section>

      {/* 4. KWABEY CATEGORY TITLE: "Men - T Shirts" */}
      <div className="py-4 px-3 text-center border-b border-gray-100">
        <h2 className="text-sm font-extrabold uppercase tracking-wide text-black">
          Men - T Shirts & Streetwear
        </h2>
      </div>

      {/* 5. 2-COLUMN PRODUCT GRID (Exact step_61.png format) */}
      <section className="p-2 sm:p-2.5 bg-white">
        <div className="grid grid-cols-2 gap-2">
          {trendingTees.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* 6. KWABEY FULL-WIDTH COMBO BANNER */}
      <section className="p-2 bg-[#f8f9fa]">
        <div className="bg-[#ffe600] p-4 text-center text-black border border-[#ffd100] rounded-sm space-y-1">
          <span className="text-[10px] font-extrabold bg-black text-white px-2 py-0.5 uppercase rounded">
            COMBO DEAL
          </span>
          <h3 className="text-base font-extrabold uppercase tracking-tight">
            BUY ANY 3 OVERSIZED TEES @ ₹999
          </h3>
          <p className="text-[11px] font-medium">
            Cash On Delivery available across India • Code: <strong>GRAB04</strong>
          </p>
          <div className="pt-1.5">
            <Link
              href="/collections/best-sellers"
              className="inline-block px-4 py-1.5 bg-black text-white text-[10px] font-extrabold uppercase rounded"
            >
              Claim Combo Now →
            </Link>
          </div>
        </div>
      </section>

      {/* 7. MORE POPULAR STAPLES */}
      <div className="py-4 px-3 text-center border-b border-gray-100">
        <h2 className="text-sm font-extrabold uppercase tracking-wide text-black">
          Best Sellers & Hoodies
        </h2>
      </div>

      <section className="p-2 sm:p-2.5 bg-white">
        <div className="grid grid-cols-2 gap-2">
          {bestSellers.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* 8. CUSTOMER REVIEWS (Kwabey Star Ratings) */}
      <section className="py-6 px-3 bg-[#f8f9fa] border-t border-gray-200 space-y-4">
        <div className="text-center space-y-0.5">
          <div className="flex justify-center space-x-1 text-[#ffd100]">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-4 h-4 fill-current" />
            ))}
          </div>
          <h3 className="text-xs font-extrabold uppercase text-black">
            Verified Customer Reviews
          </h3>
          <p className="text-[10px] text-gray-500">Over 50,000+ Happy Indian Shoppers</p>
        </div>

        <div className="space-y-2">
          {CUSTOMER_TESTIMONIALS.slice(0, 2).map((t) => (
            <div key={t.id} className="p-3 bg-white border border-gray-200 rounded-sm space-y-1 text-xs">
              <div className="flex items-center justify-between">
                <span className="font-bold text-black">{t.author} ({t.city})</span>
                <span className="text-[#018849] font-bold text-[10px]">Verified COD</span>
              </div>
              <p className="text-[11px] text-gray-600">&quot;{t.quote}&quot;</p>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
}
