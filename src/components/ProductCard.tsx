'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Heart, Plus, Eye } from 'lucide-react';
import { Product } from '../data/types';
import { useStore } from '../context/StoreContext';

interface ProductCardProps {
  product: Product;
  onQuickView?: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, onQuickView }) => {
  const [isHovered, setIsHovered] = useState(false);
  const { toggleWishlist, isInWishlist, addToCart } = useStore();
  const wishlisted = isInWishlist(product.id);

  const displayImage = isHovered && product.images[1] ? product.images[1] : product.images[0];

  return (
    <div
      className="group relative flex flex-col bg-white border border-gray-200 transition-all duration-300 hover:shadow-lg hover:border-gray-300"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Product Image Frame */}
      <div className="relative aspect-[3/4] w-full overflow-hidden bg-gray-50">
        
        {/* Badges */}
        <div className="absolute top-3 left-3 z-10 flex flex-col space-y-1.5 pointer-events-none">
          {product.isNew && (
            <span className="bg-black text-[10px] font-mono tracking-wider text-white px-2.5 py-0.5 uppercase font-medium">
              NEW
            </span>
          )}
          {product.discountPercent && product.discountPercent > 0 && (
            <span className="bg-emerald-600 text-[10px] font-mono tracking-wider text-white font-bold px-2.5 py-0.5 uppercase">
              {product.discountPercent}% OFF
            </span>
          )}
          {product.isBestSeller && !product.isNew && (
            <span className="bg-gray-100 text-[10px] font-mono tracking-wider text-gray-900 border border-gray-300 px-2 py-0.5 uppercase font-semibold">
              POPULAR
            </span>
          )}
        </div>

        {/* Wishlist Button */}
        <button
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            toggleWishlist(product.id);
          }}
          className={`absolute top-3 right-3 z-10 p-2 rounded-full transition-all duration-200 ${
            wishlisted
              ? 'bg-black text-white shadow-md'
              : 'bg-white/90 text-gray-700 hover:bg-white hover:text-black shadow-sm'
          }`}
          aria-label="Save to wishlist"
        >
          <Heart className={`w-4 h-4 ${wishlisted ? 'fill-white' : ''}`} />
        </button>

        {/* Main Image with Zoom Transition */}
        <Link href={`/products/${product.slug}`} className="block w-full h-full">
          <img
            src={displayImage}
            alt={product.name}
            className="w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-105"
            loading="lazy"
          />
        </Link>

        {/* Quick Actions Drawer Overlay */}
        <div className="absolute bottom-0 inset-x-0 p-3 bg-gradient-to-t from-white via-white/90 to-transparent translate-y-full group-hover:translate-y-0 transition-transform duration-250 ease-out flex items-center justify-between space-x-2">
          <button
            onClick={() => {
              addToCart(product, product.sizes[0], product.colors[0]?.name || 'Standard');
            }}
            className="flex-1 py-2.5 bg-black text-white text-[11px] font-mono font-bold tracking-wider uppercase hover:bg-gray-800 transition-all flex items-center justify-center space-x-1 shadow-sm"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>ADD TO BAG ({product.sizes[0]})</span>
          </button>

          {onQuickView && (
            <button
              onClick={() => onQuickView(product)}
              className="p-2.5 bg-white text-gray-900 border border-gray-300 hover:bg-gray-50 transition-colors shadow-sm"
              title="Quick view"
            >
              <Eye className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* Meta and Details */}
      <div className="p-4 space-y-2 flex flex-col flex-1 justify-between bg-white">
        <div>
          <div className="flex items-center justify-between text-[11px] font-mono uppercase text-gray-500 tracking-wider">
            <span>{product.category}</span>
            <span>{product.madeIn}</span>
          </div>

          <Link
            href={`/products/${product.slug}`}
            className="block text-sm font-semibold text-gray-900 hover:text-black transition-colors line-clamp-1 mt-1"
          >
            {product.name}
          </Link>
        </div>

        {/* Price & Swatches */}
        <div className="flex items-center justify-between pt-2 border-t border-gray-100">
          <div className="flex items-center space-x-2 font-mono text-sm">
            <span className="text-gray-950 font-bold">
              ₹{product.price.toLocaleString('en-IN')}
            </span>
            {product.compareAtPrice && (
              <span className="text-gray-400 line-through text-xs">
                ₹{product.compareAtPrice.toLocaleString('en-IN')}
              </span>
            )}
          </div>

          {/* Color swatches */}
          {product.colors && product.colors.length > 0 && (
            <div className="flex items-center space-x-1.5">
              {product.colors.map((c, i) => (
                <span
                  key={i}
                  title={c.name}
                  className="w-3 h-3 rounded-full border border-gray-300 shadow-2xs"
                  style={{ backgroundColor: c.hex }}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
