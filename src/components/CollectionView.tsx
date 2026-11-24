'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import { SlidersHorizontal, X, ArrowDownUp, Check, ChevronDown } from 'lucide-react';
import { Product, CollectionMeta } from '../data/types';
import { ProductCard } from './ProductCard';
import { QuickViewModal } from './QuickViewModal';
import { SizeGuideModal } from './SizeGuideModal';

interface CollectionViewProps {
  collection: CollectionMeta;
  initialProducts: Product[];
}

export const CollectionView: React.FC<CollectionViewProps> = ({
  collection,
  initialProducts,
}) => {
  const [selectedQuickViewProduct, setSelectedQuickViewProduct] = useState<Product | null>(null);
  const [isSizeGuideOpen, setIsSizeGuideOpen] = useState(false);
  const [isMobileFiltersOpen, setIsMobileFiltersOpen] = useState(false);

  // Filters state
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedSize, setSelectedSize] = useState<string>('all');
  const [selectedColor, setSelectedColor] = useState<string>('all');
  const [selectedPriceRange, setSelectedPriceRange] = useState<string>('all');
  const [selectedDiscount, setSelectedDiscount] = useState<string>('all');
  const [onlyInStock, setOnlyInStock] = useState<boolean>(false);
  const [sortBy, setSortBy] = useState<string>('popularity');

  // Derive unique categories and colors from products
  const categories = useMemo(() => {
    const set = new Set(initialProducts.map((p) => p.category));
    return ['all', ...Array.from(set)];
  }, [initialProducts]);

  const sizes = ['all', 'XS', 'S', 'M', 'L', 'XL', 'XXL'];

  const colors = useMemo(() => {
    const list: string[] = [];
    initialProducts.forEach((p) => {
      p.colors?.forEach((c) => {
        if (!list.includes(c.name)) list.push(c.name);
      });
    });
    return ['all', ...list];
  }, [initialProducts]);

  // Filtering and sorting logic
  const filteredProducts = useMemo(() => {
    return initialProducts
      .filter((product) => {
        // Category
        if (selectedCategory !== 'all' && product.category !== selectedCategory) {
          return false;
        }
        // Size
        if (selectedSize !== 'all' && !product.sizes.includes(selectedSize)) {
          return false;
        }
        // Color
        if (selectedColor !== 'all' && !product.colors.some((c) => c.name === selectedColor)) {
          return false;
        }
        // Price Range
        if (selectedPriceRange === 'under-3k' && product.price >= 3000) return false;
        if (selectedPriceRange === '3k-7k' && (product.price < 3000 || product.price > 7000)) return false;
        if (selectedPriceRange === 'above-7k' && product.price <= 7000) return false;

        // Discount
        if (selectedDiscount === '20-plus' && (!product.discountPercent || product.discountPercent < 20)) return false;
        if (selectedDiscount === '30-plus' && (!product.discountPercent || product.discountPercent < 30)) return false;

        // Availability
        if (onlyInStock && !product.inStock) return false;

        return true;
      })
      .sort((a, b) => {
        if (sortBy === 'price-low') return a.price - b.price;
        if (sortBy === 'price-high') return b.price - a.price;
        if (sortBy === 'new-arrivals') return (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0);
        // Default: popularity / best sellers
        return (b.isBestSeller ? 1 : 0) - (a.isBestSeller ? 1 : 0);
      });
  }, [
    initialProducts,
    selectedCategory,
    selectedSize,
    selectedColor,
    selectedPriceRange,
    selectedDiscount,
    onlyInStock,
    sortBy,
  ]);

  const activeFilterCount =
    (selectedCategory !== 'all' ? 1 : 0) +
    (selectedSize !== 'all' ? 1 : 0) +
    (selectedColor !== 'all' ? 1 : 0) +
    (selectedPriceRange !== 'all' ? 1 : 0) +
    (selectedDiscount !== 'all' ? 1 : 0) +
    (onlyInStock ? 1 : 0);

  const clearAllFilters = () => {
    setSelectedCategory('all');
    setSelectedSize('all');
    setSelectedColor('all');
    setSelectedPriceRange('all');
    setSelectedDiscount('all');
    setOnlyInStock(false);
  };

  return (
    <div className="min-h-screen py-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      
      {/* 1. Collection Banner */}
      <div className="relative overflow-hidden bg-obsidian-900 border border-white/10 p-8 sm:p-14 mb-10">
        <div className="absolute inset-0 z-0 opacity-25">
          <img
            src={collection.editorialImage}
            alt={collection.title}
            className="w-full h-full object-cover object-center filter brightness-50"
          />
        </div>
        <div className="relative z-10 max-w-2xl space-y-3">
          <span className="text-[10px] font-mono tracking-widest-xl uppercase text-metallic font-semibold">
            {collection.subtitle}
          </span>
          <h1 className="font-display font-black text-3xl sm:text-5xl uppercase text-white tracking-tight">
            {collection.title}
          </h1>
          <p className="text-xs sm:text-sm text-metallic-light font-light leading-relaxed">
            {collection.description}
          </p>
          <div className="pt-2 flex items-center space-x-3 text-xs font-mono text-metallic">
            <span className="text-white font-bold">{filteredProducts.length} Silhouettes Available</span>
            <span>•</span>
            <span className="text-emerald-400">Cash On Delivery Ready</span>
          </div>
        </div>
      </div>

      {/* 2. Filter & Sort Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-white/10 mb-8">
        
        {/* Category Pills (Desktop) */}
        <div className="hidden lg:flex flex-wrap items-center gap-2">
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setSelectedCategory(c)}
              className={`px-3.5 py-1.5 text-xs font-mono uppercase tracking-wider transition-all border ${
                selectedCategory === c
                  ? 'border-white bg-white text-obsidian font-bold'
                  : 'border-white/15 text-metallic-light hover:border-white/40 hover:text-white'
              }`}
            >
              {c === 'all' ? 'All Silhouettes' : c}
            </button>
          ))}
        </div>

        {/* Mobile Filter Toggle */}
        <button
          onClick={() => setIsMobileFiltersOpen(true)}
          className="lg:hidden flex items-center space-x-2 px-4 py-2 border border-white/20 text-xs font-mono uppercase text-white bg-obsidian-900"
        >
          <SlidersHorizontal className="w-4 h-4" />
          <span>Filters ({activeFilterCount})</span>
        </button>

        {/* Sort Dropdown */}
        <div className="flex items-center space-x-3 text-xs font-mono">
          <span className="text-metallic-dark hidden sm:inline uppercase">Sort By:</span>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="bg-obsidian-900 border border-white/20 text-white px-3 py-1.5 text-xs uppercase font-mono focus:outline-none focus:border-white"
          >
            <option value="popularity">Popularity / Curated</option>
            <option value="new-arrivals">New Arrivals</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
          </select>
        </div>

      </div>

      {/* 3. Desktop Sub-Filter Row */}
      <div className="hidden lg:flex flex-wrap items-center gap-4 pb-6 mb-8 text-xs font-mono text-metallic border-b border-white/5">
        
        {/* Size Filter */}
        <div className="flex items-center space-x-1.5">
          <span className="text-metallic-dark uppercase text-[11px]">Size:</span>
          {sizes.map((s) => (
            <button
              key={s}
              onClick={() => setSelectedSize(s)}
              className={`px-2 py-0.5 border text-[11px] ${
                selectedSize === s ? 'border-white text-white font-bold bg-white/10' : 'border-white/10 text-metallic hover:text-white'
              }`}
            >
              {s}
            </button>
          ))}
        </div>

        {/* Price Filter */}
        <div className="flex items-center space-x-1.5 pl-4 border-l border-white/10">
          <span className="text-metallic-dark uppercase text-[11px]">Price:</span>
          {[
            { label: 'All', value: 'all' },
            { label: 'Under ₹3K', value: 'under-3k' },
            { label: '₹3K–₹7K', value: '3k-7k' },
            { label: 'Above ₹7K', value: 'above-7k' },
          ].map((p) => (
            <button
              key={p.value}
              onClick={() => setSelectedPriceRange(p.value)}
              className={`px-2 py-0.5 border text-[11px] ${
                selectedPriceRange === p.value ? 'border-white text-white font-bold bg-white/10' : 'border-white/10 text-metallic hover:text-white'
              }`}
            >
              {p.label}
            </button>
          ))}
        </div>

        {/* In-Stock Toggle */}
        <div className="flex items-center space-x-2 pl-4 border-l border-white/10">
          <label className="flex items-center space-x-2 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={onlyInStock}
              onChange={(e) => setOnlyInStock(e.target.checked)}
              className="accent-white"
            />
            <span className="text-[11px] text-white">In-Stock Only</span>
          </label>
        </div>

        {/* Clear Filters */}
        {activeFilterCount > 0 && (
          <button
            onClick={clearAllFilters}
            className="text-red-400 hover:text-red-300 text-[11px] underline ml-auto"
          >
            Clear All Filters ({activeFilterCount})
          </button>
        )}
      </div>

      {/* 4. Product Grid: Desktop (4 cols), Tablet (3 cols), Mobile (2 cols) */}
      {filteredProducts.length === 0 ? (
        <div className="py-24 text-center space-y-4 border border-white/10 bg-obsidian-900/50">
          <p className="font-display text-lg text-white uppercase tracking-wider">
            No Silhouettes Match Your Filter Criteria
          </p>
          <p className="text-xs text-metallic-dark">
            Try resetting your price, size or category filters to explore the catalog.
          </p>
          <button
            onClick={clearAllFilters}
            className="px-6 py-2.5 bg-white text-obsidian font-mono text-xs font-bold uppercase tracking-widest hover:bg-metallic-light transition-all"
          >
            Reset Filters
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

      {/* 5. Mobile Filters Drawer */}
      {isMobileFiltersOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <div
            className="fixed inset-0 bg-obsidian-950/80 backdrop-blur-sm"
            onClick={() => setIsMobileFiltersOpen(false)}
          />
          <div className="relative w-full max-w-xs bg-obsidian-900 border-l border-white/10 p-6 flex flex-col justify-between h-full overflow-y-auto">
            <div className="space-y-6">
              <div className="flex justify-between items-center border-b border-white/10 pb-4">
                <h3 className="font-display font-bold uppercase text-sm tracking-wider text-white">
                  Filter Catalog
                </h3>
                <button onClick={() => setIsMobileFiltersOpen(false)}>
                  <X className="w-5 h-5 text-metallic" />
                </button>
              </div>

              {/* Category */}
              <div className="space-y-2">
                <span className="text-[10px] font-mono uppercase text-metallic-dark block tracking-wider">
                  Category
                </span>
                <div className="flex flex-col space-y-1">
                  {categories.map((c) => (
                    <button
                      key={c}
                      onClick={() => setSelectedCategory(c)}
                      className={`text-left text-xs font-mono py-1 px-2 ${
                        selectedCategory === c ? 'bg-white text-obsidian font-bold' : 'text-metallic hover:text-white'
                      }`}
                    >
                      {c === 'all' ? 'All Silhouettes' : c}
                    </button>
                  ))}
                </div>
              </div>

              {/* Size */}
              <div className="space-y-2">
                <span className="text-[10px] font-mono uppercase text-metallic-dark block tracking-wider">
                  Size
                </span>
                <div className="grid grid-cols-4 gap-1.5 font-mono text-xs">
                  {sizes.map((s) => (
                    <button
                      key={s}
                      onClick={() => setSelectedSize(s)}
                      className={`py-1.5 border text-center ${
                        selectedSize === s ? 'border-white bg-white text-obsidian font-bold' : 'border-white/10 text-metallic'
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              {/* Price */}
              <div className="space-y-2">
                <span className="text-[10px] font-mono uppercase text-metallic-dark block tracking-wider">
                  Price Band
                </span>
                <div className="flex flex-col space-y-1">
                  {[
                    { label: 'All Prices', value: 'all' },
                    { label: 'Under ₹3,000', value: 'under-3k' },
                    { label: '₹3,000 – ₹7,000', value: '3k-7k' },
                    { label: 'Above ₹7,000', value: 'above-7k' },
                  ].map((p) => (
                    <button
                      key={p.value}
                      onClick={() => setSelectedPriceRange(p.value)}
                      className={`text-left text-xs font-mono py-1 px-2 ${
                        selectedPriceRange === p.value ? 'bg-white text-obsidian font-bold' : 'text-metallic'
                      }`}
                    >
                      {p.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* In stock */}
              <label className="flex items-center space-x-2 text-xs font-mono text-white cursor-pointer pt-2">
                <input
                  type="checkbox"
                  checked={onlyInStock}
                  onChange={(e) => setOnlyInStock(e.target.checked)}
                />
                <span>In-Stock Only</span>
              </label>
            </div>

            <div className="pt-6 border-t border-white/10 space-y-2">
              <button
                onClick={() => setIsMobileFiltersOpen(false)}
                className="w-full py-3 bg-white text-obsidian font-mono text-xs font-bold uppercase tracking-wider"
              >
                Apply Filters ({filteredProducts.length} Results)
              </button>
              {activeFilterCount > 0 && (
                <button
                  onClick={clearAllFilters}
                  className="w-full py-2 border border-white/20 text-metallic text-xs font-mono uppercase"
                >
                  Clear All
                </button>
              )}
            </div>

          </div>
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
};
