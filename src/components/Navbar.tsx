'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Menu,
  Search,
  ShoppingCart,
  Heart,
  Tag,
  X,
  ChevronRight,
  Package,
  User,
  ShieldCheck,
  RotateCcw,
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

      {/* Main Compact Sticky Header */}
      <header className="sticky top-[27px] sm:top-[30px] z-40 bg-white border-b border-gray-200 select-none shadow-xs">
        <div className="w-full max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-14 sm:h-16">
            
            {/* Left: Menu Hamburger Icon */}
            <div className="flex items-center space-x-3">
              <button
                onClick={() => setDrawerOpen(true)}
                aria-label="Open Category Navigation Drawer"
                className="p-1.5 text-black hover:bg-gray-100 rounded-sm transition-colors flex items-center space-x-2"
              >
                <Menu className="w-6 h-6 stroke-[2]" />
                <span className="hidden md:inline-block text-xs font-bold uppercase tracking-wider text-black">
                  Menu
                </span>
              </button>

              {/* Desktop quick links */}
              <nav className="hidden lg:flex items-center space-x-5 pl-4 text-xs font-bold uppercase tracking-wider text-gray-700">
                <Link href="/collections/men" className="hover:text-black transition-colors">
                  Men
                </Link>
                <Link href="/collections/women" className="hover:text-black transition-colors">
                  Women
                </Link>
                <Link href="/collections/new-arrivals" className="hover:text-black transition-colors">
                  New Arrivals
                </Link>
                <Link href="/collections/best-sellers" className="hover:text-black transition-colors text-[#E02020]">
                  Offers
                </Link>
              </nav>
            </div>

            {/* Center: KROMA Wordmark Logo */}
            <div className="flex-1 flex justify-center text-center">
              <Link href="/" className="inline-block py-1">
                <span className="font-black text-2xl sm:text-3xl tracking-[0.25em] text-black uppercase font-sans">
                  KROMA
                </span>
              </Link>
            </div>

            {/* Right: Offers, Search, Wishlist, Shopping Bag */}
            <div className="flex items-center space-x-2 sm:space-x-3.5">
              
              {/* Offers / Deals Icon */}
              <Link
                href="/collections/best-sellers"
                title="Active Promotions & Combos"
                className="p-1.5 text-black hover:text-[#018849] transition-colors relative"
              >
                <Tag className="w-5 h-5 stroke-[2]" />
              </Link>

              {/* Search Magnifying Glass */}
              <button
                onClick={() => setIsSearchOpen(true)}
                aria-label="Search Catalog"
                className="p-1.5 text-black hover:text-[#018849] transition-colors"
              >
                <Search className="w-5 h-5 stroke-[2]" />
              </button>

              {/* Wishlist Heart with Live Badge */}
              <button
                onClick={() => setIsWishlistOpen(true)}
                aria-label="Saved Wishlist"
                className="relative p-1.5 text-black hover:text-red-500 transition-colors"
              >
                <Heart className={`w-5 h-5 stroke-[2] ${wishlist.length > 0 ? 'fill-black' : ''}`} />
                {wishlist.length > 0 && (
                  <span className="absolute -top-1 -right-1 min-w-[17px] h-[17px] bg-[#E02020] text-white text-[9px] font-black rounded-full flex items-center justify-center px-0.5">
                    {wishlist.length}
                  </span>
                )}
              </button>

              {/* Shopping Bag with Live Counter */}
              <button
                onClick={() => setIsCartOpen(true)}
                aria-label="Shopping Bag"
                className="relative p-1.5 text-black hover:opacity-80 transition-opacity"
              >
                <ShoppingCart className="w-5 h-5 stroke-[2]" />
                <span className="absolute -top-1 -right-1.5 min-w-[18px] h-[18px] bg-black text-white text-[10px] font-black rounded-full flex items-center justify-center px-0.5">
                  {cartCount}
                </span>
              </button>

              {/* Account icon on desktop */}
              <Link
                href={user ? (user.role === 'admin' ? '/admin' : '/account') : '/account/login'}
                className="hidden sm:inline-flex p-1.5 text-black hover:text-[#018849] transition-colors"
                title={user ? `Signed in as ${user.fullName}` : 'Sign In'}
              >
                <User className="w-5 h-5 stroke-[2]" />
              </Link>

            </div>

          </div>
        </div>
      </header>

      {/* Sliding Shopping Category Drawer */}
      {drawerOpen && (
        <div className="fixed inset-0 z-50 flex">
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-black/60 transition-opacity animate-in fade-in duration-200"
            onClick={() => setDrawerOpen(false)}
          />

          {/* Drawer Panel */}
          <div className="relative w-[340px] max-w-[85vw] bg-white h-full shadow-2xl flex flex-col z-10 animate-in slide-in-from-left duration-200 text-black">
            
            {/* Drawer Top Header */}
            <div className="p-4 border-b border-gray-200 flex items-center justify-between bg-[#F8F9FA]">
              <div>
                <span className="text-[10px] font-extrabold uppercase tracking-widest text-gray-500">
                  Fashion Directory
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
            <div className="bg-[#FFD900] px-4 py-2 border-b border-[#E6C400] text-black text-[11px] font-extrabold flex items-center justify-between">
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
                  className="flex items-center justify-between px-5 py-3 hover:bg-[#F8F9FA] transition-colors group"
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
                    <ChevronRight className="w-4 h-4 text-gray-400 group-hover:text-black group-hover:translate-x-0.5 transition-all" />
                  </div>
                </Link>
              ))}
            </div>

            {/* Bottom Actions: Account, Orders, Support */}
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

              <div className="pt-2 text-[10px] text-gray-500 flex items-center justify-between border-t border-gray-200">
                <span>Free 14-day doorstep exchange</span>
                <span>BlueDart Express</span>
              </div>
            </div>

          </div>
        </div>
      )}
    </>
  );
};
