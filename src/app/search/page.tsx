'use client';

import React, { useState, useMemo, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { Search } from 'lucide-react';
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
      const matchesKeyword =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.composition.toLowerCase().includes(q) ||
        p.details.some((d) => d.toLowerCase().includes(q));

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
      <div className="py-8 border-b border-gray-200 space-y-4">
        <span className="text-[11px] font-mono tracking-widest uppercase text-gray-500 font-semibold">
          Search Catalog
        </span>
        <h1 className="font-display font-bold text-3xl sm:text-4xl text-gray-900 tracking-tight">
          Search Results
        </h1>

        {/* Input Bar */}
        <div className="relative max-w-xl">
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search oversized tees, hoodies, jackets, trousers..."
            className="w-full bg-white border border-gray-300 rounded-md px-4 py-3 pl-11 text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-black focus:border-black"
          />
          <Search className="w-4 h-4 text-gray-400 absolute left-4 top-1/2 -translate-y-1/2" />
        </div>
      </div>

      {/* Filters Toolbar */}
      <div className="py-6 flex flex-wrap items-center justify-between gap-4 border-b border-gray-200 mb-8">
        <div className="flex flex-wrap items-center gap-2">
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setCategoryFilter(c)}
              className={`px-3 py-1.5 text-xs font-mono uppercase tracking-wider rounded-md border transition-all ${
                categoryFilter === c
                  ? 'border-black bg-black text-white font-bold'
                  : 'border-gray-200 bg-gray-50 text-gray-700 hover:border-gray-400 hover:bg-gray-100'
              }`}
            >
              {c === 'all' ? 'All Categories' : c}
            </button>
          ))}
        </div>

        <div className="flex items-center space-x-2 text-xs text-gray-600">
          <span>Sort by:</span>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="bg-white border border-gray-300 rounded-md text-gray-900 px-3 py-1.5 text-xs focus:outline-none focus:ring-1 focus:ring-black"
          >
            <option value="relevant">Relevance</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
            <option value="new">Newest First</option>
          </select>
        </div>
      </div>

      {/* Product Results Grid */}
      <div className="mb-4 text-xs text-gray-500 font-mono">
        Showing {filteredProducts.length} {filteredProducts.length === 1 ? 'product' : 'products'}
      </div>

      {filteredProducts.length === 0 ? (
        <div className="py-20 text-center space-y-4 bg-gray-50 border border-gray-200 rounded-lg">
          <p className="font-display font-semibold text-base text-gray-900">
            No products found matching &quot;{searchTerm}&quot;
          </p>
          <p className="text-xs text-gray-500">
            Try searching for &quot;tee&quot;, &quot;hoodie&quot;, &quot;cargo&quot;, &quot;jacket&quot;, or &quot;blazer&quot;.
          </p>
          <button
            onClick={() => {
              setSearchTerm('');
              setCategoryFilter('all');
            }}
            className="px-6 py-2.5 bg-black text-white font-mono text-xs font-bold uppercase tracking-wider hover:bg-gray-800 transition-all rounded-md"
          >
            Clear Filters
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
    <Suspense fallback={<div className="p-12 text-center text-xs text-gray-500">Loading search results...</div>}>
      <SearchContent />
    </Suspense>
  );
}
