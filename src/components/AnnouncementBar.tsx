'use client';

import React from 'react';
import Link from 'next/link';
import { Truck, ShieldCheck, Tag } from 'lucide-react';

export const AnnouncementBar: React.FC = () => {
  return (
    <div className="bg-black text-white text-[11px] font-mono tracking-wider py-2">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        
        {/* Left: Highlight */}
        <div className="hidden sm:flex items-center space-x-2 text-gray-300">
          <Truck className="w-3.5 h-3.5 text-white" />
          <span>FREE SHIPPING ON ORDERS OVER ₹1,999</span>
        </div>

        {/* Center: COD Banner */}
        <div className="flex-1 text-center flex items-center justify-center space-x-2">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
          <span className="font-semibold text-white">
            100% CASH ON DELIVERY (COD) AVAILABLE PAN-INDIA
          </span>
        </div>

        {/* Right: Coupon */}
        <div className="hidden md:flex items-center space-x-2 text-gray-300">
          <Tag className="w-3.5 h-3.5 text-emerald-400" />
          <span>USE CODE <strong className="text-white underline">KROMA10</strong> FOR 10% OFF</span>
        </div>
      </div>
    </div>
  );
};
