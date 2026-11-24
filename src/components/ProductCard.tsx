'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Heart } from 'lucide-react';
import { Product } from '../data/types';
import { useStore } from '../context/StoreContext';

interface ProductCardProps {
  product: Product;
  onQuickView?: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const [isHovered, setIsHovered] = useState(false);
  const { toggleWishlist, isInWishlist } = useStore();
  const wishlisted = isInWishlist(product.id);

  const displayImage = isHovered && product.images[1] ? product.images[1] : product.images[0];

  return (
    <div
      className="bg-white border border-gray-200/90 flex flex-col relative transition-shadow hover:shadow-sm"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <Link href={`/products/${product.slug}`} className="block relative">
        {/* Product Image Frame (Kwabey 3:4 studio portrait) */}
        <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#fbfbfb]">
          <img
            src={displayImage}
            alt={product.name}
            className="w-full h-full object-cover object-top transition-transform duration-300"
            loading="lazy"
          />

          {/* Top-Right Floating Circular Heart Button (Kwabey signature) */}
          <button
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              toggleWishlist(product.id);
            }}
            aria-label="Save to Wishlist"
            className={`absolute top-2 right-2 z-10 w-7 h-7 rounded-full flex items-center justify-center transition-all ${
              wishlisted
                ? 'bg-black text-white shadow'
                : 'bg-white/90 text-gray-700 hover:bg-white hover:text-red-500 shadow-sm border border-gray-200'
            }`}
          >
            <Heart className={`w-3.5 h-3.5 ${wishlisted ? 'fill-current' : ''}`} />
          </button>
        </div>

        {/* Product Info (Exact Kwabey step_61.png typography) */}
        <div className="p-2 sm:p-2.5 flex flex-col space-y-0.5">
          {/* Brand Name */}
          <span className="text-[11px] sm:text-xs font-bold text-black uppercase tracking-wide">
            KROMA
          </span>

          {/* Product Title (1 line truncate) */}
          <h3 className="text-[11px] text-[#444444] font-medium truncate">
            {product.name}
          </h3>

          {/* Price Row (Selling Price, Strikethrough MRP, Red -XX% OFF box) */}
          <div className="flex items-center pt-0.5">
            <span className="text-xs sm:text-[13px] font-bold text-black">
              ₹ {product.price.toLocaleString('en-IN')}
            </span>

            {product.compareAtPrice && product.compareAtPrice > product.price && (
              <span className="text-[10px] sm:text-[11px] text-[#e02020] line-through ml-1.5 font-medium">
                ₹ {product.compareAtPrice.toLocaleString('en-IN')}
              </span>
            )}

            {product.discountPercent && product.discountPercent > 0 && (
              <span className="bg-[#e02020] text-white text-[9px] font-extrabold px-1.5 py-0.5 ml-auto uppercase shrink-0">
                -{product.discountPercent}% OFF
              </span>
            )}
          </div>

          {/* Bottom Fabric Pill (e.g. 100% Cotton box) */}
          <div className="pt-1">
            <span className="border border-gray-400 text-black text-[9px] font-medium px-1.5 py-0.5 inline-block">
              {product.composition.includes('Cotton') ? '100% Cotton' : 'Rich Cotton'}
            </span>
          </div>
        </div>
      </Link>
    </div>
  );
};
