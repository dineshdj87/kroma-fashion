'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  ShieldCheck,
  Truck,
  Sparkles,
  Star,
  CheckCircle2,
  ChevronRight,
  Clock,
  RotateCcw,
  Tag,
  Gift
} from 'lucide-react';
import {
  PRODUCTS,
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
  const [activeHeroSlide, setActiveHeroSlide] = useState(0);

  const heroSlides = [
    {
      title: "BUY ANY 3 @ ₹999",
      subtitle: "OVERSIZED STREETWEAR TEES",
      badge: "LIMITED PERIOD OFFER",
      image: "https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=1800&auto=format&fit=crop",
      ctaMen: "Shop Men",
      ctaWomen: "Shop Women",
    },
    {
      title: "280 GSM RICH COTTON",
      subtitle: "DROP-SHOULDER HOODIES & TEES",
      badge: "100% CASH ON DELIVERY",
      image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1800&auto=format&fit=crop",
      ctaMen: "Explore Drop",
      ctaWomen: "Shop New In",
    },
    {
      title: "CARGO PANTS & JOGGERS",
      subtitle: "URBAN METROPOLIS COLLECTION",
      badge: "FREE SHIPPING OVER ₹1,999",
      image: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=1800&auto=format&fit=crop",
      ctaMen: "Shop Cargos",
      ctaWomen: "Shop All",
    }
  ];

  // Circular categories matching Kwabey "Discover Categories"
  const circularCategories = [
    {
      title: "Oversized Tees",
      image: "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?q=80&w=400&auto=format&fit=crop",
      href: "/collections/men?category=Oversized+T-Shirts"
    },
    {
      title: "Combos (3 @ 999)",
      image: "https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=400&auto=format&fit=crop",
      href: "/collections/best-sellers"
    },
    {
      title: "Hoodies",
      image: "https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?q=80&w=400&auto=format&fit=crop",
      href: "/collections/men?category=Hoodies"
    },
    {
      title: "Cargo & Pants",
      image: "https://images.unsplash.com/photo-1479064555552-3ef4979f8908?q=80&w=400&auto=format&fit=crop",
      href: "/collections/men?category=Cargo+%26+Pants"
    },
    {
      title: "Jackets",
      image: "https://images.unsplash.com/photo-1544441893-675973e31985?q=80&w=400&auto=format&fit=crop",
      href: "/collections/men?category=Outerwear"
    },
    {
      title: "Women's Fits",
      image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=400&auto=format&fit=crop",
      href: "/collections/women"
    }
  ];

  const trendingProducts = PRODUCTS.slice(0, 8);
  const bestSellers = PRODUCTS.filter((p) => p.isBestSeller).slice(0, 4);

  return (
    <div className="bg-white text-[#2e2e2e]">
      
      {/* 1. HERO BANNER CAROUSEL (Kwabey Swiper style) */}
      <section className="relative w-full bg-gray-100 overflow-hidden">
        <div className="relative aspect-[4/3] sm:aspect-[16/7] lg:aspect-[21/9] w-full max-h-[600px] overflow-hidden">
          <img
            src={heroSlides[activeHeroSlide].image}
            alt={heroSlides[activeHeroSlide].title}
            className="w-full h-full object-cover object-center transition-all duration-700"
          />

          {/* Banner Dark Scrim for readability */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent flex items-end sm:items-center">
            <div className="max-w-7xl mx-auto px-4 sm:px-8 w-full pb-8 sm:pb-0">
              <div className="max-w-lg space-y-2 sm:space-y-3">
                <span className="inline-block px-2.5 py-1 bg-[#ffd100] text-black text-[10px] sm:text-xs font-extrabold uppercase rounded tracking-wider">
                  {heroSlides[activeHeroSlide].badge}
                </span>

                <h1 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold text-white uppercase tracking-tight leading-none drop-shadow-md">
                  {heroSlides[activeHeroSlide].title}
                </h1>

                <p className="text-xs sm:text-sm font-semibold text-gray-200 uppercase tracking-wider drop-shadow">
                  {heroSlides[activeHeroSlide].subtitle}
                </p>

                <div className="flex items-center space-x-3 pt-2">
                  <Link
                    href="/collections/men"
                    className="px-5 sm:px-7 py-2.5 sm:py-3 bg-white text-black text-xs font-bold uppercase tracking-wider rounded hover:bg-gray-200 transition-colors shadow-md"
                  >
                    {heroSlides[activeHeroSlide].ctaMen}
                  </Link>
                  <Link
                    href="/collections/women"
                    className="px-5 sm:px-7 py-2.5 sm:py-3 bg-[#018849] text-white text-xs font-bold uppercase tracking-wider rounded hover:bg-[#016f3c] transition-colors shadow-md"
                  >
                    {heroSlides[activeHeroSlide].ctaWomen}
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* Carousel Pagination Dots */}
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-10 flex space-x-2">
            {heroSlides.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setActiveHeroSlide(idx)}
                aria-label={`Go to slide ${idx + 1}`}
                className={`h-2 rounded-full transition-all ${
                  activeHeroSlide === idx ? 'w-6 bg-[#ffd100]' : 'w-2 bg-white/60'
                }`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 2. VALUE PROPOSITION STRIP (Kwabey 4-Up Trust Strip) */}
      <section className="bg-white border-y border-gray-200 py-3.5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 text-center">
            
            <div className="flex items-center justify-center space-x-2 p-2 bg-[#f8f9fa] rounded-sm">
              <span className="w-2 h-2 rounded-full bg-[#018849]" />
              <span className="text-[11px] sm:text-xs font-bold uppercase text-[#2e2e2e]">
                100% Rich Combed Cotton
              </span>
            </div>

            <div className="flex items-center justify-center space-x-2 p-2 bg-[#f8f9fa] rounded-sm">
              <ShieldCheck className="w-4 h-4 text-[#018849]" />
              <span className="text-[11px] sm:text-xs font-bold uppercase text-[#2e2e2e]">
                100% Cash On Delivery (COD)
              </span>
            </div>

            <div className="flex items-center justify-center space-x-2 p-2 bg-[#f8f9fa] rounded-sm">
              <RotateCcw className="w-4 h-4 text-[#2e2e2e]" />
              <span className="text-[11px] sm:text-xs font-bold uppercase text-[#2e2e2e]">
                14-Day Free Doorstep Return
              </span>
            </div>

            <div className="flex items-center justify-center space-x-2 p-2 bg-[#f8f9fa] rounded-sm">
              <Truck className="w-4 h-4 text-[#2e2e2e]" />
              <span className="text-[11px] sm:text-xs font-bold uppercase text-[#2e2e2e]">
                Express Pan-India Delivery
              </span>
            </div>

          </div>
        </div>
      </section>

      {/* 3. DISCOVER CATEGORIES (Kwabey Circular Icons Row) */}
      <section className="py-8 sm:py-10 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="flex items-center justify-between pb-4 sm:pb-6">
            <h2 className="text-base sm:text-xl font-extrabold uppercase tracking-wide text-[#000000]">
              Shop By Category
            </h2>
            <Link
              href="/collections/men"
              className="text-xs font-bold text-[#018849] hover:underline flex items-center"
            >
              <span>View All</span>
              <ChevronRight className="w-3.5 h-3.5 ml-0.5" />
            </Link>
          </div>

          {/* Circular Category Tiles */}
          <div className="grid grid-cols-3 sm:grid-cols-6 gap-4 sm:gap-6 text-center">
            {circularCategories.map((cat, idx) => (
              <Link key={idx} href={cat.href} className="group block">
                <div className="w-20 h-20 sm:w-28 sm:h-28 mx-auto rounded-full overflow-hidden border-2 border-transparent group-hover:border-[#ffd100] transition-all shadow-sm">
                  <img
                    src={cat.image}
                    alt={cat.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                </div>
                <h3 className="text-[11px] sm:text-xs font-bold uppercase text-[#2e2e2e] mt-2 group-hover:text-[#018849] transition-colors line-clamp-1">
                  {cat.title}
                </h3>
              </Link>
            ))}
          </div>

        </div>
      </section>

      {/* 4. KWABEY YELLOW PROMO BANNER RIBBON */}
      <section className="bg-[#ffe600] py-3.5 px-4 text-center text-black border-y border-[#ffd100]">
        <div className="max-w-7xl mx-auto flex items-center justify-center space-x-2">
          <Tag className="w-4 h-4 text-black shrink-0" />
          <span className="text-xs sm:text-sm font-extrabold uppercase tracking-wider">
            BUY ANY 4 OVERSIZED TEES FOR RS. 999 • LIMITED PERIOD OFFER • CASH ON DELIVERY
          </span>
          <Link
            href="/collections/best-sellers"
            className="hidden sm:inline-block ml-3 px-3 py-1 bg-black text-white text-[10px] font-bold uppercase rounded hover:bg-gray-800"
          >
            Claim Offer →
          </Link>
        </div>
      </section>

      {/* 5. TRENDING NOW (Kwabey 2-Column Mobile, 4-Column Desktop Product Grid) */}
      <section className="py-10 sm:py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="flex items-center justify-between pb-6 border-b border-gray-200 mb-6">
            <div>
              <span className="text-[10px] sm:text-[11px] font-bold text-[#018849] uppercase tracking-wider">
                Most Wanted Streetwear
              </span>
              <h2 className="text-lg sm:text-2xl font-extrabold uppercase tracking-tight text-[#000000]">
                Trending Now
              </h2>
            </div>
            <Link
              href="/collections/men"
              className="text-xs font-bold text-[#018849] hover:underline flex items-center"
            >
              <span>Explore All</span>
              <ChevronRight className="w-4 h-4 ml-0.5" />
            </Link>
          </div>

          {/* 2-Col Mobile / 4-Col Desktop Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2.5 sm:gap-5">
            {trendingProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onQuickView={(p) => setSelectedQuickViewProduct(p)}
              />
            ))}
          </div>

        </div>
      </section>

      {/* 6. EXCITING COMBOS & OFFERS BANNER CARDS (Kwabey 2-Up Cards) */}
      <section className="py-6 bg-[#f8f9fa] border-y border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            
            {/* Promo Card 1 */}
            <div className="relative rounded-lg overflow-hidden bg-black text-white aspect-[16/8] sm:aspect-[16/7] flex items-center">
              <img
                src="https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=1000&auto=format&fit=crop"
                alt="Combos Deal"
                className="absolute inset-0 w-full h-full object-cover opacity-60"
              />
              <div className="relative z-10 p-6 sm:p-8 space-y-2 max-w-sm">
                <span className="px-2 py-0.5 bg-[#ffd100] text-black text-[10px] font-extrabold uppercase rounded">
                  COMBO SPECIAL
                </span>
                <h3 className="text-xl sm:text-2xl font-extrabold uppercase leading-tight">
                  ANY 3 PRINTED TEES @ ₹999
                </h3>
                <p className="text-xs text-gray-200">
                  Mix and match your favorite streetwear graphics. Cash on delivery available.
                </p>
                <div className="pt-2">
                  <Link
                    href="/collections/best-sellers"
                    className="inline-block px-5 py-2.5 bg-[#018849] hover:bg-[#016f3c] text-white text-xs font-bold uppercase rounded shadow"
                  >
                    Shop Combo →
                  </Link>
                </div>
              </div>
            </div>

            {/* Promo Card 2 */}
            <div className="relative rounded-lg overflow-hidden bg-black text-white aspect-[16/8] sm:aspect-[16/7] flex items-center">
              <img
                src="https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?q=80&w=1000&auto=format&fit=crop"
                alt="Winter Hoodies"
                className="absolute inset-0 w-full h-full object-cover opacity-60"
              />
              <div className="relative z-10 p-6 sm:p-8 space-y-2 max-w-sm">
                <span className="px-2 py-0.5 bg-[#ffd100] text-black text-[10px] font-extrabold uppercase rounded">
                  HEAVYWEIGHT DROPS
                </span>
                <h3 className="text-xl sm:text-2xl font-extrabold uppercase leading-tight">
                  OVERSIZED HOODIES & SWEATS
                </h3>
                <p className="text-xs text-gray-200">
                  450+ GSM French terry fleece engineered for winter street styling.
                </p>
                <div className="pt-2">
                  <Link
                    href="/collections/men?category=Hoodies"
                    className="inline-block px-5 py-2.5 bg-white text-black text-xs font-bold uppercase rounded hover:bg-gray-100 shadow"
                  >
                    View Hoodies →
                  </Link>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 7. BEST SELLERS GRID */}
      <section className="py-10 sm:py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="flex items-center justify-between pb-6 border-b border-gray-200 mb-6">
            <div>
              <span className="text-[10px] sm:text-[11px] font-bold text-[#018849] uppercase tracking-wider">
                All-Time Favorites
              </span>
              <h2 className="text-lg sm:text-2xl font-extrabold uppercase tracking-tight text-[#000000]">
                Best Sellers
              </h2>
            </div>
            <Link
              href="/collections/best-sellers"
              className="text-xs font-bold text-[#018849] hover:underline flex items-center"
            >
              <span>See All</span>
              <ChevronRight className="w-4 h-4 ml-0.5" />
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5 sm:gap-5">
            {bestSellers.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onQuickView={(p) => setSelectedQuickViewProduct(p)}
              />
            ))}
          </div>

        </div>
      </section>

      {/* 8. CUSTOMER REVIEWS (Kwabey Star Ratings Style) */}
      <section className="py-12 bg-[#f8f9fa] border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="text-center space-y-1">
            <div className="flex justify-center space-x-1 text-[#ffd100]">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-current" />
              ))}
            </div>
            <h2 className="text-xl sm:text-2xl font-extrabold uppercase tracking-tight text-[#000000]">
              Loved by Over 50,000+ Patrons
            </h2>
            <p className="text-xs text-gray-500">
              Verified buyers across New Delhi, Mumbai, Bengaluru, Hyderabad & Pune
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {CUSTOMER_TESTIMONIALS.map((t) => (
              <div key={t.id} className="p-5 bg-white border border-gray-200 rounded-sm shadow-sm space-y-3">
                <div className="flex items-center space-x-1 text-[#ffd100]">
                  {[...Array(t.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>
                <h4 className="font-bold text-sm text-[#000000]">&quot;{t.title}&quot;</h4>
                <p className="text-xs text-gray-600 leading-relaxed">&quot;{t.quote}&quot;</p>
                <div className="pt-2 border-t border-gray-100 flex items-center justify-between text-[11px]">
                  <span className="font-bold text-gray-900">{t.author} ({t.city})</span>
                  <span className="text-[#018849] font-semibold flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    Verified COD Buyer
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Modals */}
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
