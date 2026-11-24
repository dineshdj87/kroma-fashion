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
  Sparkles,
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
        <h1 className="font-display text-2xl uppercase tracking-widest text-white">
          Silhouette Dossier Not Found
        </h1>
        <p className="text-xs text-metallic-dark">
          The requested archive reference does not exist or has been withdrawn from public view.
        </p>
        <Link
          href="/collections/men"
          className="px-6 py-3 bg-white text-obsidian font-mono text-xs uppercase tracking-widest font-bold"
        >
          Return to Catalogue
        </Link>
      </div>
    );
  }

  const activeColor = selectedColor || product.colors[0]?.name || 'Standard';
  const wishlisted = isInWishlist(product.id);

  // Size and color validation
  const handleAddToCart = () => {
    if (!selectedSize) {
      showToast('Please select your size before adding to bag.', 'error');
      return;
    }
    addToCart(product, selectedSize, activeColor, quantity);
  };

  const handleBuyNow = () => {
    if (!selectedSize) {
      showToast('Please select your size to proceed to checkout.', 'error');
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
    <div className="min-h-screen py-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      
      {/* Breadcrumbs */}
      <div className="text-[10px] font-mono tracking-widest uppercase text-metallic-dark mb-8 flex items-center space-x-2">
        <Link href="/" className="hover:text-white transition-colors">Home</Link>
        <span>/</span>
        <Link href={`/collections/${product.gender === 'women' ? 'women' : 'men'}`} className="hover:text-white transition-colors">
          {product.gender === 'women' ? "Women's Collection" : "Men's Collection"}
        </Link>
        <span>/</span>
        <span className="text-white">{product.name}</span>
      </div>

      {/* Main Product Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
        
        {/* Left Column: High-Res Editorial Gallery */}
        <div className="lg:col-span-7 flex flex-col-reverse md:flex-row gap-4">
          
          {/* Thumbnails */}
          <div className="flex md:flex-col gap-3 overflow-x-auto md:overflow-y-auto shrink-0">
            {product.images.map((img, idx) => (
              <button
                key={idx}
                onClick={() => setSelectedImageIndex(idx)}
                className={`w-18 h-24 sm:w-20 sm:h-28 border overflow-hidden shrink-0 transition-all ${
                  selectedImageIndex === idx ? 'border-white scale-95 shadow-md' : 'border-white/15 opacity-60 hover:opacity-100'
                }`}
              >
                <img
                  src={img}
                  alt={`${product.name} preview ${idx + 1}`}
                  className="w-full h-full object-cover object-top"
                />
              </button>
            ))}
          </div>

          {/* Main Visual Display */}
          <div className="flex-1 aspect-[3/4] overflow-hidden bg-charcoal border border-white/10 relative group">
            <img
              src={product.images[selectedImageIndex] || product.images[0]}
              alt={product.name}
              className="w-full h-full object-cover object-top filter brightness-95 contrast-105 transition-all duration-700"
            />
            <div className="absolute top-4 left-4 bg-obsidian-950/80 px-3 py-1 text-[9px] font-mono uppercase tracking-widest border border-white/20 text-white backdrop-blur-sm">
              EDITION // KROMA-IN-{product.id.toUpperCase()}
            </div>
            {product.discountPercent && product.discountPercent > 0 && (
              <div className="absolute top-4 right-4 bg-emerald-500 text-obsidian px-2.5 py-1 text-[10px] font-mono font-bold uppercase tracking-wider">
                {product.discountPercent}% OFF
              </div>
            )}
          </div>

        </div>

        {/* Right Column: Specifications & Purchasing */}
        <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
          <div>
            
            {/* Category & Origin */}
            <div className="flex items-center justify-between text-[11px] font-mono tracking-widest uppercase text-metallic-dark">
              <span>{product.category}</span>
              <span>{product.madeIn}</span>
            </div>

            {/* Product Title */}
            <h1 className="font-display font-black text-2xl sm:text-3xl lg:text-4xl uppercase text-white mt-2 leading-tight">
              {product.name}
            </h1>

            {/* Price Row */}
            <div className="mt-4 flex items-center space-x-3 font-mono">
              <span className="text-2xl text-white font-bold">
                ₹{product.price.toLocaleString('en-IN')}
              </span>
              {product.compareAtPrice && (
                <span className="text-sm text-metallic-dark line-through">
                  ₹{product.compareAtPrice.toLocaleString('en-IN')}
                </span>
              )}
              {product.discountPercent && (
                <span className="text-xs text-emerald-400 font-semibold border border-emerald-400/30 px-2 py-0.5 bg-emerald-950/40">
                  Save ₹{(product.compareAtPrice! - product.price).toLocaleString('en-IN')}
                </span>
              )}
            </div>

            <p className="text-[10px] font-mono text-metallic-dark mt-1">
              Inclusive of all taxes • 100% Cash on Delivery Supported
            </p>

            {/* Rating Stars */}
            <div className="flex items-center space-x-2 mt-3 pt-3 border-t border-white/10">
              <div className="flex items-center space-x-1 text-amber-400">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-3.5 h-3.5 ${
                      i < Math.floor(product.rating) ? 'fill-current' : 'opacity-40'
                    }`}
                  />
                ))}
              </div>
              <span className="text-xs font-mono text-white font-semibold">{product.rating}</span>
              <span className="text-xs font-mono text-metallic-dark">
                ({product.reviewsCount} verified reviews)
              </span>
            </div>

            {/* Product Description */}
            <p className="mt-5 text-xs sm:text-sm text-metallic-light font-sans leading-relaxed">
              {product.description}
            </p>

            {/* Color Swatches */}
            {product.colors && product.colors.length > 0 && (
              <div className="mt-6 space-y-2">
                <span className="text-[11px] font-mono tracking-wider uppercase text-metallic-dark block">
                  Colorway: <strong className="text-white">{activeColor}</strong>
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
                          ? 'border-white scale-110 ring-2 ring-white/40'
                          : 'border-white/20 hover:scale-105'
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
              <div className="flex justify-between items-center text-[11px] font-mono tracking-wider uppercase text-metallic-dark">
                <span>
                  Select Size: <strong className="text-white">{selectedSize || 'Choose Size (Required)'}</strong>
                </span>
                <button
                  type="button"
                  onClick={() => setIsSizeGuideOpen(true)}
                  className="underline hover:text-white flex items-center space-x-1 text-metallic"
                >
                  <Ruler className="w-3.5 h-3.5" />
                  <span>Size Matrix</span>
                </button>
              </div>

              <div className="grid grid-cols-6 gap-2">
                {product.sizes.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setSelectedSize(s)}
                    className={`py-3 text-xs font-mono font-bold uppercase border transition-all ${
                      selectedSize === s
                        ? 'border-white bg-white text-obsidian shadow-lg'
                        : 'border-white/20 text-metallic-light hover:border-white/50 hover:text-white'
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
              {!selectedSize && (
                <p className="text-[10px] font-mono text-amber-400">
                  * Please choose your size above before adding to cart.
                </p>
              )}
            </div>

            {/* Quantity Stepper */}
            <div className="mt-6 flex items-center space-x-4">
              <span className="text-[11px] font-mono uppercase text-metallic-dark tracking-wider">
                Quantity:
              </span>
              <div className="flex items-center border border-white/20 bg-obsidian-950 font-mono text-xs">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="p-2 text-metallic hover:text-white transition-colors"
                >
                  <Minus className="w-3 h-3" />
                </button>
                <span className="px-4 text-white font-bold">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="p-2 text-metallic hover:text-white transition-colors"
                >
                  <Plus className="w-3 h-3" />
                </button>
              </div>
              <span className="text-[11px] font-mono text-metallic-dark">
                ({product.stockCount} pieces remaining in atelier batch)
              </span>
            </div>

            {/* Purchase CTA Buttons (Add to Bag & Buy Now) */}
            <div className="mt-8 space-y-3">
              <div className="flex gap-3">
                <button
                  onClick={handleAddToCart}
                  className="flex-1 py-4 bg-white text-obsidian text-xs font-mono font-bold tracking-widest-xl uppercase hover:bg-metallic-light transition-all shadow-xl flex items-center justify-center space-x-2"
                >
                  <Plus className="w-4 h-4" />
                  <span>ADD TO SHOPPING BAG</span>
                </button>

                <button
                  onClick={() => toggleWishlist(product.id)}
                  className={`p-4 border border-white/20 transition-all ${
                    wishlisted
                      ? 'bg-white text-obsidian border-white'
                      : 'hover:border-white text-white'
                  }`}
                  aria-label="Wishlist"
                  title="Save to Wishlist"
                >
                  <Heart className={`w-4 h-4 ${wishlisted ? 'fill-obsidian' : ''}`} />
                </button>
              </div>

              {/* Instant Buy Now Button -> Direct to COD Checkout */}
              <button
                onClick={handleBuyNow}
                className="w-full py-4 border-2 border-emerald-400 bg-emerald-950/40 text-emerald-300 text-xs font-mono font-bold tracking-widest-xl uppercase hover:bg-emerald-400 hover:text-obsidian transition-all shadow-xl flex items-center justify-center space-x-2"
              >
                <ShieldCheck className="w-4 h-4" />
                <span>BUY NOW WITH CASH ON DELIVERY (COD)</span>
              </button>
            </div>

            {/* PIN CODE DELIVERY CHECKER (INDIAN POSTAL CODES) */}
            <div className="mt-8 p-4 bg-obsidian-950 border border-white/10 space-y-3">
              <div className="flex items-center space-x-2 text-[11px] font-mono tracking-wider uppercase text-white font-semibold">
                <MapPin className="w-3.5 h-3.5 text-emerald-400" />
                <span>Check Cash On Delivery at Your PIN Code</span>
              </div>
              <form onSubmit={handleCheckPincode} className="flex gap-2">
                <input
                  type="text"
                  maxLength={6}
                  value={pincode}
                  onChange={(e) => setPincode(e.target.value)}
                  placeholder="Enter 6-digit PIN code (e.g. 110001)"
                  className="flex-1 bg-obsidian-900 border border-white/20 px-3 py-2 text-xs font-mono tracking-wider uppercase text-white placeholder:text-metallic-dark focus:outline-none focus:border-white"
                />
                <button
                  type="submit"
                  className="px-4 py-2 bg-white/10 border border-white/20 text-white font-mono text-xs uppercase tracking-wider hover:bg-white hover:text-obsidian transition-all"
                >
                  Check
                </button>
              </form>

              {pinStatus.checked && (
                <div className={`text-xs font-mono pt-1 ${pinStatus.valid ? 'text-emerald-400' : 'text-red-400'}`}>
                  {pinStatus.valid ? (
                    <div className="space-y-1">
                      <div className="flex items-center space-x-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>{pinStatus.message}</span>
                      </div>
                      <div className="text-metallic-light flex items-center space-x-1.5 pl-5">
                        <Clock className="w-3 h-3 text-metallic" />
                        <span>Estimated Doorstep Delivery by: <strong className="text-white">{pinStatus.deliveryDate}</strong></span>
                      </div>
                    </div>
                  ) : (
                    <span>{pinStatus.message}</span>
                  )}
                </div>
              )}
            </div>

            {/* Specifications Accordions */}
            <div className="mt-8 border-t border-white/10 divide-y divide-white/10 font-mono text-xs">
              
              {/* Construction Details */}
              <div className="py-4">
                <button
                  onClick={() => setOpenAccordion(openAccordion === 'details' ? null : 'details')}
                  className="w-full flex justify-between items-center text-left text-white font-semibold uppercase tracking-wider"
                >
                  <span>Atelier Construction Specifications</span>
                  <ChevronDown className={`w-4 h-4 transition-transform ${openAccordion === 'details' ? 'rotate-180' : ''}`} />
                </button>
                {openAccordion === 'details' && (
                  <ul className="mt-3 space-y-1.5 text-metallic-light pl-4 list-disc text-[11px] leading-relaxed">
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
                  className="w-full flex justify-between items-center text-left text-white font-semibold uppercase tracking-wider"
                >
                  <span>Textile Composition & Garment Care</span>
                  <ChevronDown className={`w-4 h-4 transition-transform ${openAccordion === 'composition' ? 'rotate-180' : ''}`} />
                </button>
                {openAccordion === 'composition' && (
                  <div className="mt-3 space-y-2 text-metallic-light text-[11px] leading-relaxed">
                    <p><strong className="text-white">Fabric:</strong> {product.composition}</p>
                    {product.fabricCare && (
                      <div>
                        <strong className="text-white block mb-1">Care Protocol:</strong>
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
                  className="w-full flex justify-between items-center text-left text-white font-semibold uppercase tracking-wider"
                >
                  <span>Doorstep COD & 14-Day Exchanges</span>
                  <ChevronDown className={`w-4 h-4 transition-transform ${openAccordion === 'shipping' ? 'rotate-180' : ''}`} />
                </button>
                {openAccordion === 'shipping' && (
                  <div className="mt-3 space-y-2 text-metallic-light text-[11px] leading-relaxed">
                    <p>• Complimentary express courier across India on all orders over ₹1,999.</p>
                    <p>• 100% Cash On Delivery: No advance payment required.</p>
                    <p>• 14-day seamless size exchange with doorstep pickup across all Indian metros.</p>
                  </div>
                )}
              </div>

            </div>

          </div>
        </div>

      </div>

      {/* Customer Reviews Section */}
      <section className="mt-24 pt-16 border-t border-white/10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 pb-4 border-b border-white/10">
          <div>
            <span className="text-[10px] font-mono tracking-widest-xl uppercase text-metallic font-semibold">
              AUTHENTIC CLIENT REVIEWS
            </span>
            <h2 className="font-display font-black text-2xl sm:text-3xl uppercase text-white mt-1">
              PATRON <span className="text-chrome">VERIFICATIONS</span>
            </h2>
          </div>
          <div className="mt-2 sm:mt-0 font-mono text-xs text-metallic flex items-center space-x-2">
            <span className="text-white font-bold text-base">{product.rating} / 5.0</span>
            <span>•</span>
            <span>Based on {product.reviewsCount} customer experiences</span>
          </div>
        </div>

        {product.reviews && product.reviews.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {product.reviews.map((r) => (
              <div key={r.id} className="p-6 bg-obsidian-900 border border-white/10 space-y-3">
                <div className="flex justify-between items-center">
                  <div className="flex items-center space-x-1 text-amber-400">
                    {[...Array(r.rating)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-current" />
                    ))}
                  </div>
                  <span className="text-[10px] font-mono text-metallic-dark">{r.date}</span>
                </div>
                <p className="text-xs text-metallic-light leading-relaxed font-sans">
                  "{r.comment}"
                </p>
                <div className="pt-2 border-t border-white/5 flex items-center justify-between font-mono text-[11px]">
                  <span className="text-white font-semibold">{r.author} ({r.city})</span>
                  <span className="text-emerald-400 text-[10px] flex items-center space-x-1">
                    <CheckCircle2 className="w-3 h-3" />
                    <span>Verified COD Purchase</span>
                  </span>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="p-8 bg-obsidian-900/50 border border-white/10 text-center font-mono text-xs text-metallic-dark">
            This atelier release has received 5-star feedback from verified private collectors across India.
          </div>
        )}
      </section>

      {/* Similar Silhouettes */}
      {relatedProducts.length > 0 && (
        <section className="mt-24 pt-16 border-t border-white/10">
          <div className="mb-10 pb-4 border-b border-white/10">
            <span className="text-[10px] font-mono tracking-widest-xl uppercase text-metallic font-semibold">
              COMPANION PIECES
            </span>
            <h2 className="font-display font-black text-2xl sm:text-3xl uppercase text-white mt-1">
              SIMILAR <span className="text-chrome">SILHOUETTES</span>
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
