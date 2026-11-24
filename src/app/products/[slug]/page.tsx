'use client';

import React, { useState, use } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  Truck,
  Heart,
  ChevronLeft,
  ChevronRight,
  ShieldCheck,
  RotateCcw,
  Tag,
  Package,
  Layers
} from 'lucide-react';
import { PRODUCTS } from '@/data/products';
import { useStore } from '@/context/StoreContext';
import { SizeGuideModal } from '@/components/SizeGuideModal';

export default function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = use(params);
  const router = useRouter();
  const { addToCart, toggleWishlist, isInWishlist, showToast } = useStore();

  const product = PRODUCTS.find((p) => p.slug === slug);

  // States
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [selectedSize, setSelectedSize] = useState<string>('L');
  const [isSizeGuideOpen, setIsSizeGuideOpen] = useState(false);

  // Pincode state
  const [pincode, setPincode] = useState('');
  const [pinMessage, setPinMessage] = useState<string | null>(null);

  if (!product) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center text-center p-4">
        <h1 className="text-xl font-bold uppercase text-black">Product Not Found</h1>
        <Link href="/" className="mt-2 text-xs font-bold text-[#018849] underline">
          Return to Storefront
        </Link>
      </div>
    );
  }

  const wishlisted = isInWishlist(product.id);

  const handleAddToCart = () => {
    addToCart(product, selectedSize, product.colors[0]?.name || 'Classic Black', 1);
    showToast(`Added to Cart: ${product.name} (${selectedSize})`, 'success');
  };

  const handleBuyNow = () => {
    addToCart(product, selectedSize, product.colors[0]?.name || 'Classic Black', 1);
    router.push('/checkout');
  };

  const handleCheckPincode = (e: React.FormEvent) => {
    e.preventDefault();
    if (pincode.trim().length === 6) {
      setPinMessage('Delivery in 3–4 days • Cash On Delivery Available!');
    } else {
      setPinMessage('Please enter a valid 6-digit Indian pincode.');
    }
  };

  return (
    <div className="bg-white min-h-screen text-[#2e2e2e] pb-20">
      
      {/* 1. Main Portrait Image Viewer (Kwabey step_99_shot_3_kwabey_pdp_full.png) */}
      <div className="relative aspect-[4/5] w-full bg-[#fbfbfb] overflow-hidden border-b border-gray-100">
        <img
          src={product.images[selectedImageIndex] || product.images[0]}
          alt={product.name}
          className="w-full h-full object-cover object-top"
        />

        {/* Floating Heart Icon on Top Right */}
        <button
          onClick={() => toggleWishlist(product.id)}
          aria-label="Wishlist"
          className={`absolute top-3 right-3 z-10 w-8 h-8 rounded-full flex items-center justify-center transition-all ${
            wishlisted ? 'bg-black text-white shadow' : 'bg-white/90 text-gray-700 shadow-sm'
          }`}
        >
          <Heart className={`w-4 h-4 ${wishlisted ? 'fill-current' : ''}`} />
        </button>

        {/* Carousel Dots */}
        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex space-x-1.5">
          {product.images.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setSelectedImageIndex(idx)}
              className={`h-2 rounded-full transition-all ${
                selectedImageIndex === idx ? 'w-4 bg-black' : 'w-2 bg-gray-300'
              }`}
            />
          ))}
        </div>
      </div>

      {/* 2. Title & Pricing Section */}
      <div className="p-4 space-y-2 border-b border-gray-100">
        <h1 className="text-sm sm:text-base font-bold text-black leading-snug">
          {product.name}
        </h1>

        {/* Price Row */}
        <div className="flex items-center space-x-2">
          <span className="text-lg sm:text-xl font-extrabold text-black">
            ₹ {product.price.toLocaleString('en-IN')}
          </span>

          {product.compareAtPrice && product.compareAtPrice > product.price && (
            <span className="text-xs text-[#e02020] line-through font-medium">
              ₹ {product.compareAtPrice.toLocaleString('en-IN')}
            </span>
          )}

          {product.discountPercent && product.discountPercent > 0 && (
            <span className="bg-[#e02020] text-white text-[10px] font-extrabold px-1.5 py-0.5 uppercase">
              -{product.discountPercent}% OFF
            </span>
          )}
        </div>

        <p className="text-[10px] text-gray-500">
          MRP incl. of all taxes • 100% Cash On Delivery Available
        </p>
      </div>

      {/* 3. Size Selector */}
      <div className="p-4 space-y-2 border-b border-gray-100">
        <div className="flex justify-between items-center">
          <span className="text-xs font-bold text-black uppercase">
            Select Size: <strong className="text-[#018849]">{selectedSize}</strong>
          </span>
        </div>

        <div className="flex flex-wrap gap-2 pt-1">
          {product.sizes.map((s) => (
            <button
              key={s}
              onClick={() => setSelectedSize(s)}
              className={`min-w-[42px] h-10 px-3 rounded text-xs font-bold uppercase transition-all ${
                selectedSize === s
                  ? 'border-2 border-black bg-black text-white'
                  : 'border border-gray-300 bg-white text-black hover:border-black'
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      {/* 4. Kwabey Dual Size Chart Header Strip (step_87.png) */}
      <div className="bg-[#f2f2f2] px-4 py-2 flex items-center justify-around text-xs font-extrabold text-[#018849]">
        <button
          onClick={() => setIsSizeGuideOpen(true)}
          className="hover:underline uppercase tracking-wider"
        >
          SIZE CHART (INCHES)
        </button>
        <span className="text-gray-400">|</span>
        <button
          onClick={() => setIsSizeGuideOpen(true)}
          className="hover:underline uppercase tracking-wider"
        >
          SIZE CHART (CMS)
        </button>
      </div>

      {/* 5. Kwabey Yellow Offer Box (step_87.png) */}
      <div className="p-3 bg-[#ffe600] m-4 rounded text-black text-center font-bold text-xs uppercase shadow-sm">
        Buy any 4 Regular Fit T Shirts For Rs.999
        <span className="block text-[10px] font-semibold text-black/80 mt-0.5">
          LIMITED PERIOD OFFER
        </span>
      </div>

      {/* 6. Kwabey Delivery Options & Pincode Checker (step_87.png) */}
      <div className="px-4 py-3 space-y-2 border-t border-gray-100">
        <div className="flex items-center space-x-2 text-xs font-bold uppercase text-black">
          <Truck className="w-4 h-4 text-black" />
          <span>DELIVERY OPTIONS</span>
        </div>

        <form onSubmit={handleCheckPincode} className="relative">
          <input
            type="text"
            maxLength={6}
            value={pincode}
            onChange={(e) => setPincode(e.target.value)}
            placeholder="Enter Pincode"
            className="w-full border border-gray-300 rounded p-2.5 text-xs text-black placeholder:text-gray-400 focus:outline-none focus:border-black pr-16"
          />
          <button
            type="submit"
            className="absolute right-2 top-1/2 -translate-y-1/2 text-xs font-bold text-black px-2 py-1"
          >
            Check
          </button>
        </form>

        <p className="text-[10px] text-gray-500">
          {pinMessage || 'Please enter a pincode to check delivery information!'}
        </p>
      </div>

      {/* 7. Kwabey 4-Up Stacked White Cards (step_87.png) */}
      <div className="px-4 py-3 space-y-2">
        <div className="p-3 border border-gray-200 rounded flex items-center space-x-3 text-xs font-bold text-black">
          <span className="text-base">🧵</span>
          <span>180–280 GSM | 100% Cotton | Rich Cotton Used</span>
        </div>

        <div className="p-3 border border-gray-200 rounded flex items-center space-x-3 text-xs font-bold text-black">
          <span className="text-base">📦</span>
          <span>Easy returns and refunds (14 Days)</span>
        </div>

        <div className="p-3 border border-gray-200 rounded flex items-center space-x-3 text-xs font-bold text-black">
          <span className="text-base">💵</span>
          <span>100% Cash On Delivery Available</span>
        </div>

        <div className="p-3 border border-gray-200 rounded flex items-center space-x-3 text-xs font-bold text-black">
          <span className="text-base">✨</span>
          <span>Premium Heavy Gauge Fabric & Pre-Shrunk</span>
        </div>
      </div>

      {/* 8. Fixed Sticky Bottom Green Add To Cart CTA (Kwabey Signature) */}
      <div className="fixed bottom-0 left-1/2 -translate-x-1/2 z-40 w-full max-w-[480px] bg-white border-t border-gray-200 p-2 shadow-2xl flex gap-2">
        <button
          onClick={handleAddToCart}
          className="flex-1 py-3.5 bg-[#008000] hover:bg-[#006e00] text-white text-sm font-extrabold uppercase rounded transition-colors text-center shadow-lg"
        >
          Add To Cart
        </button>

        <button
          onClick={handleBuyNow}
          className="px-4 py-3.5 bg-black hover:bg-gray-800 text-white text-xs font-extrabold uppercase rounded transition-colors text-center shadow-lg shrink-0"
        >
          Buy Now (COD)
        </button>
      </div>

      {/* Size Guide Modal */}
      <SizeGuideModal
        isOpen={isSizeGuideOpen}
        onClose={() => setIsSizeGuideOpen(false)}
      />

    </div>
  );
}
