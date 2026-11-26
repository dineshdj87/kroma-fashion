'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  RotateCcw,
  Truck,
  Heart,
  ShieldCheck,
  CheckCircle2,
  ChevronRight,
  ArrowRight,
  Sparkles
} from 'lucide-react';
import { useStore } from '@/context/StoreContext';
import { ProductCard } from '@/components/ProductCard';

export default function HomePage() {
  const { products } = useStore();
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const categories = [
    { label: 'All Fits', slug: 'all' },
    { label: 'Boxy Tees', slug: 'boxy-full-sleeves' },
    { label: 'Graphic Tees', slug: 'graphic-tees' },
    { label: 'Hoodies', slug: 'hoodies' },
    { label: 'Shirts', slug: 'shirts' },
    { label: 'Cargos', slug: 'joggers' },
    { label: 'Women', slug: 'tops' },
  ];

  const filteredProducts = selectedCategory === 'all'
    ? products
    : products.filter((p) => p.categorySlug === selectedCategory || (selectedCategory === 'tops' && p.gender === 'women'));

  // Split into 2 distinct curated sections with ZERO product duplication
  const primaryDrops = filteredProducts.slice(0, 6);
  const secondaryDrops = filteredProducts.slice(6, 12);

  return (
    <div className="bg-white text-[#2E2E2E]">
      
      {/* ========================================================================= */}
      {/* 1. HERO CAMPAIGN BANNER: EXPLORE BOXY FULL SLEEVES                        */}
      {/* ========================================================================= */}
      <section className="relative w-full overflow-hidden bg-gray-900 aspect-[3/4] sm:aspect-[4/5]">
        <Link href="/collections/men" className="block w-full h-full relative">
          <img
            src="https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=1200&auto=format&fit=crop"
            alt="Explore Boxy Full Sleeves T-Shirt"
            className="w-full h-full object-cover object-center filter brightness-95"
            loading="eager"
          />

          {/* Bold Editorial Text Overlay matching Kwabey style */}
          <div className="absolute top-5 left-5 right-5 pointer-events-none select-none">
            <div className="flex flex-col">
              <span className="text-white text-base sm:text-lg font-black uppercase tracking-tight leading-none drop-shadow-md">
                EXPLORE
              </span>
              <h1 className="text-3xl sm:text-4xl font-black uppercase tracking-tight text-[#E5FF00] leading-none drop-shadow-md mt-0.5">
                BOXY FULL SLEEVES
              </h1>
              <span className="text-white text-base sm:text-lg font-black uppercase tracking-tight leading-none text-right pr-4 drop-shadow-md mt-0.5">
                T-SHIRT
              </span>
            </div>
          </div>

          <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between pointer-events-none">
            <span className="text-white text-[10px] font-bold uppercase tracking-wider bg-black/60 px-2.5 py-1 backdrop-blur-xs rounded-xs">
              260 GSM Bio-Washed Cotton
            </span>
            <span className="bg-[#E5FF00] text-black font-black text-[11px] px-3.5 py-1.5 uppercase rounded-xs shadow-md">
              SHOP NOW →
            </span>
          </div>
        </Link>
      </section>

      {/* ========================================================================= */}
      {/* 2. VALUE PROPOSITIONS BAR                                                 */}
      {/* ========================================================================= */}
      <section className="bg-[#1A1A1A] text-white py-2.5 px-3 select-none border-b border-gray-800">
        <div className="grid grid-cols-3 gap-1 text-center items-center">
          
          <div className="flex flex-col items-center justify-center space-y-0.5">
            <span className="text-[10px]">🇮🇳</span>
            <span className="text-[9px] font-bold uppercase tracking-tight leading-tight">
              Homegrown<br />Brand
            </span>
          </div>

          <div className="flex flex-col items-center justify-center space-y-0.5 border-x border-gray-800">
            <RotateCcw className="w-3.5 h-3.5 text-[#E5FF00]" />
            <span className="text-[9px] font-bold uppercase tracking-tight leading-tight">
              7 Days Easy<br />Returns
            </span>
          </div>

          <div className="flex flex-col items-center justify-center space-y-0.5">
            <Truck className="w-3.5 h-3.5 text-[#E5FF00]" />
            <span className="text-[9px] font-bold uppercase tracking-tight leading-tight">
              100% Cash On<br />Delivery
            </span>
          </div>

        </div>
      </section>

      {/* ========================================================================= */}
      {/* 3. SPLIT BANNER: SHOP MEN / SHOP WOMEN (PLACED ABOVE ₹999 SHIRT BANNER)   */}
      {/* ========================================================================= */}
      <section className="grid grid-cols-2 gap-0.5 bg-black">
        {/* Left: shop MEN (Cyan Background) */}
        <Link
          href="/collections/men"
          className="relative aspect-[3/4] bg-[#00C2CB] overflow-hidden group block"
        >
          <img
            src="https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=800&auto=format&fit=crop"
            alt="Shop Men"
            className="w-full h-full object-cover object-top filter brightness-95 group-hover:scale-103 transition-transform"
          />
          <div className="absolute top-3 left-3 select-none">
            <span className="text-white text-xs font-serif italic lowercase block">shop</span>
            <span className="text-white text-xl font-black uppercase tracking-tight block -mt-1">MEN</span>
          </div>
        </Link>

        {/* Right: shop WOMEN (Lavender Background) */}
        <Link
          href="/collections/women"
          className="relative aspect-[3/4] bg-[#D8B4E2] overflow-hidden group block"
        >
          <img
            src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=800&auto=format&fit=crop"
            alt="Shop Women"
            className="w-full h-full object-cover object-top filter brightness-95 group-hover:scale-103 transition-transform"
          />
          <div className="absolute top-3 left-3 select-none">
            <span className="text-[#E02020] text-xs font-serif italic lowercase block">shop</span>
            <span className="text-[#E02020] text-xl font-black uppercase tracking-tight block -mt-1">WOMEN</span>
          </div>
        </Link>
      </section>

      {/* ========================================================================= */}
      {/* 4. PROMO CARD: EXCITING OFFERS (BUY ANY SHIRT UNDER ₹999)                 */}
      {/* ========================================================================= */}
      <section className="py-3 px-2.5 bg-[#F8F9FA]">
        <Link
          href="/collections/men"
          className="block relative bg-white border border-gray-200 rounded-xs overflow-hidden shadow-2xs group"
        >
          <div className="relative aspect-[16/9] bg-gray-50 flex items-center justify-between overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1596755094514-f87e34085b2c?q=80&w=1000&auto=format&fit=crop"
              alt="Regular Fit Shirts"
              className="w-full h-full object-cover object-center group-hover:scale-102 transition-transform duration-300"
            />

            <div className="absolute inset-0 p-4 flex flex-col justify-center bg-gradient-to-r from-white/95 via-white/80 to-transparent max-w-[65%]">
              <span className="text-[9px] font-extrabold uppercase text-gray-500 tracking-wider">
                REGULAR FIT SHIRTS
              </span>
              <h3 className="text-xl sm:text-2xl font-black uppercase tracking-tight text-black leading-tight mt-0.5">
                BUY ANY SHIRT UNDER<br />
                <span className="text-2xl sm:text-3xl font-black">₹999</span>
              </h3>
              <div className="pt-2">
                <span className="inline-block px-3 py-1 bg-black text-white text-[9px] font-black uppercase tracking-wider rounded-xs">
                  VIEW MORE
                </span>
              </div>
            </div>
          </div>
        </Link>
      </section>

      {/* ========================================================================= */}
      {/* 4. QUICK CATEGORY FILTER BAR                                              */}
      {/* ========================================================================= */}
      <section className="px-2.5 pt-3 pb-1 bg-white">
        <div className="flex items-center space-x-1.5 overflow-x-auto no-scrollbar py-1">
          {categories.map((cat) => (
            <button
              key={cat.slug}
              onClick={() => setSelectedCategory(cat.slug)}
              className={`shrink-0 px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider rounded-xs transition-all cursor-pointer ${
                selectedCategory === cat.slug
                  ? 'bg-black text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 5. PRIMARY PRODUCT GRID: MEN - T SHIRTS & STREETWEAR                      */}
      {/* ========================================================================= */}
      <section className="py-2 bg-white">
        <div className="py-2 px-3 text-center border-b border-gray-100 mb-2">
          <h2 className="text-sm font-extrabold uppercase tracking-wide text-black flex items-center justify-center space-x-1.5">
            <span>Men - T Shirts &amp; Streetwear</span>
          </h2>
        </div>

        <div className="p-2 sm:p-2.5">
          <div className="grid grid-cols-2 gap-2">
            {primaryDrops.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 6. COMBO DEAL PROMOTIONAL BANNER (BUY 3 OVERSIZED TEES @ ₹999)             */}
      {/* ========================================================================= */}
      <section className="p-2.5 bg-[#F8F9FA]">
        <div className="bg-[#FFE600] p-4 text-center text-black border border-[#FFD100] rounded-xs space-y-1.5 shadow-2xs">
          <span className="text-[10px] font-extrabold bg-black text-white px-2 py-0.5 uppercase rounded-xs">
            COMBO DEAL
          </span>
          <h3 className="text-base font-extrabold uppercase tracking-tight">
            BUY ANY 3 OVERSIZED TEES @ ₹999
          </h3>
          <p className="text-[11px] font-medium text-gray-800">
            Cash On Delivery available across India • Code: <strong>GRAB04</strong>
          </p>
          <div className="pt-1">
            <Link
              href="/collections/best-sellers"
              className="inline-block px-4 py-1.5 bg-black text-white text-[10px] font-extrabold uppercase rounded-xs hover:bg-gray-900 transition-colors"
            >
              CLAIM COMBO NOW →
            </Link>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 7. SECONDARY PRODUCT GRID: BEST SELLERS & HOODIES (NON-DUPLICATING)        */}
      {/* ========================================================================= */}
      {secondaryDrops.length > 0 && (
        <section className="py-2 bg-white">
          <div className="py-2 px-3 text-center border-b border-gray-100 mb-2">
            <h2 className="text-sm font-extrabold uppercase tracking-wide text-black">
              Best Sellers &amp; Hoodies
            </h2>
          </div>

          <div className="p-2 sm:p-2.5">
            <div className="grid grid-cols-2 gap-2">
              {secondaryDrops.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </section>
      )}

    </div>
  );
}
