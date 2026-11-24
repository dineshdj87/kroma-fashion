'use client';

import React from 'react';
import Link from 'next/link';

export const AnnouncementBar: React.FC = () => {
  const marqueeText = "⚡ BLACK FRIDAY SALE IS NOW LIVE • 100% CASH ON DELIVERY (COD) AVAILABLE PAN-INDIA • FREE SHIPPING ON ORDERS OVER ₹1,999 • USE CODE KROMA10 FOR 10% OFF • 14-DAY DOORSTEP EXCHANGES ⚡";

  return (
    <div className="bg-[#ffd100] text-black text-[11px] font-semibold py-1.5 overflow-hidden border-b border-[#e6bc00] select-none">
      <Link href="/collections/men" className="block hover:underline">
        <div className="flex overflow-hidden whitespace-nowrap">
          <div className="animate-ticker flex items-center space-x-12 tracking-wide font-medium">
            <span>{marqueeText}</span>
            <span>{marqueeText}</span>
            <span>{marqueeText}</span>
            <span>{marqueeText}</span>
          </div>
        </div>
      </Link>
    </div>
  );
};
