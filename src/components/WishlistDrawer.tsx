'use client';

import React from 'react';
import Link from 'next/link';
import { X, Heart, Trash2, ShoppingBag, ArrowRight } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export const WishlistDrawer: React.FC = () => {
  const {
    isWishlistOpen,
    setIsWishlistOpen,
    wishlist,
    products,
    toggleWishlist,
    moveWishlistToCart,
    setQuickViewProduct
  } = useStore();

  if (!isWishlistOpen) return null;

  const wishlistedProducts = products.filter((p) => wishlist.includes(p.id));

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Dark backdrop */}
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-xs transition-opacity animate-in fade-in duration-200"
        onClick={() => setIsWishlistOpen(false)}
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-white border-l border-gray-200 flex flex-col justify-between shadow-2xl animate-in slide-in-from-right duration-250 text-gray-900">
          
          {/* Header */}
          <div className="p-4 sm:p-5 border-b border-gray-200 flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Heart className="w-5 h-5 text-red-500 fill-current" />
              <h2 className="font-extrabold uppercase text-sm tracking-wider text-black">
                Saved Fits ({wishlist.length})
              </h2>
            </div>
            <button
              onClick={() => setIsWishlistOpen(false)}
              className="p-1.5 text-gray-400 hover:text-black transition-colors"
              aria-label="Close wishlist drawer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Subheader message */}
          <div className="px-5 py-2 bg-[#F7F3ED] border-b border-[#E9DFD2] text-[11px] font-medium text-black">
            <span>Look good. Spend less. Live dramatically.</span>
          </div>

          {/* Wishlist Items List */}
          <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-4">
            {wishlistedProducts.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center space-y-3 py-16 text-gray-500">
                <div className="w-16 h-16 rounded-full bg-[#F7F3ED] flex items-center justify-center mb-1">
                  <Heart className="w-8 h-8 text-gray-400 stroke-[1.5]" />
                </div>
                <p className="font-extrabold text-sm tracking-wider uppercase text-black">
                  Your Wishlist is Empty
                </p>
                <p className="text-xs max-w-xs text-gray-600 leading-relaxed font-medium">
                  &quot;Your future outfits are waiting for you.&quot;
                </p>
                <div className="pt-2">
                  <button
                    onClick={() => setIsWishlistOpen(false)}
                    className="px-6 py-2.5 bg-black text-white text-xs font-extrabold tracking-wider uppercase hover:bg-gray-800 transition-all rounded-sm shadow-sm"
                  >
                    Explore Collections
                  </button>
                </div>
              </div>
            ) : (
              wishlistedProducts.map((item) => (
                <div
                  key={item.id}
                  className="flex space-x-3 p-3 bg-white border border-gray-200 rounded-sm hover:border-gray-300 transition-colors"
                >
                  {/* Thumbnail */}
                  <div
                    onClick={() => {
                      setIsWishlistOpen(false);
                      setQuickViewProduct(item);
                    }}
                    className="w-20 h-24 bg-[#F8F9FA] shrink-0 border border-gray-200 overflow-hidden cursor-pointer"
                  >
                    <img
                      src={item.images[0]}
                      alt={item.name}
                      className="w-full h-full object-cover object-top hover:scale-105 transition-transform"
                    />
                  </div>

                  {/* Details */}
                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between">
                        <span className="text-[10px] font-bold text-gray-500 uppercase tracking-wide">
                          {item.category}
                        </span>
                        <button
                          onClick={() => toggleWishlist(item.id)}
                          className="text-gray-400 hover:text-red-500 transition-colors p-0.5"
                          title="Remove from wishlist"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                      <h3
                        onClick={() => {
                          setIsWishlistOpen(false);
                          setQuickViewProduct(item);
                        }}
                        className="text-xs font-bold text-black hover:text-[#018849] cursor-pointer line-clamp-1 mt-0.5"
                      >
                        {item.name}
                      </h3>
                      <div className="flex items-center space-x-2 mt-1">
                        <span className="text-xs font-extrabold text-black">
                          ₹{item.price.toLocaleString('en-IN')}
                        </span>
                        {item.compareAtPrice && (
                          <span className="text-[11px] text-gray-400 line-through">
                            ₹{item.compareAtPrice.toLocaleString('en-IN')}
                          </span>
                        )}
                        {item.discountPercent && (
                          <span className="text-[9px] font-extrabold text-[#E02020] bg-red-50 px-1 py-0.5">
                            {item.discountPercent}% OFF
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Move to Bag button */}
                    <div className="pt-2 flex items-center space-x-2">
                      <button
                        onClick={() => moveWishlistToCart(item.id, item.sizes[1] || item.sizes[0] || 'L')}
                        className="flex-1 py-1.5 px-3 bg-black hover:bg-[#018849] text-white text-[11px] font-bold uppercase tracking-wider rounded-xs flex items-center justify-center space-x-1.5 transition-colors"
                      >
                        <ShoppingBag className="w-3.5 h-3.5" />
                        <span>Move to Bag</span>
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Footer Actions */}
          {wishlistedProducts.length > 0 && (
            <div className="p-4 border-t border-gray-200 bg-[#F8F9FA] space-y-2">
              <button
                onClick={() => {
                  wishlistedProducts.forEach((p) => {
                    moveWishlistToCart(p.id, p.sizes[1] || p.sizes[0] || 'L');
                  });
                }}
                className="w-full py-2.5 bg-black hover:bg-gray-800 text-white font-extrabold text-xs uppercase tracking-wider rounded-sm transition-all"
              >
                Move All to Shopping Bag
              </button>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};
