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
      <div className="min-h-[75vh] flex flex-col items-center justify-center text-center px-4 space-y-4 max-w-md mx-auto bg-white text-gray-900">
        <h2 className="font-display text-2xl uppercase tracking-wider text-gray-900">
          Your Bag is Empty
        </h2>
        <p className="text-xs text-gray-500 leading-relaxed">
          Please add products to your cart before proceeding with Cash on Delivery checkout.
        </p>
        <Link
          href="/collections/men"
          className="px-6 py-3 bg-black text-white font-mono text-xs uppercase tracking-wider font-bold hover:bg-gray-800 transition-all rounded-sm"
        >
          Browse Men's Collection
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
        throw new Error('Please complete your house number, street, and city fields.');
      }
      const cleanPin = formData.pincode.replace(/\D/g, '');
      if (cleanPin.length !== 6) {
        throw new Error('Please enter a valid 6-digit Indian PIN code.');
      }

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
        throw new Error(data.error || 'Failed to place order. Please try again.');
      }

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

      try {
        confetti({
          particleCount: 100,
          spread: 80,
          origin: { y: 0.6 },
          colors: ['#000000', '#10B981', '#6B7280'],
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
      <div className="min-h-[85vh] flex items-center justify-center py-16 px-4 bg-white text-gray-900">
        <div className="max-w-2xl w-full bg-white p-8 sm:p-12 border border-gray-200 text-center space-y-6 animate-in zoom-in-95 duration-200 shadow-xl rounded-sm">
          
          <div className="w-16 h-16 rounded-full border border-emerald-300 bg-emerald-50 mx-auto flex items-center justify-center text-emerald-600">
            <CheckCircle2 className="w-8 h-8" />
          </div>

          <div className="space-y-1">
            <span className="text-xs font-mono tracking-wider uppercase text-emerald-700 font-bold">
              ORDER CONFIRMED • CASH ON DELIVERY
            </span>
            <h1 className="font-display font-black text-2xl sm:text-3xl uppercase text-gray-950">
              Thank You, {placedOrder.customerName}
            </h1>
            <p className="text-xs sm:text-sm text-gray-600 font-mono">
              YOUR ORDER ID: <strong className="text-black text-base">{placedOrder.orderNumber}</strong>
            </p>
          </div>

          <div className="bg-gray-50 p-6 border border-gray-200 text-left font-mono text-xs space-y-3 text-gray-700 rounded-sm">
            <div className="flex justify-between text-gray-900 border-b border-gray-200 pb-2">
              <span className="uppercase text-gray-500">Payment Method</span>
              <span className="text-emerald-700 font-bold">Cash On Delivery (COD)</span>
            </div>
            <div className="flex justify-between border-b border-gray-200 pb-2">
              <span className="uppercase text-gray-500">Amount Due on Delivery</span>
              <span className="text-black font-bold text-sm">₹{placedOrder.totalAmount.toLocaleString('en-IN')}</span>
            </div>
            <div className="flex justify-between border-b border-gray-200 pb-2">
              <span className="uppercase text-gray-500">Estimated Delivery Date</span>
              <span className="text-black font-bold">{placedOrder.expectedDelivery}</span>
            </div>
            <div className="pt-1 text-[11px] space-y-1 text-gray-600">
              <p>Tracking Number: <strong className="text-black">{placedOrder.trackingNumber}</strong></p>
              <p>Email Confirmation: <strong className="text-black">{placedOrder.customerEmail}</strong></p>
              <p>Mobile: <strong className="text-black">+91 {placedOrder.customerMobile}</strong></p>
              <p className="pt-1">
                Delivery Address: {placedOrder.shippingAddress.houseNumber}, {placedOrder.shippingAddress.street}, {placedOrder.shippingAddress.city}, {placedOrder.shippingAddress.state} – {placedOrder.shippingAddress.pincode}
              </p>
            </div>
          </div>

          {/* Reserved Items */}
          <div className="text-left space-y-2 pt-2 border-t border-gray-200">
            <span className="text-xs font-mono uppercase text-gray-500 tracking-wider block">
              Items Ordered ({placedOrder.items.length})
            </span>
            <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
              {placedOrder.items.map((item, idx) => (
                <div key={idx} className="flex justify-between items-center text-xs font-mono py-1.5 border-b border-gray-100 last:border-0">
                  <div className="flex items-center space-x-2">
                    <img src={item.image} alt={item.name} className="w-8 h-10 object-cover border border-gray-200 rounded-2xs" />
                    <div>
                      <span className="text-gray-900 block font-medium line-clamp-1">{item.name}</span>
                      <span className="text-gray-500 text-[10px]">{item.size} • {item.color} • Qty {item.quantity}</span>
                    </div>
                  </div>
                  <span className="text-gray-900 font-bold">₹{item.totalPrice.toLocaleString('en-IN')}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-4 flex flex-col sm:flex-row gap-3">
            <Link
              href={`/track-order?id=${placedOrder.orderNumber}`}
              className="flex-1 py-3.5 bg-black text-white font-mono text-xs uppercase tracking-wider font-bold hover:bg-gray-800 transition-all text-center rounded-sm shadow-sm"
            >
              TRACK THIS ORDER
            </Link>

            <Link
              href="/"
              className="flex-1 py-3.5 border border-gray-300 text-gray-800 font-mono text-xs uppercase tracking-wider hover:border-black transition-all text-center rounded-sm"
            >
              CONTINUE SHOPPING
            </Link>
          </div>

        </div>
      </div>
    );
  }

  // CHECKOUT FORM
  return (
    <div className="min-h-screen py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 bg-white text-gray-900">
      
      {/* Title */}
      <div className="mb-10 border-b border-gray-200 pb-6">
        <span className="text-xs font-mono tracking-wider uppercase text-gray-500 font-semibold">
          Final Step
        </span>
        <h1 className="font-display font-black text-3xl sm:text-4xl uppercase text-gray-950 mt-1">
          Cash On Delivery Checkout
        </h1>
        <p className="text-xs text-gray-600 mt-1 font-mono">
          Pay in cash upon doorstep delivery • Zero online payment gateway required
        </p>
      </div>

      {errorMessage && (
        <div className="mb-8 p-4 bg-red-50 border border-red-200 text-red-800 text-xs font-mono flex items-center space-x-3 rounded-sm">
          <AlertCircle className="w-5 h-5 text-red-600 shrink-0" />
          <span>{errorMessage}</span>
        </div>
      )}

      <form onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* Left Col: Customer & Shipping Information */}
          <div className="lg:col-span-7 space-y-8">
            
            {/* Step 1: Contact Details */}
            <div className="bg-gray-50 border border-gray-200 p-6 sm:p-7 space-y-4 rounded-sm">
              <div className="flex items-center space-x-2 border-b border-gray-200 pb-3">
                <span className="w-5 h-5 rounded-full bg-black text-white text-[11px] font-mono font-bold flex items-center justify-center">
                  1
                </span>
                <h3 className="font-display font-bold uppercase text-sm tracking-wider text-gray-950">
                  Contact Information
                </h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-mono">
                <div className="sm:col-span-2 space-y-1">
                  <label className="text-gray-700 uppercase tracking-wider block text-[11px] font-semibold">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    placeholder="e.g. Aarav Sharma"
                    className="w-full bg-white border border-gray-300 px-3.5 py-2.5 text-gray-900 placeholder:text-gray-400 focus:outline-none focus:border-black rounded-sm"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-gray-700 uppercase tracking-wider block text-[11px] font-semibold">
                    Email Address (for order tracking) *
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="client@example.com"
                    className="w-full bg-white border border-gray-300 px-3.5 py-2.5 text-gray-900 placeholder:text-gray-400 focus:outline-none focus:border-black rounded-sm"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-gray-700 uppercase tracking-wider block text-[11px] font-semibold">
                    Mobile Number (10 digits for COD call) *
                  </label>
                  <div className="flex">
                    <span className="px-3 py-2.5 bg-gray-200 border border-r-0 border-gray-300 text-gray-700 font-mono text-xs rounded-l-sm font-semibold">
                      +91
                    </span>
                    <input
                      type="tel"
                      required
                      maxLength={10}
                      value={formData.mobile}
                      onChange={(e) => setFormData({ ...formData, mobile: e.target.value })}
                      placeholder="9876543210"
                      className="flex-1 bg-white border border-gray-300 px-3.5 py-2.5 text-gray-900 placeholder:text-gray-400 focus:outline-none focus:border-black rounded-r-sm"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Step 2: Delivery Address */}
            <div className="bg-gray-50 border border-gray-200 p-6 sm:p-7 space-y-4 rounded-sm">
              <div className="flex items-center space-x-2 border-b border-gray-200 pb-3">
                <span className="w-5 h-5 rounded-full bg-black text-white text-[11px] font-mono font-bold flex items-center justify-center">
                  2
                </span>
                <h3 className="font-display font-bold uppercase text-sm tracking-wider text-gray-950">
                  Delivery Address
                </h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-mono">
                <div className="sm:col-span-2 space-y-1">
                  <label className="text-gray-700 uppercase tracking-wider block text-[11px] font-semibold">
                    Flat / House No. / Building Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.houseNumber}
                    onChange={(e) => setFormData({ ...formData, houseNumber: e.target.value })}
                    placeholder="e.g. Flat 402, Signature Heights"
                    className="w-full bg-white border border-gray-300 px-3.5 py-2.5 text-gray-900 placeholder:text-gray-400 focus:outline-none focus:border-black rounded-sm"
                  />
                </div>

                <div className="sm:col-span-2 space-y-1">
                  <label className="text-gray-700 uppercase tracking-wider block text-[11px] font-semibold">
                    Street, Area or Landmark *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.street}
                    onChange={(e) => setFormData({ ...formData, street: e.target.value })}
                    placeholder="e.g. Linking Road, Bandra West"
                    className="w-full bg-white border border-gray-300 px-3.5 py-2.5 text-gray-900 placeholder:text-gray-400 focus:outline-none focus:border-black rounded-sm"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-gray-700 uppercase tracking-wider block text-[11px] font-semibold">
                    City *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.city}
                    onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                    placeholder="e.g. Mumbai"
                    className="w-full bg-white border border-gray-300 px-3.5 py-2.5 text-gray-900 placeholder:text-gray-400 focus:outline-none focus:border-black rounded-sm"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-gray-700 uppercase tracking-wider block text-[11px] font-semibold">
                    State *
                  </label>
                  <select
                    value={formData.state}
                    onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                    className="w-full bg-white border border-gray-300 px-3.5 py-2.5 text-gray-900 focus:outline-none focus:border-black rounded-sm"
                  >
                    {indianStates.map((st) => (
                      <option key={st} value={st}>
                        {st}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-gray-700 uppercase tracking-wider block text-[11px] font-semibold">
                    6-Digit PIN Code *
                  </label>
                  <input
                    type="text"
                    required
                    maxLength={6}
                    value={formData.pincode}
                    onChange={(e) => setFormData({ ...formData, pincode: e.target.value })}
                    placeholder="e.g. 400050"
                    className="w-full bg-white border border-gray-300 px-3.5 py-2.5 text-gray-900 placeholder:text-gray-400 focus:outline-none focus:border-black rounded-sm"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-gray-700 uppercase tracking-wider block text-[11px] font-semibold">
                    Country
                  </label>
                  <input
                    type="text"
                    readOnly
                    value="India"
                    className="w-full bg-gray-100 border border-gray-300 px-3.5 py-2.5 text-gray-500 cursor-not-allowed rounded-sm font-semibold"
                  />
                </div>

                <div className="sm:col-span-2 space-y-1 pt-1">
                  <label className="text-gray-700 uppercase tracking-wider block text-[11px] font-semibold">
                    Special Delivery Instructions (Optional)
                  </label>
                  <input
                    type="text"
                    value={formData.notes}
                    onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                    placeholder="e.g. Call before arrival, leave with security guard"
                    className="w-full bg-white border border-gray-300 px-3.5 py-2.5 text-gray-900 placeholder:text-gray-400 focus:outline-none focus:border-black rounded-sm"
                  />
                </div>
              </div>
            </div>

            {/* Step 3: Payment (COD Only) */}
            <div className="bg-gray-50 border border-emerald-300 p-6 sm:p-7 space-y-3 rounded-sm">
              <div className="flex items-center space-x-2 border-b border-gray-200 pb-3">
                <span className="w-5 h-5 rounded-full bg-emerald-600 text-white text-[11px] font-mono font-bold flex items-center justify-center">
                  3
                </span>
                <h3 className="font-display font-bold uppercase text-sm tracking-wider text-gray-950">
                  Payment Method
                </h3>
              </div>

              <div className="p-4 border-2 border-emerald-600 bg-emerald-50/50 space-y-1.5 rounded-sm">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2.5">
                    <input
                      type="radio"
                      checked
                      readOnly
                      className="accent-emerald-600 w-4 h-4"
                    />
                    <span className="text-xs font-mono font-bold uppercase text-gray-900 tracking-wider">
                      CASH ON DELIVERY (COD) ONLY
                    </span>
                  </div>
                  <span className="text-[10px] font-mono uppercase bg-emerald-600 text-white font-bold px-2 py-0.5 rounded-xs">
                    ACTIVE
                  </span>
                </div>
                <p className="text-xs text-gray-600 font-sans pl-6 leading-relaxed">
                  Pay the exact order amount in cash to our courier agent when your package arrives at your doorstep. Zero online payment gateway friction.
                </p>
              </div>
            </div>

          </div>

          {/* Right Col: Live Order Review */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-gray-50 border border-gray-200 p-6 sm:p-7 space-y-5 rounded-sm shadow-xs sticky top-24">
              
              <h3 className="font-display font-bold uppercase text-base tracking-wider text-gray-950 border-b border-gray-200 pb-3">
                Order Items ({cart.reduce((t, i) => t + i.quantity, 0)})
              </h3>

              {/* Items List */}
              <div className="space-y-3 max-h-60 overflow-y-auto pr-1 divide-y divide-gray-100">
                {cart.map((item) => (
                  <div key={item.id} className="pt-2 first:pt-0 flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="w-12 h-16 bg-gray-100 border border-gray-200 shrink-0 overflow-hidden rounded-2xs">
                        <img src={item.product.images[0]} alt={item.product.name} className="w-full h-full object-cover" />
                      </div>
                      <div className="space-y-0.5">
                        <span className="font-semibold text-xs text-gray-900 line-clamp-1 block">
                          {item.product.name}
                        </span>
                        <div className="text-[10px] font-mono text-gray-500">
                          {item.size} • {item.color} • Qty {item.quantity}
                        </div>
                      </div>
                    </div>
                    <span className="font-mono text-xs font-bold text-gray-900">
                      ₹{(item.unitPrice * item.quantity).toLocaleString('en-IN')}
                    </span>
                  </div>
                ))}
              </div>

              {/* Calculations */}
              <div className="pt-3 border-t border-gray-200 space-y-2 font-mono text-xs text-gray-600">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="text-gray-900 font-bold">₹{subtotal.toLocaleString('en-IN')}</span>
                </div>

                {appliedCoupon && (
                  <div className="flex justify-between text-emerald-700">
                    <span>Coupon ({appliedCoupon.code})</span>
                    <span>-₹{discountAmount.toLocaleString('en-IN')}</span>
                  </div>
                )}

                <div className="flex justify-between">
                  <span>Shipping</span>
                  <span>{deliveryFee === 0 ? 'FREE' : `₹${deliveryFee}`}</span>
                </div>

                <div className="pt-2 border-t border-gray-200 flex justify-between text-base font-bold text-gray-950">
                  <span>TOTAL (COD)</span>
                  <span className="font-mono text-xl text-black">
                    ₹{grandTotal.toLocaleString('en-IN')}
                  </span>
                </div>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-4 bg-black text-white font-mono text-xs font-bold uppercase tracking-wider hover:bg-gray-800 transition-all shadow-md flex items-center justify-center space-x-2 disabled:opacity-50 rounded-sm"
              >
                {isSubmitting ? (
                  <span>PLACING ORDER...</span>
                ) : (
                  <>
                    <ShieldCheck className="w-4 h-4 text-emerald-400" />
                    <span>CONFIRM CASH ON DELIVERY ORDER</span>
                  </>
                )}
              </button>

              <div className="space-y-1 text-[11px] font-mono text-center text-gray-500">
                <p>✓ No advance payment required.</p>
                <p>🔒 256-Bit SSL Encrypted Information</p>
              </div>

            </div>
          </div>

        </div>
      </form>

    </div>
  );
}
