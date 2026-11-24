'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Heart, ShoppingBag, Eye } from 'lucide-react';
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

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product, 'L', product.colors[0]?.name || 'Classic Black', 1);
  };

  // Determine badge text
  const badgeText = product.isNew
    ? 'NEW DROP'
    : product.isBestSeller
    ? 'BEST SELLER'
    : product.discountPercent && product.discountPercent > 30
    ? 'SELLING FAST'
    : null;

  return (
    <div
      className="group relative flex flex-col bg-white border border-gray-200 transition-all duration-200 hover:shadow-md hover:border-gray-300"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <Link href={`/products/${product.slug}`} className="block relative">
        {/* Product Image (3:4 portrait format) */}
        <div className="relative aspect-[3/4] w-full overflow-hidden bg-gray-50">
          <img
            src={displayImage}
            alt={product.name}
            className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
            loading="lazy"
          />

          {/* Top-Left Kwabey Urgency Pill Badge */}
          {badgeText && (
            <div className="absolute top-2 left-2 z-10 pointer-events-none">
              <span className="bg-[#2e2e2e] text-white text-[9px] font-extrabold px-2 py-0.5 tracking-wider uppercase rounded-sm shadow-sm">
                {badgeText}
              </span>
            </div>
          )}

          {/* Top-Right Floating Wishlist Icon */}
          <button
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              toggleWishlist(product.id);
            }}
            aria-label="Wishlist"
            className={`absolute top-2 right-2 z-10 w-8 h-8 rounded-full flex items-center justify-center transition-all ${
              wishlisted
                ? 'bg-black text-white shadow-md'
                : 'bg-white/80 text-[#2e2e2e] hover:bg-white hover:text-red-500 shadow-sm'
            }`}
          >
            <Heart className={`w-4 h-4 ${wishlisted ? 'fill-current' : ''}`} />
          </button>

          {/* Quick Add To Bag Hover Pill */}
          <button
            onClick={handleQuickAdd}
            className="absolute bottom-2 left-2 right-2 py-2 bg-[#018849] hover:bg-[#016f3c] text-white text-xs font-bold uppercase tracking-wider rounded transition-opacity duration-200 opacity-0 group-hover:opacity-100 flex items-center justify-center space-x-1.5 shadow-md"
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            <span>Quick Add (L)</span>
          </button>
        </div>

        {/* Product Info Block */}
        <div className="p-2.5 sm:p-3 flex flex-col justify-between flex-1 space-y-1">
          {/* Category Tag */}
          <span className="text-[10px] uppercase font-bold text-gray-400 tracking-wider">
            {product.category}
          </span>

          {/* Product Title */}
          <h3 className="text-xs sm:text-[13px] font-medium text-[#2e2e2e] line-clamp-1 group-hover:text-black transition-colors">
            {product.name}
          </h3>

          {/* Pricing Row (Kwabey signature layout: Bold Selling Price, Strikethrough MRP, Green Discount %) */}
          <div className="flex items-center flex-wrap pt-0.5">
            <span className="text-xs sm:text-sm font-bold text-[#000000]">
              ₹{product.price.toLocaleString('en-IN')}
            </span>

            {product.compareAtPrice && product.compareAtPrice > product.price && (
              <span className="text-[11px] text-[#888888] line-through ml-1.5">
                ₹{product.compareAtPrice.toLocaleString('en-IN')}
              </span>
            )}

            {product.discountPercent && product.discountPercent > 0 && (
              <span className="text-[11px] font-bold text-[#018849] ml-1.5">
                -{product.discountPercent}% OFF
              </span>
            )}
          </div>
        </div>
      </Link>
    </div>
  );
};
