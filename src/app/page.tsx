'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  ShieldCheck,
  Truck,
  Sparkles,
  Star,
  Quote,
  Camera,
  CheckCircle2,
  ChevronRight,
  Tag
} from 'lucide-react';
import {
  PRODUCTS,
  EDITORIAL_LOOKS,
  BRAND_NAME,
  BRAND_STORY,
  CUSTOMER_TESTIMONIALS,
  INSTAGRAM_GALLERY
} from '@/data/products';
import { ProductCard } from '@/components/ProductCard';
import { QuickViewModal } from '@/components/QuickViewModal';
import { SizeGuideModal } from '@/components/SizeGuideModal';
import { Product } from '@/data/types';

export default function HomePage() {
  const [selectedQuickViewProduct, setSelectedQuickViewProduct] = useState<Product | null>(null);
  const [isSizeGuideOpen, setIsSizeGuideOpen] = useState(false);
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterSubmitted, setNewsletterSubmitted] = useState(false);

  const handleNewsletter = (e: React.FormEvent) => {
    e.preventDefault();
    if (newsletterEmail) {
      setNewsletterSubmitted(true);
      setNewsletterEmail('');
    }
  };

  const signatureProducts = PRODUCTS.filter((p) => p.featured);
  const newArrivals = PRODUCTS.filter((p) => p.isNew);
  const bestSellers = PRODUCTS.filter((p) => p.isBestSeller);

  const categories = [
    {
      title: "Oversized Tees",
      image: "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?q=80&w=800&auto=format&fit=crop",
      href: "/collections/men?category=Oversized+T-Shirts",
      count: "280 GSM Cotton"
    },
    {
      title: "Architectural Outerwear",
      image: "https://images.unsplash.com/photo-1544441893-675973e31985?q=80&w=800&auto=format&fit=crop",
      href: "/collections/men?category=Outerwear",
      count: "780 GSM Melton Wool"
    },
    {
      title: "Bespoke Tailoring",
      image: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=800&auto=format&fit=crop",
      href: "/collections/men?category=Tailoring",
      count: "Geometric Lapels"
    },
    {
      title: "Women's Silhouettes",
      image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=800&auto=format&fit=crop",
      href: "/collections/women",
      count: "Corset Blazers & Silk"
    },
    {
      title: "Cargo & Trousers",
      image: "https://images.unsplash.com/photo-1479064555552-3ef4979f8908?q=80&w=800&auto=format&fit=crop",
      href: "/collections/men?category=Cargo+%26+Pants",
      count: "Inverted Knife Pleats"
    },
    {
      title: "Titanium Footwear",
      image: "https://images.unsplash.com/photo-1614252235316-8c857d38b5f4?q=80&w=800&auto=format&fit=crop",
      href: "/collections/best-sellers",
      count: "Vibram Lug Rand"
    }
  ];

  return (
    <div className="relative">
      
      {/* 1. CINEMATIC HERO SECTION */}
      <section className="relative min-h-[90vh] lg:min-h-[94vh] flex items-center justify-center overflow-hidden border-b border-white/10">
        {/* Atmospheric Background */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=2000&auto=format&fit=crop"
            alt="KROMA Luxury Atelier Campaign"
            className="w-full h-full object-cover object-center filter brightness-45 contrast-125 scale-100"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-obsidian-950 via-obsidian-900/40 to-obsidian-950/80" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-transparent via-obsidian-950/40 to-obsidian-950" />
        </div>

        {/* Foreground Hero Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center flex flex-col items-center justify-center">
          
          {/* Metadata pill */}
          <div className="mb-6 inline-flex items-center space-x-2.5 sm:space-x-3 px-4 py-1.5 border border-white/20 bg-obsidian-900/75 backdrop-blur-md text-[10px] sm:text-[11px] font-mono tracking-widest uppercase text-metallic">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
            <span className="text-white font-semibold">SPRING / SUMMER 2026 ATELIER</span>
            <span className="text-white/20">|</span>
            <span className="text-emerald-400">100% CASH ON DELIVERY</span>
          </div>

          {/* Monumental Headline */}
          <h1 className="font-display font-black text-4xl sm:text-6xl md:text-8xl lg:text-9xl tracking-tight leading-[0.92] text-white uppercase max-w-5xl">
            BUILT TO BE <br />
            <span className="text-chrome">UNFORGETTABLE.</span>
          </h1>

          <p className="mt-6 max-w-2xl text-xs sm:text-sm md:text-base font-sans text-metallic-light tracking-wide leading-relaxed font-light">
            Engineered silhouettes at the frontier of modern Indian streetwear and architectural luxury. Heavyweight 700 GSM loopback French terry, bonded virgin Melton wool, and surgical titanium hardware.
          </p>

          {/* Dual Action CTAs: Shop Men & Shop Women */}
          <div className="mt-10 flex flex-col sm:flex-row items-center gap-4 sm:gap-6 w-full sm:w-auto">
            <Link
              href="/collections/men"
              className="w-full sm:w-auto px-10 py-4 bg-white text-obsidian text-xs font-mono font-bold tracking-widest-xl uppercase hover:bg-metallic-light transition-all duration-300 shadow-2xl flex items-center justify-center space-x-3 group"
            >
              <span>SHOP MEN</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>

            <Link
              href="/collections/women"
              className="w-full sm:w-auto px-10 py-4 border border-white/40 text-white text-xs font-mono font-bold tracking-widest-xl uppercase hover:bg-white/10 hover:border-white transition-all backdrop-blur-sm flex items-center justify-center space-x-3 group"
            >
              <span>SHOP WOMEN</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          {/* Highlights ribbon */}
          <div className="mt-14 pt-8 border-t border-white/10 grid grid-cols-2 sm:grid-cols-4 gap-6 sm:gap-12 font-mono text-[11px] text-metallic-light">
            <div>
              <span className="text-white font-bold block text-sm">780 GSM</span>
              <span className="text-metallic-dark uppercase text-[10px]">Melton Outerwear</span>
            </div>
            <div>
              <span className="text-white font-bold block text-sm">280 GSM</span>
              <span className="text-metallic-dark uppercase text-[10px]">Combed Cotton Tees</span>
            </div>
            <div>
              <span className="text-white font-bold block text-sm">PAN-INDIA</span>
              <span className="text-metallic-dark uppercase text-[10px]">Doorstep COD</span>
            </div>
            <div>
              <span className="text-white font-bold block text-sm">14-DAY</span>
              <span className="text-metallic-dark uppercase text-[10px]">Easy Size Exchange</span>
            </div>
          </div>

        </div>
      </section>

      {/* 2. CONTINUOUS MOVING BRAND MARQUEE */}
      <section className="bg-obsidian-950 py-3.5 border-b border-white/10 overflow-hidden select-none">
        <div className="flex whitespace-nowrap animate-marquee text-xs font-mono tracking-widest-xl uppercase text-metallic-dark">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="flex items-center space-x-8 mx-4">
              <span className="text-white font-bold">100% CASH ON DELIVERY</span>
              <span className="text-white/20">///</span>
              <span>DESIGNED WITH INTENT</span>
              <span className="text-white/20">///</span>
              <span className="text-white">BONDED VIRGIN MELTON WOOL</span>
              <span className="text-white/20">///</span>
              <span>SURGICAL RHODIUM HARDWARE</span>
              <span className="text-white/20">///</span>
              <span className="text-metallic-light">NEW DELHI • MILAN • TOKYO</span>
              <span className="text-white/20">///</span>
            </div>
          ))}
        </div>
      </section>

      {/* 3. SHOP BY CATEGORY TILES */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 pb-4 border-b border-white/10">
          <div>
            <span className="text-[10px] font-mono tracking-widest-xl uppercase text-metallic font-semibold">
              EXPLORE OUR SILHOUETTES
            </span>
            <h2 className="font-display text-2xl sm:text-4xl font-black uppercase text-white tracking-tight mt-1">
              SHOP BY <span className="text-chrome">CATEGORY</span>
            </h2>
          </div>
          <Link
            href="/search"
            className="mt-3 sm:mt-0 text-xs font-mono uppercase tracking-widest text-metallic hover:text-white transition-colors flex items-center space-x-1"
          >
            <span>View All Categories</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {categories.map((cat, i) => (
            <Link
              key={i}
              href={cat.href}
              className="group relative aspect-[3/4] overflow-hidden bg-obsidian-900 border border-white/10 hover:border-white/40 transition-all flex flex-col justify-end p-4"
            >
              <img
                src={cat.image}
                alt={cat.title}
                className="absolute inset-0 w-full h-full object-cover object-top filter brightness-75 group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-obsidian-950 via-obsidian-950/40 to-transparent" />
              
              <div className="relative z-10 space-y-1">
                <span className="text-[9px] font-mono text-metallic uppercase tracking-wider block">
                  {cat.count}
                </span>
                <h3 className="font-display font-bold text-xs uppercase text-white group-hover:text-chrome transition-colors">
                  {cat.title}
                </h3>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 4. PROMOTIONAL COD & FESTIVE HERO BANNER */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        <div className="luxury-glass p-8 sm:p-12 border border-white/15 relative overflow-hidden flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="space-y-4 max-w-2xl">
            <div className="inline-flex items-center space-x-2 px-3 py-1 bg-emerald-950/60 border border-emerald-400/40 text-[10px] font-mono uppercase text-emerald-400">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>ZERO ONLINE PAYMENT ANXIETY</span>
            </div>
            <h2 className="font-display font-black text-2xl sm:text-4xl uppercase text-white tracking-tight">
              GENUINE CASH ON DELIVERY <br />
              <span className="text-chrome">ACROSS ALL 19,000+ INDIAN PIN CODES</span>
            </h2>
            <p className="text-xs sm:text-sm text-metallic-light leading-relaxed">
              Experience the pinnacle of luxury fashion with complete confidence. Inspect your package at your doorstep and pay your courier in cash. No cards, no UPI friction, no advance debit.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-4 shrink-0">
            <Link
              href="/collections/men"
              className="w-full sm:w-auto px-8 py-4 bg-white text-obsidian text-xs font-mono font-bold tracking-widest-xl uppercase hover:bg-metallic-light transition-all text-center"
            >
              EXPLORE MEN
            </Link>
            <Link
              href="/collections/women"
              className="w-full sm:w-auto px-8 py-4 border border-white/30 text-white text-xs font-mono font-bold tracking-widest-xl uppercase hover:bg-white/10 transition-all text-center"
            >
              EXPLORE WOMEN
            </Link>
          </div>
        </div>
      </section>

      {/* 5. TRENDING SIGNATURE SILHOUETTES */}
      <section className="py-20 bg-obsidian-900 border-y border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-14 pb-6 border-b border-white/10">
            <div>
              <span className="text-[10px] font-mono tracking-widest-xl uppercase text-metallic font-semibold">
                CURATED ATELIER SELECTION
              </span>
              <h2 className="font-display text-2xl sm:text-4xl font-black tracking-tight uppercase text-white mt-1">
                TRENDING <span className="text-chrome">SILHOUETTES</span>
              </h2>
            </div>
            <Link
              href="/collections/best-sellers"
              className="mt-4 sm:mt-0 text-xs font-mono uppercase tracking-widest text-metallic hover:text-white transition-colors flex items-center space-x-1"
            >
              <span>Explore All Archive Icons</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* Product Grid: 4-col desktop, 3-col tablet, 2-col mobile */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
            {signatureProducts.slice(0, 8).map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onQuickView={(p) => setSelectedQuickViewProduct(p)}
              />
            ))}
          </div>

        </div>
      </section>

      {/* 6. EDITORIAL MANIFESTO / BRAND STORY SPLIT */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <div className="lg:col-span-5 space-y-6">
            <span className="text-[10px] font-mono tracking-widest-xl uppercase text-metallic font-semibold">
              01 // THE KROMA MANIFESTO
            </span>
            <h2 className="font-display text-3xl sm:text-5xl font-black tracking-tight uppercase text-white leading-tight">
              ARCHITECTURAL <br />
              <span className="text-chrome">DEFIANCE.</span>
            </h2>
            <p className="text-xs sm:text-sm text-metallic-light leading-relaxed font-light">
              We reject fleeting, disposable fast-fashion trends in favor of monumental garments that redefine posture and silhouette. Each coat, blazer, tee, and trouser begins not as a sketch, but as an architectural volume engineered to protect and command.
            </p>
            <div className="pt-4 border-t border-white/10 grid grid-cols-2 gap-4 font-mono text-xs">
              <div>
                <span className="text-white font-bold block text-lg">780 GSM</span>
                <span className="text-metallic-dark text-[10px] uppercase">Bonded Wool Density</span>
              </div>
              <div>
                <span className="text-white font-bold block text-lg">100% RHODIUM</span>
                <span className="text-metallic-dark text-[10px] uppercase">Cast Hardware Rand</span>
              </div>
            </div>
            <div className="pt-2">
              <Link
                href="/about"
                className="inline-flex items-center space-x-2 text-xs font-mono uppercase tracking-widest text-white border-b border-white pb-1 hover:text-metallic hover:border-metallic transition-all"
              >
                <span>Read Full Atelier Story</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="relative aspect-[3/4] overflow-hidden bg-charcoal border border-white/10 group">
              <img
                src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1000&auto=format&fit=crop"
                alt="Editorial Campaign Look 01"
                className="w-full h-full object-cover object-top filter brightness-90 group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute bottom-3 left-3 bg-obsidian-950/80 px-2.5 py-1 text-[9px] font-mono tracking-widest uppercase border border-white/10 text-white">
                NEW DELHI FLAGSHIP ATELIER
              </div>
            </div>

            <div className="relative aspect-[3/4] overflow-hidden bg-charcoal border border-white/10 group sm:translate-y-8">
              <img
                src="https://images.unsplash.com/photo-1544441893-675973e31985?q=80&w=1000&auto=format&fit=crop"
                alt="Editorial Campaign Look 02"
                className="w-full h-full object-cover object-top filter brightness-90 group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute bottom-3 left-3 bg-obsidian-950/80 px-2.5 py-1 text-[9px] font-mono tracking-widest uppercase border border-white/10 text-white">
                BONDED MELTON TRENCH // 780 GSM
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* 7. NEW ARRIVALS SHOWCASE */}
      <section className="py-20 bg-obsidian-900 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 pb-4 border-b border-white/10">
            <div>
              <span className="text-[10px] font-mono tracking-widest-xl uppercase text-metallic font-semibold">
                JUST UNVEILED
              </span>
              <h2 className="font-display text-2xl sm:text-4xl font-black tracking-tight uppercase text-white mt-1">
                NEW <span className="text-chrome">ARRIVALS</span>
              </h2>
            </div>
            <Link
              href="/collections/new-arrivals"
              className="text-xs font-mono uppercase tracking-widest text-metallic hover:text-white transition-colors"
            >
              Browse All Releases →
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
            {newArrivals.slice(0, 4).map((p) => (
              <ProductCard
                key={p.id}
                product={p}
                onQuickView={(prod) => setSelectedQuickViewProduct(prod)}
              />
            ))}
          </div>

        </div>
      </section>

      {/* 8. SEASONAL LOOKBOOK SLIDES */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-14 pb-6 border-b border-white/10">
          <span className="text-[10px] font-mono tracking-widest-xl uppercase text-metallic font-semibold">
            STYLING DOSSIER
          </span>
          <h2 className="font-display text-2xl sm:text-4xl font-black tracking-tight uppercase text-white mt-1">
            SEASONAL <span className="text-chrome">LOOKBOOK</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {EDITORIAL_LOOKS.map((look, i) => (
            <div key={i} className="group bg-obsidian-900 border border-white/10 overflow-hidden flex flex-col justify-between">
              <div className="relative aspect-[3/4] overflow-hidden bg-charcoal">
                <img
                  src={look.image}
                  alt={look.title}
                  className="w-full h-full object-cover object-top filter brightness-95 group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute top-3 left-3 bg-obsidian-950/80 px-2 py-1 text-[9px] font-mono tracking-widest uppercase border border-white/15 text-white">
                  {look.lookNumber}
                </div>
              </div>

              <div className="p-6 space-y-4">
                <div>
                  <h3 className="font-display font-bold text-lg text-white group-hover:text-chrome transition-colors">
                    {look.title}
                  </h3>
                  <p className="mt-2 text-xs text-metallic-light leading-relaxed">
                    {look.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-white/10 space-y-1">
                  <span className="text-[9px] font-mono tracking-widest uppercase text-metallic-dark block">
                    Featured Elements:
                  </span>
                  {look.pieces.map((piece, pIdx) => (
                    <div key={pIdx} className="text-xs font-mono text-white flex items-center space-x-1.5">
                      <span className="w-1 h-1 bg-metallic rounded-full" />
                      <span>{piece}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 9. REAL CUSTOMER REVIEWS (INDIAN PATRONS) */}
      <section className="py-20 bg-obsidian-900 border-y border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-2xl mx-auto mb-14 space-y-2">
            <span className="text-[10px] font-mono tracking-widest-xl uppercase text-metallic font-semibold">
              VERIFIED CLIENT DOSSIER
            </span>
            <h2 className="font-display text-2xl sm:text-4xl font-black uppercase text-white">
              WHAT OUR PATRONS <span className="text-chrome">SAY</span>
            </h2>
            <p className="text-xs text-metallic-light">
              Authentic feedback from verified fashion collectors across New Delhi, Mumbai, Bengaluru, and beyond.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {CUSTOMER_TESTIMONIALS.map((t) => (
              <div
                key={t.id}
                className="bg-obsidian-950 p-6 sm:p-8 border border-white/10 flex flex-col justify-between space-y-4 relative"
              >
                <div className="space-y-3">
                  <div className="flex items-center space-x-1 text-amber-400">
                    {[...Array(t.rating)].map((_, r) => (
                      <Star key={r} className="w-3.5 h-3.5 fill-current" />
                    ))}
                  </div>
                  <h4 className="font-display font-bold text-sm text-white">
                    "{t.title}"
                  </h4>
                  <p className="text-xs text-metallic-light leading-relaxed font-sans">
                    {t.quote}
                  </p>
                </div>

                <div className="pt-4 border-t border-white/10 flex items-center justify-between font-mono text-[11px]">
                  <div>
                    <span className="text-white font-semibold block">{t.author}</span>
                    <span className="text-metallic-dark">{t.city}, India</span>
                  </div>
                  <span className="inline-flex items-center space-x-1 text-emerald-400 text-[10px]">
                    <CheckCircle2 className="w-3 h-3" />
                    <span>COD Verified</span>
                  </span>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 10. INSTAGRAM & COMMUNITY GALLERY */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10 space-y-2">
          <div className="inline-flex items-center space-x-2 text-[10px] font-mono text-metallic uppercase tracking-widest">
            <Camera className="w-3.5 h-3.5" />
            <span>@KROMA.OFFICIAL ON INSTAGRAM</span>
          </div>
          <h2 className="font-display text-2xl sm:text-3xl font-black uppercase text-white">
            WORN BY THE <span className="text-chrome">AVANT-GARDE</span>
          </h2>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {INSTAGRAM_GALLERY.map((post) => (
            <div
              key={post.id}
              className="group relative aspect-square overflow-hidden bg-charcoal border border-white/10"
            >
              <img
                src={post.image}
                alt="KROMA patron styling"
                className="w-full h-full object-cover object-center filter brightness-90 group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-obsidian-950/70 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center p-3 text-center">
                <span className="text-[10px] font-mono text-white tracking-wider">
                  {post.tag}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 11. NEWSLETTER VIP ATELIER REGISTER */}
      <section className="py-24 max-w-4xl mx-auto px-4 text-center">
        <div className="luxury-glass p-8 sm:p-14 border border-white/20 relative overflow-hidden">
          <div className="relative z-10 space-y-5">
            <span className="text-[10px] font-mono tracking-widest-2xl uppercase text-metallic font-semibold">
              PRIVATE REGISTRATION
            </span>
            <h2 className="font-display font-black text-2xl sm:text-4xl text-white tracking-tight uppercase">
              JOIN THE <span className="text-chrome">KROMA ATELIER</span>
            </h2>
            <p className="text-xs sm:text-sm text-metallic-light max-w-lg mx-auto leading-relaxed">
              Receive confidential drop schedules, invitation-only private previews, and exclusive Cash On Delivery privileges.
            </p>

            {newsletterSubmitted ? (
              <div className="p-4 bg-emerald-950/50 border border-emerald-400/40 text-emerald-300 font-mono text-xs tracking-wider uppercase">
                ✓ Confidential registration accepted. Welcome to the KROMA dossier.
              </div>
            ) : (
              <form onSubmit={handleNewsletter} className="max-w-md mx-auto flex flex-col sm:flex-row gap-2 pt-2">
                <input
                  type="email"
                  required
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  placeholder="ENTER YOUR EMAIL"
                  className="flex-1 bg-obsidian-950 border border-white/20 px-4 py-3 text-xs font-mono tracking-widest uppercase placeholder:text-metallic-dark text-white focus:outline-none focus:border-white"
                />
                <button
                  type="submit"
                  className="px-6 py-3 bg-white text-obsidian text-xs font-mono font-bold tracking-widest uppercase hover:bg-metallic-light transition-all"
                >
                  REQUEST ACCESS
                </button>
              </form>
            )}

            <p className="text-[10px] font-mono text-metallic-dark">
              NO SPAM. STRICT PRIVACY PROTOCOL ENFORCED. CANCEL ANYTIME.
            </p>
          </div>
        </div>
      </section>

      {/* Global Modals for Quick View & Size Guide */}
      <QuickViewModal
        product={selectedQuickViewProduct}
        onClose={() => setSelectedQuickViewProduct(null)}
        onOpenSizeGuide={() => setIsSizeGuideOpen(true)}
      />

      <SizeGuideModal
        isOpen={isSizeGuideOpen}
        onClose={() => setIsSizeGuideOpen(false)}
      />

    </div>
  );
}
