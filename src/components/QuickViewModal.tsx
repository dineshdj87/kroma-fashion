'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { X, Ruler, Plus } from 'lucide-react';
import { Product } from '../data/types';
import { useStore } from '../context/StoreContext';

interface QuickViewModalProps {
  product: Product | null;
  onClose: () => void;
  onOpenSizeGuide: () => void;
}

export const QuickViewModal: React.FC<QuickViewModalProps> = ({
  product,
  onClose,
  onOpenSizeGuide,
}) => {
  const { addToCart } = useStore();
  const [selectedSize, setSelectedSize] = useState<string>('');
  const [selectedColor, setSelectedColor] = useState<string>('');

  if (!product) return null;

  const activeColor = selectedColor || product.colors[0]?.name || 'Standard';

  const handleAddToCart = () => {
    if (!selectedSize) {
      alert('Please select a size first.');
      return;
    }
    addToCart(product, selectedSize, activeColor, 1);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/60 backdrop-blur-xs transition-opacity"
        onClick={onClose}
      />

      <div className="relative w-full max-w-3xl bg-white border border-gray-200 shadow-2xl p-6 sm:p-8 animate-in zoom-in-95 duration-200 text-gray-900">
        
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-1.5 text-gray-400 hover:text-black transition-colors"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          
          {/* Left: Image preview */}
          <div className="md:col-span-5 aspect-[3/4] bg-gray-100 border border-gray-200 overflow-hidden">
            <img
              src={product.images[0]}
              alt={product.name}
              className="w-full h-full object-cover object-top"
            />
          </div>

          {/* Right: Info and Size picker */}
          <div className="md:col-span-7 flex flex-col justify-between space-y-4">
            <div>
              <span className="text-[11px] font-mono tracking-wider uppercase text-gray-500 font-semibold">
                {product.category} • {product.madeIn}
              </span>
              <h2 className="font-display font-bold text-xl uppercase text-gray-900 mt-1">
                {product.name}
              </h2>

              <div className="flex items-center space-x-3 font-mono text-base pt-2">
                <span className="text-gray-950 font-bold">
                  ₹{product.price.toLocaleString('en-IN')}
                </span>
                {product.compareAtPrice && (
                  <span className="text-gray-400 line-through text-xs">
                    ₹{product.compareAtPrice.toLocaleString('en-IN')}
                  </span>
                )}
                {product.discountPercent && (
                  <span className="text-emerald-700 text-xs font-bold">
                    {product.discountPercent}% OFF
                  </span>
                )}
              </div>

              <p className="text-xs text-gray-600 mt-3 leading-relaxed line-clamp-3">
                {product.description}
              </p>

              {/* Color options */}
              {product.colors && product.colors.length > 0 && (
                <div className="pt-4 space-y-2">
                  <span className="text-xs font-mono tracking-wider uppercase text-gray-600 block">
                    Color: <strong className="text-gray-900">{activeColor}</strong>
                  </span>
                  <div className="flex items-center space-x-2">
                    {product.colors.map((c) => (
                      <button
                        key={c.name}
                        onClick={() => setSelectedColor(c.name)}
                        className={`w-6 h-6 rounded-full border transition-all ${
                          activeColor === c.name ? 'border-black scale-110 ring-2 ring-black/20' : 'border-gray-300'
                        }`}
                        style={{ backgroundColor: c.hex }}
                        title={c.name}
                      />
                    ))}
                  </div>
                </div>
              )}

              {/* Size options */}
              <div className="pt-4 space-y-2">
                <div className="flex justify-between items-center text-xs font-mono tracking-wider uppercase text-gray-600">
                  <span>Size: <strong className="text-gray-900">{selectedSize || 'Choose size'}</strong></span>
                  <button
                    onClick={onOpenSizeGuide}
                    className="underline hover:text-black flex items-center space-x-1 text-gray-600"
                  >
                    <Ruler className="w-3.5 h-3.5" />
                    <span>Size Guide</span>
                  </button>
                </div>
                <div className="grid grid-cols-6 gap-2">
                  {product.sizes.map((s) => (
                    <button
                      key={s}
                      onClick={() => setSelectedSize(s)}
                      className={`py-2 text-xs font-mono font-bold uppercase border transition-all rounded-sm ${
                        selectedSize === s
                          ? 'border-black bg-black text-white'
                          : 'border-gray-300 text-gray-700 hover:border-black'
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* CTAs */}
            <div className="space-y-2 pt-4 border-t border-gray-200">
              <button
                onClick={handleAddToCart}
                className="w-full py-3.5 bg-black text-white font-mono text-xs font-bold uppercase tracking-wider hover:bg-gray-800 transition-all flex items-center justify-center space-x-2 rounded-sm shadow-sm"
              >
                <Plus className="w-4 h-4" />
                <span>ADD TO BAG</span>
              </button>

              <Link
                href={`/products/${product.slug}`}
                onClick={onClose}
                className="w-full py-2.5 border border-gray-300 text-gray-700 text-center block text-xs font-mono uppercase tracking-wider hover:border-black hover:text-black transition-all rounded-sm"
              >
                View Full Details →
              </Link>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
};
