'use client';

import React from 'react';
import Link from 'next/link';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-white text-[#2E2E2E] border-t border-gray-200 pt-8 pb-20 text-xs select-none">
      <div className="px-5 space-y-6">
        
        {/* Kwabey Exact 2-Column Links Grid (Screenshot 5) */}
        <div className="grid grid-cols-2 gap-6 text-[12px] text-gray-700 leading-loose">
          <ul className="space-y-2">
            <li>
              <Link href="/track-order" className="hover:text-black font-semibold">
                Track Order
              </Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-black font-semibold">
                Contact Us
              </Link>
            </li>
            <li>
              <Link href="/terms" className="hover:text-black font-semibold">
                Return Policy
              </Link>
            </li>
            <li>
              <Link href="/faq" className="hover:text-black font-semibold">
                Delivery Policy
              </Link>
            </li>
            <li>
              <Link href="/terms" className="hover:text-black font-semibold">
                Refund Policy
              </Link>
            </li>
          </ul>

          <ul className="space-y-2">
            <li>
              <Link href="/about" className="hover:text-black font-semibold">
                About Us
              </Link>
            </li>
            <li>
              <Link href="/privacy-policy" className="hover:text-black font-semibold">
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link href="/terms" className="hover:text-black font-semibold">
                T &amp; Cs
              </Link>
            </li>
            <li>
              <Link href="/faq" className="hover:text-black font-semibold">
                Shipping Policy
              </Link>
            </li>
            <li>
              <Link href="/terms" className="hover:text-black font-semibold">
                Cancellation Policy
              </Link>
            </li>
          </ul>
        </div>

        {/* Brand Copyright */}
        <div className="pt-4 border-t border-gray-200 text-center text-[10px] text-gray-400">
          <p>© 2026 KROMA. All Rights Reserved. Dress Like You Mean It.</p>
        </div>

      </div>
    </footer>
  );
};
