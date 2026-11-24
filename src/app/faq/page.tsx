'use client';

import React, { useState } from 'react';
import { ChevronDown, ShieldCheck, Truck, RotateCcw } from 'lucide-react';

export default function FAQPage() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  const faqs = [
    {
      q: 'How does Cash on Delivery (COD) work on KROMA?',
      a: 'We offer 100% Cash on Delivery across all 19,000+ serviceable Indian postal PIN codes. When placing your order, select Cash On Delivery at checkout with zero advance payment. Our courier agent will deliver your parcel, and you simply hand over the exact cash amount upon delivery.'
    },
    {
      q: 'Are there any extra charges for Cash on Delivery?',
      a: 'No. Cash on Delivery is complimentary for all orders over ₹1,999. For orders under ₹1,999, a flat express shipping fee of ₹150 applies nationwide, which includes insured parcel transit.'
    },
    {
      q: 'How do I choose the correct size for KROMA silhouettes?',
      a: 'KROMA garments are cut with intentional architectural posture, featuring dropped shoulders and relaxed drape inspired by contemporary high-fashion streetwear. Refer to our interactive Size Matrix modal on each product page for exact chest, shoulder, and length measurements in inches. If you prefer a tailored fit, select your true size; for an exaggerated streetwear silhouette, choose one size up.'
    },
    {
      q: 'What is your return and size exchange policy?',
      a: 'We offer an unconditional 14-day return and doorstep size exchange privilege across India. If a garment does not fit as desired, contact concierge@kroma.in or use the Return Requests tab in your customer dashboard. We arrange a reverse pickup directly from your doorstep.'
    },
    {
      q: 'How can I track my Cash on Delivery shipment?',
      a: 'As soon as your order is confirmed, you receive a unique order ID (e.g. KROMA-COD-849201). You can visit our /track-order page anytime and enter your Order ID or registered 10-digit mobile number to view live milestones from atelier tailoring to doorstep delivery.'
    },
    {
      q: 'Where are KROMA garments manufactured?',
      a: 'KROMA garments are designed in New Delhi and Milan, and crafted by master artisans in specialized facilities in Milan, Tokyo, and premier Indian textile hubs including Ludhiana, Tiruppur, Agra, and Jaipur.'
    }
  ];

  return (
    <div className="min-h-screen py-16 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
      
      <div className="text-center space-y-3 pb-8 border-b border-white/10">
        <span className="text-[10px] font-mono tracking-widest-xl uppercase text-metallic font-semibold">
          CLIENT KNOWLEDGE BASE
        </span>
        <h1 className="font-display font-black text-3xl sm:text-5xl uppercase text-white tracking-tight">
          FREQUENTLY ASKED <span className="text-chrome">QUESTIONS</span>
        </h1>
        <p className="text-xs sm:text-sm text-metallic-light max-w-md mx-auto">
          Everything you need to know about Cash on Delivery, sizing, courier timelines, and exchanges.
        </p>
      </div>

      <div className="divide-y divide-white/10 border-y border-white/10 font-mono">
        {faqs.map((faq, idx) => (
          <div key={idx} className="py-6">
            <button
              onClick={() => setOpenIdx(openIdx === idx ? null : idx)}
              className="w-full flex justify-between items-center text-left text-white font-display font-bold text-sm sm:text-base uppercase tracking-wide group"
            >
              <span className="group-hover:text-chrome transition-colors">{faq.q}</span>
              <ChevronDown className={`w-4 h-4 text-metallic transition-transform shrink-0 ml-4 ${
                openIdx === idx ? 'rotate-180 text-white' : ''
              }`} />
            </button>
            {openIdx === idx && (
              <p className="mt-3 text-xs sm:text-sm text-metallic-light leading-relaxed font-sans font-light">
                {faq.a}
              </p>
            )}
          </div>
        ))}
      </div>

    </div>
  );
}
