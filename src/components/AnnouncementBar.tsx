'use client';

import React from 'react';
import Link from 'next/link';
import { Truck, ShieldCheck, Tag } from 'lucide-react';

export const AnnouncementBar: React.FC = () => {
  return (
    <div className="bg-obsidian-950 border-b border-white/10 text-[11px] font-mono tracking-wider py-2 text-metallic-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        
        {/* Left: Highlight */}
        <div className="hidden sm:flex items-center space-x-2 text-white">
          <Truck className="w-3.5 h-3.5 text-metallic" />
          <span>COMPLIMENTARY SHIPPING ON ORDERS OVER ₹1,999</span>
        </div>

        {/* Center: COD Banner */}
        <div className="flex-1 text-center flex items-center justify-center space-x-2">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
          <span className="font-semibold text-white">
            100% CASH ON DELIVERY (COD) AVAILABLE ACROSS INDIA
          </span>
        </div>

        {/* Right: Coupon */}
        <div className="hidden md:flex items-center space-x-2 text-metallic">
          <Tag className="w-3.5 h-3.5 text-metallic-light" />
          <span>USE CODE <strong className="text-white">KROMA10</strong> FOR 10% OFF</span>
        </div>
      </div>
    </div>
  );
};
