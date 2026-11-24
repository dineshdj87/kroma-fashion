'use client';

import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';

export default function FAQPage() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  const faqs = [
    {
      q: 'How does Cash on Delivery (COD) work on KROMA?',
      a: 'We offer 100% Cash on Delivery across all 19,000+ serviceable PIN codes in India. You don\'t need to make any advance payment. Simply enter your delivery address at checkout, confirm your order, and pay the exact amount in cash directly to the courier agent when your parcel arrives at your doorstep.'
    },
    {
      q: 'Are there any extra charges for Cash on Delivery?',
      a: 'Cash on Delivery is completely free for all orders of ₹1,999 and above. For orders below ₹1,999, we charge a nominal delivery fee of ₹150 to cover express insured transit.'
    },
    {
      q: 'How do I choose the right size?',
      a: 'Our oversized t-shirts and hoodies have a relaxed, dropped-shoulder streetwear fit. If you like a comfortable loose fit, stick to your normal size. If you prefer a closer, classic fit, we recommend ordering one size down. Every product page also includes an interactive Size Guide with exact measurements in inches.'
    },
    {
      q: 'What is your return and size exchange policy?',
      a: 'We offer an easy 14-day return and size exchange policy. If your item doesn\'t fit right or isn\'t what you expected, you can submit a return request from your account or email us at support@kroma.in. We arrange a doorstep pickup via our courier partner.'
    },
    {
      q: 'How do I track my Cash on Delivery order?',
      a: 'Once your order is placed, you will see a confirmation screen with your unique Order ID (e.g. KROMA-COD-849201). You can visit our Track Order page at any time and enter your Order ID or mobile number to see live updates from dispatch to doorstep delivery.'
    },
    {
      q: 'How do I care for KROMA heavyweight fabrics?',
      a: 'Machine wash in cold water with similar colors. Wash inside out to protect prints and fabric texture. Do not bleach or tumble dry on high heat. Line dry in shade and use a cool iron on the reverse side.'
    }
  ];

  return (
    <div className="min-h-screen py-16 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
      
      <div className="text-center space-y-3 pb-8 border-b border-gray-200">
        <span className="text-[11px] font-mono tracking-widest uppercase text-gray-500 font-semibold">
          Help & Answers
        </span>
        <h1 className="font-display font-bold text-3xl sm:text-4xl text-gray-900 tracking-tight">
          Frequently Asked Questions
        </h1>
        <p className="text-sm text-gray-600 max-w-md mx-auto">
          Common questions about our Cash on Delivery process, sizing, returns, and delivery timelines.
        </p>
      </div>

      <div className="divide-y divide-gray-200 border-y border-gray-200">
        {faqs.map((faq, idx) => (
          <div key={idx} className="py-6">
            <button
              onClick={() => setOpenIdx(openIdx === idx ? null : idx)}
              className="w-full flex justify-between items-center text-left text-gray-900 font-semibold text-base group"
            >
              <span className="group-hover:text-black transition-colors">{faq.q}</span>
              <ChevronDown className={`w-5 h-5 text-gray-400 transition-transform shrink-0 ml-4 ${
                openIdx === idx ? 'rotate-180 text-black' : ''
              }`} />
            </button>
            {openIdx === idx && (
              <p className="mt-3 text-sm text-gray-600 leading-relaxed">
                {faq.a}
              </p>
            )}
          </div>
        ))}
      </div>

    </div>
  );
}
