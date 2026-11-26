'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import Link from 'next/link';

interface Slide {
  id: string;
  image: string;
  alt: string;
  link: string;
  type: 'boxy' | 'oversized';
}

const SLIDES: Slide[] = [
  {
    id: 'slide-1',
    image: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=1200&auto=format&fit=crop',
    alt: 'Explore Boxy Full Sleeves T-Shirt',
    link: '/collections/men',
    type: 'boxy',
  },
  {
    id: 'slide-2',
    image: 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?q=80&w=1200&auto=format&fit=crop',
    alt: 'Oversized Fit Graphic Streetwear T-Shirt',
    link: '/collections/best-sellers',
    type: 'oversized',
  },
];

export const HeroCarousel: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);
  const touchEndX = useRef<number | null>(null);

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % SLIDES.length);
  }, []);

  const prevSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev - 1 + SLIDES.length) % SLIDES.length);
  }, []);

  // Automatic moving slide animation every 3.8 seconds
  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(() => {
      nextSlide();
    }, 3800);
    return () => clearInterval(interval);
  }, [isPaused, nextSlide]);

  // Touch Swipe Handlers for mobile users
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.targetTouches[0].clientX;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    touchEndX.current = e.targetTouches[0].clientX;
  };

  const handleTouchEnd = () => {
    if (!touchStartX.current || !touchEndX.current) return;
    const distance = touchStartX.current - touchEndX.current;
    if (distance > 50) {
      nextSlide(); // Swiped left -> next
    } else if (distance < -50) {
      prevSlide(); // Swiped right -> prev
    }
    touchStartX.current = null;
    touchEndX.current = null;
  };

  return (
    <section
      className="relative w-full overflow-hidden bg-black aspect-[3/4] sm:aspect-[4/5] select-none group"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      aria-label="Hero Highlights"
    >
      {/* Slider Track with smooth moving slide animation */}
      <div
        className="flex h-full w-full transition-transform duration-700 ease-[cubic-bezier(0.25,1,0.5,1)]"
        style={{ transform: `translateX(-${currentSlide * 100}%)` }}
      >
        {SLIDES.map((slide) => (
          <div key={slide.id} className="min-w-full h-full relative flex-shrink-0">
            <Link href={slide.link} className="block w-full h-full relative">
              <img
                src={slide.image}
                alt={slide.alt}
                className="w-full h-full object-cover object-center filter brightness-95"
                loading="eager"
              />

              {/* Slide 1: EXPLORE BOXY FULL SLEEVES T-SHIRT (Screenshot 1 & 2) */}
              {slide.type === 'boxy' && (
                <div className="absolute top-5 left-5 right-5 pointer-events-none select-none">
                  <div className="flex flex-col">
                    <span className="text-white text-base sm:text-lg font-black uppercase tracking-tight leading-none drop-shadow-md">
                      EXPLORE
                    </span>
                    <h1 className="text-3xl sm:text-4xl font-black uppercase tracking-tight text-[#E5FF00] leading-none drop-shadow-md mt-0.5">
                      BOXY FULL SLEEVES
                    </h1>
                    <span className="text-white text-base sm:text-lg font-black uppercase tracking-tight leading-none text-right pr-4 drop-shadow-md mt-0.5">
                      T-SHIRT
                    </span>
                  </div>
                </div>
              )}

              {/* Slide 2: OVERSIZED FIT (Screenshot 4) */}
              {slide.type === 'oversized' && (
                <div className="absolute bottom-7 inset-x-0 text-center pointer-events-none select-none">
                  <span className="text-2xl sm:text-3xl font-black uppercase tracking-wider text-[#FFD900] drop-shadow-[0_2px_10px_rgba(0,0,0,0.85)] font-sans">
                    OVERSIZED FIT
                  </span>
                </div>
              )}
            </Link>
          </div>
        ))}
      </div>

      {/* Pagination Animated Indicator Dots (matching Kwabey Screenshot 4) */}
      <div className="absolute bottom-2.5 inset-x-0 flex justify-center items-center space-x-1.5 z-20 pointer-events-auto">
        {SLIDES.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrentSlide(idx)}
            aria-label={`Go to slide ${idx + 1}`}
            className={`h-1.5 rounded-full transition-all duration-300 ${
              currentSlide === idx ? 'w-5 bg-white shadow-sm' : 'w-1.5 bg-white/50 hover:bg-white/80'
            }`}
          />
        ))}
      </div>
    </section>
  );
};
