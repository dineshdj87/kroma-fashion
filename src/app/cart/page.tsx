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
      <div className="min-h-[75vh] flex flex-col items-center justify-center text-center px-4 py-20 max-w-xl mx-auto space-y-6">
        <div className="w-20 h-20 rounded-full border border-white/15 bg-obsidian-900 flex items-center justify-center text-metallic">
          <ShoppingBag className="w-8 h-8" />
        </div>
        <div className="space-y-2">
          <h1 className="font-display font-black text-2xl sm:text-3xl uppercase text-white tracking-tight">
            Your Shopping Bag is Empty
          </h1>
          <p className="text-xs sm:text-sm text-metallic-light font-light leading-relaxed">
            Discover our luxury Indian streetwear, oversized 280 GSM cotton tees, structured blazers, and Cash On Delivery collection.
          </p>
        </div>
        <div className="flex flex-col sm:flex-row gap-4 pt-4">
          <Link
            href="/collections/men"
            className="px-8 py-4 bg-white text-obsidian text-xs font-mono font-bold tracking-widest-xl uppercase hover:bg-metallic-light transition-all"
          >
            Explore Men's
          </Link>
          <Link
            href="/collections/women"
            className="px-8 py-4 border border-white/30 text-white text-xs font-mono font-bold tracking-widest-xl uppercase hover:bg-white/10 transition-all"
          >
            Explore Women's
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      
      {/* Page Title */}
      <div className="pb-8 border-b border-white/10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <span className="text-[10px] font-mono tracking-widest-xl uppercase text-metallic font-semibold">
            REVIEW YOUR ATELIER SELECTIONS
          </span>
          <h1 className="font-display font-black text-3xl sm:text-4xl uppercase text-white tracking-tight mt-1">
            SHOPPING <span className="text-chrome">BAG</span>
          </h1>
        </div>
        <button
          onClick={clearCart}
          className="text-xs font-mono text-red-400 hover:text-red-300 underline self-start sm:self-auto"
        >
          Clear Entire Bag
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pt-10">
        
        {/* Left Col: Cart Items */}
        <div className="lg:col-span-8 space-y-6">
          
          {/* Free Shipping Alert */}
          <div className="p-4 bg-obsidian-950 border border-white/10 font-mono text-xs flex items-center justify-between">
            {subtotal >= 1999 ? (
              <span className="text-emerald-400 flex items-center space-x-2">
                <ShieldCheck className="w-4 h-4" />
                <span>You qualify for Complimentary Pan-India Express Delivery!</span>
              </span>
            ) : (
              <span className="text-metallic-light">
                Add <strong className="text-white">₹{(1999 - subtotal).toLocaleString('en-IN')}</strong> more for FREE express shipping.
              </span>
            )}
            <span className="text-metallic-dark hidden sm:inline">100% Cash On Delivery</span>
          </div>

          <div className="divide-y divide-white/10 border-y border-white/10">
            {cart.map((item) => (
              <div key={item.id} className="py-6 flex flex-col sm:flex-row gap-6 items-start sm:items-center justify-between">
                
                <div className="flex items-center space-x-4">
                  <div className="w-20 h-28 bg-charcoal border border-white/10 shrink-0 overflow-hidden">
                    <img
                      src={item.product.images[0]}
                      alt={item.product.name}
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                  <div className="space-y-1">
                    <span className="text-[10px] font-mono text-metallic-dark uppercase">
                      {item.product.category}
                    </span>
                    <Link
                      href={`/products/${item.product.slug}`}
                      className="font-display text-sm font-semibold text-white hover:text-chrome transition-colors block"
                    >
                      {item.product.name}
                    </Link>
                    <div className="text-xs font-mono text-metallic-light space-x-3">
                      <span>Size: <strong className="text-white">{item.size}</strong></span>
                      <span>•</span>
                      <span>Color: <strong className="text-white">{item.color}</strong></span>
                    </div>
                    <div className="text-xs font-mono font-semibold text-white sm:hidden pt-1">
                      ₹{item.unitPrice.toLocaleString('en-IN')}
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between sm:justify-end space-x-6 w-full sm:w-auto pt-2 sm:pt-0">
                  {/* Quantity Stepper */}
                  <div className="flex items-center border border-white/20 bg-obsidian-950 font-mono text-xs">
                    <button
                      onClick={() => updateCartQuantity(item.id, item.quantity - 1)}
                      className="px-2.5 py-1 text-metallic hover:text-white"
                    >
                      <Minus className="w-3 h-3" />
                    </button>
                    <span className="px-3 py-1 text-white font-bold">{item.quantity}</span>
                    <button
                      onClick={() => updateCartQuantity(item.id, item.quantity + 1)}
                      className="px-2.5 py-1 text-metallic hover:text-white"
                    >
                      <Plus className="w-3 h-3" />
                    </button>
                  </div>

                  {/* Total Price */}
                  <div className="text-sm font-mono font-bold text-white min-w-[90px] text-right">
                    ₹{(item.unitPrice * item.quantity).toLocaleString('en-IN')}
                  </div>

                  {/* Delete */}
                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="p-1.5 text-metallic-dark hover:text-red-400 transition-colors"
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
              className="text-xs font-mono text-metallic hover:text-white flex items-center space-x-1"
            >
              <span>← Continue Exploring Catalog</span>
            </Link>
          </div>

        </div>

        {/* Right Col: Order Summary & Coupon */}
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-obsidian-900 border border-white/15 p-6 sm:p-8 space-y-6 shadow-xl">
            <h3 className="font-display font-bold uppercase text-base tracking-widest text-white border-b border-white/10 pb-4">
              Order Summary
            </h3>

            {/* Calculations */}
            <div className="space-y-3 font-mono text-xs text-metallic-light">
              <div className="flex justify-between">
                <span>Items Subtotal</span>
                <span className="text-white font-semibold">₹{subtotal.toLocaleString('en-IN')}</span>
              </div>

              {appliedCoupon && (
                <div className="flex justify-between text-emerald-400">
                  <div className="flex items-center space-x-1">
                    <span>Discount ({appliedCoupon.code})</span>
                    <button onClick={removeCoupon} className="text-red-400 text-[10px] underline ml-1">
                      remove
                    </button>
                  </div>
                  <span>-₹{discountAmount.toLocaleString('en-IN')}</span>
                </div>
              )}

              <div className="flex justify-between">
                <span>Pan-India Delivery</span>
                <span>{deliveryFee === 0 ? 'FREE' : `₹${deliveryFee}`}</span>
              </div>

              <div className="pt-4 border-t border-white/10 flex justify-between text-base font-display font-bold text-white">
                <span>ESTIMATED TOTAL</span>
                <span className="font-mono text-xl">₹{grandTotal.toLocaleString('en-IN')}</span>
              </div>

              <p className="text-[10px] text-metallic-dark pt-1">
                Cash On Delivery: Exact payment to be handed to courier agent at doorstep.
              </p>
            </div>

            {/* Coupon Code Input */}
            <div className="pt-4 border-t border-white/10 space-y-2">
              <span className="text-[10px] font-mono uppercase text-metallic-dark block tracking-wider">
                Redeem Privilege / Promo Code
              </span>
              <form onSubmit={handleApply} className="flex gap-2">
                <input
                  type="text"
                  value={couponInput}
                  onChange={(e) => setCouponInput(e.target.value.toUpperCase())}
                  placeholder="e.g. KROMA10"
                  className="flex-1 bg-obsidian-950 border border-white/20 px-3 py-2 text-xs font-mono uppercase tracking-wider text-white placeholder:text-metallic-dark focus:outline-none focus:border-white"
                />
                <button
                  type="submit"
                  className="px-4 py-2 bg-white text-obsidian text-xs font-mono font-bold uppercase tracking-wider hover:bg-metallic-light transition-all"
                >
                  Apply
                </button>
              </form>

              {couponMsg && (
                <p className={`text-[11px] font-mono ${couponMsg.error ? 'text-red-400' : 'text-emerald-400'}`}>
                  {couponMsg.text}
                </p>
              )}

              {/* Quick Coupon Suggestions */}
              <div className="flex flex-wrap gap-1.5 pt-2">
                {['KROMA10', 'FIRST15', 'FESTIVE20'].map((code) => (
                  <button
                    key={code}
                    onClick={() => {
                      setCouponInput(code);
                      applyCoupon(code);
                    }}
                    className="text-[10px] font-mono px-2 py-0.5 border border-white/10 text-metallic hover:text-white hover:border-white/30"
                  >
                    {code} (10-20% OFF)
                  </button>
                ))}
              </div>
            </div>

            {/* Checkout CTA */}
            <div className="pt-4">
              <Link
                href="/checkout"
                className="w-full py-4 bg-white text-obsidian font-mono text-xs font-bold uppercase tracking-widest-xl hover:bg-metallic-light transition-all shadow-2xl flex items-center justify-center space-x-2 text-center"
              >
                <span>PROCEED TO COD CHECKOUT</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="pt-2 text-[10px] font-mono text-metallic-dark flex items-center justify-center space-x-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
              <span>100% Cash On Delivery Only • Zero Online Gateway Risk</span>
            </div>

          </div>
        </div>

      </div>

    </div>
  );
}
