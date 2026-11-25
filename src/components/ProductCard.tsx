'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Heart, Eye, ShoppingBag } from 'lucide-react';
import { Product } from '../data/types';
import { useStore } from '../context/StoreContext';

interface ProductCardProps {
  product: Product;
  onQuickView?: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, onQuickView }) => {
  const [isHovered, setIsHovered] = useState(false);
  const { toggleWishlist, isInWishlist, setQuickViewProduct } = useStore();
  const wishlisted = isInWishlist(product.id);

  const displayImage = isHovered && product.images[1] ? product.images[1] : product.images[0];

  const handleQuickViewClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (onQuickView) {
      onQuickView(product);
    } else {
      setQuickViewProduct(product);
    }
  };

  return (
    <div
      className="group bg-white border border-gray-200/90 flex flex-col relative transition-all duration-200 hover:shadow-md hover:border-gray-300 rounded-xs overflow-hidden"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="relative">
        <Link href={`/products/${product.slug}`} className="block relative">
          {/* Product Image Frame (Kwabey 3:4 studio portrait) */}
          <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#FBFBFB]">
            <img
              src={displayImage}
              alt={product.name}
              className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
              loading="lazy"
            />

            {/* Quick View Button overlaid on hover */}
            <div className="absolute inset-x-2 bottom-2 hidden sm:flex justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200 z-10">
              <button
                onClick={handleQuickViewClick}
                className="w-full py-2 bg-black/90 hover:bg-black text-white text-[11px] font-extrabold uppercase tracking-wider rounded-xs backdrop-blur-xs flex items-center justify-center space-x-1.5 shadow-md"
              >
                <Eye className="w-3.5 h-3.5" />
                <span>Quick View</span>
              </button>
            </div>
          </div>
        </Link>

        {/* Top-Right Floating Circular Heart Button */}
        <button
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            toggleWishlist(product.id);
          }}
          aria-label="Save to Wishlist"
          className={`absolute top-2 right-2 z-10 w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center transition-all ${
            wishlisted
              ? 'bg-black text-white shadow-md'
              : 'bg-white/90 text-gray-700 hover:bg-white hover:text-red-500 shadow-xs border border-gray-200'
          }`}
        >
          <Heart className={`w-3.5 h-3.5 sm:w-4 sm:h-4 ${wishlisted ? 'fill-current text-white' : ''}`} />
        </button>

        {/* Top-Left Discount Pill if on sale */}
        {product.discountPercent && product.discountPercent > 0 && (
          <span className="absolute top-2 left-2 z-10 bg-[#E02020] text-white text-[9px] sm:text-[10px] font-black uppercase px-1.5 py-0.5 tracking-wider">
            {product.discountPercent}% OFF
          </span>
        )}
      </div>

      {/* Product Info (Exact Kwabey typography) */}
      <div className="p-2 sm:p-3 flex-1 flex flex-col justify-between space-y-1 bg-white">
        <div>
          {/* Brand Name */}
          <span className="text-[10px] sm:text-[11px] font-black text-black uppercase tracking-widest block">
            KROMA
          </span>

          {/* Product Title (1-2 line truncate) */}
          <Link href={`/products/${product.slug}`}>
            <h3 className="text-[11px] sm:text-xs text-[#2E2E2E] font-semibold line-clamp-1 hover:text-black transition-colors mt-0.5">
              {product.name}
            </h3>
          </Link>
        </div>

        <div>
          {/* Price Row (Selling Price, Strikethrough MRP) */}
          <div className="flex items-center space-x-1.5 pt-0.5">
            <span className="text-xs sm:text-sm font-extrabold text-black">
              ₹ {product.price.toLocaleString('en-IN')}
            </span>

            {product.compareAtPrice && product.compareAtPrice > product.price && (
              <span className="text-[10px] sm:text-[11px] text-[#888888] line-through font-medium">
                ₹ {product.compareAtPrice.toLocaleString('en-IN')}
              </span>
            )}
          </div>

          {/* Fabric / Fit Pill & Mobile Quick Add */}
          <div className="pt-1.5 flex items-center justify-between">
            <span className="border border-gray-300 text-gray-800 text-[9px] font-bold px-1.5 py-0.5 uppercase tracking-tight">
              {product.fabric ? product.fabric.split(' ')[0] + ' ' + (product.fabric.split(' ')[1] || '') : 'Rich Cotton'}
            </span>

            {/* Mobile Quick View Trigger */}
            <button
              onClick={handleQuickViewClick}
              className="sm:hidden text-[10px] font-bold text-black uppercase tracking-wider underline hover:text-[#018849]"
            >
              + Quick Add
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
