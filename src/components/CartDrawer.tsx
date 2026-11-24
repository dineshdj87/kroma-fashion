'use client';

import React from 'react';
import Link from 'next/link';
import { X, Trash2, ArrowRight, ShieldCheck, ShoppingBag } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export const CartDrawer: React.FC = () => {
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
    appliedCoupon
  } = useStore();

  if (!isCartOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Dark backdrop */}
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-xs transition-opacity animate-in fade-in duration-200"
        onClick={() => setIsCartOpen(false)}
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-white border-l border-gray-200 flex flex-col justify-between shadow-2xl animate-in slide-in-from-right duration-250 text-gray-900">
          
          {/* Header */}
          <div className="p-5 border-b border-gray-200 flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <ShoppingBag className="w-5 h-5 text-gray-800" />
              <h2 className="font-display font-bold uppercase text-sm tracking-wider text-gray-900">
                Shopping Bag ({cart.reduce((t, i) => t + i.quantity, 0)})
              </h2>
            </div>
            <button
              onClick={() => setIsCartOpen(false)}
              className="p-1.5 text-gray-400 hover:text-black transition-colors"
              aria-label="Close bag drawer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Delivery Progress Bar */}
          <div className="px-5 py-2.5 bg-gray-50 border-b border-gray-200 font-mono text-xs">
            {subtotal >= 1999 ? (
              <span className="text-emerald-700 font-semibold flex items-center space-x-1.5">
                <ShieldCheck className="w-4 h-4" />
                <span>You unlocked FREE Express Delivery!</span>
              </span>
            ) : (
              <span className="text-gray-600">
                Add <strong className="text-gray-900">₹{(1999 - subtotal).toLocaleString('en-IN')}</strong> more for free delivery
              </span>
            )}
          </div>

          {/* Cart Items List */}
          <div className="flex-1 overflow-y-auto p-5 space-y-5">
            {cart.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center space-y-4 text-gray-500">
                <ShoppingBag className="w-12 h-12 stroke-[1.2] text-gray-300" />
                <p className="font-display text-sm tracking-wider uppercase text-gray-900">
                  Your Bag is Currently Empty
                </p>
                <p className="text-xs max-w-xs text-gray-500 leading-relaxed">
                  Check out our new oversized graphic tees, hoodies, and trousers.
                </p>
                <Link
                  href="/collections/men"
                  onClick={() => setIsCartOpen(false)}
                  className="px-6 py-3 bg-black text-white text-xs font-mono font-bold tracking-wider uppercase hover:bg-gray-800 transition-all"
                >
                  Start Shopping
                </Link>
              </div>
            ) : (
              cart.map((item) => (
                <div
                  key={item.id}
                  className="flex space-x-4 pb-5 border-b border-gray-100 last:border-b-0"
                >
                  {/* Thumbnail */}
                  <div className="w-20 h-26 bg-gray-100 border border-gray-200 shrink-0 overflow-hidden">
                    <img
                      src={item.product.images[0]}
                      alt={item.product.name}
                      className="w-full h-full object-cover object-top"
                    />
                  </div>

                  {/* Details */}
                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex justify-between items-start">
                        <Link
                          href={`/products/${item.product.slug}`}
                          onClick={() => setIsCartOpen(false)}
                          className="font-semibold text-xs text-gray-900 hover:text-black transition-colors line-clamp-1"
                        >
                          {item.product.name}
                        </Link>
                        <button
                          onClick={() => removeFromCart(item.id)}
                          className="text-gray-400 hover:text-red-500 transition-colors p-1"
                          aria-label="Remove item"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      <div className="text-[11px] font-mono text-gray-500 mt-1 space-x-2">
                        <span>Size: <strong className="text-gray-900">{item.size}</strong></span>
                        <span>•</span>
                        <span>Color: <strong className="text-gray-900">{item.color}</strong></span>
                      </div>
                    </div>

                    <div className="flex justify-between items-center pt-2">
                      {/* Quantity Stepper */}
                      <div className="flex items-center border border-gray-300 font-mono text-xs rounded-sm">
                        <button
                          onClick={() => updateCartQuantity(item.id, item.quantity - 1)}
                          className="px-2.5 py-0.5 text-gray-600 hover:text-black"
                        >
                          -
                        </button>
                        <span className="px-2 py-0.5 text-gray-900 font-bold">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateCartQuantity(item.id, item.quantity + 1)}
                          className="px-2.5 py-0.5 text-gray-600 hover:text-black"
                        >
                          +
                        </button>
                      </div>

                      <span className="font-mono text-xs font-bold text-gray-950">
                        ₹{(item.unitPrice * item.quantity).toLocaleString('en-IN')}
                      </span>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Footer Checkout Summary */}
          {cart.length > 0 && (
            <div className="p-5 border-t border-gray-200 bg-gray-50 space-y-4">
              <div className="space-y-1.5 font-mono text-xs text-gray-600">
                <div className="flex justify-between">
                  <span>Bag Subtotal</span>
                  <span className="text-gray-950 font-bold">
                    ₹{subtotal.toLocaleString('en-IN')}
                  </span>
                </div>

                {appliedCoupon && (
                  <div className="flex justify-between text-emerald-700">
                    <span>Coupon ({appliedCoupon.code})</span>
                    <span>-₹{discountAmount.toLocaleString('en-IN')}</span>
                  </div>
                )}

                <div className="flex justify-between">
                  <span>Delivery Charge</span>
                  <span>{deliveryFee === 0 ? 'FREE' : `₹${deliveryFee}`}</span>
                </div>

                <div className="flex justify-between text-sm pt-2 border-t border-gray-200 text-gray-950 font-bold">
                  <span>TOTAL PAYABLE (COD)</span>
                  <span className="font-mono text-base">₹{grandTotal.toLocaleString('en-IN')}</span>
                </div>
              </div>

              <div className="space-y-2">
                <Link
                  href="/checkout"
                  onClick={() => setIsCartOpen(false)}
                  className="w-full py-3.5 bg-black text-white text-xs font-mono font-bold tracking-wider uppercase hover:bg-gray-800 transition-all flex items-center justify-center space-x-2 shadow-sm rounded-sm"
                >
                  <span>ORDER CASH ON DELIVERY</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>

                <Link
                  href="/cart"
                  onClick={() => setIsCartOpen(false)}
                  className="w-full py-2 border border-gray-300 text-gray-700 text-center block text-xs font-mono uppercase tracking-wider hover:border-black hover:text-black transition-all bg-white rounded-sm"
                >
                  View Bag & Apply Coupons
                </Link>
              </div>

              <p className="text-[10px] font-mono text-center text-gray-500">
                ✓ Pay with cash at your doorstep when your order arrives.
              </p>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};
