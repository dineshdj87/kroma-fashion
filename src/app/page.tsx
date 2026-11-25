'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  Star,
  CheckCircle2,
  ChevronRight,
  ShieldCheck,
  RotateCcw,
  Truck,
  Sparkles,
  ArrowRight,
  Tag
} from 'lucide-react';
import { useStore } from '@/context/StoreContext';
import { ProductCard } from '@/components/ProductCard';

export default function HomePage() {
  const { products, campaigns, setQuickViewProduct } = useStore();
  const [activeFilter, setActiveFilter] = useState<string>('all');

  const activeCampaigns = campaigns.filter((c) => c.isActive).sort((a, b) => a.sortOrder - b.sortOrder);

  // Fallback hero campaign if none defined
  const firstCampaign = activeCampaigns[0] || {
    id: 'camp-default-1',
    title: 'EXPLORE BOXY FULL SLEEVES',
    subtitle: 'Your everyday fit just got an upgrade.',
    description: 'Dropped shoulders, clean architectural cuffs and 260 GSM combed cotton that hangs just right.',
    ctaText: 'SHOP NOW',
    categorySlug: 'boxy-full-sleeves',
    imageUrl: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=1200&auto=format&fit=crop',
    desktopImageUrl: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=1920&auto=format&fit=crop',
    badge: 'NEW DROP'
  };

  const remainingCampaigns = activeCampaigns.slice(1);

  // Filter products for "THE GOOD STUFF"
  const filteredProducts = activeFilter === 'all'
    ? products
    : products.filter((p) => p.categorySlug === activeFilter || p.collection === activeFilter);

  const bestSellers = products.filter((p) => p.isBestSeller);
  const newArrivals = products.filter((p) => p.isNew);

  const filterTabs = [
    { label: 'All Fits', value: 'all' },
    { label: 'Boxy Full Sleeves', value: 'boxy-full-sleeves' },
    { label: 'Graphic Tees', value: 'graphic-tees' },
    { label: 'Hoodies', value: 'hoodies' },
    { label: 'Casual Shirts', value: 'shirts' },
    { label: "Women's Tops", value: 'tops' },
    { label: 'Cargo Joggers', value: 'joggers' },
  ];

  const categoryCards = [
    {
      title: 'Boxy Full Sleeves',
      sub: '260 GSM Indian Cotton',
      image: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=800&auto=format&fit=crop',
      href: '/collections/men',
      tag: 'HOT'
    },
    {
      title: 'Heavyweight Graphic Tees',
      sub: '280 GSM Water-based Inks',
      image: 'https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?q=80&w=800&auto=format&fit=crop',
      href: '/collections/men',
      tag: 'GEN Z FAVOURITE'
    },
    {
      title: 'French Terry Hoodies',
      sub: '380 GSM Loopback Fleece',
      image: 'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?q=80&w=800&auto=format&fit=crop',
      href: '/collections/men',
      tag: 'WINTER ICON'
    },
    {
      title: 'Baby Tees & Crops',
      sub: 'Ribbed Stretch Modal',
      image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=800&auto=format&fit=crop',
      href: '/collections/women',
      tag: 'TRENDING'
    },
    {
      title: 'Casual Box Shirts',
      sub: 'Cuban Notched Collars',
      image: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?q=80&w=800&auto=format&fit=crop',
      href: '/collections/men',
      tag: 'EFFORTLESS'
    },
    {
      title: 'Modular Cargo Joggers',
      sub: '6 Deep Accordion Pockets',
      image: 'https://images.unsplash.com/photo-1479064555552-3ef4979f8908?q=80&w=800&auto=format&fit=crop',
      href: '/collections/men',
      tag: 'COOLEST FIT'
    }
  ];

  return (
    <div className="bg-white text-[#111111]">
      
      {/* ========================================================================= */}
      {/* A & C. FIRST FULL-SIZE CLOTHING CAMPAIGN IMAGE (Dominates First Screen)   */}
      {/* Strictly NO corporate landing intro, NO welcome text above this image!     */}
      {/* ========================================================================= */}
      <section className="relative w-full overflow-hidden bg-black aspect-[3/4] sm:aspect-[16/9] lg:aspect-[21/9] max-h-[88vh]">
        {/* Campaign Imagery: responsive portrait on mobile, wide editorial on desktop */}
        <picture className="w-full h-full block">
          <source media="(min-width: 640px)" srcSet={firstCampaign.desktopImageUrl || firstCampaign.imageUrl} />
          <img
            src={firstCampaign.imageUrl}
            alt={firstCampaign.title}
            className="w-full h-full object-cover object-center filter brightness-[0.88]"
            loading="eager"
          />
        </picture>

        {/* Text Overlay directly over the photograph */}
        <div className="absolute inset-0 p-5 sm:p-10 lg:p-16 flex flex-col justify-between pointer-events-none bg-gradient-to-t from-black/85 via-black/25 to-black/30">
          
          {/* Top Badge */}
          <div className="flex items-center space-x-2">
            <span className="text-[10px] sm:text-xs font-black uppercase tracking-wider bg-[#FFD900] text-black px-2.5 py-1 rounded-xs shadow-md">
              {firstCampaign.badge || 'NEW DROP'}
            </span>
            <span className="text-[10px] sm:text-xs font-bold text-white uppercase tracking-widest hidden sm:inline-block">
              100% Cash On Delivery Pan-India
            </span>
          </div>

          {/* Bottom Editorial Content */}
          <div className="space-y-1 sm:space-y-2 pointer-events-auto max-w-2xl">
            <span className="text-white text-xs sm:text-base font-extrabold uppercase tracking-widest block">
              EXPLORE
            </span>
            
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black uppercase tracking-tight text-[#FFD900] leading-none drop-shadow-sm font-sans">
              {firstCampaign.title}
            </h1>
            
            <p className="text-white/90 text-xs sm:text-base font-medium max-w-lg pt-1">
              {firstCampaign.subtitle}
            </p>

            <div className="pt-3 sm:pt-4 flex items-center space-x-3">
              <Link
                href="/collections/men"
                className="inline-flex items-center space-x-2 px-6 py-3 bg-[#018849] hover:bg-[#016F3C] text-white text-xs sm:text-sm font-black uppercase tracking-wider rounded-xs shadow-xl transition-transform hover:scale-102"
              >
                <span>{firstCampaign.ctaText || 'SHOP NOW'}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <Link
                href="/collections/best-sellers"
                className="hidden sm:inline-flex items-center space-x-1.5 px-5 py-3 bg-white/20 hover:bg-white hover:text-black text-white text-xs sm:text-sm font-black uppercase tracking-wider rounded-xs backdrop-blur-md transition-colors"
              >
                <span>View Combos</span>
              </Link>
            </div>
          </div>

        </div>
      </section>

      {/* ========================================================================= */}
      {/* 4-UP TRUST STRIP (Kwabey signature badges immediately under Hero)        */}
      {/* ========================================================================= */}
      <section className="bg-[#F8F9FA] border-y border-gray-200 py-3 px-3 sm:px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-2 sm:grid-cols-4 gap-2 text-center text-[10px] sm:text-xs font-black text-black uppercase tracking-tight">
          <div className="p-2 bg-white border border-gray-200 rounded-xs flex items-center justify-center space-x-1.5 shadow-2xs">
            <ShieldCheck className="w-4 h-4 text-[#018849]" />
            <span>100% Rich Cotton (260+ GSM)</span>
          </div>
          <div className="p-2 bg-white border border-gray-200 rounded-xs flex items-center justify-center space-x-1.5 text-[#018849] shadow-2xs font-extrabold">
            <span>✓ 100% Cash On Delivery</span>
          </div>
          <div className="p-2 bg-white border border-gray-200 rounded-xs flex items-center justify-center space-x-1.5 shadow-2xs">
            <RotateCcw className="w-4 h-4 text-black" />
            <span>14-Day Doorstep Exchange</span>
          </div>
          <div className="p-2 bg-white border border-gray-200 rounded-xs flex items-center justify-center space-x-1.5 shadow-2xs">
            <Truck className="w-4 h-4 text-black" />
            <span>BlueDart Express Shipping</span>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* D. CONSECUTIVE FULL-SIZE FASHION CAMPAIGNS                                 */}
      {/* Immediate scroll into next campaigns without large gaps                   */}
      {/* ========================================================================= */}
      <section className="space-y-0.5 sm:space-y-1">
        {remainingCampaigns.map((camp, idx) => {
          const isEven = idx % 2 === 0;
          return (
            <div
              key={camp.id}
              className="relative w-full overflow-hidden bg-black aspect-[4/3] sm:aspect-[16/7] lg:aspect-[21/8]"
            >
              <img
                src={camp.desktopImageUrl || camp.imageUrl}
                alt={camp.title}
                className="w-full h-full object-cover object-center filter brightness-[0.82] hover:scale-102 transition-transform duration-700"
                loading="lazy"
              />

              {/* Text Layer */}
              <div
                className={`absolute inset-0 p-5 sm:p-10 lg:p-14 flex flex-col justify-end bg-gradient-to-t from-black/90 via-black/40 to-transparent ${
                  isEven ? 'items-start text-left' : 'items-end text-right'
                }`}
              >
                {camp.badge && (
                  <span className="text-[10px] sm:text-xs bg-[#FFD900] text-black font-black uppercase px-2 py-0.5 rounded-xs mb-1.5">
                    {camp.badge}
                  </span>
                )}

                <h2 className="text-2xl sm:text-4xl lg:text-5xl font-black uppercase text-white tracking-tight leading-tight font-sans">
                  {camp.title}
                </h2>

                <p className="text-gray-200 text-xs sm:text-sm font-medium mt-1 max-w-lg">
                  {camp.subtitle}
                </p>

                <div className="pt-3">
                  <Link
                    href={`/collections/${camp.categorySlug === 'tops' || camp.categorySlug === 'dresses' ? 'women' : 'men'}`}
                    className="inline-flex items-center space-x-1.5 px-5 py-2.5 bg-white text-black hover:bg-[#FFD900] hover:text-black text-xs font-black uppercase tracking-wider rounded-xs transition-colors shadow-lg"
                  >
                    <span>{camp.ctaText || 'Shop Collection'}</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          );
        })}
      </section>

      {/* ========================================================================= */}
      {/* E. PRODUCT COLLECTIONS: "THE GOOD STUFF" (Interactive Filterable Grid)    */}
      {/* ========================================================================= */}
      <section className="py-8 sm:py-14 px-3 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center space-y-1 mb-6">
          <span className="text-[11px] font-black uppercase tracking-widest text-[#018849]">
            ⚡ Authentic Streetwear Drops
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black uppercase tracking-tight text-black font-sans">
            THE GOOD STUFF
          </h2>
          <p className="text-xs sm:text-sm text-gray-600 max-w-md mx-auto font-medium">
            &quot;Another T-shirt? Absolutely. Mind your business.&quot; Heavyweight drape, bio-washed cotton and pure confidence.
          </p>
        </div>

        {/* Category Filter Pills */}
        <div className="flex items-center justify-start sm:justify-center overflow-x-auto pb-4 gap-2 scrollbar-none select-none">
          {filterTabs.map((tab) => (
            <button
              key={tab.value}
              onClick={() => setActiveFilter(tab.value)}
              className={`px-3.5 py-1.5 text-xs font-black uppercase tracking-wider rounded-xs shrink-0 transition-all ${
                activeFilter === tab.value
                  ? 'bg-black text-white shadow-xs'
                  : 'bg-[#F8F9FA] text-gray-700 hover:bg-gray-200 border border-gray-200'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Product Grid: 2 columns on mobile, 4 columns on desktop! */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2.5 sm:gap-4 lg:gap-6 pt-2">
          {filteredProducts.slice(0, 8).map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center pt-8">
          <Link
            href="/collections/men"
            className="inline-flex items-center space-x-2 px-8 py-3 bg-black hover:bg-[#018849] text-white text-xs font-black uppercase tracking-wider rounded-xs transition-colors shadow-md"
          >
            <span>View All Men&apos;s Streetwear</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

      </section>

      {/* ========================================================================= */}
      {/* PROMOTIONAL COMBO BANNER (Kwabey Style Combo Deal)                       */}
      {/* ========================================================================= */}
      <section className="bg-[#FFD900] border-y border-[#E6C400] py-6 sm:py-8 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto text-center space-y-2 select-none">
          <span className="text-[10px] font-black bg-black text-white px-2.5 py-1 uppercase rounded-xs tracking-wider inline-block">
            LIMITED TIME COMBO DEAL
          </span>
          <h3 className="text-2xl sm:text-3xl font-black uppercase tracking-tight text-black font-sans">
            BUY ANY 3 OVERSIZED TEES @ ₹999
          </h3>
          <p className="text-xs sm:text-sm font-bold text-black/85 max-w-lg mx-auto">
            100% Cash On Delivery Available Pan-India • Use Coupon Code <strong className="bg-white/80 px-2 py-0.5 rounded-xs font-mono text-black">GRAB04</strong> at checkout.
          </p>
          <div className="pt-2">
            <Link
              href="/collections/best-sellers"
              className="inline-block px-6 py-2.5 bg-black hover:bg-gray-900 text-white text-xs font-black uppercase tracking-wider rounded-xs shadow-md transition-all"
            >
              Claim 3 for ₹999 Deal Now →
            </Link>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* F. BEST SELLERS: "THE ONES EVERYONE WANTS"                                */}
      {/* ========================================================================= */}
      <section className="py-8 sm:py-14 px-3 sm:px-6 lg:px-8 max-w-7xl mx-auto border-b border-gray-100">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-6 pb-2 border-b border-gray-200">
          <div>
            <span className="text-[10px] font-black uppercase tracking-widest text-gray-500">
              Crowd Favorites
            </span>
            <h2 className="text-2xl sm:text-3xl font-black uppercase tracking-tight text-black font-sans">
              THE ONES EVERYONE WANTS
            </h2>
          </div>
          <Link
            href="/collections/best-sellers"
            className="text-xs font-black uppercase tracking-wider text-[#018849] hover:underline pt-2 sm:pt-0"
          >
            Explore All Best Sellers →
          </Link>
        </div>

        {/* 4-Up Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5 sm:gap-4 lg:gap-6">
          {bestSellers.slice(0, 4).map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* ========================================================================= */}
      {/* H. TRENDING COLLECTIONS: Image-Based Category Cards                       */}
      {/* ========================================================================= */}
      <section className="py-8 sm:py-14 px-3 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center space-y-1 mb-6">
          <span className="text-[10px] font-black uppercase tracking-widest text-[#018849]">
            Browse By Aesthetic
          </span>
          <h2 className="text-2xl sm:text-3xl font-black uppercase tracking-tight text-black font-sans">
            TRENDING COLLECTIONS
          </h2>
          <p className="text-xs text-gray-500 font-medium">Select your preferred silhouette and dive straight into the catalog.</p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5 sm:gap-3">
          {categoryCards.map((cat) => (
            <Link
              key={cat.title}
              href={cat.href}
              className="group block relative aspect-[3/4] bg-gray-900 rounded-xs overflow-hidden shadow-xs border border-gray-200 hover:border-black transition-all"
            >
              <img
                src={cat.image}
                alt={cat.title}
                className="w-full h-full object-cover object-top filter brightness-[0.80] group-hover:scale-105 group-hover:brightness-90 transition-all duration-300"
              />
              <div className="absolute inset-0 p-2.5 flex flex-col justify-between bg-gradient-to-t from-black/85 via-transparent to-transparent">
                <span className="text-[8px] sm:text-[9px] font-extrabold bg-[#FFD900] text-black px-1.5 py-0.5 rounded-xs w-max uppercase">
                  {cat.tag}
                </span>
                <div>
                  <h3 className="text-xs font-black uppercase text-white leading-tight">
                    {cat.title}
                  </h3>
                  <span className="text-[10px] text-gray-300 font-medium hidden sm:block">
                    {cat.sub}
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ========================================================================= */}
      {/* G. NEW ARRIVALS: "FRESH OUT OF THE BOX"                                    */}
      {/* ========================================================================= */}
      <section className="py-8 sm:py-14 px-3 sm:px-6 lg:px-8 max-w-7xl mx-auto bg-[#FBFBFB] border-y border-gray-200">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-6 pb-2 border-b border-gray-200">
          <div>
            <span className="text-[10px] font-black uppercase tracking-widest text-[#018849]">
              Latest Atelier Drops
            </span>
            <h2 className="text-2xl sm:text-3xl font-black uppercase tracking-tight text-black font-sans">
              FRESH OUT OF THE BOX
            </h2>
          </div>
          <Link
            href="/collections/new-arrivals"
            className="text-xs font-black uppercase tracking-wider text-black hover:text-[#018849] hover:underline pt-2 sm:pt-0"
          >
            See All New Arrivals →
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5 sm:gap-4 lg:gap-6">
          {newArrivals.slice(0, 4).map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* ========================================================================= */}
      {/* I. PROMOTIONAL HUMOR CAMPAIGNS                                            */}
      {/* Large clothing images with original funny human-written lines              */}
      {/* ========================================================================= */}
      <section className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-8 sm:py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          
          {/* Banner 1 */}
          <div className="relative aspect-[16/9] bg-black overflow-hidden rounded-xs border border-gray-300">
            <img
              src="https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?q=80&w=1000&auto=format&fit=crop"
              alt="Wardrobe Warning"
              className="w-full h-full object-cover filter brightness-[0.75]"
            />
            <div className="absolute inset-0 p-6 flex flex-col justify-end bg-gradient-to-t from-black/90 via-black/40 to-transparent text-white space-y-1">
              <span className="text-[9px] font-black bg-[#FFD900] text-black px-2 py-0.5 rounded-xs w-max uppercase">
                GENTLE REMINDER
              </span>
              <h3 className="text-xl sm:text-2xl font-black uppercase text-white leading-tight font-sans">
                YOUR WARDROBE IS GETTING A LITTLE TOO COMFORTABLE.
              </h3>
              <p className="text-xs text-gray-300 font-medium">
                Time to introduce some heavy 280 GSM attitude.
              </p>
              <div className="pt-2">
                <Link
                  href="/collections/men"
                  className="inline-block px-4 py-2 bg-white text-black hover:bg-[#FFD900] text-xs font-black uppercase tracking-wider rounded-xs transition-colors"
                >
                  Upgrade Rotation →
                </Link>
              </div>
            </div>
          </div>

          {/* Banner 2 */}
          <div className="relative aspect-[16/9] bg-black overflow-hidden rounded-xs border border-gray-300">
            <img
              src="https://images.unsplash.com/photo-1529139574466-a303027c1d8b?q=80&w=1000&auto=format&fit=crop"
              alt="One More Outfit"
              className="w-full h-full object-cover filter brightness-[0.75]"
            />
            <div className="absolute inset-0 p-6 flex flex-col justify-end bg-gradient-to-t from-black/90 via-black/40 to-transparent text-white space-y-1">
              <span className="text-[9px] font-black bg-[#018849] text-white px-2 py-0.5 rounded-xs w-max uppercase">
                LOGICAL CONCLUSION
              </span>
              <h3 className="text-xl sm:text-2xl font-black uppercase text-white leading-tight font-sans">
                ONE MORE OUTFIT NEVER HURT ANYONE.
              </h3>
              <p className="text-xs text-gray-300 font-medium">
                Your wallet can relax. We&apos;ve got Cash on Delivery ready.
              </p>
              <div className="pt-2">
                <Link
                  href="/collections/women"
                  className="inline-block px-4 py-2 bg-[#FFD900] text-black hover:bg-[#FFE600] text-xs font-black uppercase tracking-wider rounded-xs transition-colors"
                >
                  Shop Women&apos;s Drops →
                </Link>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* ========================================================================= */}
      {/* VERIFIED CUSTOMER REVIEWS (Kwabey Style Star Ratings)                      */}
      {/* ========================================================================= */}
      <section className="py-10 px-3 sm:px-6 bg-[#F8F9FA] border-t border-gray-200">
        <div className="max-w-5xl mx-auto space-y-6">
          <div className="text-center space-y-1">
            <div className="flex justify-center space-x-1 text-[#FFD900]">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-current" />
              ))}
            </div>
            <h3 className="text-base sm:text-lg font-black uppercase text-black font-sans">
              Verified Customer Reviews
            </h3>
            <p className="text-xs text-gray-500 font-medium">Over 50,000+ Happy Indian Shoppers • 100% Cash On Delivery Verified</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {[
              {
                name: 'Rohan Mehra',
                city: 'Mumbai',
                quote: 'The collar actually stayed stiff after 4 washes! Usually tees turn into bacon rinds in Mumbai humidity. KROMA is legit.',
                verified: 'Verified COD Order'
              },
              {
                name: 'Ananya Deshmukh',
                city: 'Bengaluru',
                quote: 'Ordered the Boxy Full Sleeve on Cash on Delivery. BlueDart arrived in 3 days, paid cash at the door. 260 GSM fabric feels crazy good.',
                verified: 'Verified COD Order'
              },
              {
                name: 'Kabir Singhania',
                city: 'New Delhi',
                quote: 'The hood actually stays upright and does not sag! 380 GSM loopback cotton for under ₹1,600 is wild. Sisters tried to steal it immediately.',
                verified: 'Verified COD Order'
              },
              {
                name: 'Tanvi Iyer',
                city: 'Hyderabad',
                quote: 'The asymmetric baby tee fits like a glove. 10/10 cut, softest modal fabric. KROMA has officially taken over my college rotation.',
                verified: 'Verified COD Order'
              }
            ].map((t) => (
              <div key={t.name} className="p-3.5 bg-white border border-gray-200 rounded-xs shadow-2xs space-y-1.5 text-xs">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-black">{t.name}</span>
                  <span className="text-[#018849] font-bold text-[10px]">{t.verified}</span>
                </div>
                <span className="text-[10px] text-gray-400 block">{t.city}</span>
                <p className="text-[11px] text-gray-700 leading-relaxed font-medium">
                  &quot;{t.quote}&quot;
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}
