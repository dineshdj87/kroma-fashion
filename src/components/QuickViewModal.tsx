'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { X, Ruler, Plus, Minus, ShoppingBag, ShieldCheck, Truck, RotateCcw, Heart, Check } from 'lucide-react';
import { Product } from '../data/types';
import { useStore } from '../context/StoreContext';

interface QuickViewModalProps {
  product?: Product | null;
  onClose?: () => void;
  onOpenSizeGuide?: () => void;
}

export const QuickViewModal: React.FC<QuickViewModalProps> = ({
  product: propProduct,
  onClose: propOnClose,
  onOpenSizeGuide,
}) => {
  const router = useRouter();
  const {
    quickViewProduct,
    setQuickViewProduct,
    addToCart,
    toggleWishlist,
    isInWishlist,
    setIsSizeGuideOpen
  } = useStore();

  const activeProduct = propProduct !== undefined ? propProduct : quickViewProduct;
  const handleClose = propOnClose || (() => setQuickViewProduct(null));

  const [selectedSize, setSelectedSize] = useState<string>('');
  const [selectedColor, setSelectedColor] = useState<string>('');
  const [activeImageIndex, setActiveImageIndex] = useState<number>(0);
  const [quantity, setQuantity] = useState<number>(1);

  useEffect(() => {
    if (activeProduct) {
      setSelectedSize(activeProduct.sizes[1] || activeProduct.sizes[0] || 'L');
      setSelectedColor(activeProduct.colors[0]?.name || 'Standard');
      setActiveImageIndex(0);
      setQuantity(1);
    }
  }, [activeProduct]);

  if (!activeProduct) return null;

  const wishlisted = isInWishlist(activeProduct.id);

  const handleAddToCart = () => {
    if (!selectedSize) {
      alert('Please select a size first.');
      return;
    }
    addToCart(activeProduct, selectedSize, selectedColor, quantity);
    handleClose();
  };

  const handleBuyNow = () => {
    if (!selectedSize) {
      alert('Please select a size first.');
      return;
    }
    addToCart(activeProduct, selectedSize, selectedColor, quantity);
    handleClose();
    router.push('/checkout');
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-3 sm:p-4 md:p-6">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/70 backdrop-blur-xs transition-opacity animate-in fade-in duration-200"
        onClick={handleClose}
      />

      {/* Modal Dialog */}
      <div className="relative w-full max-w-4xl bg-white border border-gray-200 shadow-2xl rounded-sm overflow-hidden z-10 animate-in zoom-in-95 duration-200 text-gray-900 my-auto">
        
        {/* Close Button */}
        <button
          onClick={handleClose}
          className="absolute top-3 right-3 z-20 p-2 bg-white/80 hover:bg-black hover:text-white rounded-full text-gray-700 transition-colors shadow-sm"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-12 max-h-[90vh] overflow-y-auto">
          
          {/* Left: Gallery Column */}
          <div className="md:col-span-6 bg-[#F8F9FA] p-4 flex flex-col justify-between">
            <div className="relative aspect-[3/4] w-full overflow-hidden bg-white border border-gray-200 rounded-sm">
              <img
                src={activeProduct.images[activeImageIndex] || activeProduct.images[0]}
                alt={activeProduct.name}
                className="w-full h-full object-cover object-top"
              />
              {activeProduct.discountPercent && activeProduct.discountPercent > 0 && (
                <span className="absolute top-3 left-3 bg-[#E02020] text-white text-[10px] font-extrabold uppercase px-2 py-0.5 shadow-sm">
                  -{activeProduct.discountPercent}% OFF
                </span>
              )}
            </div>

            {/* Thumbnail selector */}
            {activeProduct.images.length > 1 && (
              <div className="flex space-x-2 mt-3 overflow-x-auto pb-1">
                {activeProduct.images.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveImageIndex(i)}
                    className={`w-14 h-16 shrink-0 border-2 rounded-xs overflow-hidden transition-all ${
                      activeImageIndex === i ? 'border-black ring-1 ring-black' : 'border-gray-200 opacity-70 hover:opacity-100'
                    }`}
                  >
                    <img src={img} alt={`Thumb ${i}`} className="w-full h-full object-cover object-top" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right: Info and Configuration */}
          <div className="md:col-span-6 p-5 sm:p-6 flex flex-col justify-between space-y-4">
            <div>
              {/* Category & Tag */}
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold text-gray-500 uppercase tracking-widest">
                  {activeProduct.category}
                </span>
                <span className="text-[10px] bg-[#FFD900] text-black font-extrabold uppercase px-2 py-0.5 rounded-xs">
                  100% Cash On Delivery
                </span>
              </div>

              {/* Title */}
              <h2 className="text-xl sm:text-2xl font-black uppercase text-black tracking-tight mt-1">
                {activeProduct.name}
              </h2>

              {/* Price row */}
              <div className="flex items-center space-x-2.5 pt-2">
                <span className="text-xl font-extrabold text-black">
                  ₹{activeProduct.price.toLocaleString('en-IN')}
                </span>
                {activeProduct.compareAtPrice && (
                  <span className="text-sm text-gray-400 line-through">
                    ₹{activeProduct.compareAtPrice.toLocaleString('en-IN')}
                  </span>
                )}
                {activeProduct.discountPercent && (
                  <span className="bg-[#E02020] text-white text-[10px] font-extrabold px-1.5 py-0.5 uppercase">
                    Save {activeProduct.discountPercent}%
                  </span>
                )}
              </div>
              <p className="text-[10px] text-gray-500 mt-0.5">Inclusive of all taxes. Free shipping on orders above ₹999.</p>

              {/* Humorous description */}
              <p className="text-xs text-gray-700 mt-3 leading-relaxed border-t border-b border-gray-100 py-2.5 font-medium">
                {activeProduct.description}
              </p>

              {/* Color Selector */}
              {activeProduct.colors && activeProduct.colors.length > 0 && (
                <div className="pt-3">
                  <div className="flex items-center justify-between text-xs mb-1.5">
                    <span className="font-bold text-black uppercase tracking-wide text-[11px]">
                      Color: <span className="font-semibold text-gray-600">{selectedColor}</span>
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {activeProduct.colors.map((color) => (
                      <button
                        key={color.name}
                        onClick={() => setSelectedColor(color.name)}
                        className={`flex items-center space-x-1.5 px-2.5 py-1 text-xs border rounded-xs transition-all ${
                          selectedColor === color.name
                            ? 'border-black bg-black text-white font-bold'
                            : 'border-gray-200 text-gray-800 hover:border-gray-400'
                        }`}
                      >
                        <span
                          className="w-3 h-3 rounded-full border border-gray-300 inline-block"
                          style={{ backgroundColor: color.hex }}
                        />
                        <span>{color.name}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Size Selector with Size Guide Trigger */}
              <div className="pt-3">
                <div className="flex items-center justify-between text-xs mb-1.5">
                  <span className="font-bold text-black uppercase tracking-wide text-[11px]">
                    Select Size:
                  </span>
                  <button
                    onClick={() => {
                      if (onOpenSizeGuide) onOpenSizeGuide();
                      else setIsSizeGuideOpen(true);
                    }}
                    className="flex items-center space-x-1 text-[11px] font-bold text-[#018849] hover:underline"
                  >
                    <Ruler className="w-3.5 h-3.5" />
                    <span>Size Guide</span>
                  </button>
                </div>

                <div className="grid grid-cols-5 gap-1.5">
                  {activeProduct.sizes.map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`py-2 text-xs font-bold uppercase transition-all rounded-xs border ${
                        selectedSize === size
                          ? 'border-black bg-black text-white shadow-xs'
                          : 'border-gray-200 text-black hover:border-black bg-white'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              {/* Quantity selector */}
              <div className="pt-3 flex items-center space-x-3">
                <span className="text-[11px] font-bold uppercase text-black">Quantity:</span>
                <div className="flex items-center border border-gray-300 rounded-xs">
                  <button
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    className="p-1.5 hover:bg-gray-100 text-gray-700"
                    aria-label="Decrease quantity"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="px-3 text-xs font-extrabold text-black">{quantity}</span>
                  <button
                    onClick={() => setQuantity((q) => q + 1)}
                    className="p-1.5 hover:bg-gray-100 text-gray-700"
                    aria-label="Increase quantity"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>
                <span className="text-[11px] text-emerald-700 font-bold">
                  ✓ In Stock ({activeProduct.stockCount} units available)
                </span>
              </div>
            </div>

            {/* Action Buttons: Add to Bag & Buy Now */}
            <div className="space-y-2 pt-2 border-t border-gray-100">
              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={handleAddToCart}
                  className="py-3 px-4 bg-black hover:bg-[#018849] text-white text-xs font-extrabold uppercase tracking-wider rounded-xs flex items-center justify-center space-x-1.5 transition-colors shadow-sm"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>Add to Bag</span>
                </button>
                
                <button
                  onClick={handleBuyNow}
                  className="py-3 px-4 bg-[#018849] hover:bg-[#016f3c] text-white text-xs font-extrabold uppercase tracking-wider rounded-xs flex items-center justify-center space-x-1.5 transition-colors shadow-sm"
                >
                  <span>Buy Now (COD)</span>
                </button>
              </div>

              <div className="flex items-center justify-between pt-1">
                <button
                  onClick={() => toggleWishlist(activeProduct.id)}
                  className="flex items-center space-x-1.5 text-xs text-gray-700 hover:text-black font-semibold"
                >
                  <Heart className={`w-4 h-4 ${wishlisted ? 'fill-red-500 text-red-500' : ''}`} />
                  <span>{wishlisted ? 'Saved in Wishlist' : 'Add to Wishlist'}</span>
                </button>
                <Link
                  href={`/products/${activeProduct.slug}`}
                  onClick={handleClose}
                  className="text-xs font-bold text-gray-600 hover:text-black underline"
                >
                  View Full Product Details →
                </Link>
              </div>

              {/* 3 Trust micro-badges */}
              <div className="grid grid-cols-3 gap-1 pt-2 text-[10px] text-gray-600 text-center font-semibold">
                <div className="p-1 bg-[#F8F9FA] border border-gray-200 rounded-xs flex items-center justify-center space-x-1">
                  <ShieldCheck className="w-3 h-3 text-[#018849]" />
                  <span>100% Cotton</span>
                </div>
                <div className="p-1 bg-[#F8F9FA] border border-gray-200 rounded-xs flex items-center justify-center space-x-1">
                  <Truck className="w-3 h-3 text-[#018849]" />
                  <span>Pay Cash on Delivery</span>
                </div>
                <div className="p-1 bg-[#F8F9FA] border border-gray-200 rounded-xs flex items-center justify-center space-x-1">
                  <RotateCcw className="w-3 h-3 text-[#018849]" />
                  <span>14-Day Exchanges</span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};
