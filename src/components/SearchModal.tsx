'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Search, X, ArrowRight, Tag, Sparkles, ShoppingBag } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export const SearchModal: React.FC = () => {
  const { isSearchOpen, setIsSearchOpen, products, setQuickViewProduct } = useStore();
  const [query, setQuery] = useState('');
  const [recentSearches, setRecentSearches] = useState<string[]>([
    'Boxy Full Sleeves',
    'Oversized Graphic Tees',
    'Acid Wash Hoodie'
  ]);

  useEffect(() => {
    try {
      const stored = localStorage.getItem('kroma_recent_searches');
      if (stored) setRecentSearches(JSON.parse(stored));
    } catch {}
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsSearchOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [setIsSearchOpen]);

  if (!isSearchOpen) return null;

  const handleSearchSubmit = (searchTerm: string) => {
    if (!searchTerm.trim()) return;
    const term = searchTerm.trim();
    setRecentSearches((prev) => {
      const filtered = prev.filter((s) => s.toLowerCase() !== term.toLowerCase());
      const updated = [term, ...filtered].slice(0, 5);
      try {
        localStorage.setItem('kroma_recent_searches', JSON.stringify(updated));
      } catch {}
      return updated;
    });
  };

  const results = query.trim()
    ? products.filter((p) => {
        const q = query.toLowerCase();
        return (
          p.name.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.categorySlug.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.composition.toLowerCase().includes(q) ||
          (p.fabric && p.fabric.toLowerCase().includes(q))
        );
      }).slice(0, 8)
    : [];

  const trendingTags = [
    'Boxy Full Sleeves',
    'Graphic T-Shirts',
    'Acid Wash Hoodie',
    'Baby Tees',
    'Cargo Joggers',
    'Cuban Collar Shirt',
    'Chill-Fit Dress'
  ];

  return (
    <div className="fixed inset-0 z-50 overflow-hidden flex items-start justify-center pt-12 sm:pt-20 px-3 sm:px-4">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/70 backdrop-blur-xs transition-opacity animate-in fade-in duration-200"
        onClick={() => setIsSearchOpen(false)}
      />

      <div className="relative w-full max-w-3xl bg-white border border-gray-200 shadow-2xl rounded-sm p-5 sm:p-7 animate-in zoom-in-95 duration-200 text-gray-900 z-10 max-h-[85vh] flex flex-col">
        
        {/* Search Input Bar */}
        <div className="flex items-center space-x-3 border-b-2 border-black pb-3">
          <Search className="w-5 h-5 text-black stroke-[2.5]" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') handleSearchSubmit(query);
            }}
            placeholder="Search oversized tees, hoodies, shirts, joggers, dresses..."
            className="flex-1 bg-transparent text-sm sm:text-base font-sans font-bold text-black placeholder:text-gray-400 focus:outline-none"
          />
          {query && (
            <button
              onClick={() => setQuery('')}
              className="text-gray-400 hover:text-black p-1"
            >
              <X className="w-4 h-4" />
            </button>
          )}
          <button
            onClick={() => setIsSearchOpen(false)}
            className="text-gray-500 hover:text-black p-1"
            aria-label="Close search overlay"
          >
            <span className="text-[10px] font-mono border border-gray-300 px-2 py-0.5 rounded-xs">ESC</span>
          </button>
        </div>

        {/* Content Area: Suggestions vs Results */}
        <div className="flex-1 overflow-y-auto mt-4 space-y-5">
          {!query.trim() ? (
            <div className="space-y-5 py-2">
              {/* Recent Searches */}
              {recentSearches.length > 0 && (
                <div>
                  <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-gray-500 mb-2">
                    <span>Recent Searches</span>
                    <button
                      onClick={() => {
                        setRecentSearches([]);
                        try {
                          localStorage.removeItem('kroma_recent_searches');
                        } catch {}
                      }}
                      className="text-[10px] hover:text-black lowercase font-normal underline"
                    >
                      clear
                    </button>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {recentSearches.map((term) => (
                      <button
                        key={term}
                        onClick={() => {
                          setQuery(term);
                          handleSearchSubmit(term);
                        }}
                        className="px-3 py-1 bg-[#F8F9FA] hover:bg-gray-200 border border-gray-200 text-xs font-medium text-black rounded-xs transition-colors flex items-center space-x-1"
                      >
                        <span>{term}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Trending Searches */}
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-gray-500 block mb-2">
                  🔥 Trending Searches
                </span>
                <div className="flex flex-wrap gap-2">
                  {trendingTags.map((tag) => (
                    <button
                      key={tag}
                      onClick={() => {
                        setQuery(tag);
                        handleSearchSubmit(tag);
                      }}
                      className="px-3 py-1 bg-[#F7F3ED] hover:bg-[#E9DFD2] border border-[#E9DFD2] text-xs font-semibold text-black rounded-xs transition-colors"
                    >
                      {tag}
                    </button>
                  ))}
                </div>
              </div>

              {/* Witty Brand Search Advice */}
              <div className="p-3 bg-[#F8F9FA] border border-gray-200 rounded-xs text-xs text-gray-600 flex items-center space-x-2">
                <Sparkles className="w-4 h-4 text-[#FFD900] shrink-0" />
                <span>Tip: Try searching by fabric weight like &quot;280 GSM&quot; or fit like &quot;Boxy&quot; to find heavy streetwear silhouettes.</span>
              </div>
            </div>
          ) : results.length > 0 ? (
            /* Live Search Results */
            <div className="space-y-3">
              <span className="text-xs font-bold uppercase tracking-wider text-gray-500 block">
                Found {results.length} result{results.length > 1 ? 's' : ''} for &quot;{query}&quot;
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {results.map((product) => (
                  <div
                    key={product.id}
                    onClick={() => {
                      setIsSearchOpen(false);
                      setQuickViewProduct(product);
                    }}
                    className="flex space-x-3 p-2.5 bg-white border border-gray-200 hover:border-black rounded-xs transition-all cursor-pointer group"
                  >
                    <div className="w-16 h-20 bg-[#F8F9FA] shrink-0 overflow-hidden border border-gray-100">
                      <img
                        src={product.images[0]}
                        alt={product.name}
                        className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform"
                      />
                    </div>
                    <div className="flex-1 flex flex-col justify-between py-0.5">
                      <div>
                        <span className="text-[10px] font-bold text-gray-500 uppercase tracking-wide block">
                          {product.category}
                        </span>
                        <h4 className="text-xs font-bold text-black group-hover:text-[#018849] line-clamp-1">
                          {product.name}
                        </h4>
                      </div>
                      <div className="flex items-center space-x-2">
                        <span className="text-xs font-extrabold text-black">
                          ₹{product.price.toLocaleString('en-IN')}
                        </span>
                        {product.compareAtPrice && (
                          <span className="text-[10px] text-gray-400 line-through">
                            ₹{product.compareAtPrice.toLocaleString('en-IN')}
                          </span>
                        )}
                        {product.discountPercent && (
                          <span className="text-[9px] font-extrabold text-[#E02020]">
                            -{product.discountPercent}%
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            /* Humorous Empty State */
            <div className="py-12 text-center space-y-3">
              <div className="w-12 h-12 rounded-full bg-[#F7F3ED] flex items-center justify-center mx-auto text-gray-400">
                <Search className="w-6 h-6 stroke-[1.5]" />
              </div>
              <h3 className="font-extrabold text-sm uppercase text-black tracking-wide">
                Nothing found for &quot;{query}&quot;
              </h3>
              <p className="text-xs text-gray-600 max-w-sm mx-auto font-medium">
                &quot;Nothing found. Maybe your dream outfit is still being designed.&quot;
              </p>
              <div className="pt-2 flex justify-center space-x-2">
                <button
                  onClick={() => setQuery('')}
                  className="px-4 py-2 bg-black text-white text-xs font-bold uppercase rounded-xs hover:bg-gray-800"
                >
                  Clear Search
                </button>
              </div>
            </div>
          )}
        </div>

      </div>
    </div>
  );
};
