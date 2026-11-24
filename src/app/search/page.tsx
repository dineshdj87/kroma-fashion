'use client';

import React, { useState, useMemo, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { Search, SlidersHorizontal, ArrowRight } from 'lucide-react';
import { PRODUCTS } from '@/data/products';
import { ProductCard } from '@/components/ProductCard';
import { QuickViewModal } from '@/components/QuickViewModal';
import { SizeGuideModal } from '@/components/SizeGuideModal';
import { Product } from '@/data/types';

function SearchContent() {
  const searchParams = useSearchParams();
  const initialQuery = searchParams ? (searchParams.get('q') || '') : '';
  const [searchTerm, setSearchTerm] = useState(initialQuery);
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [sortBy, setSortBy] = useState('relevant');
  const [selectedQuickViewProduct, setSelectedQuickViewProduct] = useState<Product | null>(null);
  const [isSizeGuideOpen, setIsSizeGuideOpen] = useState(false);

  const categories = ['all', 'Oversized T-Shirts', 'Outerwear', 'Tailoring', 'Cargo & Pants', 'Hoodies', 'Footwear', 'Accessories'];

  const filteredProducts = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();

    return PRODUCTS.filter((p) => {
      // Keyword match
      const matchesKeyword =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.composition.toLowerCase().includes(q) ||
        p.details.some((d) => d.toLowerCase().includes(q));

      // Category match
      const matchesCategory = categoryFilter === 'all' || p.category === categoryFilter;

      return matchesKeyword && matchesCategory;
    }).sort((a, b) => {
      if (sortBy === 'price-low') return a.price - b.price;
      if (sortBy === 'price-high') return b.price - a.price;
      if (sortBy === 'new') return (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0);
      return 0;
    });
  }, [searchTerm, categoryFilter, sortBy]);

  return (
    <div className="min-h-screen py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      
      {/* Search Header */}
      <div className="py-8 border-b border-white/10 space-y-4">
        <span className="text-[10px] font-mono tracking-widest-xl uppercase text-metallic font-semibold">
          CATALOG SEARCH DIRECTORY
        </span>
        <h1 className="font-display font-black text-3xl sm:text-5xl uppercase text-white tracking-tight">
          SEARCH <span className="text-chrome">RESULTS</span>
        </h1>

        {/* Input Bar */}
        <div className="relative max-w-xl">
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search silhouettes, materials, hoodies, blazers..."
            className="w-full bg-obsidian-900 border border-white/20 px-4 py-3.5 pl-11 text-xs font-mono tracking-wider uppercase text-white placeholder:text-metallic-dark focus:outline-none focus:border-white"
          />
          <Search className="w-4 h-4 text-metallic absolute left-4 top-1/2 -translate-y-1/2" />
        </div>
      </div>

      {/* Filters Toolbar */}
      <div className="py-6 flex flex-wrap items-center justify-between gap-4 border-b border-white/10 mb-8">
        <div className="flex flex-wrap items-center gap-2">
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setCategoryFilter(c)}
              className={`px-3 py-1.5 text-xs font-mono uppercase tracking-wider border transition-all ${
                categoryFilter === c
                  ? 'border-white bg-white text-obsidian font-bold'
                  : 'border-white/15 text-metallic hover:border-white/40 hover:text-white'
              }`}
            >
              {c === 'all' ? 'All' : c}
            </button>
          ))}
        </div>

        <div className="flex items-center space-x-3 text-xs font-mono text-metallic">
          <span>Sort:</span>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="bg-obsidian-900 border border-white/20 text-white px-3 py-1.5 text-xs font-mono uppercase focus:outline-none"
          >
            <option value="relevant">Relevance</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
            <option value="new">New Releases</option>
          </select>
        </div>
      </div>

      {/* Product Results Grid */}
      <div className="mb-4 text-xs font-mono text-metallic-dark">
        Showing {filteredProducts.length} matching silhouettes
      </div>

      {filteredProducts.length === 0 ? (
        <div className="py-20 text-center space-y-4 bg-obsidian-900/50 border border-white/10">
          <p className="font-display text-base text-white uppercase tracking-wider">
            No Silhouettes Found Matching "{searchTerm}"
          </p>
          <p className="text-xs text-metallic-dark">
            Try searching for "tee", "hoodie", "trench", "blazer", or "pants".
          </p>
          <button
            onClick={() => {
              setSearchTerm('');
              setCategoryFilter('all');
            }}
            className="px-6 py-2.5 bg-white text-obsidian font-mono text-xs font-bold uppercase tracking-widest hover:bg-metallic-light transition-all"
          >
            Reset Search
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onQuickView={(p) => setSelectedQuickViewProduct(p)}
            />
          ))}
        </div>
      )}

      {/* Modals */}
      <QuickViewModal
        product={selectedQuickViewProduct}
        onClose={() => setSelectedQuickViewProduct(null)}
        onOpenSizeGuide={() => setIsSizeGuideOpen(true)}
      />

      <SizeGuideModal
        isOpen={isSizeGuideOpen}
        onClose={() => setIsSizeGuideOpen(false)}
      />

    </div>
  );
}

export default function SearchPage() {
  return (
    <Suspense fallback={<div className="p-12 text-center font-mono text-xs text-metallic">Loading Search...</div>}>
      <SearchContent />
    </Suspense>
  );
}
