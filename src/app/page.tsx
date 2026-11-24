'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  ShieldCheck,
  Truck,
  Sparkles,
  Star,
  Camera,
  CheckCircle2,
  ChevronRight,
  Clock,
  RotateCcw
} from 'lucide-react';
import {
  PRODUCTS,
  EDITORIAL_LOOKS,
  BRAND_NAME,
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
      tagline: "280 GSM Heavyweight Cotton"
    },
    {
      title: "Jackets & Outerwear",
      image: "https://images.unsplash.com/photo-1544441893-675973e31985?q=80&w=800&auto=format&fit=crop",
      href: "/collections/men?category=Outerwear",
      tagline: "Melton Wool & Bombers"
    },
    {
      title: "Tailored Blazers",
      image: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=800&auto=format&fit=crop",
      href: "/collections/men?category=Tailoring",
      tagline: "Sharp Geometric Cut"
    },
    {
      title: "Women's Collection",
      image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=800&auto=format&fit=crop",
      href: "/collections/women",
      tagline: "Corset Blazers & Fluid Silk"
    },
    {
      title: "Cargos & Trousers",
      image: "https://images.unsplash.com/photo-1479064555552-3ef4979f8908?q=80&w=800&auto=format&fit=crop",
      href: "/collections/men?category=Cargo+%26+Pants",
      tagline: "Pleated Wide-Leg Fits"
    },
    {
      title: "Footwear & Derbies",
      image: "https://images.unsplash.com/photo-1614252235316-8c857d38b5f4?q=80&w=800&auto=format&fit=crop",
      href: "/collections/best-sellers",
      tagline: "Vibram Lug Rand"
    }
  ];

  return (
    <div className="bg-white text-gray-900">
      
      {/* 1. CLEAN MODERN HERO BANNER */}
      <section className="relative min-h-[85vh] lg:min-h-[88vh] flex items-center justify-center overflow-hidden bg-gray-100 border-b border-gray-200">
        
        {/* Editorial Campaign Background */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=2000&auto=format&fit=crop"
            alt="KROMA Indian Fashion Campaign"
            className="w-full h-full object-cover object-center filter brightness-90 contrast-105"
          />
          {/* Subtle light gradient scrim */}
          <div className="absolute inset-0 bg-gradient-to-t from-white via-white/40 to-transparent sm:bg-gradient-to-r sm:from-white/95 sm:via-white/70 sm:to-transparent" />
        </div>

        {/* Foreground Hero Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 w-full flex items-center">
          <div className="max-w-2xl space-y-6">
            
            {/* Tagline Pill */}
            <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 bg-black text-white text-[11px] font-mono tracking-wider uppercase rounded-full">
              <span className="w-2 h-2 rounded-full bg-emerald-400" />
              <span>Spring / Summer 2026 Collection</span>
            </div>

            {/* Main Headline */}
            <h1 className="font-display font-black text-4xl sm:text-6xl lg:text-7xl tracking-tight leading-[1.05] text-gray-950 uppercase">
              Wear What Sets <br />
              <span className="text-black underline decoration-gray-300 underline-offset-8">You Apart.</span>
            </h1>

            <p className="text-sm sm:text-base text-gray-700 leading-relaxed font-normal max-w-xl">
              Heavyweight 280 GSM cotton tees, relaxed drop-shoulder hoodies, and sharp tailored blazers engineered for real Indian streets. Handcrafted in limited batches with 100% Cash on Delivery across all PIN codes.
            </p>

            {/* Action CTAs */}
            <div className="flex flex-col sm:flex-row items-center gap-4 pt-2">
              <Link
                href="/collections/men"
                className="w-full sm:w-auto px-8 py-4 bg-black text-white text-xs font-mono font-bold tracking-wider uppercase hover:bg-gray-800 transition-all flex items-center justify-center space-x-2 rounded-sm shadow-md"
              >
                <span>Shop Men's Clothing</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <Link
                href="/collections/women"
                className="w-full sm:w-auto px-8 py-4 border-2 border-black text-black text-xs font-mono font-bold tracking-wider uppercase hover:bg-black hover:text-white transition-all flex items-center justify-center space-x-2 rounded-sm bg-white/80"
              >
                <span>Shop Women's Clothing</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            {/* Quality Badges */}
            <div className="pt-6 border-t border-gray-300/80 grid grid-cols-2 sm:grid-cols-4 gap-4 font-mono text-xs text-gray-800">
              <div>
                <strong className="block text-black text-sm">280 GSM</strong>
                <span className="text-gray-600 text-[11px]">Organic Combed Cotton</span>
              </div>
              <div>
                <strong className="block text-black text-sm">COD AVAILABLE</strong>
                <span className="text-gray-600 text-[11px]">Pay At Doorstep</span>
              </div>
              <div>
                <strong className="block text-black text-sm">FREE DELIVERY</strong>
                <span className="text-gray-600 text-[11px]">Orders Above ₹1,999</span>
              </div>
              <div>
                <strong className="block text-black text-sm">14 DAYS</strong>
                <span className="text-gray-600 text-[11px]">Doorstep Exchanges</span>
              </div>
            </div>

          </div>
        </div>

      </section>

      {/* 2. BRAND PROMISE MARQUEE */}
      <section className="bg-gray-100 py-3.5 border-b border-gray-200 overflow-hidden select-none">
        <div className="flex whitespace-nowrap animate-marquee text-xs font-mono tracking-wider uppercase text-gray-700">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="flex items-center space-x-8 mx-6">
              <span className="text-black font-bold">100% CASH ON DELIVERY</span>
              <span className="text-gray-400">•</span>
              <span>HEAVYWEIGHT 280 GSM TEES</span>
              <span className="text-gray-400">•</span>
              <span className="text-black font-bold">MADE IN INDIA</span>
              <span className="text-gray-400">•</span>
              <span>14-DAY DOORSTEP EXCHANGE</span>
              <span className="text-gray-400">•</span>
              <span>PROMPT EXPRESS DISPATCH</span>
              <span className="text-gray-400">•</span>
            </div>
          ))}
        </div>
      </section>

      {/* 3. SHOP BY CATEGORY TILES */}
      <section className="py-16 sm:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 pb-4 border-b border-gray-200">
          <div>
            <span className="text-xs font-mono tracking-wider uppercase text-gray-500 font-semibold">
              Curated Wardrobe
            </span>
            <h2 className="font-display font-black text-2xl sm:text-4xl uppercase text-gray-950 tracking-tight mt-1">
              Shop by Category
            </h2>
          </div>
          <Link
            href="/search"
            className="mt-2 sm:mt-0 text-xs font-mono uppercase tracking-wider text-black font-bold hover:underline flex items-center space-x-1"
          >
            <span>View All Categories</span>
            <ChevronRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {categories.map((cat, i) => (
            <Link
              key={i}
              href={cat.href}
              className="group relative aspect-[3/4] overflow-hidden bg-gray-100 border border-gray-200 hover:border-black transition-all flex flex-col justify-end p-4 rounded-sm shadow-xs"
            >
              <img
                src={cat.image}
                alt={cat.title}
                className="absolute inset-0 w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
              
              <div className="relative z-10 space-y-0.5 text-white">
                <span className="text-[10px] font-mono uppercase tracking-wider text-gray-300 block">
                  {cat.tagline}
                </span>
                <h3 className="font-display font-bold text-xs uppercase tracking-wide">
                  {cat.title}
                </h3>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 4. PROMOTIONAL CASH ON DELIVERY BANNER */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
        <div className="bg-gray-50 p-8 sm:p-12 border border-gray-200 rounded-sm flex flex-col lg:flex-row items-center justify-between gap-8 shadow-xs">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center space-x-2 px-3 py-1 bg-emerald-100 text-emerald-800 text-[11px] font-mono font-bold uppercase rounded-full">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-700" />
              <span>Zero Risk Shopping</span>
            </div>
            <h2 className="font-display font-black text-2xl sm:text-3xl uppercase text-gray-900 tracking-tight">
              Pay When It Reaches Your Door.
            </h2>
            <p className="text-xs sm:text-sm text-gray-600 leading-relaxed font-normal">
              No online card hassles, no UPI failures, and no upfront payments. Inspect your package when our delivery partner hands it over, and pay in cash. Simple, transparent, and trusted across 19,000+ Indian PIN codes.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-3 shrink-0">
            <Link
              href="/collections/men"
              className="w-full sm:w-auto px-8 py-3.5 bg-black text-white text-xs font-mono font-bold tracking-wider uppercase hover:bg-gray-800 transition-all text-center rounded-sm"
            >
              Shop Men
            </Link>
            <Link
              href="/collections/women"
              className="w-full sm:w-auto px-8 py-3.5 border border-gray-300 bg-white text-gray-900 text-xs font-mono font-bold tracking-wider uppercase hover:border-black transition-all text-center rounded-sm"
            >
              Shop Women
            </Link>
          </div>
        </div>
      </section>

      {/* 5. TRENDING PRODUCTS */}
      <section className="py-16 sm:py-20 bg-gray-50 border-y border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 pb-4 border-b border-gray-200">
            <div>
              <span className="text-xs font-mono tracking-wider uppercase text-gray-500 font-semibold">
                Customer Favorites
              </span>
              <h2 className="font-display font-black text-2xl sm:text-4xl uppercase text-gray-950 tracking-tight mt-1">
                Trending Right Now
              </h2>
            </div>
            <Link
              href="/collections/best-sellers"
              className="mt-2 sm:mt-0 text-xs font-mono uppercase tracking-wider text-black font-bold hover:underline flex items-center space-x-1"
            >
              <span>Explore All Best Sellers</span>
              <ChevronRight className="w-4 h-4" />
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

      {/* 6. BRAND STORY & CRAFT */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <div className="lg:col-span-6 space-y-5">
            <span className="text-xs font-mono tracking-wider uppercase text-gray-500 font-semibold">
              The KROMA Story
            </span>
            <h2 className="font-display font-black text-3xl sm:text-5xl uppercase text-gray-950 leading-tight">
              Honest Textiles. <br />
              <span className="text-black underline decoration-gray-300">Uncompromising Fit.</span>
            </h2>
            <p className="text-sm text-gray-700 leading-relaxed font-light">
              We started KROMA in New Delhi because we were tired of thin, flimsy t-shirts that lose their shape after three washes and off-the-rack suits that feel stiff.
            </p>
            <p className="text-sm text-gray-700 leading-relaxed font-light">
              We work directly with Indian knitters in Tiruppur and tailoring masters in New Delhi to create garments with substance—using custom 280 GSM combed cottons, 780 GSM virgin wools, and solid metal hardware. No shortcuts, no plastic rands, and no fast-fashion waste.
            </p>

            <div className="pt-4 border-t border-gray-200 grid grid-cols-2 gap-4 font-mono text-xs">
              <div>
                <span className="text-black font-bold block text-lg">780 GSM</span>
                <span className="text-gray-500 text-[11px] uppercase">Heavy Melton Wool</span>
              </div>
              <div>
                <span className="text-black font-bold block text-lg">280 GSM</span>
                <span className="text-gray-500 text-[11px] uppercase">Carded Combed Cotton</span>
              </div>
            </div>

            <div className="pt-2">
              <Link
                href="/about"
                className="inline-flex items-center space-x-2 text-xs font-mono uppercase tracking-wider text-black font-bold border-b-2 border-black pb-1 hover:text-gray-600 hover:border-gray-600 transition-all"
              >
                <span>Read More About Our Process</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="relative aspect-[3/4] overflow-hidden bg-gray-100 border border-gray-200 rounded-sm">
              <img
                src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1000&auto=format&fit=crop"
                alt="KROMA Model"
                className="w-full h-full object-cover object-top"
              />
              <div className="absolute bottom-3 left-3 bg-white/95 px-2.5 py-1 text-[10px] font-mono tracking-wider uppercase border border-gray-200 text-gray-900 shadow-sm">
                New Delhi Atelier
              </div>
            </div>

            <div className="relative aspect-[3/4] overflow-hidden bg-gray-100 border border-gray-200 rounded-sm sm:translate-y-6">
              <img
                src="https://images.unsplash.com/photo-1544441893-675973e31985?q=80&w=1000&auto=format&fit=crop"
                alt="KROMA Heavy Melton Trench"
                className="w-full h-full object-cover object-top"
              />
              <div className="absolute bottom-3 left-3 bg-white/95 px-2.5 py-1 text-[10px] font-mono tracking-wider uppercase border border-gray-200 text-gray-900 shadow-sm">
                Melton Trench Coat
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* 7. NEW ARRIVALS */}
      <section className="py-16 sm:py-20 bg-gray-50 border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 pb-4 border-b border-gray-200">
            <div>
              <span className="text-xs font-mono tracking-wider uppercase text-gray-500 font-semibold">
                Just Landed
              </span>
              <h2 className="font-display font-black text-2xl sm:text-4xl uppercase text-gray-950 tracking-tight mt-1">
                New Arrivals
              </h2>
            </div>
            <Link
              href="/collections/new-arrivals"
              className="mt-2 sm:mt-0 text-xs font-mono uppercase tracking-wider text-black font-bold hover:underline"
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

      {/* 8. REAL CUSTOMER REVIEWS (INDIAN PATRONS) */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-xl mx-auto mb-14 space-y-2">
          <span className="text-xs font-mono tracking-wider uppercase text-gray-500 font-semibold">
            Real Feedback
          </span>
          <h2 className="font-display font-black text-2xl sm:text-4xl uppercase text-gray-950">
            Customer Reviews
          </h2>
          <p className="text-xs sm:text-sm text-gray-600">
            What real buyers across Delhi, Mumbai, Bangalore, and Jaipur have to say.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {CUSTOMER_TESTIMONIALS.map((t) => (
            <div
              key={t.id}
              className="bg-white p-6 sm:p-7 border border-gray-200 shadow-xs flex flex-col justify-between space-y-4 rounded-sm"
            >
              <div className="space-y-2.5">
                <div className="flex items-center space-x-1 text-amber-500">
                  {[...Array(t.rating)].map((_, r) => (
                    <Star key={r} className="w-4 h-4 fill-current" />
                  ))}
                </div>
                <h4 className="font-display font-bold text-base text-gray-950">
                  "{t.title}"
                </h4>
                <p className="text-xs text-gray-600 leading-relaxed font-sans">
                  {t.quote}
                </p>
              </div>

              <div className="pt-3 border-t border-gray-100 flex items-center justify-between font-mono text-xs">
                <div>
                  <span className="text-gray-950 font-bold block">{t.author}</span>
                  <span className="text-gray-500 text-[11px]">{t.city}, India</span>
                </div>
                <span className="inline-flex items-center space-x-1 text-emerald-700 text-[11px] font-semibold">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Verified Purchase</span>
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 9. INSTAGRAM & COMMUNITY GALLERY */}
      <section className="py-16 bg-gray-50 border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8 space-y-1">
            <div className="inline-flex items-center space-x-1.5 text-xs font-mono text-gray-600 uppercase tracking-wider">
              <Camera className="w-3.5 h-3.5 text-black" />
              <span>@KROMA.OFFICIAL ON INSTAGRAM</span>
            </div>
            <h2 className="font-display font-bold text-xl sm:text-2xl uppercase text-gray-950">
              Styled by the Community
            </h2>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {INSTAGRAM_GALLERY.map((post) => (
              <div
                key={post.id}
                className="group relative aspect-square overflow-hidden bg-gray-200 border border-gray-200 rounded-sm"
              >
                <img
                  src={post.image}
                  alt="Customer styling"
                  className="w-full h-full object-cover object-center transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center p-3 text-center">
                  <span className="text-[11px] font-mono text-white tracking-wider">
                    {post.tag}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 10. NEWSLETTER REGISTER */}
      <section className="py-20 max-w-3xl mx-auto px-4 text-center">
        <div className="bg-white p-8 sm:p-12 border border-gray-200 rounded-sm shadow-xs space-y-4">
          <span className="text-xs font-mono tracking-wider uppercase text-gray-500 font-semibold">
            Stay in the Loop
          </span>
          <h2 className="font-display font-black text-2xl sm:text-3xl text-gray-950 uppercase">
            Get 10% Off Your First Order
          </h2>
          <p className="text-xs sm:text-sm text-gray-600 max-w-md mx-auto leading-relaxed">
            Subscribe for early drop alerts, restock updates, and exclusive discount codes directly to your inbox.
          </p>

          {newsletterSubmitted ? (
            <div className="p-4 bg-emerald-50 border border-emerald-300 text-emerald-800 font-mono text-xs tracking-wide">
              ✓ Thank you for subscribing! Use coupon code <strong>KROMA10</strong> at checkout for 10% off.
            </div>
          ) : (
            <form onSubmit={handleNewsletter} className="max-w-md mx-auto flex flex-col sm:flex-row gap-2 pt-2">
              <input
                type="email"
                required
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                placeholder="Enter your email address"
                className="flex-1 bg-white border border-gray-300 px-4 py-3 text-xs font-mono text-gray-900 placeholder:text-gray-400 focus:outline-none focus:border-black rounded-sm"
              />
              <button
                type="submit"
                className="px-6 py-3 bg-black text-white text-xs font-mono font-bold tracking-wider uppercase hover:bg-gray-800 transition-all rounded-sm"
              >
                Subscribe
              </button>
            </form>
          )}

          <p className="text-[11px] font-mono text-gray-400">
            No spam, ever. Unsubscribe anytime in one click.
          </p>
        </div>
      </section>

      {/* Global Modals */}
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
