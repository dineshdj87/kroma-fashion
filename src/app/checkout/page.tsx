'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  ShieldCheck,
  CheckCircle2,
  Lock,
  ArrowRight,
  Truck,
  AlertCircle,
  Clock,
  MapPin,
  IndianRupee
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { useStore } from '@/context/StoreContext';
import { Order } from '@/data/types';

export default function CheckoutPage() {
  const router = useRouter();
  const {
    cart,
    subtotal,
    discountAmount,
    deliveryFee,
    grandTotal,
    appliedCoupon,
    placeCashOnDeliveryOrder,
    user,
    savedAddresses,
    showToast
  } = useStore();

  const [formData, setFormData] = useState({
    fullName: user?.fullName || savedAddresses[0]?.fullName || '',
    email: user?.email || '',
    mobile: user?.mobile || savedAddresses[0]?.mobile || '',
    houseNumber: savedAddresses[0]?.houseNumber || '',
    street: savedAddresses[0]?.street || '',
    city: savedAddresses[0]?.city || '',
    state: savedAddresses[0]?.state || 'Delhi',
    pincode: savedAddresses[0]?.pincode || '',
    notes: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [orderConfirmed, setOrderConfirmed] = useState(false);
  const [placedOrder, setPlacedOrder] = useState<Order | null>(null);

  const indianStates = [
    'Delhi',
    'Maharashtra',
    'Karnataka',
    'Tamil Nadu',
    'Uttar Pradesh',
    'Haryana',
    'Telangana',
    'Gujarat',
    'West Bengal',
    'Rajasthan',
    'Kerala',
    'Punjab',
    'Madhya Pradesh',
    'Chandigarh',
    'Goa',
    'Andhra Pradesh',
    'Bihar',
    'Assam',
    'Other'
  ];

  if (cart.length === 0 && !orderConfirmed) {
    return (
      <div className="min-h-[75vh] flex flex-col items-center justify-center text-center px-4 space-y-4 max-w-md mx-auto">
        <h2 className="font-display text-2xl uppercase tracking-widest text-white">
          No Silhouettes in Checkout
        </h2>
        <p className="text-xs text-metallic-dark leading-relaxed">
          Your shopping bag is currently empty. Please select your size and add products before proceeding with Cash on Delivery checkout.
        </p>
        <Link
          href="/collections/men"
          className="px-6 py-3 bg-white text-obsidian font-mono text-xs uppercase tracking-widest font-bold hover:bg-metallic-light transition-all"
        >
          Explore Men's Collection
        </Link>
      </div>
    );
  }

  // Handle Form Submission
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');
    setIsSubmitting(true);

    try {
      // 1. Client-side validation
      if (!formData.fullName.trim()) {
        throw new Error('Please enter your full name.');
      }
      if (!formData.email.includes('@')) {
        throw new Error('Please enter a valid email address.');
      }
      const cleanMobile = formData.mobile.replace(/\D/g, '');
      if (cleanMobile.length < 10) {
        throw new Error('Please enter a valid 10-digit Indian mobile number for Cash on Delivery confirmation.');
      }
      if (!formData.houseNumber.trim() || !formData.street.trim() || !formData.city.trim()) {
        throw new Error('Please complete all street and house address fields.');
      }
      const cleanPin = formData.pincode.replace(/\D/g, '');
      if (cleanPin.length !== 6) {
        throw new Error('Please enter a valid 6-digit Indian PIN code.');
      }

      // 2. Call server-side checkout API
      const response = await fetch('/api/checkout/cod', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customerName: formData.fullName,
          customerEmail: formData.email,
          customerMobile: cleanMobile,
          shippingAddress: {
            houseNumber: formData.houseNumber,
            street: formData.street,
            city: formData.city,
            state: formData.state,
            pincode: cleanPin,
          },
          cartItems: cart.map((i) => ({
            productId: i.product.id,
            size: i.size,
            color: i.color,
            quantity: i.quantity,
          })),
          couponCode: appliedCoupon?.code,
          notes: formData.notes,
        }),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.error || 'Failed to place Cash On Delivery order. Please try again.');
      }

      // 3. Update store state (decrements inventory, saves order, clears cart)
      await placeCashOnDeliveryOrder({
        customerName: formData.fullName,
        customerEmail: formData.email,
        customerMobile: cleanMobile,
        shippingAddress: {
          houseNumber: formData.houseNumber,
          street: formData.street,
          city: formData.city,
          state: formData.state,
          pincode: cleanPin,
        },
        notes: formData.notes,
      });

      setPlacedOrder(data.order);
      setOrderConfirmed(true);

      // Trigger celebration confetti
      try {
        confetti({
          particleCount: 100,
          spread: 80,
          origin: { y: 0.6 },
          colors: ['#FFFFFF', '#10B981', '#BFC3C9'],
        });
      } catch {}

    } catch (err: any) {
      setErrorMessage(err.message || 'An error occurred during checkout.');
      showToast(err.message, 'error');
    } finally {
      setIsSubmitting(false);
    }
  };

  // ORDER CONFIRMATION SCREEN
  if (orderConfirmed && placedOrder) {
    return (
      <div className="min-h-[85vh] flex items-center justify-center py-16 px-4">
        <div className="max-w-2xl w-full luxury-glass p-8 sm:p-12 border border-white/20 text-center space-y-6 animate-in zoom-in-95 duration-300 shadow-2xl">
          
          {/* Success Icon */}
          <div className="w-16 h-16 rounded-full border border-emerald-400/40 bg-emerald-950/60 mx-auto flex items-center justify-center text-emerald-400">
            <CheckCircle2 className="w-8 h-8" />
          </div>

          <div className="space-y-2">
            <span className="text-[10px] font-mono tracking-widest-xl uppercase text-emerald-400 font-bold">
              ORDER CONFIRMED • CASH ON DELIVERY
            </span>
            <h1 className="font-display font-black text-2xl sm:text-4xl uppercase text-white">
              Thank You, {placedOrder.customerName}
            </h1>
            <p className="text-xs sm:text-sm text-metallic-light font-mono">
              UNIQUE ORDER ID: <strong className="text-white text-base sm:text-lg">{placedOrder.orderNumber}</strong>
            </p>
          </div>

          {/* Delivery & Payment Details Card */}
          <div className="bg-obsidian-950 p-6 border border-white/10 text-left font-mono text-xs space-y-3 text-metallic-light">
            <div className="flex justify-between text-white border-b border-white/10 pb-2">
              <span className="uppercase text-metallic-dark">Payment Mode</span>
              <span className="text-emerald-400 font-bold">Cash On Delivery (COD)</span>
            </div>
            <div className="flex justify-between border-b border-white/10 pb-2">
              <span className="uppercase text-metallic-dark">Total Amount Due</span>
              <span className="text-white font-bold text-sm">₹{placedOrder.totalAmount.toLocaleString('en-IN')}</span>
            </div>
            <div className="flex justify-between border-b border-white/10 pb-2">
              <span className="uppercase text-metallic-dark">Estimated Doorstep Delivery</span>
              <span className="text-white font-bold">{placedOrder.expectedDelivery}</span>
            </div>
            <div className="pt-1 text-[11px] space-y-1">
              <p>Tracking ID: <strong className="text-white">{placedOrder.trackingNumber}</strong></p>
              <p>Dispatch updates transmitted to: <strong className="text-white">{placedOrder.customerEmail}</strong></p>
              <p>SMS notifications to: <strong className="text-white">+91 {placedOrder.customerMobile}</strong></p>
              <p className="pt-1">
                Destination: {placedOrder.shippingAddress.houseNumber}, {placedOrder.shippingAddress.street}, {placedOrder.shippingAddress.city}, {placedOrder.shippingAddress.state} – {placedOrder.shippingAddress.pincode}
              </p>
            </div>
          </div>

          {/* Purchased Items List */}
          <div className="text-left space-y-2 pt-2 border-t border-white/10">
            <span className="text-[10px] font-mono uppercase text-metallic-dark tracking-wider block">
              Items Reserved ({placedOrder.items.length})
            </span>
            <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
              {placedOrder.items.map((item, idx) => (
                <div key={idx} className="flex justify-between items-center text-xs font-mono py-1.5 border-b border-white/5 last:border-0">
                  <div className="flex items-center space-x-2">
                    <img src={item.image} alt={item.name} className="w-8 h-10 object-cover border border-white/10" />
                    <div>
                      <span className="text-white block line-clamp-1">{item.name}</span>
                      <span className="text-metallic-dark text-[10px]">{item.size} • {item.color} • Qty {item.quantity}</span>
                    </div>
                  </div>
                  <span className="text-white font-semibold">₹{item.totalPrice.toLocaleString('en-IN')}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Action CTAs */}
          <div className="pt-4 flex flex-col sm:flex-row gap-3">
            <Link
              href={`/track-order?id=${placedOrder.orderNumber}`}
              className="flex-1 py-4 bg-white text-obsidian font-mono text-xs uppercase tracking-widest-xl font-bold hover:bg-metallic-light transition-all text-center"
            >
              TRACK THIS ORDER
            </Link>

            <Link
              href="/"
              className="flex-1 py-4 border border-white/20 text-white font-mono text-xs uppercase tracking-widest-xl hover:bg-white/10 transition-all text-center"
            >
              CONTINUE SHOPPING
            </Link>
          </div>

        </div>
      </div>
    );
  }

  // CHECKOUT INPUT FORM
  return (
    <div className="min-h-screen py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      
      {/* Title */}
      <div className="mb-10 border-b border-white/10 pb-6">
        <span className="text-[10px] font-mono tracking-widest-xl uppercase text-metallic font-semibold">
          ACQUISITION PROTOCOL
        </span>
        <h1 className="font-display font-black text-3xl sm:text-4xl uppercase text-white mt-1">
          CASH ON DELIVERY <span className="text-chrome">CHECKOUT</span>
        </h1>
        <p className="text-xs text-metallic-light mt-1 font-mono">
          Zero online payment risk • Complete order verification • Pay when parcel arrives
        </p>
      </div>

      {errorMessage && (
        <div className="mb-8 p-4 bg-red-950/60 border border-red-500/40 text-red-200 text-xs font-mono flex items-center space-x-3">
          <AlertCircle className="w-5 h-5 text-red-400 shrink-0" />
          <span>{errorMessage}</span>
        </div>
      )}

      <form onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* Left Col: Customer & Shipping Information */}
          <div className="lg:col-span-7 space-y-8">
            
            {/* Step 1: Customer Info */}
            <div className="bg-obsidian-900 border border-white/10 p-6 sm:p-8 space-y-5">
              <div className="flex items-center space-x-2 border-b border-white/10 pb-3">
                <span className="w-5 h-5 rounded-full bg-white text-obsidian text-[11px] font-mono font-bold flex items-center justify-center">
                  1
                </span>
                <h3 className="font-display font-bold uppercase text-sm tracking-wider text-white">
                  Customer Contact Information
                </h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-mono">
                <div className="sm:col-span-2 space-y-1.5">
                  <label className="text-metallic-dark uppercase tracking-wider block text-[11px]">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    placeholder="e.g. Aarav Sharma"
                    className="w-full bg-obsidian-950 border border-white/20 px-3.5 py-3 text-white placeholder:text-metallic-dark focus:outline-none focus:border-white"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-metallic-dark uppercase tracking-wider block text-[11px]">
                    Email Address (for dispatch tracking) *
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="e.g. client@example.com"
                    className="w-full bg-obsidian-950 border border-white/20 px-3.5 py-3 text-white placeholder:text-metallic-dark focus:outline-none focus:border-white"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-metallic-dark uppercase tracking-wider block text-[11px]">
                    Mobile Number (10 digits for COD OTP/call) *
                  </label>
                  <div className="flex">
                    <span className="px-3 py-3 bg-obsidian-950 border border-r-0 border-white/20 text-metallic font-mono text-xs">
                      +91
                    </span>
                    <input
                      type="tel"
                      required
                      maxLength={10}
                      value={formData.mobile}
                      onChange={(e) => setFormData({ ...formData, mobile: e.target.value })}
                      placeholder="9876543210"
                      className="flex-1 bg-obsidian-950 border border-white/20 px-3.5 py-3 text-white placeholder:text-metallic-dark focus:outline-none focus:border-white"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Step 2: Delivery Address */}
            <div className="bg-obsidian-900 border border-white/10 p-6 sm:p-8 space-y-5">
              <div className="flex items-center space-x-2 border-b border-white/10 pb-3">
                <span className="w-5 h-5 rounded-full bg-white text-obsidian text-[11px] font-mono font-bold flex items-center justify-center">
                  2
                </span>
                <h3 className="font-display font-bold uppercase text-sm tracking-wider text-white">
                  Pan-India Delivery Address
                </h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-mono">
                <div className="sm:col-span-2 space-y-1.5">
                  <label className="text-metallic-dark uppercase tracking-wider block text-[11px]">
                    Flat / House No. / Building Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.houseNumber}
                    onChange={(e) => setFormData({ ...formData, houseNumber: e.target.value })}
                    placeholder="e.g. Flat 402, Signature Heights"
                    className="w-full bg-obsidian-950 border border-white/20 px-3.5 py-3 text-white placeholder:text-metallic-dark focus:outline-none focus:border-white"
                  />
                </div>

                <div className="sm:col-span-2 space-y-1.5">
                  <label className="text-metallic-dark uppercase tracking-wider block text-[11px]">
                    Street, Area or Landmark *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.street}
                    onChange={(e) => setFormData({ ...formData, street: e.target.value })}
                    placeholder="e.g. Linking Road, Bandra West"
                    className="w-full bg-obsidian-950 border border-white/20 px-3.5 py-3 text-white placeholder:text-metallic-dark focus:outline-none focus:border-white"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-metallic-dark uppercase tracking-wider block text-[11px]">
                    City / Town *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.city}
                    onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                    placeholder="e.g. Mumbai"
                    className="w-full bg-obsidian-950 border border-white/20 px-3.5 py-3 text-white placeholder:text-metallic-dark focus:outline-none focus:border-white"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-metallic-dark uppercase tracking-wider block text-[11px]">
                    State *
                  </label>
                  <select
                    value={formData.state}
                    onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                    className="w-full bg-obsidian-950 border border-white/20 px-3.5 py-3 text-white focus:outline-none focus:border-white"
                  >
                    {indianStates.map((st) => (
                      <option key={st} value={st}>
                        {st}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="text-metallic-dark uppercase tracking-wider block text-[11px]">
                    6-Digit Postal PIN Code *
                  </label>
                  <input
                    type="text"
                    required
                    maxLength={6}
                    value={formData.pincode}
                    onChange={(e) => setFormData({ ...formData, pincode: e.target.value })}
                    placeholder="e.g. 400050"
                    className="w-full bg-obsidian-950 border border-white/20 px-3.5 py-3 text-white placeholder:text-metallic-dark focus:outline-none focus:border-white"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-metallic-dark uppercase tracking-wider block text-[11px]">
                    Country
                  </label>
                  <input
                    type="text"
                    readOnly
                    value="India"
                    className="w-full bg-obsidian-950 border border-white/10 px-3.5 py-3 text-metallic-dark cursor-not-allowed"
                  />
                </div>

                <div className="sm:col-span-2 space-y-1.5 pt-1">
                  <label className="text-metallic-dark uppercase tracking-wider block text-[11px]">
                    Special Delivery Notes / Instructions (Optional)
                  </label>
                  <input
                    type="text"
                    value={formData.notes}
                    onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                    placeholder="e.g. Call before delivery, leave with security"
                    className="w-full bg-obsidian-950 border border-white/20 px-3.5 py-3 text-white placeholder:text-metallic-dark focus:outline-none focus:border-white"
                  />
                </div>
              </div>
            </div>

            {/* Step 3: Payment Method (COD ONLY) */}
            <div className="bg-obsidian-900 border border-emerald-400/30 p-6 sm:p-8 space-y-4">
              <div className="flex items-center space-x-2 border-b border-white/10 pb-3">
                <span className="w-5 h-5 rounded-full bg-emerald-400 text-obsidian text-[11px] font-mono font-bold flex items-center justify-center">
                  3
                </span>
                <h3 className="font-display font-bold uppercase text-sm tracking-wider text-white">
                  Payment Protocol
                </h3>
              </div>

              {/* COD Option Highlight */}
              <div className="p-4 border-2 border-emerald-400 bg-emerald-950/30 space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2.5">
                    <input
                      type="radio"
                      checked
                      readOnly
                      className="accent-emerald-400 w-4 h-4"
                    />
                    <span className="text-xs font-mono font-bold uppercase text-white tracking-wider">
                      CASH ON DELIVERY (COD) ONLY
                    </span>
                  </div>
                  <span className="text-[10px] font-mono uppercase bg-emerald-400 text-obsidian font-bold px-2 py-0.5">
                    VERIFIED
                  </span>
                </div>
                <p className="text-xs text-metallic-light font-sans pl-6 leading-relaxed">
                  You will pay the exact order amount in cash to our courier partner upon doorstep parcel handoff. Zero advance payment or online card gateway required.
                </p>
              </div>

              <div className="pt-2 text-[10px] font-mono text-metallic-dark space-y-1">
                <p>• All orders are dispatched via tracked express logistics (BlueDart, Delhivery, XpressBees).</p>
                <p>• Please keep exact cash handy at the time of delivery.</p>
              </div>
            </div>

          </div>

          {/* Right Col: Live Order Review */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-obsidian-900 border border-white/15 p-6 sm:p-8 space-y-6 shadow-xl sticky top-28">
              
              <h3 className="font-display font-bold uppercase text-base tracking-widest text-white border-b border-white/10 pb-4">
                Bag Summary ({cart.reduce((t, i) => t + i.quantity, 0)} Items)
              </h3>

              {/* Items List */}
              <div className="space-y-4 max-h-60 overflow-y-auto pr-1 divide-y divide-white/5">
                {cart.map((item) => (
                  <div key={item.id} className="pt-3 first:pt-0 flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="w-12 h-16 bg-charcoal border border-white/10 shrink-0 overflow-hidden">
                        <img src={item.product.images[0]} alt={item.product.name} className="w-full h-full object-cover" />
                      </div>
                      <div className="space-y-0.5">
                        <span className="font-display text-xs text-white line-clamp-1 block">
                          {item.product.name}
                        </span>
                        <div className="text-[10px] font-mono text-metallic-dark">
                          {item.size} • {item.color} • Qty {item.quantity}
                        </div>
                      </div>
                    </div>
                    <span className="font-mono text-xs font-semibold text-white">
                      ₹{(item.unitPrice * item.quantity).toLocaleString('en-IN')}
                    </span>
                  </div>
                ))}
              </div>

              {/* Price Calculations */}
              <div className="pt-4 border-t border-white/10 space-y-2.5 font-mono text-xs text-metallic-light">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="text-white font-semibold">₹{subtotal.toLocaleString('en-IN')}</span>
                </div>

                {appliedCoupon && (
                  <div className="flex justify-between text-emerald-400">
                    <span>Coupon ({appliedCoupon.code})</span>
                    <span>-₹{discountAmount.toLocaleString('en-IN')}</span>
                  </div>
                )}

                <div className="flex justify-between">
                  <span>Pan-India Courier</span>
                  <span>{deliveryFee === 0 ? 'COMPLIMENTARY' : `₹${deliveryFee}`}</span>
                </div>

                <div className="pt-3 border-t border-white/10 flex justify-between text-base font-display font-bold text-white">
                  <span>FINAL COD TOTAL</span>
                  <span className="font-mono text-xl text-white">
                    ₹{grandTotal.toLocaleString('en-IN')}
                  </span>
                </div>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-4 bg-emerald-400 text-obsidian font-mono text-xs font-bold uppercase tracking-widest-xl hover:bg-emerald-300 transition-all shadow-2xl flex items-center justify-center space-x-2 disabled:opacity-50"
              >
                {isSubmitting ? (
                  <span>VALIDATING & ALLOCATING ORDER...</span>
                ) : (
                  <>
                    <ShieldCheck className="w-4 h-4" />
                    <span>CONFIRM CASH ON DELIVERY ORDER</span>
                  </>
                )}
              </button>

              <div className="space-y-2 text-[10px] font-mono text-center text-metallic-dark">
                <p>✓ By placing this order, you commit to accepting parcel delivery and paying via cash.</p>
                <p>🔒 256-Bit SSL Encrypted Customer Information</p>
              </div>

            </div>
          </div>

        </div>
      </form>

    </div>
  );
}
