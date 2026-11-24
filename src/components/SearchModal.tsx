'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Search, X, ArrowRight, Tag } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { PRODUCTS } from '../data/products';

export const SearchModal: React.FC = () => {
  const { isSearchOpen, setIsSearchOpen } = useStore();
  const [query, setQuery] = useState('');

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsSearchOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [setIsSearchOpen]);

  if (!isSearchOpen) return null;

  const results = query.trim()
    ? PRODUCTS.filter((p) => {
        const q = query.toLowerCase();
        return (
          p.name.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.composition.toLowerCase().includes(q)
        );
      }).slice(0, 6)
    : [];

  const suggestedTags = [
    'Oversized T-Shirts',
    'Heavyweight Hoodies',
    'Tailored Blazers',
    'Cargo Pants',
    'Trench Coats',
    'Derby Shoes'
  ];

  return (
    <div className="fixed inset-0 z-50 overflow-hidden flex items-start justify-center pt-16 sm:pt-24 px-4">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/60 backdrop-blur-xs transition-opacity"
        onClick={() => setIsSearchOpen(false)}
      />

      <div className="relative w-full max-w-2xl bg-white border border-gray-200 shadow-2xl p-6 sm:p-8 animate-in zoom-in-95 duration-200 text-gray-900">
        
        {/* Search Input Bar */}
        <div className="flex items-center space-x-3 border-b border-gray-200 pb-4">
          <Search className="w-5 h-5 text-gray-400" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search oversized tees, blazers, hoodies, pants..."
            className="flex-1 bg-transparent text-sm sm:text-base font-sans text-gray-900 placeholder:text-gray-400 focus:outline-none"
          />
          {query && (
            <button
              onClick={() => setQuery('')}
              className="text-gray-400 hover:text-black"
            >
              <X className="w-4 h-4" />
            </button>
          )}
          <button
            onClick={() => setIsSearchOpen(false)}
            className="p-1 text-gray-400 hover:text-black"
          >
            <span className="text-[10px] font-mono border border-gray-300 px-2 py-0.5">ESC</span>
          </button>
        </div>

        {/* Suggested searches */}
        {!query && (
          <div className="pt-6 space-y-3">
            <span className="text-xs font-mono uppercase text-gray-500 tracking-wider flex items-center space-x-1.5">
              <Tag className="w-3.5 h-3.5" />
              <span>Trending Searches</span>
            </span>
            <div className="flex flex-wrap gap-2">
              {suggestedTags.map((tag) => (
                <button
                  key={tag}
                  onClick={() => setQuery(tag)}
                  className="px-3 py-1.5 bg-gray-100 hover:bg-gray-200 text-xs font-mono text-gray-800 transition-all rounded-sm"
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Live Search Results */}
        {query && (
          <div className="pt-6 space-y-4">
            <div className="flex justify-between items-center text-xs font-mono uppercase text-gray-500">
              <span>Matching Products ({results.length})</span>
              <Link
                href={`/search?q=${encodeURIComponent(query)}`}
                onClick={() => setIsSearchOpen(false)}
                className="text-black font-semibold hover:underline flex items-center space-x-1"
              >
                <span>View all</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            {results.length === 0 ? (
              <p className="text-xs font-mono text-gray-500 py-6 text-center">
                No products found matching "{query}". Try checking category or fabric names.
              </p>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-[380px] overflow-y-auto pr-1">
                {results.map((product) => (
                  <Link
                    key={product.id}
                    href={`/products/${product.slug}`}
                    onClick={() => setIsSearchOpen(false)}
                    className="flex space-x-3 p-2 bg-gray-50 hover:bg-gray-100 border border-gray-200 transition-all group"
                  >
                    <div className="w-14 h-18 bg-gray-200 shrink-0 overflow-hidden">
                      <img
                        src={product.images[0]}
                        alt={product.name}
                        className="w-full h-full object-cover object-top"
                      />
                    </div>
                    <div className="flex flex-col justify-center space-y-1">
                      <span className="text-[10px] font-mono text-gray-500 uppercase">
                        {product.category}
                      </span>
                      <h4 className="text-xs font-semibold text-gray-900 group-hover:text-black line-clamp-1">
                        {product.name}
                      </h4>
                      <span className="text-xs font-mono font-bold text-gray-950">
                        ₹{product.price.toLocaleString('en-IN')}
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>
        )}

      </div>
    </div>
  );
};
