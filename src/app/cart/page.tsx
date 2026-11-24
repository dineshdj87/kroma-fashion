'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Trash2, Plus, Minus, ArrowRight, ShieldCheck, Tag, ShoppingBag } from 'lucide-react';
import { useStore } from '@/context/StoreContext';

export default function CartPage() {
  const {
    cart,
    subtotal,
    discountAmount,
    deliveryFee,
    grandTotal,
    appliedCoupon,
    updateCartQuantity,
    removeFromCart,
    clearCart,
    applyCoupon,
    removeCoupon
  } = useStore();

  const [couponInput, setCouponInput] = useState('');
  const [couponMsg, setCouponMsg] = useState<{ text: string; error?: boolean } | null>(null);

  const handleApply = (e: React.FormEvent) => {
    e.preventDefault();
    if (!couponInput) return;
    const res = applyCoupon(couponInput);
    setCouponMsg({ text: res.message, error: !res.success });
    if (res.success) setCouponInput('');
  };

  if (cart.length === 0) {
    return (
      <div className="min-h-[75vh] flex flex-col items-center justify-center text-center px-4 py-20 max-w-xl mx-auto space-y-5 bg-white text-gray-900">
        <div className="w-20 h-20 rounded-full border border-gray-200 bg-gray-50 flex items-center justify-center text-gray-400">
          <ShoppingBag className="w-8 h-8" />
        </div>
        <div className="space-y-2">
          <h1 className="font-display font-black text-2xl sm:text-3xl uppercase text-gray-950 tracking-tight">
            Your Shopping Bag is Empty
          </h1>
          <p className="text-xs sm:text-sm text-gray-600 font-normal leading-relaxed">
            Explore our oversized tees, cargo pants, hoodies, and jackets with 100% Cash on Delivery across India.
          </p>
        </div>
        <div className="flex flex-col sm:flex-row gap-3 pt-2">
          <Link
            href="/collections/men"
            className="px-8 py-3.5 bg-black text-white text-xs font-mono font-bold tracking-wider uppercase hover:bg-gray-800 transition-all rounded-sm"
          >
            Shop Men's Clothing
          </Link>
          <Link
            href="/collections/women"
            className="px-8 py-3.5 border border-gray-300 text-gray-900 text-xs font-mono font-bold tracking-wider uppercase hover:border-black transition-all rounded-sm"
          >
            Shop Women's Clothing
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 bg-white text-gray-900">
      
      {/* Page Title */}
      <div className="pb-6 border-b border-gray-200 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <span className="text-xs font-mono tracking-wider uppercase text-gray-500 font-semibold">
            Order Review
          </span>
          <h1 className="font-display font-black text-3xl sm:text-4xl uppercase text-gray-950 tracking-tight mt-1">
            Shopping Bag
          </h1>
        </div>
        <button
          onClick={clearCart}
          className="text-xs font-mono text-red-600 hover:text-red-700 underline self-start sm:self-auto font-medium"
        >
          Clear Entire Bag
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pt-8">
        
        {/* Left Col: Cart Items */}
        <div className="lg:col-span-8 space-y-6">
          
          {/* Free Shipping Alert */}
          <div className="p-4 bg-gray-50 border border-gray-200 font-mono text-xs flex items-center justify-between rounded-sm">
            {subtotal >= 1999 ? (
              <span className="text-emerald-700 font-semibold flex items-center space-x-2">
                <ShieldCheck className="w-4 h-4" />
                <span>You qualify for FREE Pan-India Delivery!</span>
              </span>
            ) : (
              <span className="text-gray-600">
                Add <strong className="text-black">₹{(1999 - subtotal).toLocaleString('en-IN')}</strong> more for free express shipping.
              </span>
            )}
            <span className="text-gray-500 hidden sm:inline">100% Cash On Delivery Available</span>
          </div>

          <div className="divide-y divide-gray-200 border-y border-gray-200">
            {cart.map((item) => (
              <div key={item.id} className="py-6 flex flex-col sm:flex-row gap-6 items-start sm:items-center justify-between">
                
                <div className="flex items-center space-x-4">
                  <div className="w-20 h-26 bg-gray-100 border border-gray-200 shrink-0 overflow-hidden rounded-sm">
                    <img
                      src={item.product.images[0]}
                      alt={item.product.name}
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                  <div className="space-y-1">
                    <span className="text-[10px] font-mono text-gray-500 uppercase">
                      {item.product.category}
                    </span>
                    <Link
                      href={`/products/${item.product.slug}`}
                      className="font-semibold text-sm text-gray-900 hover:text-black transition-colors block"
                    >
                      {item.product.name}
                    </Link>
                    <div className="text-xs font-mono text-gray-600 space-x-2">
                      <span>Size: <strong className="text-black">{item.size}</strong></span>
                      <span>•</span>
                      <span>Color: <strong className="text-black">{item.color}</strong></span>
                    </div>
                    <div className="text-xs font-mono font-bold text-gray-950 sm:hidden pt-1">
                      ₹{item.unitPrice.toLocaleString('en-IN')}
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between sm:justify-end space-x-6 w-full sm:w-auto pt-2 sm:pt-0">
                  {/* Quantity Stepper */}
                  <div className="flex items-center border border-gray-300 bg-white font-mono text-xs rounded-sm">
                    <button
                      onClick={() => updateCartQuantity(item.id, item.quantity - 1)}
                      className="px-2.5 py-1 text-gray-600 hover:text-black"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="px-3 py-1 text-black font-bold">{item.quantity}</span>
                    <button
                      onClick={() => updateCartQuantity(item.id, item.quantity + 1)}
                      className="px-2.5 py-1 text-gray-600 hover:text-black"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  {/* Total Price */}
                  <div className="text-sm font-mono font-bold text-gray-950 min-w-[90px] text-right">
                    ₹{(item.unitPrice * item.quantity).toLocaleString('en-IN')}
                  </div>

                  {/* Delete */}
                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="p-1.5 text-gray-400 hover:text-red-500 transition-colors"
                    title="Remove item"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

              </div>
            ))}
          </div>

          <div className="pt-2">
            <Link
              href="/collections/men"
              className="text-xs font-mono text-gray-600 hover:text-black flex items-center space-x-1"
            >
              <span>← Continue Shopping</span>
            </Link>
          </div>

        </div>

        {/* Right Col: Order Summary & Coupon */}
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-gray-50 border border-gray-200 p-6 sm:p-7 space-y-6 rounded-sm shadow-xs">
            <h3 className="font-display font-bold uppercase text-base tracking-wider text-gray-950 border-b border-gray-200 pb-3">
              Order Summary
            </h3>

            {/* Calculations */}
            <div className="space-y-3 font-mono text-xs text-gray-600">
              <div className="flex justify-between">
                <span>Items Subtotal</span>
                <span className="text-gray-950 font-bold">₹{subtotal.toLocaleString('en-IN')}</span>
              </div>

              {appliedCoupon && (
                <div className="flex justify-between text-emerald-700">
                  <div className="flex items-center space-x-1">
                    <span>Discount ({appliedCoupon.code})</span>
                    <button onClick={removeCoupon} className="text-red-500 text-[10px] underline ml-1">
                      remove
                    </button>
                  </div>
                  <span>-₹{discountAmount.toLocaleString('en-IN')}</span>
                </div>
              )}

              <div className="flex justify-between">
                <span>Shipping Charges</span>
                <span>{deliveryFee === 0 ? 'FREE' : `₹${deliveryFee}`}</span>
              </div>

              <div className="pt-3 border-t border-gray-200 flex justify-between text-base font-bold text-gray-950">
                <span>TOTAL (COD)</span>
                <span className="font-mono text-xl">₹{grandTotal.toLocaleString('en-IN')}</span>
              </div>

              <p className="text-[11px] text-gray-500 pt-1 leading-relaxed">
                Pay with cash directly to the courier agent when parcel arrives at your address.
              </p>
            </div>

            {/* Coupon Code Input */}
            <div className="pt-4 border-t border-gray-200 space-y-2">
              <span className="text-xs font-mono uppercase text-gray-700 block tracking-wider font-semibold">
                Have a Coupon Code?
              </span>
              <form onSubmit={handleApply} className="flex gap-2">
                <input
                  type="text"
                  value={couponInput}
                  onChange={(e) => setCouponInput(e.target.value.toUpperCase())}
                  placeholder="e.g. KROMA10"
                  className="flex-1 bg-white border border-gray-300 px-3 py-2 text-xs font-mono uppercase tracking-wider text-gray-900 placeholder:text-gray-400 focus:outline-none focus:border-black rounded-sm"
                />
                <button
                  type="submit"
                  className="px-4 py-2 bg-black text-white text-xs font-mono font-bold uppercase tracking-wider hover:bg-gray-800 transition-all rounded-sm"
                >
                  Apply
                </button>
              </form>

              {couponMsg && (
                <p className={`text-xs font-mono ${couponMsg.error ? 'text-red-600' : 'text-emerald-700 font-semibold'}`}>
                  {couponMsg.text}
                </p>
              )}

              {/* Quick Coupon Suggestions */}
              <div className="flex flex-wrap gap-1.5 pt-1">
                {['KROMA10', 'FIRST15', 'FESTIVE20'].map((code) => (
                  <button
                    key={code}
                    onClick={() => {
                      setCouponInput(code);
                      applyCoupon(code);
                    }}
                    className="text-[11px] font-mono px-2 py-0.5 border border-gray-300 text-gray-700 hover:border-black hover:text-black bg-white rounded-xs"
                  >
                    {code}
                  </button>
                ))}
              </div>
            </div>

            {/* Checkout CTA */}
            <div className="pt-2">
              <Link
                href="/checkout"
                className="w-full py-4 bg-black text-white font-mono text-xs font-bold uppercase tracking-wider hover:bg-gray-800 transition-all shadow-md flex items-center justify-center space-x-2 text-center rounded-sm"
              >
                <span>PROCEED TO CASH ON DELIVERY</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="pt-1 text-[11px] font-mono text-gray-500 flex items-center justify-center space-x-1.5">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              <span>100% Cash On Delivery Verified • No Online Gateway</span>
            </div>

          </div>
        </div>

      </div>

    </div>
  );
}
