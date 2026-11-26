'use client';

import React from 'react';
import Link from 'next/link';
import { useStore } from '../context/StoreContext';

export const AnnouncementBar: React.FC = () => {
  const { tickerMessages } = useStore();
  const activeMessages = tickerMessages.filter((m) => m.isActive);

  const fallbackText = "BLACK FRIDAY SALE IS NOW LIVE | 100% CASH ON DELIVERY PAN-INDIA | BUY ANY 3 OVERSIZED T-SHIRTS @ ₹999 | USE CODE: KROMA10 | 14-DAY DOORSTEP EXCHANGES";

  const messageString = activeMessages.length > 0
    ? activeMessages.map((m) => m.text).join('   |   ')
    : fallbackText;

  return (
    <div className="bg-[#FFD100] text-black text-[10px] font-bold py-1.5 overflow-hidden border-b border-[#E6BC00] select-none sticky top-0 z-50">
      <div className="flex overflow-hidden whitespace-nowrap">
        <div className="animate-ticker flex items-center space-x-10 tracking-wider font-extrabold uppercase">
          <span>{messageString}</span>
          <span>{messageString}</span>
          <span>{messageString}</span>
          <span>{messageString}</span>
        </div>
      </div>
    </div>
  );
};
