'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { X, Ruler, Plus, ArrowRight, ShieldCheck } from 'lucide-react';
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
      alert('Please choose a size first.');
      return;
    }
    addToCart(product, selectedSize, activeColor, 1);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-obsidian-950/85 backdrop-blur-md transition-opacity"
        onClick={onClose}
      />

      <div className="relative w-full max-w-3xl bg-obsidian-900 border border-white/20 shadow-2xl p-6 sm:p-8 animate-in zoom-in-95 duration-200">
        
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-1.5 text-metallic-dark hover:text-white transition-colors"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          
          {/* Left: Image preview */}
          <div className="md:col-span-5 aspect-[3/4] bg-charcoal border border-white/10 overflow-hidden">
            <img
              src={product.images[0]}
              alt={product.name}
              className="w-full h-full object-cover object-top"
            />
          </div>

          {/* Right: Info and Size picker */}
          <div className="md:col-span-7 flex flex-col justify-between space-y-4">
            <div>
              <span className="text-[10px] font-mono tracking-widest-xl uppercase text-metallic font-semibold">
                {product.category} • {product.madeIn}
              </span>
              <h2 className="font-display font-bold text-xl uppercase text-white mt-1">
                {product.name}
              </h2>

              <div className="flex items-center space-x-3 font-mono text-sm pt-2">
                <span className="text-white font-bold">
                  ₹{product.price.toLocaleString('en-IN')}
                </span>
                {product.compareAtPrice && (
                  <span className="text-metallic-dark line-through text-xs">
                    ₹{product.compareAtPrice.toLocaleString('en-IN')}
                  </span>
                )}
                {product.discountPercent && (
                  <span className="text-emerald-400 text-xs font-semibold">
                    {product.discountPercent}% OFF
                  </span>
                )}
              </div>

              <p className="text-xs text-metallic-light mt-3 leading-relaxed line-clamp-3">
                {product.description}
              </p>

              {/* Color options */}
              {product.colors && product.colors.length > 0 && (
                <div className="pt-4 space-y-2">
                  <span className="text-[10px] font-mono tracking-wider uppercase text-metallic-dark block">
                    Color: <strong className="text-white">{activeColor}</strong>
                  </span>
                  <div className="flex items-center space-x-2">
                    {product.colors.map((c) => (
                      <button
                        key={c.name}
                        onClick={() => setSelectedColor(c.name)}
                        className={`w-6 h-6 rounded-full border transition-all ${
                          activeColor === c.name ? 'border-white scale-110 ring-2 ring-white/30' : 'border-white/30'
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
                <div className="flex justify-between items-center text-[10px] font-mono tracking-wider uppercase text-metallic-dark">
                  <span>Select Size: <strong className="text-white">{selectedSize || 'Required'}</strong></span>
                  <button
                    onClick={onOpenSizeGuide}
                    className="underline hover:text-white flex items-center space-x-1"
                  >
                    <Ruler className="w-3 h-3" />
                    <span>Size Matrix</span>
                  </button>
                </div>
                <div className="grid grid-cols-6 gap-2">
                  {product.sizes.map((s) => (
                    <button
                      key={s}
                      onClick={() => setSelectedSize(s)}
                      className={`py-2 text-xs font-mono font-semibold uppercase border transition-all ${
                        selectedSize === s
                          ? 'border-white bg-white text-obsidian'
                          : 'border-white/20 text-metallic-light hover:border-white/40 hover:text-white'
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* CTAs */}
            <div className="space-y-2 pt-4 border-t border-white/10">
              <button
                onClick={handleAddToCart}
                className="w-full py-3.5 bg-white text-obsidian font-mono text-xs font-bold uppercase tracking-widest-xl hover:bg-metallic-light transition-all flex items-center justify-center space-x-2"
              >
                <Plus className="w-4 h-4" />
                <span>ADD TO SHOPPING BAG</span>
              </button>

              <Link
                href={`/products/${product.slug}`}
                onClick={onClose}
                className="w-full py-2.5 border border-white/20 text-metallic text-center block text-xs font-mono uppercase tracking-wider hover:border-white hover:text-white transition-all"
              >
                View Full Product Dossier →
              </Link>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
};
