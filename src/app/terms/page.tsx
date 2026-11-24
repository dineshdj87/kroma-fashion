import React from 'react';

export default function TermsPage() {
  return (
    <div className="min-h-screen py-16 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 font-sans">
      <div className="border-b border-white/10 pb-6">
        <span className="text-[10px] font-mono tracking-widest-xl uppercase text-metallic font-semibold">
          ACQUISITION AGREEMENT
        </span>
        <h1 className="font-display font-black text-3xl sm:text-4xl uppercase text-white mt-1">
          TERMS & <span className="text-chrome">CONDITIONS</span>
        </h1>
        <span className="text-[11px] font-mono text-metallic-dark">Governed by the Laws of the Republic of India</span>
      </div>

      <div className="space-y-6 text-xs sm:text-sm text-metallic-light leading-relaxed font-light">
        <h3 className="font-display font-bold text-white text-base uppercase">1. Cash On Delivery Agreement</h3>
        <p>
          By placing an order with KROMA selecting Cash on Delivery (COD), you enter into a binding acquisition agreement to accept the parcel at your designated delivery address and pay the exact order total in legal Indian tender (INR) to the courier agent upon delivery.
        </p>

        <h3 className="font-display font-bold text-white text-base uppercase">2. Sizing & Garment Craftsmanship</h3>
        <p>
          Every KROMA silhouette is manufactured in limited batch runs with architectural proportions. Subtle variations in texture or distressing are intentional expressions of hand-finished artisanal luxury.
        </p>

        <h3 className="font-display font-bold text-white text-base uppercase">3. 14-Day Exchanges & Returns</h3>
        <p>
          Garments may be returned or exchanged for an alternative size within 14 calendar days of delivery, provided the garment is unworn, unwashed, and retains all original laser-etched serial tags.
        </p>

        <h3 className="font-display font-bold text-white text-base uppercase">4. Jurisdiction</h3>
        <p>
          All transactions are governed under the Consumer Protection Act, 2019 and relevant laws of India, subject to the jurisdiction of the courts of New Delhi.
        </p>
      </div>
    </div>
  );
}
