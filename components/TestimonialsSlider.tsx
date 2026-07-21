'use client';

import React, { useState, useEffect, useCallback } from 'react';
import Image from 'next/image';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Testimonial } from '@/lib/data';

interface TestimonialsSliderProps {
  testimonials: Testimonial[];
}

export default function TestimonialsSlider({ testimonials }: TestimonialsSliderProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [direction, setDirection] = useState<'left' | 'right'>('right');

  const total = testimonials.length;

  const nextSlide = useCallback(() => {
    setDirection('right');
    setCurrentIndex((prev) => (prev + 1) % total);
  }, [total]);

  const prevSlide = useCallback(() => {
    setDirection('left');
    setCurrentIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  // Autoplay
  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(() => {
      nextSlide();
    }, 5000);
    return () => clearInterval(interval);
  }, [isPaused, nextSlide]);

  // Helper to get 3 items for desktop display
  const getVisibleTestimonials = () => {
    const items = [];
    for (let i = 0; i < 3; i++) {
      items.push(testimonials[(currentIndex + i) % total]);
    }
    return items;
  };

  const visibleItems = getVisibleTestimonials();

  return (
    <div
      className="relative max-w-7xl mx-auto"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      id="testimonials-slider-container"
    >
      {/* Slider Controls - Top Right on desktop */}
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gold-500/10 border border-gold-500/20 text-[11px] font-mono tracking-wider text-gold-600 font-medium">
            <span className="w-1.5 h-1.5 rounded-full bg-gold-500 animate-pulse" />
            0{currentIndex + 1} / 0{total}
          </span>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={prevSlide}
            id="btn-testimonial-prev"
            className="p-3 rounded-full bg-white border border-gray-200 text-dark-charcoal hover:bg-gold-500 hover:text-white hover:border-gold-500 transition-all duration-300 shadow-sm focus:outline-none focus:ring-2 focus:ring-gold-500"
            aria-label="Previous testimonials"
          >
            <ChevronLeft size={20} />
          </button>
          <button
            onClick={nextSlide}
            id="btn-testimonial-next"
            className="p-3 rounded-full bg-white border border-gray-200 text-dark-charcoal hover:bg-gold-500 hover:text-white hover:border-gold-500 transition-all duration-300 shadow-sm focus:outline-none focus:ring-2 focus:ring-gold-500"
            aria-label="Next testimonials"
          >
            <ChevronRight size={20} />
          </button>
        </div>
      </div>

      {/* Cards Slider Viewport */}
      <div className="overflow-hidden py-4">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, x: direction === 'right' ? 50 : -50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: direction === 'right' ? -50 : 50 }}
            transition={{ duration: 0.4, ease: [0.25, 1, 0.5, 1] }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {visibleItems.map((test, index) => (
              <div
                key={`${test.id}-${currentIndex}-${index}`}
                className="bg-white border border-gray-100 rounded-2xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group relative"
              >
                {/* Quote Icon Background Accent */}
                <Quote className="absolute top-6 right-6 text-gold-500/10 w-12 h-12 group-hover:text-gold-500/20 transition-colors pointer-events-none" />

                <div className="space-y-4 relative z-10">
                  <div className="flex items-center gap-1">
                    {[...Array(test.rating)].map((_, i) => (
                      <Star key={i} className="text-gold-500 fill-gold-500 w-3.5 h-3.5" />
                    ))}
                  </div>
                  <p className="text-gray-600 font-light text-xs sm:text-sm leading-relaxed italic">
                    &quot;{test.comment}&quot;
                  </p>
                </div>

                <div className="flex items-center gap-4 mt-8 pt-6 border-t border-gray-100 relative z-10">
                  <div className="relative w-12 h-12 rounded-full overflow-hidden shrink-0 border border-gold-500/20 group-hover:border-gold-500 transition-colors">
                    <Image
                      src={test.avatar}
                      alt={test.name}
                      fill
                      className="object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div>
                    <h4 className="font-display text-xs sm:text-sm font-bold text-dark-charcoal group-hover:text-gold-600 transition-colors">
                      {test.name}
                    </h4>
                    <span className="text-[10px] font-mono uppercase tracking-wider text-gold-500 block">
                      {test.role} • {test.projectType}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Slide Dots Navigation */}
      <div className="flex items-center justify-center gap-2 mt-8" id="testimonials-dots">
        {testimonials.map((_, idx) => (
          <button
            key={idx}
            onClick={() => {
              setDirection(idx > currentIndex ? 'right' : 'left');
              setCurrentIndex(idx);
            }}
            className={`h-2 rounded-full transition-all duration-300 ${
              currentIndex === idx
                ? 'w-8 bg-gold-500'
                : 'w-2 bg-gray-200 hover:bg-gold-300'
            }`}
            aria-label={`Go to slide ${idx + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
