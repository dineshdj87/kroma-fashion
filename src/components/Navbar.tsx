'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Search,
  ShoppingBag,
  Heart,
  User,
  Menu,
  X,
  Gift,
  ChevronRight,
  Package,
  Truck,
  ShieldCheck,
  Percent
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { AnnouncementBar } from './AnnouncementBar';

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const { cartCount, wishlist, setIsCartOpen, setIsSearchOpen, user } = useStore();
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setDrawerOpen(false);
  }, [pathname]);

  const navCategories = [
    { label: 'MEN', href: '/collections/men' },
    { label: 'WOMEN', href: '/collections/women' },
    { label: 'OVERSIZED TEES', href: '/collections/men?category=Oversized+T-Shirts' },
    { label: 'COMBOS', href: '/collections/best-sellers', badge: '3 FOR 999' },
    { label: 'HOODIES', href: '/collections/men?category=Hoodies' },
    { label: 'CARGOS', href: '/collections/men?category=Cargo+%26+Pants' },
    { label: 'TRACK ORDER', href: '/track-order' },
  ];

  return (
    <>
      {/* Top Sunflower Yellow Announcement Ticker */}
      <AnnouncementBar />

      {/* Main Sticky Header */}
      <header
        className={`sticky top-0 z-40 bg-white transition-all duration-200 border-b ${
          isScrolled ? 'border-gray-200 shadow-md py-2.5' : 'border-gray-200 py-3 sm:py-3.5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            
            {/* Left: Mobile Menu Hamburger Button */}
            <div className="flex items-center space-x-2">
              <button
                onClick={() => setDrawerOpen(true)}
                aria-label="Open Navigation Menu"
                className="p-1.5 text-[#2e2e2e] hover:text-black transition-colors rounded-md"
              >
                <Menu className="w-6 h-6" />
              </button>

              {/* Desktop Quick Nav Menu Button */}
              <span className="hidden md:inline-block text-[11px] font-bold uppercase tracking-wider text-gray-500">
                Menu
              </span>
            </div>

            {/* Center: Brand Logo Wordmark */}
            <div className="flex-1 text-center sm:text-left sm:flex-none sm:pl-4">
              <Link href="/" className="inline-block group">
                <span className="font-extrabold text-2xl sm:text-3xl tracking-[0.2em] text-[#000000] uppercase font-sans">
                  K R O M A
                </span>
              </Link>
            </div>

            {/* Desktop Center: Horizontal Category Links */}
            <nav className="hidden lg:flex items-center space-x-6 text-[12px] font-bold uppercase tracking-wider text-[#2e2e2e]">
              {navCategories.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className={`relative py-1 hover:text-[#018849] transition-colors ${
                    pathname === item.href ? 'text-[#018849]' : ''
                  }`}
                >
                  <span>{item.label}</span>
                  {item.badge && (
                    <span className="ml-1.5 px-1.5 py-0.2 bg-[#ffd100] text-black text-[9px] font-extrabold rounded">
                      {item.badge}
                    </span>
                  )}
                </Link>
              ))}
            </nav>

            {/* Right: Icons Bar (Gift/Offers, Search, Wishlist, Account, Cart) */}
            <div className="flex items-center space-x-3 sm:space-x-4">
              
              {/* Offers / Deals Icon */}
              <Link
                href="/collections/best-sellers"
                title="Exciting Offers & Combos"
                className="hidden sm:flex items-center text-[#2e2e2e] hover:text-[#018849] transition-colors p-1"
              >
                <Gift className="w-5 h-5" />
              </Link>

              {/* Search Icon */}
              <button
                onClick={() => setIsSearchOpen(true)}
                aria-label="Search"
                className="p-1 text-[#2e2e2e] hover:text-[#018849] transition-colors"
              >
                <Search className="w-5 h-5" />
              </button>

              {/* Wishlist Icon */}
              <Link
                href="/wishlist"
                aria-label="Wishlist"
                className="relative p-1 text-[#2e2e2e] hover:text-[#018849] transition-colors hidden sm:block"
              >
                <Heart className="w-5 h-5" />
                {wishlist.length > 0 && (
                  <span className="absolute -top-1 -right-1 w-4 h-4 bg-[#018849] text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                    {wishlist.length}
                  </span>
                )}
              </Link>

              {/* Account / User Icon */}
              <Link
                href={user ? "/account" : "/account/login"}
                aria-label="Account"
                className="p-1 text-[#2e2e2e] hover:text-[#018849] transition-colors hidden sm:block"
              >
                <User className="w-5 h-5" />
              </Link>

              {/* Shopping Bag Cart Icon with Kwabey circular badge */}
              <button
                onClick={() => setIsCartOpen(true)}
                aria-label="Shopping Cart"
                className="relative p-1 text-[#2e2e2e] hover:text-black transition-colors"
              >
                <ShoppingBag className="w-6 h-6 text-[#2e2e2e]" />
                <span className="absolute -top-1 -right-1.5 min-w-[18px] h-[18px] bg-[#2e2e2e] text-white text-[10px] font-bold rounded-full flex items-center justify-center px-1">
                  {cartCount}
                </span>
              </button>

            </div>

          </div>
        </div>
      </header>

      {/* Kwabey-Style Left Navigation Drawer */}
      {drawerOpen && (
        <div className="fixed inset-0 z-50 flex">
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-black/60 transition-opacity"
            onClick={() => setDrawerOpen(false)}
          />

          {/* Drawer Content */}
          <div className="relative w-full max-w-xs bg-white h-full shadow-2xl flex flex-col z-10 animate-in slide-in-from-left duration-200">
            
            {/* Drawer Top Header Banner */}
            <div className="bg-[#ffd100] px-5 py-3 flex items-center justify-between text-black">
              <span className="text-xs font-bold uppercase tracking-wider flex items-center gap-1.5">
                <Truck className="w-4 h-4" />
                <span>100% Cash On Delivery Available</span>
              </span>
              <button
                onClick={() => setDrawerOpen(false)}
                className="p-1 hover:bg-black/10 rounded-full"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* User Greeting Block */}
            <div className="p-4 bg-gray-50 border-b border-gray-200 flex items-center justify-between">
              <div>
                <span className="text-[11px] text-gray-500 uppercase font-semibold block">
                  Welcome to KROMA
                </span>
                <span className="text-sm font-bold text-gray-900">
                  {user ? user.fullName : 'Guest Visitor'}
                </span>
              </div>
              <Link
                href={user ? "/account" : "/account/login"}
                className="text-xs font-bold text-[#018849] hover:underline"
              >
                {user ? 'My Profile →' : 'Login / Register →'}
              </Link>
            </div>

            {/* Navigation Category Links */}
            <div className="flex-1 overflow-y-auto divide-y divide-gray-100 text-sm">
              <Link
                href="/collections/men"
                className="flex items-center justify-between px-5 py-3.5 hover:bg-gray-50 font-bold text-gray-900"
              >
                <span>MEN&apos;S FASHION</span>
                <ChevronRight className="w-4 h-4 text-gray-400" />
              </Link>

              <Link
                href="/collections/women"
                className="flex items-center justify-between px-5 py-3.5 hover:bg-gray-50 font-bold text-gray-900"
              >
                <span>WOMEN&apos;S FASHION</span>
                <ChevronRight className="w-4 h-4 text-gray-400" />
              </Link>

              <Link
                href="/collections/men?category=Oversized+T-Shirts"
                className="flex items-center justify-between px-5 py-3.5 hover:bg-gray-50 font-semibold text-gray-800"
              >
                <span>OVERSIZED T-SHIRTS</span>
                <span className="text-[10px] bg-[#ffd100] text-black font-extrabold px-2 py-0.5 rounded">HOT</span>
              </Link>

              <Link
                href="/collections/best-sellers"
                className="flex items-center justify-between px-5 py-3.5 hover:bg-gray-50 font-semibold text-gray-800"
              >
                <span>COMBOS & DEALS</span>
                <span className="text-[10px] bg-[#018849] text-white font-extrabold px-2 py-0.5 rounded">3 @ ₹999</span>
              </Link>

              <Link
                href="/collections/men?category=Hoodies"
                className="flex items-center justify-between px-5 py-3.5 hover:bg-gray-50 font-semibold text-gray-800"
              >
                <span>HOODIES & SWEATSHIRTS</span>
                <ChevronRight className="w-4 h-4 text-gray-400" />
              </Link>

              <Link
                href="/collections/men?category=Cargo+%26+Pants"
                className="flex items-center justify-between px-5 py-3.5 hover:bg-gray-50 font-semibold text-gray-800"
              >
                <span>CARGOS & PANTS</span>
                <ChevronRight className="w-4 h-4 text-gray-400" />
              </Link>

              <Link
                href="/collections/new-arrivals"
                className="flex items-center justify-between px-5 py-3.5 hover:bg-gray-50 font-semibold text-gray-800"
              >
                <span>NEW ARRIVALS</span>
                <ChevronRight className="w-4 h-4 text-gray-400" />
              </Link>

              <Link
                href="/track-order"
                className="flex items-center justify-between px-5 py-3.5 hover:bg-gray-50 font-semibold text-gray-800"
              >
                <div className="flex items-center space-x-2">
                  <Package className="w-4 h-4 text-[#018849]" />
                  <span>TRACK ORDER</span>
                </div>
                <ChevronRight className="w-4 h-4 text-gray-400" />
              </Link>
            </div>

            {/* Bottom Support Strip */}
            <div className="p-4 bg-gray-50 border-t border-gray-200 text-xs text-gray-600 space-y-2">
              <div className="flex items-center space-x-2 text-gray-800 font-semibold">
                <ShieldCheck className="w-4 h-4 text-[#018849]" />
                <span>100% Genuine Fabrics • COD Available</span>
              </div>
              <div className="flex justify-between pt-2 border-t border-gray-200 text-[11px]">
                <Link href="/about" className="hover:underline">About Us</Link>
                <Link href="/contact" className="hover:underline">Customer Support</Link>
                <Link href="/faq" className="hover:underline">FAQs</Link>
              </div>
            </div>

          </div>
        </div>
      )}
    </>
  );
};
