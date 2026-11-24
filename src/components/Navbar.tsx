'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Search,
  ShoppingCart,
  SlidersHorizontal,
  X,
  Gift,
  ChevronRight,
  Package,
  User,
  Heart
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { AnnouncementBar } from './AnnouncementBar';

export const Navbar: React.FC = () => {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const { cartCount, wishlist, setIsCartOpen, setIsSearchOpen, user } = useStore();
  const pathname = usePathname();

  useEffect(() => {
    setDrawerOpen(false);
  }, [pathname]);

  return (
    <>
      {/* Top Sunflower Yellow Marquee Bar */}
      <AnnouncementBar />

      {/* Kwabey Sticky Header */}
      <header className="sticky top-0 z-40 bg-white border-b border-gray-200 px-3 py-2.5 shadow-sm select-none">
        <div className="flex items-center justify-between">
          
          {/* Left: Sliders / Filter Menu Glyph (Kwabey signature) */}
          <button
            onClick={() => setDrawerOpen(true)}
            aria-label="Open Navigation Menu"
            className="p-1 text-[#000000] hover:opacity-75 transition-opacity"
          >
            <SlidersHorizontal className="w-5 h-5" />
          </button>

          {/* Center: Brand Wordmark (Stylized like K W ^ B E Y) */}
          <Link href="/" className="inline-block">
            <span className="font-extrabold text-xl sm:text-2xl tracking-[0.25em] text-[#000000] uppercase font-sans">
              K R O M A
            </span>
          </Link>

          {/* Right: Gift Deals, Search, Cart Bag */}
          <div className="flex items-center space-x-3.5">
            {/* Deals / Gift Icon */}
            <Link
              href="/collections/best-sellers"
              title="Black Friday Offers"
              className="p-1 text-[#000000] hover:text-[#018849] transition-colors"
            >
              <Gift className="w-5 h-5" />
            </Link>

            {/* Search Magnifying Glass */}
            <button
              onClick={() => setIsSearchOpen(true)}
              aria-label="Search"
              className="p-1 text-[#000000] hover:text-[#018849] transition-colors"
            >
              <Search className="w-5 h-5" />
            </button>

            {/* Shopping Cart Bag with Circular Badge */}
            <button
              onClick={() => setIsCartOpen(true)}
              aria-label="Shopping Cart"
              className="relative p-1 text-[#000000]"
            >
              <ShoppingCart className="w-5 h-5" />
              <span className="absolute -top-1.5 -right-2 min-w-[17px] h-[17px] bg-[#2e2e2e] text-white text-[10px] font-bold rounded-full flex items-center justify-center px-0.5">
                {cartCount}
              </span>
            </button>
          </div>

        </div>
      </header>

      {/* Kwabey Left Slide-Out Navigation Drawer (Exact step_17.png structure) */}
      {drawerOpen && (
        <div className="fixed inset-0 z-50 flex">
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-black/60 transition-opacity"
            onClick={() => setDrawerOpen(false)}
          />

          {/* Drawer Panel */}
          <div className="relative w-[300px] max-w-[80vw] bg-white h-full shadow-2xl flex flex-col z-10 animate-in slide-in-from-left duration-200">
            
            {/* Drawer Top Graphic Banner with Speech Bubble */}
            <div className="bg-[#ffd100] px-5 py-4 border-b border-[#e6bc00] flex items-center justify-between">
              <div className="bg-white text-black font-extrabold text-xs px-3 py-1 rounded shadow-sm border border-black uppercase tracking-wider flex items-center space-x-1.5">
                <span>FREE SHIPPING</span>
                <span className="w-2 h-2 rounded-full bg-black inline-block" />
              </div>
              <button
                onClick={() => setDrawerOpen(false)}
                className="p-1 hover:bg-black/10 rounded-full"
              >
                <X className="w-5 h-5 text-black" />
              </button>
            </div>

            {/* Navigation Links list */}
            <div className="flex-1 overflow-y-auto text-xs font-semibold text-[#2e2e2e]">
              
              {/* Account Links */}
              <Link
                href={user ? "/account" : "/account/login"}
                className="flex items-center justify-between px-5 py-3 hover:bg-gray-50 border-b border-gray-100"
              >
                <span>{user ? `My Account (${user.fullName})` : 'My Accounts / Login'}</span>
              </Link>

              <Link
                href="/account"
                className="flex items-center justify-between px-5 py-3 hover:bg-gray-50 border-b border-gray-100"
              >
                <span>My Orders</span>
              </Link>

              <Link
                href="/track-order"
                className="flex items-center justify-between px-5 py-3 hover:bg-gray-50 border-b border-gray-100 text-[#018849] font-bold"
              >
                <span>Track Your COD Order</span>
              </Link>

              {/* Shop By Category Header */}
              <div className="px-5 py-2.5 bg-gray-100 text-[11px] font-bold text-gray-500 uppercase tracking-wider">
                Shop By Category
              </div>

              <Link
                href="/collections/men"
                className="flex items-center justify-between px-5 py-3 hover:bg-gray-50 border-b border-gray-100"
              >
                <span>All T Shirts</span>
              </Link>

              <Link
                href="/collections/men?category=Oversized+T-Shirts"
                className="flex items-center justify-between px-5 py-3 hover:bg-gray-50 border-b border-gray-100"
              >
                <span>Oversized T-Shirts</span>
                <span className="text-[9px] bg-[#ffd100] text-black font-extrabold px-1.5 py-0.5 rounded">HOT</span>
              </Link>

              <Link
                href="/collections/men?category=Cargo+%26+Pants"
                className="flex items-center justify-between px-5 py-3 hover:bg-gray-50 border-b border-gray-100"
              >
                <span>Cargo Joggers & Pants</span>
              </Link>

              <Link
                href="/collections/men?category=Hoodies"
                className="flex items-center justify-between px-5 py-3 hover:bg-gray-50 border-b border-gray-100"
              >
                <span>Hoodies & Sweatshirts</span>
              </Link>

              <Link
                href="/collections/men?category=Outerwear"
                className="flex items-center justify-between px-5 py-3 hover:bg-gray-50 border-b border-gray-100"
              >
                <span>Jackets</span>
              </Link>

              <Link
                href="/collections/women"
                className="flex items-center justify-between px-5 py-3 hover:bg-gray-50 border-b border-gray-100"
              >
                <span>Women&apos;s Collection</span>
              </Link>

              {/* Shop By Store Header */}
              <div className="px-5 py-2.5 bg-gray-100 text-[11px] font-bold text-gray-500 uppercase tracking-wider">
                Shop By Store
              </div>

              <Link
                href="/collections/best-sellers"
                className="flex items-center justify-between px-5 py-3 hover:bg-gray-50 border-b border-gray-100"
              >
                <span>Combos (3 @ ₹999)</span>
                <span className="text-[9px] bg-[#018849] text-white font-extrabold px-1.5 py-0.5 rounded">SAVE</span>
              </Link>

              <Link
                href="/collections/new-arrivals"
                className="flex items-center justify-between px-5 py-3 hover:bg-gray-50 border-b border-gray-100"
              >
                <span>New Releases</span>
              </Link>

              <Link
                href="/about"
                className="flex items-center justify-between px-5 py-3 hover:bg-gray-50 border-b border-gray-100"
              >
                <span>About KROMA</span>
              </Link>
            </div>

            {/* Bottom Support Contact */}
            <div className="p-4 bg-gray-50 border-t border-gray-200 text-[11px] text-gray-600 space-y-1">
              <p><strong>100% Cash On Delivery Available</strong></p>
              <p>WhatsApp: +91 98765 43210</p>
            </div>

          </div>
        </div>
      )}
    </>
  );
};
