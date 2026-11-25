'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Package, Truck, ShieldCheck, RotateCcw, MessageSquare, Send, Check } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export const Footer: React.FC = () => {
  const { showToast } = useStore();
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail || !newsletterEmail.includes('@')) {
      showToast('Please enter a valid email address.', 'error');
      return;
    }
    setSubscribed(true);
    showToast('Subscribed! Prepare for fresh drops and mild sarcasm.', 'success');
    setNewsletterEmail('');
  };

  return (
    <footer className="bg-[#111111] text-white border-t border-gray-800 select-none">
      
      {/* 4-Up Value Proposition Bar */}
      <div className="bg-[#191919] border-b border-gray-800 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
            <div className="p-2 space-y-1">
              <ShieldCheck className="w-6 h-6 text-[#FFD900] mx-auto" />
              <h4 className="text-xs font-black uppercase text-white tracking-wide">100% Heavy Combed Cotton</h4>
              <p className="text-[11px] text-gray-400">240–380 GSM bio-washed fabrics that hold their shape.</p>
            </div>
            <div className="p-2 space-y-1">
              <Truck className="w-6 h-6 text-[#018849] mx-auto" />
              <h4 className="text-xs font-black uppercase text-white tracking-wide">100% Cash On Delivery</h4>
              <p className="text-[11px] text-gray-400">Available pan-India. Pay safely when your package arrives.</p>
            </div>
            <div className="p-2 space-y-1">
              <RotateCcw className="w-6 h-6 text-[#FFD900] mx-auto" />
              <h4 className="text-xs font-black uppercase text-white tracking-wide">14-Day Doorstep Exchange</h4>
              <p className="text-[11px] text-gray-400">Hassle-free size swaps delivered right to your door.</p>
            </div>
            <div className="p-2 space-y-1">
              <Package className="w-6 h-6 text-[#018849] mx-auto" />
              <h4 className="text-xs font-black uppercase text-white tracking-wide">Express BlueDart Shipping</h4>
              <p className="text-[11px] text-gray-400">Free delivery on all orders above ₹999.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Links & Brand Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12">
          
          {/* Brand Col */}
          <div className="md:col-span-4 space-y-3">
            <Link href="/" className="inline-block">
              <span className="font-black text-2xl tracking-[0.25em] text-white uppercase font-sans">
                K R O M A
              </span>
            </Link>
            <p className="text-xs text-[#FFD900] font-black tracking-widest uppercase">
              &quot;Dress Like You Mean It.&quot;
            </p>
            <p className="text-xs text-gray-400 leading-relaxed max-w-sm">
              &quot;Look expensive. Spend sensibly. Live dramatically.&quot; Indian streetwear, boxy drop shoulders, heavyweight graphic tees and cash on delivery shopping built for everyday presence.
            </p>
            
            {/* Social / WhatsApp icons */}
            <div className="pt-2 flex items-center space-x-3 text-gray-400">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="p-2 bg-gray-800 hover:bg-[#FFD900] hover:text-black rounded-xs transition-colors"
                aria-label="Instagram"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
              </a>
              <Link
                href="/contact"
                className="p-2 bg-gray-800 hover:bg-[#018849] hover:text-white rounded-xs transition-colors"
                aria-label="Customer Support"
              >
                <MessageSquare className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Collections Column */}
          <div className="md:col-span-2 space-y-3">
            <h4 className="text-xs font-black uppercase tracking-wider text-white">Collections</h4>
            <ul className="space-y-2 text-xs text-gray-400 font-medium">
              <li><Link href="/collections/men" className="hover:text-white transition-colors">Men&apos;s Streetwear</Link></li>
              <li><Link href="/collections/women" className="hover:text-white transition-colors">Women&apos;s Tops & Dresses</Link></li>
              <li><Link href="/collections/new-arrivals" className="hover:text-white transition-colors">Fresh Drops (2026)</Link></li>
              <li><Link href="/collections/best-sellers" className="hover:text-[#FFD900] transition-colors font-bold">Best Sellers</Link></li>
              <li><Link href="/collections/best-sellers" className="hover:text-white transition-colors">Combo Deals (3 @ 999)</Link></li>
            </ul>
          </div>

          {/* Customer Support Column */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="text-xs font-black uppercase tracking-wider text-white">Customer Care</h4>
            <ul className="space-y-2 text-xs text-gray-400 font-medium">
              <li>
                <Link href="/track-order" className="text-[#018849] hover:text-emerald-400 font-bold flex items-center space-x-1">
                  <span>→ Track Your COD Order</span>
                </Link>
              </li>
              <li><Link href="/contact" className="hover:text-white transition-colors">Contact Support</Link></li>
              <li><Link href="/faq" className="hover:text-white transition-colors">Shipping & Delivery Policy</Link></li>
              <li><Link href="/terms" className="hover:text-white transition-colors">14-Day Return & Exchange</Link></li>
              <li><Link href="/privacy-policy" className="hover:text-white transition-colors">Privacy Policy</Link></li>
              <li><Link href="/terms" className="hover:text-white transition-colors">Terms of Service</Link></li>
            </ul>
          </div>

          {/* Newsletter Column */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="text-xs font-black uppercase tracking-wider text-white">Fresh Drops & Sarcasm</h4>
            <p className="text-xs text-gray-400 leading-relaxed">
              Get notified when new 280 GSM oversized drops arrive. No spam, just good fits.
            </p>
            <form onSubmit={handleSubscribe} className="space-y-2">
              <div className="flex">
                <input
                  type="email"
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="w-full px-3 py-2 bg-gray-900 border border-gray-700 rounded-l-xs text-xs text-white placeholder:text-gray-500 focus:outline-none focus:border-[#FFD900]"
                />
                <button
                  type="submit"
                  className="px-4 py-2 bg-[#FFD900] hover:bg-[#FFE600] text-black font-black text-xs uppercase rounded-r-xs transition-colors shrink-0"
                >
                  Join
                </button>
              </div>
              {subscribed && (
                <span className="text-[11px] text-[#018849] font-bold flex items-center space-x-1">
                  <Check className="w-3.5 h-3.5" />
                  <span>You&apos;re officially on the drop list!</span>
                </span>
              )}
            </form>
            <div className="pt-2">
              <Link href="/admin" className="text-[10px] text-gray-600 hover:text-gray-400 underline">
                Store Administration
              </Link>
            </div>
          </div>

        </div>

        {/* Bottom Strip */}
        <div className="pt-8 mt-8 border-t border-gray-800 flex flex-col sm:flex-row items-center justify-between text-[11px] text-gray-500 space-y-2 sm:space-y-0">
          <p>© 2026 KROMA Clothing India. All rights reserved. Look expensive. Spend sensibly. Live dramatically.</p>
          <div className="flex items-center space-x-4">
            <span>100% Cash On Delivery</span>
            <span>•</span>
            <span>BlueDart & Delhivery Express</span>
            <span>•</span>
            <span>Made with Indian Combed Cotton</span>
          </div>
        </div>

      </div>

    </footer>
  );
};
