'use client';

import React from 'react';
import Link from 'next/link';
import { ShieldCheck, Truck, RotateCcw, Clock, Phone, Mail, MapPin } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#efefef] text-[#2e2e2e] border-t border-gray-200 pt-12 pb-10 text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        {/* Top 4 Trust Value Pillars */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pb-8 border-b border-gray-300/80">
          <div className="flex items-center space-x-3 p-3 bg-white rounded border border-gray-200">
            <ShieldCheck className="w-6 h-6 text-[#018849] shrink-0" />
            <div>
              <h4 className="font-bold uppercase text-[11px] text-black">100% Cash On Delivery</h4>
              <p className="text-[10px] text-gray-500">Zero advance payment needed</p>
            </div>
          </div>

          <div className="flex items-center space-x-3 p-3 bg-white rounded border border-gray-200">
            <RotateCcw className="w-6 h-6 text-black shrink-0" />
            <div>
              <h4 className="font-bold uppercase text-[11px] text-black">14-Day Free Exchange</h4>
              <p className="text-[10px] text-gray-500">Doorstep reverse pickup</p>
            </div>
          </div>

          <div className="flex items-center space-x-3 p-3 bg-white rounded border border-gray-200">
            <Truck className="w-6 h-6 text-black shrink-0" />
            <div>
              <h4 className="font-bold uppercase text-[11px] text-black">Express BlueDart Shipping</h4>
              <p className="text-[10px] text-gray-500">Reaching 19,000+ PIN codes</p>
            </div>
          </div>

          <div className="flex items-center space-x-3 p-3 bg-white rounded border border-gray-200">
            <Clock className="w-6 h-6 text-[#018849] shrink-0" />
            <div>
              <h4 className="font-bold uppercase text-[11px] text-black">Live Order Tracking</h4>
              <p className="text-[10px] text-gray-500">Milestones via mobile/ID</p>
            </div>
          </div>
        </div>

        {/* 4-Column Directory Grid (Kwabey Style) */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          
          {/* Col 1: Shop */}
          <div className="space-y-3">
            <h4 className="font-extrabold uppercase text-xs tracking-wider text-black">
              Shop Categories
            </h4>
            <ul className="space-y-2 text-gray-600 font-medium">
              <li><Link href="/collections/men" className="hover:text-black">Men&apos;s Fashion</Link></li>
              <li><Link href="/collections/women" className="hover:text-black">Women&apos;s Fashion</Link></li>
              <li><Link href="/collections/men?category=Oversized+T-Shirts" className="hover:text-black">Oversized T-Shirts</Link></li>
              <li><Link href="/collections/best-sellers" className="hover:text-black">Combos (3 for ₹999)</Link></li>
              <li><Link href="/collections/men?category=Hoodies" className="hover:text-black">Hoodies & Sweatshirts</Link></li>
              <li><Link href="/collections/men?category=Cargo+%26+Pants" className="hover:text-black">Cargo Pants & Trousers</Link></li>
            </ul>
          </div>

          {/* Col 2: Customer Support */}
          <div className="space-y-3">
            <h4 className="font-extrabold uppercase text-xs tracking-wider text-black">
              Customer Support
            </h4>
            <ul className="space-y-2 text-gray-600 font-medium">
              <li><Link href="/track-order" className="hover:text-black font-bold text-[#018849]">Track Your Order</Link></li>
              <li><Link href="/faq" className="hover:text-black">Cash On Delivery FAQs</Link></li>
              <li><Link href="/contact" className="hover:text-black">Contact Concierge</Link></li>
              <li><Link href="/account" className="hover:text-black">Doorstep Size Exchange</Link></li>
              <li><Link href="/faq" className="hover:text-black">Shipping & Delivery Times</Link></li>
            </ul>
          </div>

          {/* Col 3: Company & Policies */}
          <div className="space-y-3">
            <h4 className="font-extrabold uppercase text-xs tracking-wider text-black">
              Policies & Brand
            </h4>
            <ul className="space-y-2 text-gray-600 font-medium">
              <li><Link href="/about" className="hover:text-black">About KROMA</Link></li>
              <li><Link href="/privacy-policy" className="hover:text-black">Privacy Policy</Link></li>
              <li><Link href="/terms" className="hover:text-black">Terms & Conditions</Link></li>
              <li><Link href="/contact" className="hover:text-black">Wholesale & Bulk Orders</Link></li>
              <li><Link href="/admin" className="hover:text-black text-gray-400">Admin Portal</Link></li>
            </ul>
          </div>

          {/* Col 4: Verified Cash on Delivery */}
          <div className="space-y-3">
            <h4 className="font-extrabold uppercase text-xs tracking-wider text-black">
              100% Secure Checkout
            </h4>
            <p className="text-[11px] text-gray-600 leading-relaxed">
              We operate strictly with <strong>Cash On Delivery (COD)</strong> across all Indian postal PIN codes. Inspect your parcel and pay upon delivery.
            </p>
            <div className="p-3 bg-white rounded border border-gray-200 space-y-1 text-[11px]">
              <span className="font-bold text-black block">Logistics Partners</span>
              <p className="text-gray-500">BlueDart, Delhivery, XpressBees</p>
            </div>
            <div className="text-[11px] text-gray-500">
              WhatsApp Support: <strong className="text-black">+91 98765 43210</strong>
            </div>
          </div>

        </div>

        {/* Bottom Copyright Strip */}
        <div className="pt-6 border-t border-gray-300 flex flex-col sm:flex-row items-center justify-between text-[11px] text-gray-500 gap-2">
          <p>© 2026 KROMA. All Rights Reserved. Inspired by Modern Indian Streetwear.</p>
          <div className="flex space-x-4">
            <Link href="/privacy-policy" className="hover:text-black">Privacy</Link>
            <Link href="/terms" className="hover:text-black">Terms</Link>
            <Link href="/track-order" className="hover:text-black">Live Tracking</Link>
          </div>
        </div>

      </div>
    </footer>
  );
};
