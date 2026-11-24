'use client';

import React, { useState, use } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  Ruler,
  ShieldCheck,
  Truck,
  RotateCcw,
  Plus,
  Minus,
  Heart,
  ChevronDown,
  Star,
  CheckCircle2,
  MapPin,
  Clock,
  Tag,
  ShoppingBag
} from 'lucide-react';
import { PRODUCTS } from '@/data/products';
import { useStore } from '@/context/StoreContext';
import { SizeGuideModal } from '@/components/SizeGuideModal';
import { ProductCard } from '@/components/ProductCard';

export default function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = use(params);
  const router = useRouter();
  const { addToCart, toggleWishlist, isInWishlist, showToast } = useStore();

  const product = PRODUCTS.find((p) => p.slug === slug);

  // Component States
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [selectedSize, setSelectedSize] = useState<string>('L');
  const [selectedColor, setSelectedColor] = useState<string>('');
  const [quantity, setQuantity] = useState(1);
  const [isSizeGuideOpen, setIsSizeGuideOpen] = useState(false);
  const [openAccordion, setOpenAccordion] = useState<string | null>('details');

  // Indian PIN Code Checker state
  const [pincode, setPincode] = useState('');
  const [pinStatus, setPinStatus] = useState<{
    checked: boolean;
    valid?: boolean;
    message?: string;
    deliveryDate?: string;
  }>({ checked: false });

  if (!product) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center text-center px-4 space-y-4">
        <h1 className="text-2xl font-bold uppercase text-[#000000]">
          Product Not Found
        </h1>
        <p className="text-xs text-gray-500">
          The requested garment is currently unavailable or has been relocated.
        </p>
        <Link
          href="/collections/men"
          className="px-6 py-3 bg-black text-white text-xs uppercase font-bold rounded"
        >
          Back to Shop
        </Link>
      </div>
    );
  }

  const activeColor = selectedColor || product.colors[0]?.name || 'Classic Black';
  const wishlisted = isInWishlist(product.id);

  const handleAddToCart = () => {
    if (!selectedSize) {
      showToast('Please select a size first.', 'error');
      return;
    }
    addToCart(product, selectedSize, activeColor, quantity);
    showToast(`Added ${product.name} (Size: ${selectedSize}) to bag!`, 'success');
  };

  const handleBuyNow = () => {
    if (!selectedSize) {
      showToast('Please select a size first.', 'error');
      return;
    }
    addToCart(product, selectedSize, activeColor, quantity);
    router.push('/checkout');
  };

  // Indian PIN code delivery checker
  const handleCheckPincode = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = pincode.replace(/\D/g, '');
    if (clean.length !== 6) {
      setPinStatus({
        checked: true,
        valid: false,
        message: 'Please enter a valid 6-digit Indian postal code.'
      });
      return;
    }

    const estimatedDays = 3;
    const date = new Date();
    date.setDate(date.getDate() + estimatedDays);
    const dateStr = date.toLocaleDateString('en-IN', {
      weekday: 'short',
      day: 'numeric',
      month: 'short'
    });

    setPinStatus({
      checked: true,
      valid: true,
      deliveryDate: dateStr,
      message: `Delivery by ${dateStr} • Cash on Delivery Available`
    });
  };

  const similarProducts = PRODUCTS.filter(
    (p) => p.category === product.category && p.id !== product.id
  ).slice(0, 4);

  return (
    <div className="bg-white min-h-screen pb-24 sm:pb-16">
      
      {/* Breadcrumb Bar */}
      <div className="bg-[#f8f9fa] border-b border-gray-200 py-2.5 text-xs text-gray-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center space-x-2">
          <Link href="/" className="hover:text-black">Home</Link>
          <span>/</span>
          <Link href={`/collections/${product.gender}`} className="hover:text-black capitalize">
            {product.gender}&apos;s Fashion
          </Link>
          <span>/</span>
          <span className="text-gray-900 font-semibold truncate max-w-xs">{product.name}</span>
        </div>
      </div>

      {/* Main PDP Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          
          {/* Left Column: Image Gallery (Kwabey Portrait 3:4) */}
          <div className="lg:col-span-7 flex flex-col-reverse md:flex-row gap-4">
            
            {/* Thumbnail Row / Vertical Strip */}
            <div className="flex md:flex-col gap-2.5 overflow-x-auto md:overflow-y-auto shrink-0 py-1">
              {product.images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedImageIndex(idx)}
                  className={`w-16 h-20 md:w-20 md:h-24 rounded overflow-hidden border-2 transition-all shrink-0 ${
                    selectedImageIndex === idx
                      ? 'border-[#000000] shadow'
                      : 'border-gray-200 hover:border-gray-400'
                  }`}
                >
                  <img src={img} alt={`Angle ${idx + 1}`} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>

            {/* Main Primary Image */}
            <div className="relative flex-1 aspect-[3/4] bg-gray-50 rounded overflow-hidden border border-gray-200">
              <img
                src={product.images[selectedImageIndex] || product.images[0]}
                alt={product.name}
                className="w-full h-full object-cover object-top"
              />

              {/* Urgency Badge */}
              <div className="absolute top-3 left-3 z-10">
                <span className="bg-[#2e2e2e] text-white text-[10px] font-extrabold px-2.5 py-1 tracking-wider uppercase rounded-sm shadow-sm">
                  {product.isBestSeller ? 'BEST SELLER' : 'HOT DROP'}
                </span>
              </div>

              {/* Wishlist Button */}
              <button
                onClick={() => toggleWishlist(product.id)}
                className={`absolute top-3 right-3 z-10 w-9 h-9 rounded-full flex items-center justify-center transition-all ${
                  wishlisted
                    ? 'bg-black text-white shadow-md'
                    : 'bg-white/90 text-[#2e2e2e] hover:bg-white shadow'
                }`}
              >
                <Heart className={`w-4 h-4 ${wishlisted ? 'fill-current' : ''}`} />
              </button>
            </div>

          </div>

          {/* Right Column: Product Purchasing Dossier */}
          <div className="lg:col-span-5 space-y-5">
            
            {/* Title & Brand */}
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-gray-500">
                KROMA Official • {product.category}
              </span>
              <h1 className="text-xl sm:text-2xl font-extrabold text-[#000000] mt-1 leading-tight">
                {product.name}
              </h1>

              {/* Star Rating Strip */}
              <div className="flex items-center space-x-2 pt-2">
                <div className="flex items-center text-[#ffd100]">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>
                <span className="text-xs font-bold text-gray-800">5.0</span>
                <span className="text-xs text-gray-400">({product.reviewsCount || 142} Reviews)</span>
              </div>
            </div>

            {/* Kwabey Signature Price Block */}
            <div className="p-3.5 bg-[#f8f9fa] border border-gray-200 rounded space-y-1">
              <div className="flex items-baseline space-x-2 flex-wrap">
                <span className="text-2xl sm:text-3xl font-extrabold text-[#000000]">
                  ₹{product.price.toLocaleString('en-IN')}
                </span>

                {product.compareAtPrice && product.compareAtPrice > product.price && (
                  <span className="text-sm sm:text-base text-[#888888] line-through">
                    ₹{product.compareAtPrice.toLocaleString('en-IN')}
                  </span>
                )}

                {product.discountPercent && product.discountPercent > 0 && (
                  <span className="text-sm sm:text-base font-extrabold text-[#018849]">
                    -{product.discountPercent}% OFF
                  </span>
                )}
              </div>
              <p className="text-[11px] text-gray-500 font-medium">
                MRP inclusive of all taxes • <strong>100% Cash On Delivery Available</strong>
              </p>
            </div>

            {/* Kwabey Yellow Combo Offer Box */}
            <div className="p-3 bg-[#ffe600] rounded text-black text-xs font-bold uppercase flex items-center justify-between shadow-sm">
              <div className="flex items-center space-x-2">
                <Tag className="w-4 h-4 text-black shrink-0" />
                <span>BUY ANY 4 T-SHIRTS FOR RS. 999 • LIMITED PERIOD</span>
              </div>
              <span className="text-[10px] bg-black text-white px-2 py-0.5 rounded font-extrabold">
                AUTO-APPLIED
              </span>
            </div>

            {/* Size Selector Block with Dual Size Chart Links */}
            <div className="space-y-2 pt-2">
              <div className="flex justify-between items-center">
                <label className="text-xs font-bold text-gray-900 uppercase">
                  Select Size: <span className="text-[#018849] font-extrabold">{selectedSize}</span>
                </label>
                
                {/* Kwabey Size Chart Links (inches / cms) */}
                <div className="flex items-center space-x-3 text-xs">
                  <button
                    onClick={() => setIsSizeGuideOpen(true)}
                    className="text-[#018849] font-bold hover:underline"
                  >
                    Size Chart (inches)
                  </button>
                  <span className="text-gray-300">|</span>
                  <button
                    onClick={() => setIsSizeGuideOpen(true)}
                    className="text-[#018849] font-bold hover:underline"
                  >
                    Size Chart (cms)
                  </button>
                </div>
              </div>

              {/* Size Chips */}
              <div className="flex flex-wrap gap-2.5">
                {product.sizes.map((s) => (
                  <button
                    key={s}
                    onClick={() => setSelectedSize(s)}
                    className={`min-w-[48px] h-11 px-3 rounded text-xs font-extrabold uppercase transition-all flex items-center justify-center ${
                      selectedSize === s
                        ? 'border-2 border-black bg-black text-white shadow'
                        : 'border border-gray-300 bg-white text-gray-800 hover:border-black'
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity Selector */}
            <div className="flex items-center space-x-3 pt-1">
              <span className="text-xs font-bold text-gray-700 uppercase">Quantity:</span>
              <div className="flex items-center border border-gray-300 rounded bg-white">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-3 py-1.5 text-gray-600 hover:bg-gray-100"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <span className="px-3 text-xs font-bold">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="px-3 py-1.5 text-gray-600 hover:bg-gray-100"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Action Buttons (High-Converting Green CTA & Buy Now) */}
            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <button
                onClick={handleAddToCart}
                className="flex-1 py-3.5 bg-[#018849] hover:bg-[#016f3c] text-white text-xs sm:text-sm font-extrabold uppercase tracking-wider rounded transition-colors shadow-md flex items-center justify-center space-x-2"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>ADD TO BAG • ₹{(product.price * quantity).toLocaleString('en-IN')}</span>
              </button>

              <button
                onClick={handleBuyNow}
                className="py-3.5 px-6 bg-black hover:bg-gray-800 text-white text-xs sm:text-sm font-extrabold uppercase tracking-wider rounded transition-colors shadow-md"
              >
                BUY NOW (COD)
              </button>
            </div>

            {/* PIN Code Delivery Checker */}
            <div className="p-4 bg-gray-50 border border-gray-200 rounded space-y-2 text-xs">
              <div className="flex items-center space-x-2 text-gray-900 font-bold">
                <MapPin className="w-4 h-4 text-[#018849]" />
                <span>Check Delivery & Cash On Delivery Availability</span>
              </div>
              <form onSubmit={handleCheckPincode} className="flex gap-2">
                <input
                  type="text"
                  maxLength={6}
                  value={pincode}
                  onChange={(e) => setPincode(e.target.value)}
                  placeholder="Enter 6-Digit PIN Code"
                  className="flex-1 bg-white border border-gray-300 rounded px-3 py-2 text-xs text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-1 focus:ring-black"
                />
                <button
                  type="submit"
                  className="px-4 py-2 bg-black text-white font-bold text-xs uppercase rounded hover:bg-gray-800 transition-colors"
                >
                  Check
                </button>
              </form>

              {pinStatus.checked && (
                <div className={`pt-1 text-xs font-semibold ${
                  pinStatus.valid ? 'text-[#018849]' : 'text-red-600'
                }`}>
                  {pinStatus.message}
                </div>
              )}
            </div>

            {/* Kwabey Trust Proposition Strip */}
            <div className="grid grid-cols-2 gap-3 pt-2 text-[11px] text-gray-700 font-medium">
              <div className="flex items-center space-x-2 p-2 bg-[#f8f9fa] border border-gray-200 rounded">
                <ShieldCheck className="w-4 h-4 text-[#018849] shrink-0" />
                <span>100% Cash On Delivery</span>
              </div>
              <div className="flex items-center space-x-2 p-2 bg-[#f8f9fa] border border-gray-200 rounded">
                <RotateCcw className="w-4 h-4 text-black shrink-0" />
                <span>14-Day Free Exchange</span>
              </div>
              <div className="flex items-center space-x-2 p-2 bg-[#f8f9fa] border border-gray-200 rounded">
                <Truck className="w-4 h-4 text-black shrink-0" />
                <span>Express Pan-India Transit</span>
              </div>
              <div className="flex items-center space-x-2 p-2 bg-[#f8f9fa] border border-gray-200 rounded">
                <span className="w-3.5 h-3.5 rounded-full bg-[#018849] text-white flex items-center justify-center text-[9px] font-bold">✓</span>
                <span>Bio-Washed & Pre-Shrunk</span>
              </div>
            </div>

            {/* Garment Specifications & Fabric Care */}
            <div className="border-t border-gray-200 pt-4 space-y-3 text-xs">
              <h4 className="font-bold uppercase text-gray-900">Product Details & Specifications</h4>
              <p className="text-gray-600 leading-relaxed">{product.description}</p>
              <ul className="list-disc list-inside space-y-1 text-gray-600">
                <li><strong>Fabric Composition:</strong> {product.composition}</li>
                <li><strong>Fit:</strong> Relaxed Oversized Dropped-Shoulder Streetwear Fit</li>
                <li><strong>Origin:</strong> Crafted with pride in {product.madeIn}</li>
                <li><strong>Washing Care:</strong> Machine wash cold with like colors, wash inside out.</li>
              </ul>
            </div>

          </div>

        </div>

        {/* Similar Products Carousel */}
        {similarProducts.length > 0 && (
          <div className="mt-16 pt-12 border-t border-gray-200">
            <h2 className="text-lg sm:text-xl font-extrabold uppercase text-[#000000] mb-6">
              You May Also Like
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-5">
              {similarProducts.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        )}

      </div>

      {/* Kwabey Sticky Bottom Add-to-Cart Bar (on mobile viewport) */}
      <div className="fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-gray-200 p-2.5 sm:hidden shadow-lg flex items-center gap-2">
        <button
          onClick={() => toggleWishlist(product.id)}
          className={`p-3 rounded border ${
            wishlisted ? 'border-black text-black bg-gray-50' : 'border-gray-300 text-gray-600'
          }`}
        >
          <Heart className={`w-5 h-5 ${wishlisted ? 'fill-current' : ''}`} />
        </button>

        <button
          onClick={handleAddToCart}
          className="flex-1 py-3 bg-[#018849] text-white font-extrabold text-xs uppercase tracking-wider rounded flex items-center justify-center space-x-1.5"
        >
          <ShoppingBag className="w-4 h-4" />
          <span>ADD TO BAG • ₹{product.price.toLocaleString('en-IN')}</span>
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
