import React from 'react';

export default function TermsPage() {
  return (
    <div className="min-h-screen py-16 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 font-sans">
      <div className="border-b border-gray-200 pb-6">
        <span className="text-[11px] font-mono tracking-widest uppercase text-gray-500 font-semibold">
          Customer Agreement
        </span>
        <h1 className="font-display font-bold text-3xl sm:text-4xl text-gray-900 mt-1">
          Terms & Conditions
        </h1>
        <span className="text-xs text-gray-500">Applicable to all orders placed on KROMA</span>
      </div>

      <div className="space-y-6 text-sm text-gray-600 leading-relaxed">
        <h3 className="font-display font-bold text-gray-900 text-base">1. Cash On Delivery (COD) Policy</h3>
        <p>
          When you place an order with Cash on Delivery selected, you agree to accept the shipment at your provided delivery address and pay the final order amount in Indian Rupees (INR) to the delivery agent. Please make sure your contact number is active for courier communication.
        </p>

        <h3 className="font-display font-bold text-gray-900 text-base">2. Quality & Fabric Details</h3>
        <p>
          Every KROMA piece is crafted using heavyweight fabrics (organic combed cotton, French terry, and premium blends). Specifications like fabric GSM, fit, and washing recommendations are clearly listed on each product page.
        </p>

        <h3 className="font-display font-bold text-gray-900 text-base">3. 14-Day Exchanges & Returns</h3>
        <p>
          Items may be returned or exchanged within 14 calendar days of delivery, provided the garment is in its original unworn condition with tags intact. We provide doorstep courier pickup across India.
        </p>

        <h3 className="font-display font-bold text-gray-900 text-base">4. Legal Jurisdiction</h3>
        <p>
          All transactions are governed in accordance with the Consumer Protection Act and applicable laws of India, subject to the jurisdiction of the courts of New Delhi.
        </p>
      </div>
    </div>
  );
}
