'use client';

import React from 'react';
import Link from 'next/link';
import { Heart, ArrowRight } from 'lucide-react';
import { useStore } from '@/context/StoreContext';
import { ProductCard } from '@/components/ProductCard';

export default function WishlistPage() {
  const { wishlist, products } = useStore();

  const wishlistedProducts = products.filter((p) => wishlist.includes(p.id));

  return (
    <div className="min-h-screen py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      
      {/* Title */}
      <div className="pb-8 border-b border-gray-200 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <span className="text-[11px] font-mono tracking-widest uppercase text-gray-500 font-semibold">
            Saved Favorites
          </span>
          <h1 className="font-display font-bold text-3xl sm:text-4xl text-gray-900 mt-1">
            My Wishlist
          </h1>
        </div>
        <div className="text-xs font-mono text-gray-500">
          {wishlistedProducts.length} {wishlistedProducts.length === 1 ? 'Item' : 'Items'} Saved
        </div>
      </div>

      {wishlistedProducts.length === 0 ? (
        <div className="py-24 text-center space-y-4 max-w-md mx-auto">
          <div className="w-16 h-16 rounded-full border border-gray-200 bg-gray-50 flex items-center justify-center text-gray-400 mx-auto">
            <Heart className="w-6 h-6" />
          </div>
          <h2 className="font-display font-bold text-xl text-gray-900">
            Your Wishlist is Empty
          </h2>
          <p className="text-xs text-gray-600 leading-relaxed">
            Tap the heart icon on any product to save it here for later.
          </p>
          <div className="pt-4">
            <Link
              href="/collections/men"
              className="px-8 py-3.5 bg-black text-white font-mono text-xs uppercase font-bold tracking-wider hover:bg-gray-800 transition-all inline-block rounded-md shadow-sm"
            >
              Explore Collections
            </Link>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6 pt-10">
          {wishlistedProducts.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      )}

    </div>
  );
}
