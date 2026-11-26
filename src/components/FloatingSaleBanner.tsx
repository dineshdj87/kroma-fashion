'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';

export const FloatingSaleBanner: React.FC = () => {
  // Live Countdown Timer matching exact Kwabey bottom bar
  const [timeLeft, setTimeLeft] = useState({
    hours: 6,
    minutes: 24,
    seconds: 45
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
    <div className="fixed bottom-0 left-1/2 -translate-x-1/2 z-30 w-full max-w-[480px] bg-[#FFF67A] border-t border-[#FFD100] px-3 py-1.5 flex items-center justify-between shadow-lg select-none">
      <Link href="/collections/best-sellers" className="flex-1 flex flex-col pr-2">
        <span className="text-[11px] font-bold text-black leading-tight truncate">
          BUY ANY 3 OVERSIZED T-SHIRTS @ ₹999 (GRAB04)
        </span>
        <div className="flex items-center space-x-1 text-[11px] font-bold text-black mt-0.5">
          <span>ENDS IN :</span>
          <span className="text-[#018849] font-extrabold">{timeLeft.hours} hrs</span>
          <span className="text-[#018849] font-extrabold">{timeLeft.minutes} mins</span>
          <span className="text-[#018849] font-extrabold">{timeLeft.seconds} secs</span>
        </div>
      </Link>

      <Link
        href="/collections/best-sellers"
        className="bg-black text-white px-2.5 py-1 text-[9px] font-extrabold tracking-wider uppercase text-center leading-tight rounded-xs shrink-0 hover:bg-gray-800 transition-colors"
      >
        BLACK<br />FRIDAY<br />SALE
      </Link>
    </div>
  );
};
