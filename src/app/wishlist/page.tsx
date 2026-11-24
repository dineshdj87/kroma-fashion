'use client';

import React from 'react';
import Link from 'next/link';
import { Heart, Trash2, Plus, ArrowRight } from 'lucide-react';
import { useStore } from '@/context/StoreContext';
import { ProductCard } from '@/components/ProductCard';

export default function WishlistPage() {
  const { wishlist, products } = useStore();

  const wishlistedProducts = products.filter((p) => wishlist.includes(p.id));

  return (
    <div className="min-h-screen py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      
      {/* Title */}
      <div className="pb-8 border-b border-white/10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <span className="text-[10px] font-mono tracking-widest-xl uppercase text-metallic font-semibold">
            YOUR PRIVATE CURATION
          </span>
          <h1 className="font-display font-black text-3xl sm:text-4xl uppercase text-white mt-1">
            SAVED <span className="text-chrome">WISHLIST</span>
          </h1>
        </div>
        <div className="font-mono text-xs text-metallic">
          {wishlistedProducts.length} Silhouettes Saved
        </div>
      </div>

      {wishlistedProducts.length === 0 ? (
        <div className="py-24 text-center space-y-4 max-w-md mx-auto">
          <div className="w-16 h-16 rounded-full border border-white/15 bg-obsidian-900 flex items-center justify-center text-metallic mx-auto">
            <Heart className="w-6 h-6" />
          </div>
          <h2 className="font-display text-xl uppercase tracking-wider text-white">
            Your Wishlist is Empty
          </h2>
          <p className="text-xs text-metallic-light font-light leading-relaxed">
            Click the heart icon on any silhouette to reserve it in your private client curation.
          </p>
          <div className="pt-4">
            <Link
              href="/collections/men"
              className="px-8 py-3.5 bg-white text-obsidian font-mono text-xs uppercase font-bold tracking-widest hover:bg-metallic-light transition-all inline-block"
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
