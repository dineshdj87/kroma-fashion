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

  // Derive unique categories and colors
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
        if (selectedCategory !== 'all' && product.category !== selectedCategory) {
          return false;
        }
        if (selectedSize !== 'all' && !product.sizes.includes(selectedSize)) {
          return false;
        }
        if (selectedColor !== 'all' && !product.colors.some((c) => c.name === selectedColor)) {
          return false;
        }
        if (selectedPriceRange === 'under-3k' && product.price >= 3000) return false;
        if (selectedPriceRange === '3k-7k' && (product.price < 3000 || product.price > 7000)) return false;
        if (selectedPriceRange === 'above-7k' && product.price <= 7000) return false;

        if (selectedDiscount === '20-plus' && (!product.discountPercent || product.discountPercent < 20)) return false;
        if (selectedDiscount === '30-plus' && (!product.discountPercent || product.discountPercent < 30)) return false;

        if (onlyInStock && !product.inStock) return false;

        return true;
      })
      .sort((a, b) => {
        if (sortBy === 'price-low') return a.price - b.price;
        if (sortBy === 'price-high') return b.price - a.price;
        if (sortBy === 'new-arrivals') return (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0);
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
    <div className="min-h-screen py-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 bg-white text-gray-900">
      
      {/* 1. Clean Collection Banner */}
      <div className="relative overflow-hidden bg-gray-100 border border-gray-200 p-8 sm:p-12 mb-10 rounded-sm">
        <div className="max-w-2xl space-y-3">
          <span className="text-xs font-mono tracking-wider uppercase text-gray-500 font-semibold">
            {collection.subtitle}
          </span>
          <h1 className="font-display font-black text-3xl sm:text-5xl uppercase text-gray-950 tracking-tight">
            {collection.title}
          </h1>
          <p className="text-xs sm:text-sm text-gray-600 font-light leading-relaxed">
            {collection.description}
          </p>
          <div className="pt-2 flex items-center space-x-3 text-xs font-mono text-gray-700">
            <span className="font-bold text-black">{filteredProducts.length} Items Available</span>
            <span>•</span>
            <span className="text-emerald-700 font-semibold">Cash On Delivery (COD) Available</span>
          </div>
        </div>
      </div>

      {/* 2. Filter & Sort Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-gray-200 mb-6">
        
        {/* Category Pills (Desktop) */}
        <div className="hidden lg:flex flex-wrap items-center gap-2">
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setSelectedCategory(c)}
              className={`px-3.5 py-1.5 text-xs font-mono uppercase tracking-wider transition-all border rounded-sm ${
                selectedCategory === c
                  ? 'border-black bg-black text-white font-bold'
                  : 'border-gray-200 bg-gray-50 text-gray-700 hover:border-gray-400 hover:text-black'
              }`}
            >
              {c === 'all' ? 'All Items' : c}
            </button>
          ))}
        </div>

        {/* Mobile Filter Toggle */}
        <button
          onClick={() => setIsMobileFiltersOpen(true)}
          className="lg:hidden flex items-center space-x-2 px-4 py-2 border border-gray-300 text-xs font-mono uppercase text-gray-900 bg-gray-50 rounded-sm"
        >
          <SlidersHorizontal className="w-4 h-4" />
          <span>Filters ({activeFilterCount})</span>
        </button>

        {/* Sort Dropdown */}
        <div className="flex items-center space-x-3 text-xs font-mono">
          <span className="text-gray-500 hidden sm:inline uppercase">Sort:</span>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="bg-gray-50 border border-gray-300 text-gray-900 px-3 py-1.5 text-xs uppercase font-mono focus:outline-none focus:border-black rounded-sm"
          >
            <option value="popularity">Popular / Best Sellers</option>
            <option value="new-arrivals">New Arrivals</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
          </select>
        </div>

      </div>

      {/* 3. Desktop Sub-Filter Row */}
      <div className="hidden lg:flex flex-wrap items-center gap-4 pb-5 mb-8 text-xs font-mono text-gray-600 border-b border-gray-100">
        
        {/* Size Filter */}
        <div className="flex items-center space-x-1.5">
          <span className="text-gray-500 uppercase text-[11px]">Size:</span>
          {sizes.map((s) => (
            <button
              key={s}
              onClick={() => setSelectedSize(s)}
              className={`px-2.5 py-1 border text-[11px] rounded-sm ${
                selectedSize === s ? 'border-black text-black font-bold bg-gray-100' : 'border-gray-200 text-gray-600 hover:text-black'
              }`}
            >
              {s}
            </button>
          ))}
        </div>

        {/* Price Filter */}
        <div className="flex items-center space-x-1.5 pl-4 border-l border-gray-200">
          <span className="text-gray-500 uppercase text-[11px]">Price:</span>
          {[
            { label: 'All', value: 'all' },
            { label: 'Under ₹3,000', value: 'under-3k' },
            { label: '₹3,000 – ₹7,000', value: '3k-7k' },
            { label: 'Above ₹7,000', value: 'above-7k' },
          ].map((p) => (
            <button
              key={p.value}
              onClick={() => setSelectedPriceRange(p.value)}
              className={`px-2.5 py-1 border text-[11px] rounded-sm ${
                selectedPriceRange === p.value ? 'border-black text-black font-bold bg-gray-100' : 'border-gray-200 text-gray-600 hover:text-black'
              }`}
            >
              {p.label}
            </button>
          ))}
        </div>

        {/* In-Stock Toggle */}
        <div className="flex items-center space-x-2 pl-4 border-l border-gray-200">
          <label className="flex items-center space-x-2 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={onlyInStock}
              onChange={(e) => setOnlyInStock(e.target.checked)}
              className="accent-black"
            />
            <span className="text-[11px] text-gray-900 font-medium">In-Stock Only</span>
          </label>
        </div>

        {/* Clear Filters */}
        {activeFilterCount > 0 && (
          <button
            onClick={clearAllFilters}
            className="text-red-600 hover:text-red-700 text-[11px] underline ml-auto font-medium"
          >
            Clear All Filters ({activeFilterCount})
          </button>
        )}
      </div>

      {/* 4. Product Grid: Desktop (4 cols), Tablet (3 cols), Mobile (2 cols) */}
      {filteredProducts.length === 0 ? (
        <div className="py-20 text-center space-y-4 border border-gray-200 bg-gray-50 rounded-sm">
          <p className="font-display text-base text-gray-900 uppercase tracking-wide">
            No products match the selected filters
          </p>
          <p className="text-xs text-gray-500">
            Try resetting your price, size or category filters.
          </p>
          <button
            onClick={clearAllFilters}
            className="px-6 py-2.5 bg-black text-white font-mono text-xs font-bold uppercase tracking-wider hover:bg-gray-800 transition-all rounded-sm"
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
            className="fixed inset-0 bg-black/50 backdrop-blur-xs"
            onClick={() => setIsMobileFiltersOpen(false)}
          />
          <div className="relative w-full max-w-xs bg-white border-l border-gray-200 p-6 flex flex-col justify-between h-full overflow-y-auto text-gray-900">
            <div className="space-y-6">
              <div className="flex justify-between items-center border-b border-gray-200 pb-4">
                <h3 className="font-display font-bold uppercase text-sm tracking-wider text-gray-900">
                  Filter Products
                </h3>
                <button onClick={() => setIsMobileFiltersOpen(false)}>
                  <X className="w-5 h-5 text-gray-500" />
                </button>
              </div>

              {/* Category */}
              <div className="space-y-2">
                <span className="text-xs font-mono uppercase text-gray-500 block tracking-wider">
                  Category
                </span>
                <div className="flex flex-col space-y-1">
                  {categories.map((c) => (
                    <button
                      key={c}
                      onClick={() => setSelectedCategory(c)}
                      className={`text-left text-xs font-mono py-1.5 px-2 rounded-sm ${
                        selectedCategory === c ? 'bg-black text-white font-bold' : 'text-gray-700 hover:bg-gray-100'
                      }`}
                    >
                      {c === 'all' ? 'All Items' : c}
                    </button>
                  ))}
                </div>
              </div>

              {/* Size */}
              <div className="space-y-2">
                <span className="text-xs font-mono uppercase text-gray-500 block tracking-wider">
                  Size
                </span>
                <div className="grid grid-cols-4 gap-1.5 font-mono text-xs">
                  {sizes.map((s) => (
                    <button
                      key={s}
                      onClick={() => setSelectedSize(s)}
                      className={`py-1.5 border text-center rounded-sm ${
                        selectedSize === s ? 'border-black bg-black text-white font-bold' : 'border-gray-200 text-gray-700'
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              {/* Price */}
              <div className="space-y-2">
                <span className="text-xs font-mono uppercase text-gray-500 block tracking-wider">
                  Price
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
                      className={`text-left text-xs font-mono py-1.5 px-2 rounded-sm ${
                        selectedPriceRange === p.value ? 'bg-black text-white font-bold' : 'text-gray-700 hover:bg-gray-100'
                      }`}
                    >
                      {p.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* In stock */}
              <label className="flex items-center space-x-2 text-xs font-mono text-gray-900 cursor-pointer pt-2">
                <input
                  type="checkbox"
                  checked={onlyInStock}
                  onChange={(e) => setOnlyInStock(e.target.checked)}
                />
                <span>In-Stock Only</span>
              </label>
            </div>

            <div className="pt-6 border-t border-gray-200 space-y-2">
              <button
                onClick={() => setIsMobileFiltersOpen(false)}
                className="w-full py-3 bg-black text-white font-mono text-xs font-bold uppercase tracking-wider rounded-sm shadow-sm"
              >
                Apply Filters ({filteredProducts.length} Results)
              </button>
              {activeFilterCount > 0 && (
                <button
                  onClick={clearAllFilters}
                  className="w-full py-2 border border-gray-300 text-gray-700 text-xs font-mono uppercase rounded-sm"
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
