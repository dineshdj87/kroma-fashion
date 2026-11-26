'use client';

import React from 'react';
import Link from 'next/link';
import { RotateCcw } from 'lucide-react';
import { useStore } from '@/context/StoreContext';
import { ProductCard } from '@/components/ProductCard';

export default function HomePage() {
  const { products } = useStore();

  const primaryDrops = products.slice(0, 8);
  const secondaryDrops = products.slice(8, 12);

  return (
    <div className="bg-white text-[#2E2E2E]">
      
      {/* ========================================================================= */}
      {/* 1. HERO CAMPAIGN BANNER: EXPLORE BOXY FULL SLEEVES (Screenshot 1 & 2)     */}
      {/* ========================================================================= */}
      <section className="relative w-full overflow-hidden bg-gray-900 aspect-[3/4] sm:aspect-[4/5]">
        <Link href="/collections/men" className="block w-full h-full relative">
          <img
            src="https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=1200&auto=format&fit=crop"
            alt="Explore Boxy Full Sleeves T-Shirt"
            className="w-full h-full object-cover object-center filter brightness-95"
            loading="eager"
          />

          {/* Exact Text Overlay matching Kwabey screenshot 1 & 2 */}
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
        </Link>
      </section>

      {/* ========================================================================= */}
      {/* 2. STRIP 1: 3-UP VALUE PROPOSITIONS (Screenshot 3 & Image 3)              */}
      {/* ========================================================================= */}
      <section className="bg-[#222222] text-white py-3 px-3 select-none">
        <div className="grid grid-cols-3 gap-1 text-center items-center">
          
          {/* Homegrown Indian Brand */}
          <div className="flex flex-col items-center justify-center space-y-1">
            <svg className="w-5 h-5 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path d="M12 2L3 7v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V7l-9-5z" />
              <path d="M12 6v12" />
              <path d="M8 12h8" />
            </svg>
            <span className="text-[9px] font-bold uppercase tracking-tight leading-tight">
              Homegrown<br />Indian Brand
            </span>
          </div>

          {/* 7 Days Return Policy */}
          <div className="flex flex-col items-center justify-center space-y-1 border-x border-gray-700">
            <RotateCcw className="w-5 h-5 text-white stroke-[1.8]" />
            <span className="text-[9px] font-bold uppercase tracking-tight leading-tight">
              7 Days Return<br />Policy
            </span>
          </div>

          {/* Cash on Delivery Available */}
          <div className="flex flex-col items-center justify-center space-y-1">
            <svg className="w-5 h-5 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <rect x="2" y="6" width="20" height="12" rx="2" />
              <circle cx="12" cy="12" r="3" />
              <path d="M6 12h.01M18 12h.01" />
            </svg>
            <span className="text-[9px] font-bold uppercase tracking-tight leading-tight">
              Cash on Delivery<br />Available
            </span>
          </div>

        </div>
      </section>

      {/* ========================================================================= */}
      {/* 3. SECTION: DISCOVER CATEGORIES (Screenshot 3 & Image 3)                  */}
      {/* ========================================================================= */}
      <section className="py-4 bg-white">
        
        {/* Title */}
        <div className="text-center pb-3">
          <h2 className="text-base font-extrabold uppercase tracking-wide text-black inline-block relative">
            Discover Categories
            <span className="block w-8 h-[2.5px] bg-[#FFD900] mx-auto mt-1 rounded-full"></span>
          </h2>
        </div>

        {/* 2-Column Category Grid with colored background cards */}
        <div className="grid grid-cols-2 gap-2 px-2.5">
          
          {/* 1. MEN T-SHIRTS (Red background) */}
          <Link
            href="/collections/men"
            className="group relative aspect-[3/4] bg-[#FF4747] overflow-hidden rounded-xs flex flex-col justify-between"
          >
            <img
              src="https://images.unsplash.com/photo-1521572267360-ee0c2909d518?q=80&w=800&auto=format&fit=crop"
              alt="Men T-Shirts"
              className="w-full h-full object-cover object-top group-hover:scale-103 transition-transform duration-300"
            />
            <div className="absolute top-2 right-2 text-right">
              <span className="text-[10px] font-black uppercase tracking-tight text-white drop-shadow-sm leading-tight block">
                MEN<br />T-SHIRTS
              </span>
            </div>
          </Link>

          {/* 2. MEN PRINTED JOGGERS (Pink/Coral background) */}
          <Link
            href="/collections/men"
            className="group relative aspect-[3/4] bg-[#FF6B6B] overflow-hidden rounded-xs flex flex-col justify-between"
          >
            <img
              src="https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?q=80&w=800&auto=format&fit=crop"
              alt="Men Printed Joggers"
              className="w-full h-full object-cover object-top group-hover:scale-103 transition-transform duration-300"
            />
            <div className="absolute top-2 right-2 text-right">
              <span className="text-[10px] font-black uppercase tracking-tight text-white drop-shadow-sm leading-tight block">
                MEN<br />PRINTED<br />JOGGERS
              </span>
            </div>
          </Link>

          {/* 3. MEN CARGO JOGGERS (Beige background) */}
          <Link
            href="/collections/men"
            className="group relative aspect-[3/4] bg-[#DCDCDC] overflow-hidden rounded-xs flex flex-col justify-between"
          >
            <img
              src="https://images.unsplash.com/photo-1479064555552-3ef4979f8908?q=80&w=800&auto=format&fit=crop"
              alt="Men Cargo Joggers"
              className="w-full h-full object-cover object-top group-hover:scale-103 transition-transform duration-300"
            />
            <div className="absolute top-2 right-2 text-right">
              <span className="text-[10px] font-black uppercase tracking-tight text-white drop-shadow-sm leading-tight block">
                MEN<br />CARGO<br />JOGGERS
              </span>
            </div>
          </Link>

          {/* 4. MEN JOGGERS (Orange background) */}
          <Link
            href="/collections/men"
            className="group relative aspect-[3/4] bg-[#FFA048] overflow-hidden rounded-xs flex flex-col justify-between"
          >
            <img
              src="https://images.unsplash.com/photo-1509967419530-da38b4704bc6?q=80&w=800&auto=format&fit=crop"
              alt="Men Joggers"
              className="w-full h-full object-cover object-top group-hover:scale-103 transition-transform duration-300"
            />
            <div className="absolute top-2 right-2 text-right">
              <span className="text-[10px] font-black uppercase tracking-tight text-white drop-shadow-sm leading-tight block">
                MEN<br />JOGGERS
              </span>
            </div>
          </Link>

          {/* 5. WOMEN OVERSIZED T-SHIRTS (Mint Green background) */}
          <Link
            href="/collections/women"
            className="group relative aspect-[3/4] bg-[#98D8AA] overflow-hidden rounded-xs flex flex-col justify-between"
          >
            <img
              src="https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?q=80&w=800&auto=format&fit=crop"
              alt="Women Oversized T-Shirts"
              className="w-full h-full object-cover object-top group-hover:scale-103 transition-transform duration-300"
            />
            <div className="absolute top-2 right-2 text-right">
              <span className="text-[10px] font-black uppercase tracking-tight text-white drop-shadow-sm leading-tight block">
                WOMEN<br />OVERSIZED<br />T-SHIRTS
              </span>
            </div>
          </Link>

          {/* 6. MEN HOODIES (Periwinkle background) */}
          <Link
            href="/collections/men"
            className="group relative aspect-[3/4] bg-[#B8C0FF] overflow-hidden rounded-xs flex flex-col justify-between"
          >
            <img
              src="https://images.unsplash.com/photo-1556905055-8f358a7a47b2?q=80&w=800&auto=format&fit=crop"
              alt="Men Hoodies"
              className="w-full h-full object-cover object-top group-hover:scale-103 transition-transform duration-300"
            />
            <div className="absolute top-2 right-2 text-right">
              <span className="text-[10px] font-black uppercase tracking-tight text-white drop-shadow-sm leading-tight block">
                MEN<br />HOODIES
              </span>
            </div>
          </Link>

        </div>
      </section>

      {/* ========================================================================= */}
      {/* 4. STRIP 2: MADE WITH LOVE IN INDIA 🇮🇳 (Screenshot 4 & Image 1 & 4)       */}
      {/* ========================================================================= */}
      <section className="bg-black text-white text-center py-2.5 select-none">
        <span className="text-[11px] font-black uppercase tracking-widest">
          MADE WITH LOVE IN INDIA 🇮🇳
        </span>
      </section>

      {/* ========================================================================= */}
      {/* 5. SPLIT 2-UP BANNER: SHOP MEN / SHOP WOMEN (Screenshot 4 & Image 4)       */}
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
      {/* 6. FULL-WIDTH CAMPAIGN: REGULAR T SHIRTS / OVERSIZED FIT (Image 1 & 4)    */}
      {/* ========================================================================= */}
      <section className="relative w-full aspect-[4/5] bg-black overflow-hidden">
        <Link href="/collections/men" className="block w-full h-full relative">
          <img
            src="https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?q=80&w=1200&auto=format&fit=crop"
            alt="Regular T Shirts"
            className="w-full h-full object-cover object-center filter brightness-90"
          />
          <div className="absolute bottom-5 left-5 pointer-events-none select-none">
            <h2 className="text-3xl font-black text-white uppercase tracking-tight drop-shadow-md">
              Regular T Shirts
            </h2>
          </div>
        </Link>
      </section>

      {/* ========================================================================= */}
      {/* 7. 2-COLUMN CATEGORY SPLIT CARDS (Screenshot 5 & Image 2)                 */}
      {/* ========================================================================= */}
      <section className="grid grid-cols-2 gap-0.5 bg-white">
        
        {/* Row 1 Left: Graphic Tee on Lime Green */}
        <Link
          href="/collections/men"
          className="relative aspect-[3/4] bg-[#98D8AA] overflow-hidden group block"
        >
          <img
            src="https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?q=80&w=800&auto=format&fit=crop"
            alt="Graphic Tees"
            className="w-full h-full object-cover object-top group-hover:scale-103 transition-transform"
          />
        </Link>

        {/* Row 1 Right: Lavender Hoodie */}
        <Link
          href="/collections/men"
          className="relative aspect-[3/4] bg-[#B8C0FF] overflow-hidden group block"
        >
          <img
            src="https://images.unsplash.com/photo-1556905055-8f358a7a47b2?q=80&w=800&auto=format&fit=crop"
            alt="Hoodies"
            className="w-full h-full object-cover object-top group-hover:scale-103 transition-transform"
          />
        </Link>

        {/* Row 2 Left: MEN JACKETS (Yellow Background) */}
        <Link
          href="/collections/men"
          className="relative aspect-[3/4] bg-[#E5A93C] overflow-hidden group block"
        >
          <img
            src="https://images.unsplash.com/photo-1544441893-675973e31985?q=80&w=800&auto=format&fit=crop"
            alt="Men Jackets"
            className="w-full h-full object-cover object-top group-hover:scale-103 transition-transform"
          />
          <div className="absolute top-2.5 right-2.5 text-right select-none">
            <span className="text-white text-[10px] font-black uppercase tracking-wider block drop-shadow-sm leading-tight">
              MEN<br />JACKETS
            </span>
          </div>
        </Link>

        {/* Row 2 Right: DESIGNER T-SHIRTS (Caramel/Tan Background) */}
        <Link
          href="/collections/men"
          className="relative aspect-[3/4] bg-[#C59B6D] overflow-hidden group block"
        >
          <img
            src="https://images.unsplash.com/photo-1521572267360-ee0c2909d518?q=80&w=800&auto=format&fit=crop"
            alt="Designer T-Shirts"
            className="w-full h-full object-cover object-top group-hover:scale-103 transition-transform"
          />
          <div className="absolute top-2.5 right-2.5 text-right select-none">
            <span className="text-white text-[10px] font-black uppercase tracking-wider block drop-shadow-sm leading-tight">
              DESIGNER<br />T-SHIRTS
            </span>
          </div>
        </Link>

      </section>

      {/* ========================================================================= */}
      {/* 8. STRIP 3: OVER 1 MILLION HAPPY CUSTOMERS (Screenshot 5 & Image 2)       */}
      {/* ========================================================================= */}
      <section className="bg-black text-white text-center py-2.5 select-none">
        <span className="text-[11px] font-black uppercase tracking-widest">
          OVER 1 MILLION HAPPY CUSTOMERS
        </span>
      </section>

      {/* ========================================================================= */}
      {/* 9. SECTION: EXCITING OFFERS (Screenshot 5 & Image 2)                      */}
      {/* ========================================================================= */}
      <section className="py-4 bg-[#F8F9FA]">
        <div className="text-center pb-2">
          <h2 className="text-base font-extrabold uppercase tracking-wide text-black inline-block relative">
            Exciting Offers
            <span className="block w-8 h-[2.5px] bg-[#FFD900] mx-auto mt-1 rounded-full"></span>
          </h2>
        </div>

        {/* Promo Banner Card */}
        <div className="px-2.5">
          <Link
            href="/collections/best-sellers"
            className="block relative bg-white border border-gray-200 rounded-xs overflow-hidden shadow-2xs group"
          >
            <div className="relative aspect-[16/10] bg-gray-50 flex items-center justify-between overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1596755094514-f87e34085b2c?q=80&w=1000&auto=format&fit=crop"
                alt="Regular Fit Shirts"
                className="w-full h-full object-cover object-center group-hover:scale-102 transition-transform duration-300"
              />

              {/* Text overlay */}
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
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 10. PRODUCT GRID: MEN - T SHIRTS & STREETWEAR (From Client Video)         */}
      {/* ========================================================================= */}
      <section className="py-3 bg-white">
        <div className="py-2 px-3 text-center border-b border-gray-100 mb-2">
          <h2 className="text-sm font-extrabold uppercase tracking-wide text-black">
            Men - T Shirts &amp; Streetwear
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
      {/* 11. COMBO DEAL BANNER: BUY 3 OVERSIZED TEES @ ₹999 (From Client Video)    */}
      {/* ========================================================================= */}
      <section className="p-2 bg-[#F8F9FA]">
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
      {/* 12. SECONDARY PRODUCT GRID: BEST SELLERS & HOODIES (From Client Video)    */}
      {/* ========================================================================= */}
      {secondaryDrops.length > 0 && (
        <section className="py-3 bg-white">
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
