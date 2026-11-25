'use client';

import React from 'react';
import Link from 'next/link';
import { useStore } from '../context/StoreContext';

export const AnnouncementBar: React.FC = () => {
  const { tickerMessages } = useStore();
  const activeMessages = tickerMessages.filter((m) => m.isActive);

  const fallbackText = "⚡ BLACK FRIDAY SALE IS LIVE! BUY ANY 3 OVERSIZED TEES @ ₹999 • USE CODE KROMA10 • 100% CASH ON DELIVERY PAN-INDIA • 14-DAY DOORSTEP EXCHANGES ⚡";

  const messageString = activeMessages.length > 0
    ? activeMessages.map((m) => m.text).join('   •   ')
    : fallbackText;

  return (
    <div className="bg-[#FFD900] text-black text-[11px] sm:text-xs font-bold py-1.5 overflow-hidden border-b border-[#E6C400] select-none sticky top-0 z-50">
      <div className="flex overflow-hidden whitespace-nowrap">
        <div className="animate-ticker flex items-center space-x-12 tracking-wide font-bold">
          <span>{messageString}</span>
          <span>{messageString}</span>
          <span>{messageString}</span>
          <span>{messageString}</span>
        </div>
      </div>
    </div>
  );
};
