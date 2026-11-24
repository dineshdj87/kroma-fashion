import React from 'react';

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen py-16 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 font-sans">
      <div className="border-b border-white/10 pb-6">
        <span className="text-[10px] font-mono tracking-widest-xl uppercase text-metallic font-semibold">
          CLIENT DATA PROTECTION
        </span>
        <h1 className="font-display font-black text-3xl sm:text-4xl uppercase text-white mt-1">
          PRIVACY <span className="text-chrome">PROTOCOL</span>
        </h1>
        <span className="text-[11px] font-mono text-metallic-dark">Last Updated: November 2026</span>
      </div>

      <div className="space-y-6 text-xs sm:text-sm text-metallic-light leading-relaxed font-light">
        <p>
          At KROMA, protecting the confidential records and personal privacy of our patrons is paramount. This protocol outlines how customer information is gathered, encrypted, and utilized.
        </p>

        <h3 className="font-display font-bold text-white text-base uppercase">1. Information Collection</h3>
        <p>
          When you place a Cash On Delivery order, register for an account, or contact our concierge desk, we collect essential delivery data including your name, 10-digit mobile number, shipping address, Indian PIN code, and email address. Because we operate exclusively with Cash On Delivery (COD), we never request, store, or process credit card numbers or banking secrets.
        </p>

        <h3 className="font-display font-bold text-white text-base uppercase">2. Use of Information</h3>
        <p>
          Your information is utilized solely to:
          <br />• Fulfill and dispatch your orders via our verified express logistics partners.
          <br />• Transmit SMS and email dispatch milestones with live order tracking codes.
          <br />• Coordinate doorstep Cash on Delivery collection and size exchanges.
        </p>

        <h3 className="font-display font-bold text-white text-base uppercase">3. Security & Storage</h3>
        <p>
          All records transmitted to KROMA are safeguarded using 256-bit SSL encryption. We enforce Supabase PostgreSQL Row Level Security (RLS) policies guaranteeing that customers can access only their own private order dossiers.
        </p>

        <h3 className="font-display font-bold text-white text-base uppercase">4. Contact Desk</h3>
        <p>
          For privacy inquiries or account data removal requests, contact privacy@kroma.in.
        </p>
      </div>
    </div>
  );
}
