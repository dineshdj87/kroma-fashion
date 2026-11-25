'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { X, Trash2, ArrowRight, ShieldCheck, ShoppingBag, Plus, Minus, Tag, Truck } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export const CartDrawer: React.FC = () => {
  const router = useRouter();
  const {
    isCartOpen,
    setIsCartOpen,
    cart,
    subtotal,
    discountAmount,
    deliveryFee,
    grandTotal,
    updateCartQuantity,
    removeFromCart,
    appliedCoupon,
    applyCoupon,
    removeCoupon
  } = useStore();

  const [couponInput, setCouponInput] = useState('');

  if (!isCartOpen) return null;

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (!couponInput.trim()) return;
    applyCoupon(couponInput.trim());
    setCouponInput('');
  };

  const handleProceedToCheckout = () => {
    setIsCartOpen(false);
    router.push('/checkout');
  };

  const totalItemCount = cart.reduce((t, i) => t + i.quantity, 0);

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Dark backdrop */}
      <div
        className="absolute inset-0 bg-black/70 backdrop-blur-xs transition-opacity animate-in fade-in duration-200"
        onClick={() => setIsCartOpen(false)}
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-6 sm:pl-10">
        <div className="w-screen max-w-md bg-white border-l border-gray-200 flex flex-col justify-between shadow-2xl animate-in slide-in-from-right duration-250 text-gray-900">
          
          {/* Header */}
          <div className="p-4 sm:p-5 border-b border-gray-200 flex items-center justify-between bg-white">
            <div className="flex items-center space-x-2">
              <ShoppingBag className="w-5 h-5 text-black stroke-[2.5]" />
              <h2 className="font-black uppercase text-sm sm:text-base tracking-wider text-black">
                Shopping Bag ({totalItemCount})
              </h2>
            </div>
            <button
              onClick={() => setIsCartOpen(false)}
              className="p-1.5 text-gray-400 hover:text-black transition-colors rounded-full hover:bg-gray-100"
              aria-label="Close cart drawer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Delivery Progress Bar */}
          <div className="px-4 py-2.5 bg-[#F8F9FA] border-b border-gray-200 text-xs font-semibold">
            {subtotal >= 999 ? (
              <span className="text-[#018849] font-bold flex items-center space-x-1.5">
                <ShieldCheck className="w-4 h-4 shrink-0" />
                <span>You unlocked FREE Express Delivery across India!</span>
              </span>
            ) : (
              <div className="space-y-1">
                <span className="text-gray-700 block">
                  Add <strong className="text-black font-extrabold">₹{(999 - subtotal).toLocaleString('en-IN')}</strong> more for FREE Express Shipping
                </span>
                <div className="w-full bg-gray-200 h-1.5 rounded-full overflow-hidden">
                  <div
                    className="bg-[#018849] h-full transition-all duration-300"
                    style={{ width: `${Math.min(100, (subtotal / 999) * 100)}%` }}
                  />
                </div>
              </div>
            )}
          </div>

          {/* Cart Items List */}
          <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-4">
            {cart.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center space-y-3 py-16 text-gray-500">
                <div className="w-16 h-16 rounded-full bg-[#F7F3ED] flex items-center justify-center mb-1">
                  <ShoppingBag className="w-8 h-8 text-gray-400 stroke-[1.5]" />
                </div>
                <p className="font-black text-sm tracking-wider uppercase text-black">
                  Your Bag is Empty
                </p>
                <p className="text-xs max-w-xs text-gray-600 leading-relaxed font-medium">
                  &quot;Nothing here. Even your ex moved on faster.&quot;
                </p>
                <div className="pt-2">
                  <button
                    onClick={() => setIsCartOpen(false)}
                    className="px-6 py-2.5 bg-black text-white text-xs font-black tracking-wider uppercase hover:bg-gray-800 transition-all rounded-xs shadow-sm"
                  >
                    Start Shopping
                  </button>
                </div>
              </div>
            ) : (
              cart.map((item) => (
                <div
                  key={item.id}
                  className="flex space-x-3 p-3 bg-white border border-gray-200 rounded-xs shadow-2xs hover:border-gray-300 transition-colors"
                >
                  {/* Thumbnail */}
                  <div className="w-20 h-24 bg-[#F8F9FA] shrink-0 border border-gray-100 overflow-hidden">
                    <img
                      src={item.product.images[0]}
                      alt={item.product.name}
                      className="w-full h-full object-cover object-top"
                    />
                  </div>

                  {/* Info */}
                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between">
                        <span className="text-[10px] font-bold text-gray-500 uppercase tracking-wide">
                          {item.product.category}
                        </span>
                        <button
                          onClick={() => removeFromCart(item.id)}
                          className="text-gray-400 hover:text-red-500 transition-colors p-0.5"
                          title="Remove item"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      <h3 className="text-xs font-bold text-black line-clamp-1 mt-0.5">
                        {item.product.name}
                      </h3>

                      <div className="flex items-center space-x-2 text-[11px] text-gray-600 font-medium mt-0.5">
                        <span>Size: <strong className="text-black font-bold">{item.size}</strong></span>
                        <span>•</span>
                        <span>Color: <strong className="text-black font-bold">{item.color}</strong></span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-2">
                      {/* Quantity Controls */}
                      <div className="flex items-center border border-gray-300 rounded-xs">
                        <button
                          onClick={() => updateCartQuantity(item.id, item.quantity - 1)}
                          className="p-1 hover:bg-gray-100 text-gray-700"
                          aria-label="Decrease quantity"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="px-2.5 text-xs font-extrabold text-black">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateCartQuantity(item.id, item.quantity + 1)}
                          className="p-1 hover:bg-gray-100 text-gray-700"
                          aria-label="Increase quantity"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>

                      {/* Price */}
                      <div className="text-right">
                        <span className="text-xs font-black text-black">
                          ₹{(item.unitPrice * item.quantity).toLocaleString('en-IN')}
                        </span>
                      </div>
                    </div>

                  </div>
                </div>
              ))
            )}
          </div>

          {/* Footer Checkout Summary */}
          {cart.length > 0 && (
            <div className="p-4 sm:p-5 border-t border-gray-200 bg-[#F8F9FA] space-y-3">
              
              {/* Coupon input */}
              <form onSubmit={handleApplyCoupon} className="flex space-x-2">
                <div className="relative flex-1">
                  <Tag className="w-4 h-4 text-gray-400 absolute left-2.5 top-2.5" />
                  <input
                    type="text"
                    value={couponInput}
                    onChange={(e) => setCouponInput(e.target.value.toUpperCase())}
                    placeholder="Coupon: KROMA10, FIRSTFIT"
                    className="w-full pl-8 pr-3 py-1.5 bg-white border border-gray-300 rounded-xs text-xs font-mono uppercase focus:outline-none focus:border-black"
                  />
                </div>
                <button
                  type="submit"
                  className="px-3.5 py-1.5 bg-black text-white text-xs font-bold uppercase rounded-xs hover:bg-gray-800"
                >
                  Apply
                </button>
              </form>

              {appliedCoupon && (
                <div className="flex items-center justify-between text-xs bg-emerald-50 text-emerald-800 px-2.5 py-1.5 border border-emerald-200 rounded-xs">
                  <span>✓ Applied <strong>{appliedCoupon.code}</strong> (-{appliedCoupon.discountPercent}%)</span>
                  <button onClick={removeCoupon} className="text-red-500 hover:underline font-bold">Remove</button>
                </div>
              )}

              {/* Price rows */}
              <div className="space-y-1.5 text-xs border-t border-gray-200 pt-2 font-medium">
                <div className="flex justify-between text-gray-600">
                  <span>Subtotal</span>
                  <span className="text-black font-bold">₹{subtotal.toLocaleString('en-IN')}</span>
                </div>

                {discountAmount > 0 && (
                  <div className="flex justify-between text-emerald-700 font-bold">
                    <span>Discount</span>
                    <span>-₹{discountAmount.toLocaleString('en-IN')}</span>
                  </div>
                )}

                <div className="flex justify-between text-gray-600">
                  <span>Delivery Fee</span>
                  <span>{deliveryFee === 0 ? <strong className="text-[#018849]">FREE</strong> : `₹${deliveryFee}`}</span>
                </div>

                <div className="flex justify-between text-sm font-black text-black pt-1.5 border-t border-gray-200">
                  <span>Total (Cash On Delivery)</span>
                  <span className="text-base font-black">₹{grandTotal.toLocaleString('en-IN')}</span>
                </div>
              </div>

              {/* Cash On Delivery Checkout CTA */}
              <button
                onClick={handleProceedToCheckout}
                className="w-full py-3.5 px-4 bg-[#018849] hover:bg-[#016F3C] text-white font-black text-xs uppercase tracking-widest rounded-xs flex items-center justify-center space-x-2 transition-all shadow-md"
              >
                <span>Checkout with Cash on Delivery</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <div className="text-center">
                <span className="text-[10px] text-gray-500 font-bold flex items-center justify-center space-x-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#018849]" />
                  <span>100% Cash On Delivery • Pay when your parcel arrives</span>
                </span>
              </div>

            </div>
          )}

        </div>
      </div>
    </div>
  );
};
