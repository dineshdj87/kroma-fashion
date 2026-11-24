'use client';

import React from 'react';
import Link from 'next/link';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#efefef] text-[#2e2e2e] border-t border-gray-300/80 pt-8 pb-16 text-xs select-none">
      <div className="px-4 space-y-6">
        
        {/* Brand Statement */}
        <div className="text-center space-y-1">
          <span className="font-extrabold text-xl tracking-[0.25em] text-black uppercase">
            K R O M A
          </span>
          <p className="text-[11px] text-gray-500 max-w-xs mx-auto">
            Indian Streetwear & Boxy Heavyweight T-Shirts. 100% Cash On Delivery Available Pan-India.
          </p>
        </div>

        {/* Kwabey 2-Column Links Grid (step_85.png / inspection) */}
        <div className="grid grid-cols-2 gap-4 pt-2 text-[11px] text-gray-700 leading-relaxed border-t border-gray-200">
          <ul className="space-y-1.5 font-medium">
            <li><Link href="/track-order" className="hover:text-black font-bold text-[#018849]">Track Order</Link></li>
            <li><Link href="/about" className="hover:text-black">About Us</Link></li>
            <li><Link href="/contact" className="hover:text-black">Contact Us</Link></li>
            <li><Link href="/privacy-policy" className="hover:text-black">Privacy Policy</Link></li>
            <li><Link href="/terms" className="hover:text-black">Return Policy</Link></li>
            <li><Link href="/terms" className="hover:text-black">Terms & Conditions</Link></li>
          </ul>

          <ul className="space-y-1.5 font-medium">
            <li><Link href="/faq" className="hover:text-black">Delivery Policy</Link></li>
            <li><Link href="/faq" className="hover:text-black">Shipping Policy</Link></li>
            <li><Link href="/account" className="hover:text-black">14-Day Exchanges</Link></li>
            <li><Link href="/contact" className="hover:text-black">Bulk Orders Query</Link></li>
            <li><Link href="/collections/best-sellers" className="hover:text-black">Combos (3 @ 999)</Link></li>
            <li><Link href="/admin" className="hover:text-black text-gray-400">Admin Login</Link></li>
          </ul>
        </div>

        {/* 100% Cash On Delivery Strip */}
        <div className="p-3 bg-white border border-gray-200 rounded text-center space-y-1">
          <span className="font-bold text-black text-[11px] block">
            100% SECURE CASH ON DELIVERY
          </span>
          <p className="text-[10px] text-gray-500">
            Pay safely in cash to the courier agent when your parcel is delivered at your doorstep.
          </p>
        </div>

        {/* Copyright */}
        <div className="text-center text-[10px] text-gray-400 pt-2 border-t border-gray-200">
          <p>© 2026 KROMA. All Rights Reserved.</p>
        </div>

      </div>
    </footer>
  );
};
