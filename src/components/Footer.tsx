'use client';

import React from 'react';
import Link from 'next/link';
import { ShieldCheck, Truck, RotateCcw, Clock, Phone, Mail, MapPin } from 'lucide-react';
import { BRAND_NAME } from '../data/products';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-50 text-gray-900 border-t border-gray-200 pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Core Value Pillars */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 pb-14 border-b border-gray-200">
          <div className="flex items-start space-x-3.5 p-4 bg-white border border-gray-200 rounded-sm">
            <ShieldCheck className="w-6 h-6 text-emerald-600 shrink-0 mt-0.5" />
            <div>
              <h4 className="text-gray-900 font-mono font-bold uppercase tracking-wider text-xs">
                Cash On Delivery Available
              </h4>
              <p className="text-gray-600 text-[11px] mt-1 leading-relaxed">
                Pay in cash right when your parcel reaches your doorstep. Zero online payment risk.
              </p>
            </div>
          </div>

          <div className="flex items-start space-x-3.5 p-4 bg-white border border-gray-200 rounded-sm">
            <Truck className="w-6 h-6 text-gray-800 shrink-0 mt-0.5" />
            <div>
              <h4 className="text-gray-900 font-mono font-bold uppercase tracking-wider text-xs">
                Fast Pan-India Delivery
              </h4>
              <p className="text-gray-600 text-[11px] mt-1 leading-relaxed">
                Prompt dispatch to over 19,000 Indian PIN codes via BlueDart and Delhivery express.
              </p>
            </div>
          </div>

          <div className="flex items-start space-x-3.5 p-4 bg-white border border-gray-200 rounded-sm">
            <RotateCcw className="w-6 h-6 text-gray-800 shrink-0 mt-0.5" />
            <div>
              <h4 className="text-gray-900 font-mono font-bold uppercase tracking-wider text-xs">
                14-Day Free Exchanges
              </h4>
              <p className="text-gray-600 text-[11px] mt-1 leading-relaxed">
                Wrong size? We pick it up from your door and deliver your exchange with zero hassle.
              </p>
            </div>
          </div>

          <div className="flex items-start space-x-3.5 p-4 bg-white border border-gray-200 rounded-sm">
            <Clock className="w-6 h-6 text-gray-800 shrink-0 mt-0.5" />
            <div>
              <h4 className="text-gray-900 font-mono font-bold uppercase tracking-wider text-xs">
                Real-Time Package Tracking
              </h4>
              <p className="text-gray-600 text-[11px] mt-1 leading-relaxed">
                Track your parcel live using your 10-digit phone number or unique Order ID.
              </p>
            </div>
          </div>
        </div>

        {/* Navigation & Company Links */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 py-14">
          
          {/* Brand Info */}
          <div className="col-span-2 space-y-4">
            <span className="font-display font-black text-2xl tracking-[0.25em] text-black">
              {BRAND_NAME}
            </span>
            <p className="text-xs text-gray-600 leading-relaxed max-w-sm font-sans">
              Indian streetwear and modern fashion brand crafted for everyday confidence. Heavyweight 280 GSM cotton tees, structured blazers, and clean silhouettes.
            </p>
            <div className="pt-2 font-mono text-[11px] text-gray-700 space-y-1.5">
              <div className="flex items-center space-x-2">
                <MapPin className="w-3.5 h-3.5 text-gray-500" />
                <span>DLF Phase 5, Gurugram & Connaught Place, New Delhi</span>
              </div>
              <div className="flex items-center space-x-2">
                <Mail className="w-3.5 h-3.5 text-gray-500" />
                <span>concierge@kroma.in</span>
              </div>
              <div className="flex items-center space-x-2">
                <Phone className="w-3.5 h-3.5 text-gray-500" />
                <span>+91 (011) 4920-8800 (Mon–Sat, 10am–7pm IST)</span>
              </div>
            </div>
          </div>

          {/* Shop */}
          <div className="space-y-3.5 text-xs font-mono">
            <h5 className="text-[11px] font-bold tracking-widest uppercase text-gray-900">
              Shop Collections
            </h5>
            <ul className="space-y-2 text-gray-600">
              <li>
                <Link href="/collections/men" className="hover:text-black transition-colors">
                  Men's Clothing
                </Link>
              </li>
              <li>
                <Link href="/collections/women" className="hover:text-black transition-colors">
                  Women's Clothing
                </Link>
              </li>
              <li>
                <Link href="/collections/new-arrivals" className="hover:text-black transition-colors">
                  New Arrivals
                </Link>
              </li>
              <li>
                <Link href="/collections/best-sellers" className="hover:text-black transition-colors">
                  Best Sellers
                </Link>
              </li>
              <li>
                <Link href="/search" className="hover:text-black transition-colors">
                  All Products
                </Link>
              </li>
            </ul>
          </div>

          {/* Customer Care */}
          <div className="space-y-3.5 text-xs font-mono">
            <h5 className="text-[11px] font-bold tracking-widest uppercase text-gray-900">
              Help & Support
            </h5>
            <ul className="space-y-2 text-gray-600">
              <li>
                <Link href="/track-order" className="hover:text-black transition-colors">
                  Track Your Order
                </Link>
              </li>
              <li>
                <Link href="/cart" className="hover:text-black transition-colors">
                  Shopping Bag
                </Link>
              </li>
              <li>
                <Link href="/checkout" className="hover:text-black transition-colors">
                  Cash on Delivery Checkout
                </Link>
              </li>
              <li>
                <Link href="/account" className="hover:text-black transition-colors">
                  My Orders & Profile
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-black transition-colors">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link href="/faq" className="hover:text-black transition-colors">
                  FAQs & Sizing Help
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal & Brand Policy */}
          <div className="space-y-3.5 text-xs font-mono">
            <h5 className="text-[11px] font-bold tracking-widest uppercase text-gray-900">
              Company
            </h5>
            <ul className="space-y-2 text-gray-600">
              <li>
                <Link href="/about" className="hover:text-black transition-colors">
                  About KROMA
                </Link>
              </li>
              <li>
                <Link href="/privacy-policy" className="hover:text-black transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-black transition-colors">
                  Terms & Conditions
                </Link>
              </li>
              <li>
                <Link href="/admin" className="hover:text-black text-gray-400 transition-colors">
                  Admin Login
                </Link>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Strip */}
        <div className="pt-8 border-t border-gray-200 flex flex-col sm:flex-row items-center justify-between text-[11px] font-mono text-gray-500 space-y-4 sm:space-y-0">
          <div>
            © {new Date().getFullYear()} {BRAND_NAME} FASHIONS PVT. LTD. ALL RIGHTS RESERVED.
          </div>
          <div className="flex items-center space-x-3">
            <span className="text-gray-800 flex items-center space-x-1.5 font-semibold">
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              <span>CASH ON DELIVERY (COD) VERIFIED</span>
            </span>
            <span>•</span>
            <span>PROUDLY MADE IN INDIA</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
