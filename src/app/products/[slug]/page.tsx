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
  ArrowRight,
  Star,
  CheckCircle2,
  MapPin,
  Clock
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
  const [selectedSize, setSelectedSize] = useState<string>('');
  const [selectedColor, setSelectedColor] = useState<string>('');
  const [quantity, setQuantity] = useState(1);
  const [isSizeGuideOpen, setIsSizeGuideOpen] = useState(false);
  const [openAccordion, setOpenAccordion] = useState<string | null>('composition');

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
        <h1 className="font-display text-2xl uppercase tracking-wider text-gray-900">
          Product Not Found
        </h1>
        <p className="text-xs text-gray-500">
          The requested item may have been moved or is currently unavailable.
        </p>
        <Link
          href="/collections/men"
          className="px-6 py-3 bg-black text-white font-mono text-xs uppercase tracking-wider font-bold rounded-sm"
        >
          Back to Shop
        </Link>
      </div>
    );
  }

  const activeColor = selectedColor || product.colors[0]?.name || 'Standard';
  const wishlisted = isInWishlist(product.id);

  const handleAddToCart = () => {
    if (!selectedSize) {
      showToast('Please select your size first.', 'error');
      return;
    }
    addToCart(product, selectedSize, activeColor, quantity);
  };

  const handleBuyNow = () => {
    if (!selectedSize) {
      showToast('Please select your size first.', 'error');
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
        message: 'Please enter a valid 6-digit Indian PIN code.'
      });
      return;
    }

    const delivDate = new Date();
    delivDate.setDate(delivDate.getDate() + 4);
    const dateFormatted = delivDate.toLocaleDateString('en-IN', {
      weekday: 'short',
      month: 'short',
      day: 'numeric'
    });

    setPinStatus({
      checked: true,
      valid: true,
      message: `Cash on Delivery is available for PIN ${clean}.`,
      deliveryDate: dateFormatted
    });
  };

  const relatedProducts = PRODUCTS.filter(
    (p) => p.id !== product.id && (p.category === product.category || p.gender === product.gender)
  ).slice(0, 4);

  return (
    <div className="min-h-screen py-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 bg-white text-gray-900">
      
      {/* Breadcrumbs */}
      <div className="text-xs font-mono tracking-wide text-gray-500 mb-8 flex items-center space-x-2">
        <Link href="/" className="hover:text-black transition-colors">Home</Link>
        <span>/</span>
        <Link href={`/collections/${product.gender === 'women' ? 'women' : 'men'}`} className="hover:text-black transition-colors">
          {product.gender === 'women' ? "Women" : "Men"}
        </Link>
        <span>/</span>
        <span className="text-gray-900 font-medium">{product.name}</span>
      </div>

      {/* Main Product Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
        
        {/* Left Column: Image Gallery */}
        <div className="lg:col-span-7 flex flex-col-reverse md:flex-row gap-4">
          
          {/* Thumbnails */}
          <div className="flex md:flex-col gap-3 overflow-x-auto md:overflow-y-auto shrink-0">
            {product.images.map((img, idx) => (
              <button
                key={idx}
                onClick={() => setSelectedImageIndex(idx)}
                className={`w-18 h-24 sm:w-20 sm:h-28 border overflow-hidden shrink-0 transition-all rounded-sm ${
                  selectedImageIndex === idx ? 'border-black ring-1 ring-black' : 'border-gray-200 opacity-70 hover:opacity-100'
                }`}
              >
                <img
                  src={img}
                  alt={`${product.name} angle ${idx + 1}`}
                  className="w-full h-full object-cover object-top"
                />
              </button>
            ))}
          </div>

          {/* Main Display */}
          <div className="flex-1 aspect-[3/4] overflow-hidden bg-gray-100 border border-gray-200 relative group rounded-sm">
            <img
              src={product.images[selectedImageIndex] || product.images[0]}
              alt={product.name}
              className="w-full h-full object-cover object-top transition-transform duration-500"
            />
            {product.discountPercent && product.discountPercent > 0 && (
              <div className="absolute top-4 right-4 bg-emerald-600 text-white px-2.5 py-1 text-xs font-mono font-bold uppercase tracking-wider rounded-sm shadow-sm">
                {product.discountPercent}% OFF
              </div>
            )}
          </div>

        </div>

        {/* Right Column: Product Information & Purchase Flow */}
        <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
          <div>
            
            {/* Category */}
            <div className="flex items-center justify-between text-xs font-mono uppercase text-gray-500 tracking-wider">
              <span>{product.category}</span>
              <span>{product.madeIn}</span>
            </div>

            {/* Product Title */}
            <h1 className="font-display font-black text-2xl sm:text-3xl uppercase text-gray-950 mt-2 leading-tight">
              {product.name}
            </h1>

            {/* Price Row */}
            <div className="mt-3 flex items-center space-x-3 font-mono">
              <span className="text-2xl text-gray-950 font-bold">
                ₹{product.price.toLocaleString('en-IN')}
              </span>
              {product.compareAtPrice && (
                <span className="text-sm text-gray-400 line-through">
                  ₹{product.compareAtPrice.toLocaleString('en-IN')}
                </span>
              )}
              {product.discountPercent && (
                <span className="text-xs text-emerald-800 font-bold bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-sm">
                  You Save ₹{(product.compareAtPrice! - product.price).toLocaleString('en-IN')}
                </span>
              )}
            </div>

            <p className="text-[11px] font-mono text-gray-500 mt-1">
              Inclusive of all taxes • 100% Cash on Delivery available
            </p>

            {/* Rating Stars */}
            <div className="flex items-center space-x-2 mt-3 pt-3 border-t border-gray-100">
              <div className="flex items-center space-x-0.5 text-amber-500">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-4 h-4 ${
                      i < Math.floor(product.rating) ? 'fill-current' : 'opacity-30'
                    }`}
                  />
                ))}
              </div>
              <span className="text-xs font-mono text-gray-900 font-bold">{product.rating}</span>
              <span className="text-xs font-mono text-gray-500">
                ({product.reviewsCount} customer reviews)
              </span>
            </div>

            {/* Description */}
            <p className="mt-4 text-xs sm:text-sm text-gray-700 leading-relaxed font-normal">
              {product.description}
            </p>

            {/* Color Swatches */}
            {product.colors && product.colors.length > 0 && (
              <div className="mt-6 space-y-2">
                <span className="text-xs font-mono tracking-wider uppercase text-gray-700 block">
                  Color: <strong className="text-black">{activeColor}</strong>
                </span>
                <div className="flex items-center space-x-3">
                  {product.colors.map((c) => (
                    <button
                      key={c.name}
                      onClick={() => {
                        setSelectedColor(c.name);
                        if (c.imageIndex !== undefined) setSelectedImageIndex(c.imageIndex);
                      }}
                      className={`w-7 h-7 rounded-full border transition-all ${
                        activeColor === c.name
                          ? 'border-black scale-110 ring-2 ring-black/30'
                          : 'border-gray-300 hover:scale-105'
                      }`}
                      style={{ backgroundColor: c.hex }}
                      title={c.name}
                    />
                  ))}
                </div>
              </div>
            )}

            {/* Size Selector XS to XXL */}
            <div className="mt-6 space-y-2.5">
              <div className="flex justify-between items-center text-xs font-mono tracking-wider uppercase text-gray-700">
                <span>
                  Select Size: <strong className="text-black">{selectedSize || 'Choose size'}</strong>
                </span>
                <button
                  type="button"
                  onClick={() => setIsSizeGuideOpen(true)}
                  className="underline hover:text-black flex items-center space-x-1 text-gray-600 font-medium"
                >
                  <Ruler className="w-3.5 h-3.5" />
                  <span>Size Chart</span>
                </button>
              </div>

              <div className="grid grid-cols-6 gap-2">
                {product.sizes.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setSelectedSize(s)}
                    className={`py-3 text-xs font-mono font-bold uppercase border transition-all rounded-sm ${
                      selectedSize === s
                        ? 'border-black bg-black text-white shadow-sm'
                        : 'border-gray-300 text-gray-800 hover:border-black'
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
              {!selectedSize && (
                <p className="text-[11px] font-mono text-amber-700">
                  * Please choose your size above before adding to bag.
                </p>
              )}
            </div>

            {/* Quantity Stepper */}
            <div className="mt-6 flex items-center space-x-4">
              <span className="text-xs font-mono uppercase text-gray-700 tracking-wider">
                Quantity:
              </span>
              <div className="flex items-center border border-gray-300 bg-white font-mono text-xs rounded-sm">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="p-2 text-gray-600 hover:text-black transition-colors"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <span className="px-4 text-black font-bold">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="p-2 text-gray-600 hover:text-black transition-colors"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>
              <span className="text-xs font-mono text-gray-500">
                ({product.stockCount} in stock)
              </span>
            </div>

            {/* Purchase CTA Buttons (Add to Bag & Buy Now) */}
            <div className="mt-8 space-y-3">
              <div className="flex gap-3">
                <button
                  onClick={handleAddToCart}
                  className="flex-1 py-4 bg-black text-white text-xs font-mono font-bold tracking-wider uppercase hover:bg-gray-800 transition-all shadow-md flex items-center justify-center space-x-2 rounded-sm"
                >
                  <Plus className="w-4 h-4" />
                  <span>ADD TO SHOPPING BAG</span>
                </button>

                <button
                  onClick={() => toggleWishlist(product.id)}
                  className={`p-4 border transition-all rounded-sm ${
                    wishlisted
                      ? 'bg-black text-white border-black'
                      : 'border-gray-300 text-gray-700 hover:border-black hover:text-black'
                  }`}
                  aria-label="Wishlist"
                  title="Save to Wishlist"
                >
                  <Heart className={`w-4 h-4 ${wishlisted ? 'fill-white' : ''}`} />
                </button>
              </div>

              {/* Instant Buy Now Button -> Direct to COD Checkout */}
              <button
                onClick={handleBuyNow}
                className="w-full py-4 border-2 border-emerald-600 bg-emerald-50 text-emerald-900 text-xs font-mono font-bold tracking-wider uppercase hover:bg-emerald-600 hover:text-white transition-all shadow-sm flex items-center justify-center space-x-2 rounded-sm"
              >
                <ShieldCheck className="w-4 h-4" />
                <span>BUY NOW WITH CASH ON DELIVERY (COD)</span>
              </button>
            </div>

            {/* PIN CODE DELIVERY CHECKER (INDIAN POSTAL CODES) */}
            <div className="mt-8 p-4 bg-gray-50 border border-gray-200 space-y-3 rounded-sm">
              <div className="flex items-center space-x-2 text-xs font-mono tracking-wider uppercase text-gray-900 font-bold">
                <MapPin className="w-4 h-4 text-emerald-600" />
                <span>Check Delivery & COD Availability</span>
              </div>
              <form onSubmit={handleCheckPincode} className="flex gap-2">
                <input
                  type="text"
                  maxLength={6}
                  value={pincode}
                  onChange={(e) => setPincode(e.target.value)}
                  placeholder="Enter 6-digit PIN code (e.g. 110001)"
                  className="flex-1 bg-white border border-gray-300 px-3 py-2 text-xs font-mono tracking-wider text-gray-900 placeholder:text-gray-400 focus:outline-none focus:border-black rounded-sm"
                />
                <button
                  type="submit"
                  className="px-4 py-2 bg-black text-white font-mono text-xs uppercase tracking-wider hover:bg-gray-800 transition-all rounded-sm font-semibold"
                >
                  Check
                </button>
              </form>

              {pinStatus.checked && (
                <div className={`text-xs font-mono pt-1 ${pinStatus.valid ? 'text-emerald-700' : 'text-red-600'}`}>
                  {pinStatus.valid ? (
                    <div className="space-y-1">
                      <div className="flex items-center space-x-1.5 font-semibold">
                        <CheckCircle2 className="w-4 h-4" />
                        <span>{pinStatus.message}</span>
                      </div>
                      <div className="text-gray-600 flex items-center space-x-1.5 pl-5">
                        <Clock className="w-3.5 h-3.5 text-gray-500" />
                        <span>Expected Delivery by: <strong className="text-black">{pinStatus.deliveryDate}</strong></span>
                      </div>
                    </div>
                  ) : (
                    <span>{pinStatus.message}</span>
                  )}
                </div>
              )}
            </div>

            {/* Specifications Accordions */}
            <div className="mt-8 border-t border-gray-200 divide-y divide-gray-200 font-mono text-xs">
              
              {/* Construction Details */}
              <div className="py-4">
                <button
                  onClick={() => setOpenAccordion(openAccordion === 'details' ? null : 'details')}
                  className="w-full flex justify-between items-center text-left text-gray-950 font-bold uppercase tracking-wider"
                >
                  <span>Product Specifications & Details</span>
                  <ChevronDown className={`w-4 h-4 transition-transform ${openAccordion === 'details' ? 'rotate-180' : ''}`} />
                </button>
                {openAccordion === 'details' && (
                  <ul className="mt-3 space-y-1.5 text-gray-600 pl-4 list-disc text-xs leading-relaxed font-sans">
                    {product.details.map((d, i) => (
                      <li key={i}>{d}</li>
                    ))}
                  </ul>
                )}
              </div>

              {/* Composition & Care */}
              <div className="py-4">
                <button
                  onClick={() => setOpenAccordion(openAccordion === 'composition' ? null : 'composition')}
                  className="w-full flex justify-between items-center text-left text-gray-950 font-bold uppercase tracking-wider"
                >
                  <span>Fabric Composition & Wash Care</span>
                  <ChevronDown className={`w-4 h-4 transition-transform ${openAccordion === 'composition' ? 'rotate-180' : ''}`} />
                </button>
                {openAccordion === 'composition' && (
                  <div className="mt-3 space-y-2 text-gray-600 text-xs leading-relaxed font-sans">
                    <p><strong className="text-gray-950 font-mono">Fabric:</strong> {product.composition}</p>
                    {product.fabricCare && (
                      <div>
                        <strong className="text-gray-950 font-mono block mb-1">Wash Care:</strong>
                        <ul className="pl-4 list-disc space-y-1">
                          {product.fabricCare.map((c, i) => (
                            <li key={i}>{c}</li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Shipping & Return Policy */}
              <div className="py-4">
                <button
                  onClick={() => setOpenAccordion(openAccordion === 'shipping' ? null : 'shipping')}
                  className="w-full flex justify-between items-center text-left text-gray-950 font-bold uppercase tracking-wider"
                >
                  <span>Doorstep Delivery & 14-Day Exchanges</span>
                  <ChevronDown className={`w-4 h-4 transition-transform ${openAccordion === 'shipping' ? 'rotate-180' : ''}`} />
                </button>
                {openAccordion === 'shipping' && (
                  <div className="mt-3 space-y-1.5 text-gray-600 text-xs leading-relaxed font-sans">
                    <p>• Free shipping across India on all orders over ₹1,999.</p>
                    <p>• 100% Cash On Delivery: No advance payment needed.</p>
                    <p>• 14-day doorstep size exchange with free pickup from your address.</p>
                  </div>
                )}
              </div>

            </div>

          </div>
        </div>

      </div>

      {/* Customer Reviews Section */}
      <section className="mt-20 pt-14 border-t border-gray-200">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 pb-4 border-b border-gray-200">
          <div>
            <span className="text-xs font-mono tracking-wider uppercase text-gray-500 font-semibold">
              Customer Feedback
            </span>
            <h2 className="font-display font-black text-2xl uppercase text-gray-950 mt-1">
              Verified Reviews
            </h2>
          </div>
          <div className="mt-2 sm:mt-0 font-mono text-xs text-gray-600 flex items-center space-x-2">
            <span className="text-black font-bold text-base">{product.rating} / 5.0</span>
            <span>•</span>
            <span>Based on {product.reviewsCount} customer experiences</span>
          </div>
        </div>

        {product.reviews && product.reviews.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {product.reviews.map((r) => (
              <div key={r.id} className="p-6 bg-gray-50 border border-gray-200 space-y-3 rounded-sm">
                <div className="flex justify-between items-center">
                  <div className="flex items-center space-x-1 text-amber-500">
                    {[...Array(r.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                  <span className="text-xs font-mono text-gray-400">{r.date}</span>
                </div>
                <p className="text-xs text-gray-700 leading-relaxed font-sans">
                  "{r.comment}"
                </p>
                <div className="pt-2 border-t border-gray-200 flex items-center justify-between font-mono text-xs">
                  <span className="text-gray-900 font-bold">{r.author} ({r.city})</span>
                  <span className="text-emerald-700 text-[11px] flex items-center space-x-1 font-semibold">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Verified COD Purchase</span>
                  </span>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="p-8 bg-gray-50 border border-gray-200 text-center font-mono text-xs text-gray-500 rounded-sm">
            5-star rating verified by customer feedback across India.
          </div>
        )}
      </section>

      {/* Similar Silhouettes */}
      {relatedProducts.length > 0 && (
        <section className="mt-20 pt-14 border-t border-gray-200">
          <div className="mb-8 pb-4 border-b border-gray-200">
            <span className="text-xs font-mono tracking-wider uppercase text-gray-500 font-semibold">
              You Might Also Like
            </span>
            <h2 className="font-display font-black text-2xl uppercase text-gray-950 mt-1">
              Similar Products
            </h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
            {relatedProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}

      {/* Size Guide Modal */}
      <SizeGuideModal
        isOpen={isSizeGuideOpen}
        onClose={() => setIsSizeGuideOpen(false)}
      />

    </div>
  );
}
