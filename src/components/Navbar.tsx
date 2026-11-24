'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Search, ShoppingBag, Heart, User, Menu, X, ArrowRight, ShieldCheck } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { BRAND_NAME, COLLECTIONS } from '../data/products';
import { AnnouncementBar } from './AnnouncementBar';

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [collectionsHover, setCollectionsHover] = useState(false);
  const { cartCount, wishlist, setIsCartOpen, setIsSearchOpen, user } = useStore();
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on page transition
  useEffect(() => {
    setMobileMenuOpen(false);
    setCollectionsHover(false);
  }, [pathname]);

  return (
    <>
      {/* Top Announcement Bar */}
      <AnnouncementBar />

      {/* Main Luxury Header */}
      <header
        className={`sticky top-0 z-40 transition-all duration-500 ${
          isScrolled
            ? 'bg-obsidian-900/95 backdrop-blur-xl border-b border-white/10 shadow-2xl py-3.5'
            : 'bg-gradient-to-b from-obsidian-900/98 via-obsidian-900/70 to-transparent py-4 sm:py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          
          {/* Left: Navigation links */}
          <nav className="hidden lg:flex items-center space-x-7 text-[12px] uppercase tracking-widest font-medium">
            <Link
              href="/"
              className={`transition-colors relative group py-1 ${
                pathname === '/' ? 'text-white font-semibold' : 'text-luxury-offwhite/80 hover:text-white'
              }`}
            >
              Home
              <span className={`absolute bottom-0 left-0 h-[1px] bg-metallic transition-all duration-300 ${
                pathname === '/' ? 'w-full' : 'w-0 group-hover:w-full'
              }`} />
            </Link>

            <Link
              href="/collections/men"
              className={`transition-colors relative group py-1 ${
                pathname === '/collections/men' ? 'text-white font-semibold' : 'text-luxury-offwhite/80 hover:text-white'
              }`}
            >
              Men
              <span className={`absolute bottom-0 left-0 h-[1px] bg-metallic transition-all duration-300 ${
                pathname === '/collections/men' ? 'w-full' : 'w-0 group-hover:w-full'
              }`} />
            </Link>

            <Link
              href="/collections/women"
              className={`transition-colors relative group py-1 ${
                pathname === '/collections/women' ? 'text-white font-semibold' : 'text-luxury-offwhite/80 hover:text-white'
              }`}
            >
              Women
              <span className={`absolute bottom-0 left-0 h-[1px] bg-metallic transition-all duration-300 ${
                pathname === '/collections/women' ? 'w-full' : 'w-0 group-hover:w-full'
              }`} />
            </Link>

            <Link
              href="/collections/new-arrivals"
              className={`transition-colors relative group py-1 ${
                pathname === '/collections/new-arrivals' ? 'text-white font-semibold' : 'text-luxury-offwhite/80 hover:text-white'
              }`}
            >
              New Arrivals
              <span className={`absolute bottom-0 left-0 h-[1px] bg-metallic transition-all duration-300 ${
                pathname === '/collections/new-arrivals' ? 'w-full' : 'w-0 group-hover:w-full'
              }`} />
            </Link>

            <Link
              href="/collections/best-sellers"
              className={`transition-colors relative group py-1 ${
                pathname === '/collections/best-sellers' ? 'text-white font-semibold' : 'text-luxury-offwhite/80 hover:text-white'
              }`}
            >
              Best Sellers
              <span className={`absolute bottom-0 left-0 h-[1px] bg-metallic transition-all duration-300 ${
                pathname === '/collections/best-sellers' ? 'w-full' : 'w-0 group-hover:w-full'
              }`} />
            </Link>

            <Link
              href="/track-order"
              className={`transition-colors relative group py-1 ${
                pathname === '/track-order' ? 'text-white font-semibold' : 'text-luxury-offwhite/80 hover:text-white'
              }`}
            >
              Track Order
              <span className={`absolute bottom-0 left-0 h-[1px] bg-metallic transition-all duration-300 ${
                pathname === '/track-order' ? 'w-full' : 'w-0 group-hover:w-full'
              }`} />
            </Link>

            <Link
              href="/about"
              className={`transition-colors relative group py-1 ${
                pathname === '/about' ? 'text-white font-semibold' : 'text-luxury-offwhite/80 hover:text-white'
              }`}
            >
              About
              <span className={`absolute bottom-0 left-0 h-[1px] bg-metallic transition-all duration-300 ${
                pathname === '/about' ? 'w-full' : 'w-0 group-hover:w-full'
              }`} />
            </Link>
          </nav>

          {/* Center: Luxury Logo Wordmark */}
          <Link
            href="/"
            className="group flex flex-col items-center justify-center focus:outline-none"
          >
            <span className="font-display font-extrabold text-2xl md:text-3xl tracking-[0.28em] text-white group-hover:text-chrome transition-all duration-300">
              {BRAND_NAME}
            </span>
            <span className="text-[8px] font-mono tracking-widest-2xl text-metallic-dark uppercase -mt-0.5 group-hover:text-metallic transition-colors">
              NEW DELHI • MILAN
            </span>
          </Link>

          {/* Right: Actions (Search, Account, Wishlist, Bag, Mobile Toggle) */}
          <div className="flex items-center space-x-3.5 sm:space-x-5 text-luxury-offwhite/90">
            
            {/* Search */}
            <button
              onClick={() => setIsSearchOpen(true)}
              className="p-1.5 hover:text-white transition-colors hover:scale-105 duration-200"
              aria-label="Search Catalog"
              title="Search"
            >
              <Search className="w-4 h-4 sm:w-4.5 sm:h-4.5" />
            </button>

            {/* Account */}
            <Link
              href={user ? "/account" : "/account/login"}
              className="p-1.5 hover:text-white transition-colors hover:scale-105 duration-200 hidden sm:block"
              aria-label="Customer Account"
              title={user ? `Account (${user.fullName})` : "Sign In"}
            >
              <User className="w-4 h-4 sm:w-4.5 sm:h-4.5" />
            </Link>

            {/* Wishlist */}
            <Link
              href="/wishlist"
              className="p-1.5 hover:text-white transition-colors hover:scale-105 duration-200 relative hidden sm:block"
              aria-label="Saved Wishlist"
              title="Wishlist"
            >
              <Heart className="w-4 h-4 sm:w-4.5 sm:h-4.5" />
              {wishlist.length > 0 && (
                <span className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-metallic animate-ping" />
              )}
            </Link>

            {/* Shopping Bag */}
            <button
              onClick={() => setIsCartOpen(true)}
              className="p-1.5 hover:text-white transition-colors hover:scale-105 duration-200 relative flex items-center space-x-1"
              aria-label="Shopping Bag"
              title="Cart"
            >
              <ShoppingBag className="w-4 h-4 sm:w-4.5 sm:h-4.5" />
              <span className="text-[11px] font-mono text-metallic-light tracking-wider font-semibold">
                [{cartCount}]
              </span>
            </button>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-1.5 hover:text-white transition-colors"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden fixed inset-0 top-[90px] bg-obsidian-950/98 backdrop-blur-2xl z-50 flex flex-col justify-between p-6 sm:p-8 border-t border-white/10 animate-in fade-in duration-300 overflow-y-auto">
            <div className="space-y-6 pt-2">
              <p className="text-[10px] tracking-widest-xl text-metallic-dark font-mono uppercase">
                KROMA DIRECTORY
              </p>
              <nav className="flex flex-col space-y-4 text-base sm:text-lg font-display tracking-widest uppercase">
                <Link
                  href="/"
                  className="hover:text-metallic transition-colors py-1 border-b border-white/5"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Home
                </Link>
                <Link
                  href="/collections/men"
                  className="hover:text-metallic transition-colors py-1 border-b border-white/5"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Men's Collection
                </Link>
                <Link
                  href="/collections/women"
                  className="hover:text-metallic transition-colors py-1 border-b border-white/5"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Women's Collection
                </Link>
                <Link
                  href="/collections/new-arrivals"
                  className="hover:text-metallic transition-colors py-1 border-b border-white/5"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  New Arrivals
                </Link>
                <Link
                  href="/collections/best-sellers"
                  className="hover:text-metallic transition-colors py-1 border-b border-white/5"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Best Sellers
                </Link>
                <Link
                  href="/cart"
                  className="hover:text-metallic transition-colors py-1 border-b border-white/5 flex items-center justify-between"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <span>Shopping Cart</span>
                  <span className="font-mono text-xs text-metallic">({cartCount})</span>
                </Link>
                <Link
                  href="/wishlist"
                  className="hover:text-metallic transition-colors py-1 border-b border-white/5 flex items-center justify-between"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <span>Wishlist</span>
                  <span className="font-mono text-xs text-metallic">({wishlist.length})</span>
                </Link>
                <Link
                  href="/track-order"
                  className="hover:text-metallic transition-colors py-1 border-b border-white/5"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Track Order
                </Link>
                <Link
                  href={user ? "/account" : "/account/login"}
                  className="hover:text-metallic transition-colors py-1 border-b border-white/5"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {user ? `Account (${user.fullName})` : "Login / Register"}
                </Link>
                <Link
                  href="/about"
                  className="hover:text-metallic transition-colors py-1 border-b border-white/5"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Brand Story
                </Link>
                <Link
                  href="/contact"
                  className="hover:text-metallic transition-colors py-1 border-b border-white/5"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Contact Us
                </Link>
                {user?.role === 'admin' && (
                  <Link
                    href="/admin"
                    className="text-emerald-400 font-bold py-1 border-b border-white/5"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    Admin Dashboard →
                  </Link>
                )}
              </nav>
            </div>

            <div className="border-t border-white/10 pt-6 space-y-2 font-mono text-[11px] text-metallic-dark">
              <div className="flex items-center space-x-2 text-white font-semibold">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span>CASH ON DELIVERY ACCEPTED</span>
              </div>
              <p>ASSISTANCE: CONCIERGE@KROMA.IN</p>
              <p>PAN-INDIA EXPRESS LOGISTICS • 14-DAY RETURN PRIVILEGE</p>
            </div>
          </div>
        )}
      </header>
    </>
  );
};
