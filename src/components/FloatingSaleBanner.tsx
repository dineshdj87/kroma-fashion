'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';

export const FloatingSaleBanner: React.FC = () => {
  // Live Countdown Timer
  const [timeLeft, setTimeLeft] = useState({
    hours: 5,
    minutes: 42,
    seconds: 19
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        } else if (prev.hours > 0) {
          return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        }
        return { hours: 6, minutes: 0, seconds: 0 };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="fixed bottom-0 sm:bottom-4 left-0 sm:left-1/2 sm:-translate-x-1/2 z-30 w-full sm:max-w-lg bg-[#FFD900] border-t sm:border border-[#E6C400] px-3.5 py-2 flex items-center justify-between shadow-xl sm:rounded-sm select-none">
      <Link href="/collections/best-sellers" className="flex-1 flex flex-col pr-2">
        <span className="text-xs font-black text-black leading-tight truncate uppercase tracking-tight">
          BUY ANY 3 OVERSIZED TEES @ ₹999 (GRAB04)
        </span>
        <div className="flex items-center space-x-1 text-[11px] font-extrabold text-black mt-0.5">
          <span className="text-gray-800">ENDS IN:</span>
          <span className="text-black bg-white/70 px-1 py-0.2 rounded-xs font-mono">{String(timeLeft.hours).padStart(2, '0')}h</span>
          <span className="text-black bg-white/70 px-1 py-0.2 rounded-xs font-mono">{String(timeLeft.minutes).padStart(2, '0')}m</span>
          <span className="text-black bg-white/70 px-1 py-0.2 rounded-xs font-mono">{String(timeLeft.seconds).padStart(2, '0')}s</span>
          <span className="text-xs text-[#018849] font-black pl-1">• COD AVAILABLE</span>
        </div>
      </Link>

      <Link
        href="/collections/best-sellers"
        className="bg-black text-white px-3 py-1.5 text-[10px] font-black tracking-wider uppercase text-center leading-tight rounded-xs shrink-0 hover:bg-gray-800 transition-colors shadow-sm"
      >
        CLAIM<br />OFFER →
      </Link>
    </div>
  );
};
