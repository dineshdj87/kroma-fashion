'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  SlidersHorizontal,
  Search,
  ShoppingCart,
  Heart,
  Gift,
  X,
  ChevronRight,
  Package,
  User,
  Sparkles
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { AnnouncementBar } from './AnnouncementBar';

export const Navbar: React.FC = () => {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const {
    cartCount,
    wishlist,
    setIsCartOpen,
    setIsSearchOpen,
    setIsWishlistOpen,
    user
  } = useStore();
  const pathname = usePathname();

  useEffect(() => {
    setDrawerOpen(false);
  }, [pathname]);

  const categories = [
    { name: 'Men', href: '/collections/men', badge: 'Popular' },
    { name: 'Women', href: '/collections/women', badge: 'Trending' },
    { name: 'New Arrivals', href: '/collections/new-arrivals', badge: 'Fresh Drop' },
    { name: 'Best Sellers', href: '/collections/best-sellers', badge: 'Top Rated' },
    { name: 'Oversized T-Shirts', href: '/collections/men', badge: '280 GSM' },
    { name: 'Graphic T-Shirts', href: '/collections/men', badge: 'Limited' },
    { name: 'Boxy Full Sleeves', href: '/collections/men', badge: 'New' },
    { name: 'Casual Shirts', href: '/collections/men', badge: null },
    { name: 'Hoodies & Sweatshirts', href: '/collections/men', badge: '380 GSM' },
    { name: 'Joggers & Cargos', href: '/collections/men', badge: null },
    { name: 'Tops & Baby Tees', href: '/collections/women', badge: null },
    { name: 'Casual Dresses', href: '/collections/women', badge: null },
    { name: 'Special Offers', href: '/collections/best-sellers', badge: 'Up to 60% OFF' },
  ];

  return (
    <>
      {/* Top Sunflower Yellow Continuous Marquee Bar */}
      <AnnouncementBar />

      {/* Kwabey Sticky Header */}
      <header className="sticky top-0 z-40 bg-white border-b border-gray-200 px-3 py-2.5 shadow-2xs select-none">
        <div className="flex items-center justify-between">
          
          {/* Left: Sliders / Filter Menu Glyph (Kwabey signature) */}
          <button
            onClick={() => setDrawerOpen(true)}
            aria-label="Open Navigation Menu"
            className="p-1 text-black hover:opacity-70 transition-opacity"
          >
            <SlidersHorizontal className="w-5 h-5 stroke-[2]" />
          </button>

          {/* Center: Brand Wordmark (Stylized K R O M A) */}
          <Link href="/" className="inline-block">
            <span className="font-black text-xl sm:text-2xl tracking-[0.25em] text-black uppercase font-sans">
              K R O M A
            </span>
          </Link>

          {/* Right: Gift Deals, Search, Wishlist, Cart Bag */}
          <div className="flex items-center space-x-3">
            {/* Deals / Gift Icon */}
            <Link
              href="/collections/best-sellers"
              title="Offers & Combos"
              className="p-1 text-black hover:text-[#018849] transition-colors"
            >
              <Gift className="w-5 h-5 stroke-[2]" />
            </Link>

            {/* Search Magnifying Glass */}
            <button
              onClick={() => setIsSearchOpen(true)}
              aria-label="Search"
              className="p-1 text-black hover:text-[#018849] transition-colors"
            >
              <Search className="w-5 h-5 stroke-[2]" />
            </button>

            {/* Wishlist Heart */}
            <button
              onClick={() => setIsWishlistOpen(true)}
              aria-label="Wishlist"
              className="relative p-1 text-black hover:text-red-500 transition-colors"
            >
              <Heart className={`w-5 h-5 stroke-[2] ${wishlist.length > 0 ? 'fill-black' : ''}`} />
              {wishlist.length > 0 && (
                <span className="absolute -top-1 -right-1 min-w-[15px] h-[15px] bg-[#E02020] text-white text-[8px] font-black rounded-full flex items-center justify-center px-0.5">
                  {wishlist.length}
                </span>
              )}
            </button>

            {/* Shopping Cart Bag with Circular Badge */}
            <button
              onClick={() => setIsCartOpen(true)}
              aria-label="Shopping Cart"
              className="relative p-1 text-black"
            >
              <ShoppingCart className="w-5 h-5 stroke-[2]" />
              <span className="absolute -top-1 -right-1.5 min-w-[16px] h-[16px] bg-black text-white text-[9px] font-black rounded-full flex items-center justify-center px-0.5">
                {cartCount}
              </span>
            </button>
          </div>

        </div>
      </header>

      {/* Kwabey Left Slide-Out Navigation Drawer */}
      {drawerOpen && (
        <div className="fixed inset-0 z-50 flex">
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-black/60 transition-opacity animate-in fade-in duration-200"
            onClick={() => setDrawerOpen(false)}
          />

          {/* Drawer Panel */}
          <div className="relative w-[300px] max-w-[80vw] bg-white h-full shadow-2xl flex flex-col z-10 animate-in slide-in-from-left duration-200 text-black">
            
            {/* Drawer Top Header */}
            <div className="p-4 border-b border-gray-200 flex items-center justify-between bg-[#F8F9FA]">
              <div>
                <span className="text-[10px] font-extrabold uppercase tracking-widest text-gray-500">
                  Shop Directory
                </span>
                <h3 className="font-black text-lg tracking-widest uppercase text-black">
                  K R O M A
                </h3>
              </div>
              <button
                onClick={() => setDrawerOpen(false)}
                className="p-1.5 text-gray-500 hover:text-black transition-colors rounded-full hover:bg-gray-200"
                aria-label="Close navigation drawer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Cash on Delivery Notice */}
            <div className="bg-[#FFD100] px-4 py-2 border-b border-[#E6BC00] text-black text-[11px] font-black flex items-center justify-between">
              <span>⚡ 100% Cash On Delivery Pan-India</span>
              <span className="bg-black text-white px-1.5 py-0.5 text-[9px] rounded-xs uppercase">COD</span>
            </div>

            {/* Category Links List */}
            <div className="flex-1 overflow-y-auto divide-y divide-gray-100">
              {categories.map((cat) => (
                <Link
                  key={cat.name}
                  href={cat.href}
                  onClick={() => setDrawerOpen(false)}
                  className="flex items-center justify-between px-4 py-3 hover:bg-[#F8F9FA] transition-colors group"
                >
                  <span className="text-xs font-bold uppercase tracking-wide text-black group-hover:text-[#018849] transition-colors">
                    {cat.name}
                  </span>
                  <div className="flex items-center space-x-2">
                    {cat.badge && (
                      <span className="text-[9px] font-extrabold px-1.5 py-0.5 uppercase bg-gray-100 text-gray-800 rounded-xs">
                        {cat.badge}
                      </span>
                    )}
                    <ChevronRight className="w-4 h-4 text-gray-400 group-hover:text-black transition-all" />
                  </div>
                </Link>
              ))}
            </div>

            {/* Bottom Actions */}
            <div className="p-4 border-t border-gray-200 bg-[#F8F9FA] space-y-2">
              <Link
                href="/track-order"
                onClick={() => setDrawerOpen(false)}
                className="flex items-center space-x-2 text-xs font-bold text-black hover:text-[#018849] py-1"
              >
                <Package className="w-4 h-4 text-gray-600" />
                <span>Track Your COD Order</span>
              </Link>

              <Link
                href={user ? '/account' : '/account/login'}
                onClick={() => setDrawerOpen(false)}
                className="flex items-center space-x-2 text-xs font-bold text-black hover:text-[#018849] py-1"
              >
                <User className="w-4 h-4 text-gray-600" />
                <span>{user ? `My Account (${user.fullName})` : 'Customer Sign In'}</span>
              </Link>

              {user?.role === 'admin' && (
                <Link
                  href="/admin"
                  onClick={() => setDrawerOpen(false)}
                  className="flex items-center space-x-2 text-xs font-extrabold text-[#018849] hover:underline py-1"
                >
                  <Sparkles className="w-4 h-4 text-[#018849]" />
                  <span>Admin Dashboard</span>
                </Link>
              )}
            </div>

          </div>
        </div>
      )}
    </>
  );
};
