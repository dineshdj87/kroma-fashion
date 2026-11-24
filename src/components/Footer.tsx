'use client';

import React from 'react';
import Link from 'next/link';
import { ShieldCheck, Truck, RotateCcw, Clock, ArrowUpRight, Phone, Mail, MapPin } from 'lucide-react';
import { BRAND_NAME, BRAND_LOCATION } from '../data/products';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-obsidian-950 text-luxury-white border-t border-white/10 pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Core Value Pillars */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 pb-16 border-b border-white/10">
          <div className="flex items-start space-x-3.5 p-4 border border-white/5 bg-obsidian-900/50">
            <ShieldCheck className="w-6 h-6 text-emerald-400 shrink-0 mt-0.5" />
            <div>
              <h4 className="text-white font-mono font-bold uppercase tracking-wider text-xs">
                Cash On Delivery Only
              </h4>
              <p className="text-metallic-dark text-[11px] mt-1 leading-relaxed">
                Pay safely in cash when your order reaches your doorstep. Zero online payment risk.
              </p>
            </div>
          </div>

          <div className="flex items-start space-x-3.5 p-4 border border-white/5 bg-obsidian-900/50">
            <Truck className="w-6 h-6 text-metallic shrink-0 mt-0.5" />
            <div>
              <h4 className="text-white font-mono font-bold uppercase tracking-wider text-xs">
                Pan-India Express Logistics
              </h4>
              <p className="text-metallic-dark text-[11px] mt-1 leading-relaxed">
                Fast courier dispatch to 19,000+ Indian PIN codes via BlueDart, Delhivery & XpressBees.
              </p>
            </div>
          </div>

          <div className="flex items-start space-x-3.5 p-4 border border-white/5 bg-obsidian-900/50">
            <RotateCcw className="w-6 h-6 text-metallic shrink-0 mt-0.5" />
            <div>
              <h4 className="text-white font-mono font-bold uppercase tracking-wider text-xs">
                14-Day Easy Exchange
              </h4>
              <p className="text-metallic-dark text-[11px] mt-1 leading-relaxed">
                Hassle-free size exchanges and doorstep return pickups across all metropolitan regions.
              </p>
            </div>
          </div>

          <div className="flex items-start space-x-3.5 p-4 border border-white/5 bg-obsidian-900/50">
            <Clock className="w-6 h-6 text-metallic shrink-0 mt-0.5" />
            <div>
              <h4 className="text-white font-mono font-bold uppercase tracking-wider text-xs">
                Live Order Tracking
              </h4>
              <p className="text-metallic-dark text-[11px] mt-1 leading-relaxed">
                Instant real-time dispatch milestones from tailoring atelier to your front door.
              </p>
            </div>
          </div>
        </div>

        {/* Navigation & Company Links */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 py-16">
          
          {/* Brand Info */}
          <div className="col-span-2 space-y-4">
            <span className="font-display font-extrabold text-2xl tracking-[0.25em] text-white">
              {BRAND_NAME}
            </span>
            <p className="text-xs text-metallic-light leading-relaxed max-w-sm font-sans">
              Modern Indian luxury fashion house engineered for bold posture. Sculpted silhouettes, heavyweight 700 GSM loopback French terry, and custom titanium hardware.
            </p>
            <div className="pt-2 font-mono text-[11px] text-metallic space-y-1.5">
              <div className="flex items-center space-x-2">
                <MapPin className="w-3.5 h-3.5 text-metallic" />
                <span>DLF Phase 5, Gurugram & Connaught Place, New Delhi</span>
              </div>
              <div className="flex items-center space-x-2">
                <Mail className="w-3.5 h-3.5 text-metallic" />
                <span>concierge@kroma.in</span>
              </div>
              <div className="flex items-center space-x-2">
                <Phone className="w-3.5 h-3.5 text-metallic" />
                <span>+91 (011) 4920-8800 (Mon–Sat, 10am–7pm IST)</span>
              </div>
            </div>
          </div>

          {/* Collections */}
          <div className="space-y-3.5 text-xs font-mono">
            <h5 className="text-[11px] font-bold tracking-widest-xl uppercase text-white">
              Collections
            </h5>
            <ul className="space-y-2 text-metallic-dark">
              <li>
                <Link href="/collections/men" className="hover:text-white transition-colors">
                  Men's Streetwear
                </Link>
              </li>
              <li>
                <Link href="/collections/women" className="hover:text-white transition-colors">
                  Women's Atelier
                </Link>
              </li>
              <li>
                <Link href="/collections/new-arrivals" className="hover:text-white transition-colors">
                  New Arrivals // 2026
                </Link>
              </li>
              <li>
                <Link href="/collections/best-sellers" className="hover:text-white transition-colors">
                  Best Sellers
                </Link>
              </li>
              <li>
                <Link href="/search" className="hover:text-white transition-colors">
                  Complete Catalog
                </Link>
              </li>
            </ul>
          </div>

          {/* Customer Care */}
          <div className="space-y-3.5 text-xs font-mono">
            <h5 className="text-[11px] font-bold tracking-widest-xl uppercase text-white">
              Customer Desk
            </h5>
            <ul className="space-y-2 text-metallic-dark">
              <li>
                <Link href="/track-order" className="hover:text-white transition-colors">
                  Track Your Order
                </Link>
              </li>
              <li>
                <Link href="/cart" className="hover:text-white transition-colors">
                  Shopping Bag
                </Link>
              </li>
              <li>
                <Link href="/checkout" className="hover:text-white transition-colors">
                  COD Checkout
                </Link>
              </li>
              <li>
                <Link href="/account" className="hover:text-white transition-colors">
                  My Orders & Account
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white transition-colors">
                  Client Concierge
                </Link>
              </li>
              <li>
                <Link href="/faq" className="hover:text-white transition-colors">
                  Frequently Asked Questions
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal & Brand Policy */}
          <div className="space-y-3.5 text-xs font-mono">
            <h5 className="text-[11px] font-bold tracking-widest-xl uppercase text-white">
              Maison Policies
            </h5>
            <ul className="space-y-2 text-metallic-dark">
              <li>
                <Link href="/privacy-policy" className="hover:text-white transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-white transition-colors">
                  Terms & Conditions
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-white transition-colors">
                  About KROMA
                </Link>
              </li>
              <li>
                <Link href="/admin" className="hover:text-white text-metallic/60 transition-colors">
                  Admin Portal
                </Link>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Strip */}
        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between text-[11px] font-mono text-metallic-dark space-y-4 sm:space-y-0">
          <div>
            © {new Date().getFullYear()} {BRAND_NAME} ATELIER PVT. LTD. ALL RIGHTS RESERVED.
          </div>
          <div className="flex items-center space-x-4">
            <span className="text-white flex items-center space-x-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-400" />
              <span>CASH ON DELIVERY (COD) VERIFIED</span>
            </span>
            <span>•</span>
            <span>PROUDLY DESIGNED & TAILORED IN INDIA</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
