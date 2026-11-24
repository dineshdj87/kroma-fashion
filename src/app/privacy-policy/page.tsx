import React from 'react';

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen py-16 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 font-sans">
      <div className="border-b border-gray-200 pb-6">
        <span className="text-[11px] font-mono tracking-widest uppercase text-gray-500 font-semibold">
          Your Privacy Matters
        </span>
        <h1 className="font-display font-bold text-3xl sm:text-4xl text-gray-900 mt-1">
          Privacy Policy
        </h1>
        <span className="text-xs text-gray-500">Last updated: November 2026</span>
      </div>

      <div className="space-y-6 text-sm text-gray-600 leading-relaxed">
        <p>
          At KROMA, we respect your privacy and are committed to protecting the personal information you share with us. This policy describes what details we collect and how we use them.
        </p>

        <h3 className="font-display font-bold text-gray-900 text-base">1. Information We Collect</h3>
        <p>
          When you place a Cash On Delivery order, register an account, or contact our team, we collect only the necessary details: your full name, 10-digit mobile number, delivery address, Indian postal PIN code, and email address. Because we operate exclusively with Cash On Delivery (COD), we never ask for, process, or store credit card numbers, debit card numbers, or online banking passwords.
        </p>

        <h3 className="font-display font-bold text-gray-900 text-base">2. How We Use Your Information</h3>
        <p>
          We use your contact and delivery information strictly to:
          <br />• Pack, ship, and deliver your orders through our courier partners (BlueDart, Delhivery).
          <br />• Send SMS and email updates with your parcel tracking link.
          <br />• Coordinate doorstep delivery and size exchanges if requested.
        </p>

        <h3 className="font-display font-bold text-gray-900 text-base">3. Data Security</h3>
        <p>
          All information is stored in secure PostgreSQL databases powered by Supabase with Row Level Security (RLS) policies. Your account information is strictly private and only accessible by you.
        </p>

        <h3 className="font-display font-bold text-gray-900 text-base">4. Questions or Requests</h3>
        <p>
          If you have any questions about your data or want to delete your account, feel free to contact us at support@kroma.in.
        </p>
      </div>
    </div>
  );
}
