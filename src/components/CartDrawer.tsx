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
        className="absolute inset-0 bg-obsidian-950/80 backdrop-blur-md transition-opacity animate-in fade-in duration-300"
        onClick={() => setIsCartOpen(false)}
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-obsidian-900 border-l border-white/10 flex flex-col justify-between shadow-2xl animate-in slide-in-from-right duration-300">
          
          {/* Header */}
          <div className="p-6 border-b border-white/10 flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <ShoppingBag className="w-4 h-4 text-metallic" />
              <h2 className="font-display font-bold uppercase text-sm tracking-widest text-white">
                Shopping Bag ({cart.reduce((t, i) => t + i.quantity, 0)})
              </h2>
            </div>
            <button
              onClick={() => setIsCartOpen(false)}
              className="p-1.5 hover:text-white text-metallic-dark transition-colors"
              aria-label="Close bag drawer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Delivery Progress Bar */}
          <div className="px-6 py-3 bg-obsidian-950 border-b border-white/5 font-mono text-xs">
            {subtotal >= 1999 ? (
              <span className="text-emerald-400 flex items-center space-x-1.5">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>You unlocked Complimentary Express Delivery!</span>
              </span>
            ) : (
              <span className="text-metallic-light">
                Add <strong className="text-white">₹{(1999 - subtotal).toLocaleString('en-IN')}</strong> more for FREE Indian delivery
              </span>
            )}
          </div>

          {/* Cart Items List */}
          <div className="flex-1 overflow-y-auto p-6 space-y-6">
            {cart.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center space-y-4 text-metallic-dark">
                <ShoppingBag className="w-12 h-12 stroke-[1] text-metallic-dark/60" />
                <p className="font-display text-sm tracking-widest uppercase text-white">
                  Your Bag is Currently Empty
                </p>
                <p className="text-xs max-w-xs text-metallic-dark">
                  Explore our luxury Indian streetwear and bespoke tailoring collections.
                </p>
                <Link
                  href="/collections/men"
                  onClick={() => setIsCartOpen(false)}
                  className="px-6 py-3 bg-white text-obsidian text-xs font-mono font-bold tracking-widest uppercase hover:bg-metallic-light transition-all"
                >
                  Explore Silhouettes
                </Link>
              </div>
            ) : (
              cart.map((item) => (
                <div
                  key={item.id}
                  className="flex space-x-4 pb-6 border-b border-white/10 last:border-b-0"
                >
                  {/* Thumbnail */}
                  <div className="w-20 h-28 bg-charcoal border border-white/10 shrink-0 overflow-hidden">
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
                          className="font-display text-xs font-semibold text-white hover:text-metallic transition-colors line-clamp-1"
                        >
                          {item.product.name}
                        </Link>
                        <button
                          onClick={() => removeFromCart(item.id)}
                          className="text-metallic-dark hover:text-red-400 transition-colors p-1"
                          aria-label="Remove item"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <div className="text-[11px] font-mono text-metallic-dark mt-1 space-x-3">
                        <span>Size: <strong className="text-white">{item.size}</strong></span>
                        <span>•</span>
                        <span>Color: <strong className="text-white">{item.color}</strong></span>
                      </div>
                    </div>

                    <div className="flex justify-between items-center pt-2">
                      {/* Quantity Stepper */}
                      <div className="flex items-center border border-white/20 font-mono text-xs">
                        <button
                          onClick={() => updateCartQuantity(item.id, item.quantity - 1)}
                          className="px-2 py-0.5 text-metallic hover:text-white transition-colors"
                        >
                          -
                        </button>
                        <span className="px-2.5 py-0.5 text-white font-semibold">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateCartQuantity(item.id, item.quantity + 1)}
                          className="px-2 py-0.5 text-metallic hover:text-white transition-colors"
                        >
                          +
                        </button>
                      </div>

                      <span className="font-mono text-xs font-semibold text-white">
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
            <div className="p-6 border-t border-white/10 bg-obsidian-950 space-y-4">
              <div className="space-y-1.5 font-mono text-xs text-metallic-light">
                <div className="flex justify-between">
                  <span>Bag Subtotal</span>
                  <span className="text-white font-medium">
                    ₹{subtotal.toLocaleString('en-IN')}
                  </span>
                </div>

                {appliedCoupon && (
                  <div className="flex justify-between text-emerald-400">
                    <span>Discount ({appliedCoupon.code})</span>
                    <span>-₹{discountAmount.toLocaleString('en-IN')}</span>
                  </div>
                )}

                <div className="flex justify-between">
                  <span>Delivery Charge</span>
                  <span>{deliveryFee === 0 ? 'COMPLIMENTARY' : `₹${deliveryFee}`}</span>
                </div>

                <div className="flex justify-between text-sm pt-2 border-t border-white/10 text-white font-bold font-display">
                  <span>ORDER TOTAL (COD)</span>
                  <span className="font-mono">₹{grandTotal.toLocaleString('en-IN')}</span>
                </div>
              </div>

              <div className="space-y-2">
                <Link
                  href="/checkout"
                  onClick={() => setIsCartOpen(false)}
                  className="w-full py-4 bg-white text-obsidian text-xs font-mono font-bold tracking-widest-xl uppercase hover:bg-metallic-light transition-all shadow-xl flex items-center justify-center space-x-2"
                >
                  <span>PROCEED TO CASH ON DELIVERY</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>

                <Link
                  href="/cart"
                  onClick={() => setIsCartOpen(false)}
                  className="w-full py-2.5 border border-white/20 text-metallic-light text-center block text-xs font-mono uppercase tracking-wider hover:border-white hover:text-white transition-all"
                >
                  View Full Cart & Apply Coupons
                </Link>
              </div>

              <p className="text-[10px] font-mono text-center text-metallic-dark">
                ✓ Pay with cash at your doorstep upon verified parcel delivery
              </p>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};
