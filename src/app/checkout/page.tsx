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
  IndianRupee,
  Sparkles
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
    landmark: savedAddresses[0]?.landmark || '',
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
        <h2 className="font-black text-2xl uppercase tracking-wider text-black font-sans">
          Your Bag is Empty
        </h2>
        <p className="text-xs text-gray-500 leading-relaxed font-medium">
          &quot;Nothing here. Even your ex moved on faster.&quot; Add some streetwear fits before proceeding to checkout.
        </p>
        <Link
          href="/collections/men"
          className="px-6 py-3 bg-black text-white text-xs font-black uppercase tracking-wider hover:bg-gray-800 transition-all rounded-xs shadow-sm"
        >
          Browse Men&apos;s Streetwear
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
            landmark: formData.landmark,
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
          landmark: formData.landmark,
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
          colors: ['#000000', '#FFD900', '#018849'],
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
      <div className="min-h-[85vh] flex items-center justify-center py-12 px-4 bg-white text-gray-900">
        <div className="max-w-2xl w-full bg-white p-6 sm:p-10 border border-gray-200 text-center space-y-6 animate-in zoom-in-95 duration-200 shadow-xl rounded-xs">
          
          <div className="w-16 h-16 rounded-full border border-emerald-300 bg-emerald-50 mx-auto flex items-center justify-center text-emerald-600 shadow-xs">
            <CheckCircle2 className="w-9 h-9" />
          </div>

          <div className="space-y-1.5">
            <span className="text-xs font-mono tracking-wider uppercase text-[#018849] font-black">
              ORDER CONFIRMED • 100% CASH ON DELIVERY
            </span>
            <h1 className="font-sans font-black text-2xl sm:text-3xl uppercase text-black">
              &quot;Excellent taste. Your order is officially in motion.&quot;
            </h1>
            <p className="text-xs sm:text-sm text-gray-600 font-mono">
              ORDER NUMBER: <strong className="text-black text-base font-bold bg-[#FFD900] px-2 py-0.5 rounded-xs">{placedOrder.orderNumber}</strong>
            </p>
          </div>

          <div className="bg-[#F8F9FA] p-5 sm:p-6 border border-gray-200 text-left font-mono text-xs space-y-3 text-gray-700 rounded-xs">
            <div className="flex justify-between text-gray-900 border-b border-gray-200 pb-2">
              <span className="uppercase text-gray-500 font-semibold">Payment Method</span>
              <span className="text-[#018849] font-extrabold">Cash On Delivery (Payment Pending)</span>
            </div>
            <div className="flex justify-between border-b border-gray-200 pb-2">
              <span className="uppercase text-gray-500 font-semibold">Amount to Pay upon Delivery</span>
              <span className="text-black font-black text-base">₹{placedOrder.totalAmount.toLocaleString('en-IN')}</span>
            </div>
            <div className="flex justify-between border-b border-gray-200 pb-2">
              <span className="uppercase text-gray-500 font-semibold">Expected Doorstep Delivery</span>
              <span className="text-black font-bold">{placedOrder.expectedDelivery}</span>
            </div>
            <div className="pt-1 text-[11px] space-y-1 text-gray-600">
              <p>Courier Tracking: <strong className="text-black">{placedOrder.trackingNumber}</strong></p>
              <p>Recipient: <strong className="text-black">{placedOrder.customerName} (+91 {placedOrder.customerMobile})</strong></p>
              <p>Email: <strong className="text-black">{placedOrder.customerEmail}</strong></p>
              <p className="pt-1">
                Delivery Address: {placedOrder.shippingAddress.houseNumber}, {placedOrder.shippingAddress.street}, {placedOrder.shippingAddress.city}, {placedOrder.shippingAddress.state} – {placedOrder.shippingAddress.pincode}
              </p>
            </div>
          </div>

          {/* COD Doorstep Reminder */}
          <div className="p-3 bg-[#FFF9D2] border border-[#FFD900] text-black text-xs text-left rounded-xs flex items-start space-x-2">
            <Truck className="w-4 h-4 text-black shrink-0 mt-0.5" />
            <p className="font-medium">
              <strong>Doorstep Payment:</strong> Please keep exact cash of ₹{placedOrder.totalAmount.toLocaleString('en-IN')} or have your UPI scanner ready when the BlueDart/Delhivery delivery agent arrives.
            </p>
          </div>

          {/* Ordered Items Preview */}
          <div className="text-left space-y-2 pt-2 border-t border-gray-200">
            <span className="text-xs font-mono uppercase text-gray-500 tracking-wider block font-bold">
              Items Ordered ({placedOrder.items.length})
            </span>
            <div className="space-y-2 max-h-44 overflow-y-auto pr-1">
              {placedOrder.items.map((item, idx) => (
                <div key={idx} className="flex justify-between items-center text-xs font-mono py-1.5 border-b border-gray-100 last:border-0">
                  <div className="flex items-center space-x-2">
                    <img src={item.image} alt={item.name} className="w-8 h-10 object-cover border border-gray-200 rounded-2xs" />
                    <div>
                      <span className="text-gray-900 block font-bold line-clamp-1">{item.name}</span>
                      <span className="text-gray-500 text-[10px]">{item.size} • {item.color} • Qty {item.quantity}</span>
                    </div>
                  </div>
                  <span className="text-black font-extrabold">₹{item.totalPrice.toLocaleString('en-IN')}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-4 flex flex-col sm:flex-row gap-3">
            <Link
              href={`/track-order?id=${placedOrder.orderNumber}`}
              className="flex-1 py-3.5 bg-black hover:bg-[#018849] text-white font-sans text-xs uppercase tracking-wider font-black transition-all text-center rounded-xs shadow-md"
            >
              Track Your Order Now →
            </Link>

            <Link
              href="/"
              className="flex-1 py-3.5 border border-gray-300 text-black font-sans text-xs uppercase tracking-wider font-bold hover:border-black transition-all text-center rounded-xs"
            >
              Continue Shopping
            </Link>
          </div>

        </div>
      </div>
    );
  }

  // CHECKOUT FORM
  return (
    <div className="min-h-screen py-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 bg-white text-gray-900">
      
      {/* Title */}
      <div className="mb-8 border-b border-gray-200 pb-4">
        <span className="text-xs font-mono tracking-wider uppercase text-gray-500 font-bold">
          Cash On Delivery Checkout
        </span>
        <h1 className="font-sans font-black text-2xl sm:text-3xl uppercase text-black mt-1">
          &quot;One step closer to looking dangerously good.&quot;
        </h1>
        <p className="text-xs text-gray-600 mt-1 font-medium">
          Pay in cash upon doorstep delivery • Zero advance payment required
        </p>
      </div>

      {errorMessage && (
        <div className="mb-6 p-4 bg-red-50 border border-red-200 text-red-800 text-xs font-mono flex items-center space-x-3 rounded-xs">
          <AlertCircle className="w-5 h-5 text-red-600 shrink-0" />
          <span>{errorMessage}</span>
        </div>
      )}

      <form onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left Col: Customer & Shipping Information */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Step 1: Contact Details */}
            <div className="bg-[#F8F9FA] border border-gray-200 p-5 sm:p-6 space-y-4 rounded-xs">
              <div className="flex items-center space-x-2 border-b border-gray-200 pb-3">
                <span className="w-5 h-5 rounded-full bg-black text-white text-[11px] font-mono font-bold flex items-center justify-center">
                  1
                </span>
                <h3 className="font-sans font-black uppercase text-sm tracking-wider text-black">
                  Customer Information
                </h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-sans">
                <div className="sm:col-span-2 space-y-1">
                  <label className="text-black uppercase tracking-wider block text-[11px] font-bold">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    placeholder="e.g. Aarav Sharma"
                    className="w-full bg-white border border-gray-300 px-3.5 py-2.5 text-black placeholder:text-gray-400 focus:outline-none focus:border-black rounded-xs"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-black uppercase tracking-wider block text-[11px] font-bold">
                    Email Address (for order tracking) *
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="client@example.com"
                    className="w-full bg-white border border-gray-300 px-3.5 py-2.5 text-black placeholder:text-gray-400 focus:outline-none focus:border-black rounded-xs"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-black uppercase tracking-wider block text-[11px] font-bold">
                    Mobile Number (10 digits for COD call) *
                  </label>
                  <div className="flex">
                    <span className="px-3 py-2.5 bg-gray-200 border border-r-0 border-gray-300 text-black font-mono text-xs rounded-l-xs font-bold">
                      +91
                    </span>
                    <input
                      type="tel"
                      required
                      maxLength={10}
                      value={formData.mobile}
                      onChange={(e) => setFormData({ ...formData, mobile: e.target.value })}
                      placeholder="9876543210"
                      className="flex-1 bg-white border border-gray-300 px-3.5 py-2.5 text-black placeholder:text-gray-400 focus:outline-none focus:border-black rounded-r-xs font-mono"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Step 2: Delivery Address */}
            <div className="bg-[#F8F9FA] border border-gray-200 p-5 sm:p-6 space-y-4 rounded-xs">
              <div className="flex items-center space-x-2 border-b border-gray-200 pb-3">
                <span className="w-5 h-5 rounded-full bg-black text-white text-[11px] font-mono font-bold flex items-center justify-center">
                  2
                </span>
                <h3 className="font-sans font-black uppercase text-sm tracking-wider text-black">
                  Doorstep Delivery Address
                </h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-sans">
                <div className="sm:col-span-2 space-y-1">
                  <label className="text-black uppercase tracking-wider block text-[11px] font-bold">
                    Flat / House No. / Building Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.houseNumber}
                    onChange={(e) => setFormData({ ...formData, houseNumber: e.target.value })}
                    placeholder="e.g. Flat 402, Signature Heights"
                    className="w-full bg-white border border-gray-300 px-3.5 py-2.5 text-black placeholder:text-gray-400 focus:outline-none focus:border-black rounded-xs"
                  />
                </div>

                <div className="sm:col-span-2 space-y-1">
                  <label className="text-black uppercase tracking-wider block text-[11px] font-bold">
                    Street, Area or Colony *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.street}
                    onChange={(e) => setFormData({ ...formData, street: e.target.value })}
                    placeholder="e.g. Linking Road, Bandra West"
                    className="w-full bg-white border border-gray-300 px-3.5 py-2.5 text-black placeholder:text-gray-400 focus:outline-none focus:border-black rounded-xs"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-black uppercase tracking-wider block text-[11px] font-bold">
                    Landmark (Optional)
                  </label>
                  <input
                    type="text"
                    value={formData.landmark}
                    onChange={(e) => setFormData({ ...formData, landmark: e.target.value })}
                    placeholder="e.g. Near National College"
                    className="w-full bg-white border border-gray-300 px-3.5 py-2.5 text-black placeholder:text-gray-400 focus:outline-none focus:border-black rounded-xs"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-black uppercase tracking-wider block text-[11px] font-bold">
                    City *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.city}
                    onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                    placeholder="e.g. Mumbai"
                    className="w-full bg-white border border-gray-300 px-3.5 py-2.5 text-black placeholder:text-gray-400 focus:outline-none focus:border-black rounded-xs"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-black uppercase tracking-wider block text-[11px] font-bold">
                    State *
                  </label>
                  <select
                    value={formData.state}
                    onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                    className="w-full bg-white border border-gray-300 px-3.5 py-2.5 text-black focus:outline-none focus:border-black rounded-xs"
                  >
                    {indianStates.map((st) => (
                      <option key={st} value={st}>
                        {st}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-black uppercase tracking-wider block text-[11px] font-bold">
                    6-Digit Postal PIN Code *
                  </label>
                  <input
                    type="text"
                    required
                    maxLength={6}
                    value={formData.pincode}
                    onChange={(e) => setFormData({ ...formData, pincode: e.target.value })}
                    placeholder="e.g. 400050"
                    className="w-full bg-white border border-gray-300 px-3.5 py-2.5 text-black placeholder:text-gray-400 focus:outline-none focus:border-black rounded-xs font-mono"
                  />
                </div>

                <div className="sm:col-span-2 space-y-1 pt-1">
                  <label className="text-black uppercase tracking-wider block text-[11px] font-bold">
                    Delivery Notes / Special Instructions
                  </label>
                  <input
                    type="text"
                    value={formData.notes}
                    onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                    placeholder="e.g. Call before arrival, leave with security guard"
                    className="w-full bg-white border border-gray-300 px-3.5 py-2.5 text-black placeholder:text-gray-400 focus:outline-none focus:border-black rounded-xs"
                  />
                </div>
              </div>
            </div>

            {/* Step 3: Payment Method (Cash on Delivery ONLY) */}
            <div className="bg-[#F8F9FA] border-2 border-[#018849] p-5 sm:p-6 space-y-3 rounded-xs">
              <div className="flex items-center space-x-2 border-b border-gray-200 pb-3">
                <span className="w-5 h-5 rounded-full bg-[#018849] text-white text-[11px] font-mono font-bold flex items-center justify-center">
                  3
                </span>
                <h3 className="font-sans font-black uppercase text-sm tracking-wider text-black">
                  Payment Method
                </h3>
              </div>

              <div className="p-4 border border-[#018849] bg-emerald-50/50 space-y-1.5 rounded-xs">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2.5">
                    <input
                      type="radio"
                      checked
                      readOnly
                      className="accent-[#018849] w-4 h-4"
                    />
                    <span className="text-xs font-bold uppercase text-black tracking-wider">
                      CASH ON DELIVERY (COD) ONLY
                    </span>
                  </div>
                  <span className="text-[10px] uppercase bg-[#018849] text-white font-extrabold px-2 py-0.5 rounded-xs">
                    ZERO ADVANCE
                  </span>
                </div>
                <p className="text-[11px] text-gray-600 pl-6">
                  No credit card or online payment required. Inspect your package and pay cash or UPI to the courier agent upon doorstep arrival.
                </p>
              </div>
            </div>

          </div>

          {/* Right Col: Order Summary */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-[#F8F9FA] border border-gray-200 p-6 rounded-xs sticky top-24 space-y-5">
              
              <div className="flex items-center justify-between border-b border-gray-200 pb-3">
                <h3 className="font-sans font-black uppercase text-sm tracking-wider text-black">
                  Order Summary ({cart.reduce((t, i) => t + i.quantity, 0)})
                </h3>
                <Link href="/cart" className="text-xs font-bold text-gray-500 hover:text-black underline">
                  Edit
                </Link>
              </div>

              {/* Items List */}
              <div className="space-y-3 max-h-60 overflow-y-auto pr-1">
                {cart.map((item) => (
                  <div key={item.id} className="flex space-x-3 text-xs border-b border-gray-100 pb-2.5 last:border-0">
                    <img
                      src={item.product.images[0]}
                      alt={item.product.name}
                      className="w-12 h-14 object-cover border border-gray-200 rounded-2xs"
                    />
                    <div className="flex-1 flex flex-col justify-between">
                      <div>
                        <h4 className="font-bold text-black line-clamp-1">{item.product.name}</h4>
                        <span className="text-gray-500 text-[10px]">
                          {item.size} • {item.color} • Qty {item.quantity}
                        </span>
                      </div>
                      <span className="font-black text-black">
                        ₹{(item.unitPrice * item.quantity).toLocaleString('en-IN')}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Price Breakdown */}
              <div className="border-t border-gray-200 pt-3 space-y-2 text-xs font-medium">
                <div className="flex justify-between text-gray-600">
                  <span>Bag Subtotal</span>
                  <span className="font-bold text-black">₹{subtotal.toLocaleString('en-IN')}</span>
                </div>

                {discountAmount > 0 && (
                  <div className="flex justify-between text-[#018849] font-bold">
                    <span>Discount {appliedCoupon && `(${appliedCoupon.code})`}</span>
                    <span>-₹{discountAmount.toLocaleString('en-IN')}</span>
                  </div>
                )}

                <div className="flex justify-between text-gray-600">
                  <span>Shipping Charges</span>
                  <span>{deliveryFee === 0 ? <strong className="text-[#018849]">FREE</strong> : `₹${deliveryFee}`}</span>
                </div>

                <div className="flex justify-between text-base font-black text-black pt-2 border-t border-gray-200">
                  <span>Total Payable (COD)</span>
                  <span className="text-lg font-black text-black">₹{grandTotal.toLocaleString('en-IN')}</span>
                </div>
              </div>

              {/* Submit CTA Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-4 bg-[#018849] hover:bg-[#016F3C] text-white font-sans font-black text-xs uppercase tracking-widest rounded-xs transition-all shadow-md flex items-center justify-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? (
                  <span>CONFIRMING ORDER...</span>
                ) : (
                  <>
                    <span>PLACE CASH ON DELIVERY ORDER</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>

              <div className="text-center space-y-1">
                <p className="text-[10px] text-gray-500 font-bold flex items-center justify-center space-x-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#018849]" />
                  <span>100% Doorstep Cash On Delivery • 14-Day Free Exchange</span>
                </p>
              </div>

            </div>
          </div>

        </div>
      </form>

    </div>
  );
}
