'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Search, X, ArrowRight, Tag } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { PRODUCTS } from '../data/products';

export const SearchModal: React.FC = () => {
  const { isSearchOpen, setIsSearchOpen } = useStore();
  const [query, setQuery] = useState('');

  // Close on Escape key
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
    'Hoodies',
    'Melton Wool Trench',
    'Tailored Blazers',
    'Wide-Leg Trousers',
    'Lug Derby',
    'Corset Blazer'
  ];

  return (
    <div className="fixed inset-0 z-50 overflow-hidden flex items-start justify-center pt-16 sm:pt-24 px-4">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-obsidian-950/85 backdrop-blur-md transition-opacity"
        onClick={() => setIsSearchOpen(false)}
      />

      <div className="relative w-full max-w-2xl bg-obsidian-900 border border-white/20 shadow-2xl p-6 sm:p-8 animate-in zoom-in-95 duration-200">
        
        {/* Search Input Bar */}
        <div className="flex items-center space-x-3 border-b border-white/20 pb-4">
          <Search className="w-5 h-5 text-metallic" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search oversized tees, coats, blazers, trousers..."
            className="flex-1 bg-transparent text-sm sm:text-base font-mono uppercase tracking-wider text-white placeholder:text-metallic-dark focus:outline-none"
          />
          {query && (
            <button
              onClick={() => setQuery('')}
              className="text-metallic-dark hover:text-white"
            >
              <X className="w-4 h-4" />
            </button>
          )}
          <button
            onClick={() => setIsSearchOpen(false)}
            className="p-1 text-metallic-dark hover:text-white"
          >
            <span className="text-[10px] font-mono border border-white/20 px-2 py-0.5">ESC</span>
          </button>
        </div>

        {/* Suggested searches */}
        {!query && (
          <div className="pt-6 space-y-3">
            <span className="text-[10px] font-mono tracking-widest uppercase text-metallic-dark flex items-center space-x-1.5">
              <Tag className="w-3 h-3" />
              <span>Trending Silhouettes</span>
            </span>
            <div className="flex flex-wrap gap-2">
              {suggestedTags.map((tag) => (
                <button
                  key={tag}
                  onClick={() => setQuery(tag)}
                  className="px-3 py-1 bg-obsidian-950 border border-white/10 hover:border-white/30 text-xs font-mono text-metallic hover:text-white transition-all"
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
            <div className="flex justify-between items-center text-[10px] font-mono uppercase text-metallic-dark">
              <span>Results ({results.length})</span>
              <Link
                href={`/search?q=${encodeURIComponent(query)}`}
                onClick={() => setIsSearchOpen(false)}
                className="hover:text-white flex items-center space-x-1"
              >
                <span>View all results</span>
                <ArrowRight className="w-3 h-3" />
              </Link>
            </div>

            {results.length === 0 ? (
              <p className="text-xs font-mono text-metallic-dark py-6 text-center">
                No garments found matching "{query}". Try checking category or fabric keywords.
              </p>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-[380px] overflow-y-auto pr-1">
                {results.map((product) => (
                  <Link
                    key={product.id}
                    href={`/products/${product.slug}`}
                    onClick={() => setIsSearchOpen(false)}
                    className="flex space-x-3 p-2 bg-obsidian-950 border border-white/5 hover:border-white/20 transition-all group"
                  >
                    <div className="w-14 h-18 bg-charcoal shrink-0 overflow-hidden">
                      <img
                        src={product.images[0]}
                        alt={product.name}
                        className="w-full h-full object-cover object-top"
                      />
                    </div>
                    <div className="flex flex-col justify-center space-y-1">
                      <span className="text-[10px] font-mono text-metallic-dark uppercase">
                        {product.category}
                      </span>
                      <h4 className="text-xs font-display font-semibold text-white group-hover:text-chrome transition-colors line-clamp-1">
                        {product.name}
                      </h4>
                      <span className="text-xs font-mono font-semibold text-white">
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
