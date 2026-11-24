'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Search, ShoppingBag, Heart, User, Menu, X, ArrowRight, ShieldCheck } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { BRAND_NAME } from '../data/products';
import { AnnouncementBar } from './AnnouncementBar';

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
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
    setMobileMenuOpen(false);
  }, [pathname]);

  const navLinks = [
    { label: 'Home', href: '/' },
    { label: 'Men', href: '/collections/men' },
    { label: 'Women', href: '/collections/women' },
    { label: 'New In', href: '/collections/new-arrivals' },
    { label: 'Best Sellers', href: '/collections/best-sellers' },
    { label: 'Track Order', href: '/track-order' },
    { label: 'Our Story', href: '/about' },
  ];

  return (
    <>
      {/* Top Announcement Bar */}
      <AnnouncementBar />

      {/* Main Clean White Header */}
      <header
        className={`sticky top-0 z-40 transition-all duration-300 bg-white border-b ${
          isScrolled ? 'border-gray-200 shadow-sm py-3' : 'border-gray-100 py-4 sm:py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          
          {/* Left: Navigation links */}
          <nav className="hidden lg:flex items-center space-x-7 text-[13px] uppercase tracking-wider font-medium text-gray-700">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`transition-colors relative py-1 hover:text-black ${
                  pathname === link.href ? 'text-black font-bold' : ''
                }`}
              >
                {link.label}
                {pathname === link.href && (
                  <span className="absolute bottom-0 left-0 w-full h-[2px] bg-black" />
                )}
              </Link>
            ))}
          </nav>

          {/* Center: Brand Logo Wordmark */}
          <Link
            href="/"
            className="group flex flex-col items-center justify-center focus:outline-none"
          >
            <span className="font-display font-black text-2xl md:text-3xl tracking-[0.25em] text-black">
              {BRAND_NAME}
            </span>
            <span className="text-[9px] font-mono tracking-widest text-gray-500 uppercase -mt-0.5">
              NEW DELHI • INDIA
            </span>
          </Link>

          {/* Right: Actions */}
          <div className="flex items-center space-x-4 sm:space-x-6 text-gray-800">
            
            {/* Search */}
            <button
              onClick={() => setIsSearchOpen(true)}
              className="p-1 hover:text-black transition-colors"
              aria-label="Search Catalog"
              title="Search"
            >
              <Search className="w-5 h-5" />
            </button>

            {/* Account */}
            <Link
              href={user ? "/account" : "/account/login"}
              className="p-1 hover:text-black transition-colors hidden sm:block"
              aria-label="Customer Account"
              title={user ? `Account (${user.fullName})` : "Sign In"}
            >
              <User className="w-5 h-5" />
            </Link>

            {/* Wishlist */}
            <Link
              href="/wishlist"
              className="p-1 hover:text-black transition-colors relative hidden sm:block"
              aria-label="Saved Wishlist"
              title="Wishlist"
            >
              <Heart className="w-5 h-5" />
              {wishlist.length > 0 && (
                <span className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-black animate-ping" />
              )}
            </Link>

            {/* Shopping Bag */}
            <button
              onClick={() => setIsCartOpen(true)}
              className="p-1 hover:text-black transition-colors relative flex items-center space-x-1"
              aria-label="Shopping Bag"
              title="Shopping Bag"
            >
              <ShoppingBag className="w-5 h-5" />
              <span className="text-[11px] font-mono text-black font-bold">
                [{cartCount}]
              </span>
            </button>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-1 text-gray-800 hover:text-black transition-colors"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden fixed inset-0 top-[95px] bg-white z-50 flex flex-col justify-between p-6 border-t border-gray-200 animate-in fade-in duration-200 overflow-y-auto">
            <div className="space-y-4 pt-2">
              <p className="text-[11px] tracking-wider text-gray-400 font-mono uppercase">
                Browse KROMA
              </p>
              <nav className="flex flex-col space-y-3 text-lg font-display tracking-wide uppercase">
                <Link
                  href="/"
                  className="hover:text-black transition-colors py-2 border-b border-gray-100"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Home
                </Link>
                <Link
                  href="/collections/men"
                  className="hover:text-black transition-colors py-2 border-b border-gray-100"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Men's Clothing
                </Link>
                <Link
                  href="/collections/women"
                  className="hover:text-black transition-colors py-2 border-b border-gray-100"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Women's Clothing
                </Link>
                <Link
                  href="/collections/new-arrivals"
                  className="hover:text-black transition-colors py-2 border-b border-gray-100"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  New Arrivals
                </Link>
                <Link
                  href="/collections/best-sellers"
                  className="hover:text-black transition-colors py-2 border-b border-gray-100"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Best Sellers
                </Link>
                <Link
                  href="/cart"
                  className="hover:text-black transition-colors py-2 border-b border-gray-100 flex items-center justify-between"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <span>Shopping Bag</span>
                  <span className="font-mono text-xs font-bold bg-black text-white px-2 py-0.5 rounded-full">{cartCount}</span>
                </Link>
                <Link
                  href="/wishlist"
                  className="hover:text-black transition-colors py-2 border-b border-gray-100 flex items-center justify-between"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <span>Saved Items</span>
                  <span className="font-mono text-xs text-gray-500">({wishlist.length})</span>
                </Link>
                <Link
                  href="/track-order"
                  className="hover:text-black transition-colors py-2 border-b border-gray-100"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Track My Order
                </Link>
                <Link
                  href={user ? "/account" : "/account/login"}
                  className="hover:text-black transition-colors py-2 border-b border-gray-100"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {user ? `My Account (${user.fullName})` : "Login / Sign Up"}
                </Link>
                <Link
                  href="/about"
                  className="hover:text-black transition-colors py-2 border-b border-gray-100"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  About Us
                </Link>
                <Link
                  href="/contact"
                  className="hover:text-black transition-colors py-2 border-b border-gray-100"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Contact Support
                </Link>
                {user?.role === 'admin' && (
                  <Link
                    href="/admin"
                    className="text-emerald-700 font-bold py-2 border-b border-gray-100"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    Admin Dashboard →
                  </Link>
                )}
              </nav>
            </div>

            <div className="border-t border-gray-200 pt-6 space-y-2 font-mono text-xs text-gray-600">
              <div className="flex items-center space-x-2 text-gray-900 font-semibold">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                <span>100% Cash On Delivery Accepted</span>
              </div>
              <p>Email: concierge@kroma.in</p>
              <p>Free exchanges within 14 days • Doorstep pickup</p>
            </div>
          </div>
        )}
      </header>
    </>
  );
};
