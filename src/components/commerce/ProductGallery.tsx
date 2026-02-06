'use client';

import { useState } from 'react';
import { Activity, ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';

interface ProductGalleryProps {
  images: string[];
  productName: string;
}

export function ProductGallery({ images, productName }: ProductGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  // Use placeholder visual if no real images
  const placeholderColors = [
    'from-brand-blue/10 to-brand-mint/10',
    'from-brand-mint/10 to-brand-blue/5',
    'from-brand-blue/5 to-brand-blue/15',
    'from-brand-mint/5 to-brand-mint/15',
  ];

  return (
    <div className="space-y-4">
      {/* Main image */}
      <div className="relative aspect-square rounded-[--radius-brand] bg-gradient-to-br border border-border overflow-hidden flex items-center justify-center">
        <div className={cn('absolute inset-0 bg-gradient-to-br', placeholderColors[activeIndex % placeholderColors.length])} />
        <div className="relative text-center">
          <Activity className="w-32 h-32 text-brand-blue mx-auto mb-4" />
          <div className="text-lg font-bold text-text-primary">{productName}</div>
          <div className="text-sm text-text-muted mt-1">
            {activeIndex === 0 ? 'Front View' : activeIndex === 1 ? 'Side View' : activeIndex === 2 ? 'With App' : 'On Arm'}
          </div>
        </div>

        {/* Navigation arrows */}
        {images.length > 1 && (
          <>
            <button
              onClick={() => setActiveIndex((prev) => (prev > 0 ? prev - 1 : images.length - 1))}
              className="absolute start-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-bg-card/80 border border-border flex items-center justify-center hover:bg-bg-card transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5 rtl:rotate-180" />
            </button>
            <button
              onClick={() => setActiveIndex((prev) => (prev < images.length - 1 ? prev + 1 : 0))}
              className="absolute end-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-bg-card/80 border border-border flex items-center justify-center hover:bg-bg-card transition-colors cursor-pointer"
            >
              <ChevronRight className="w-5 h-5 rtl:rotate-180" />
            </button>
          </>
        )}
      </div>

      {/* Thumbnails */}
      <div className="flex gap-3">
        {images.map((_, index) => (
          <button
            key={index}
            onClick={() => setActiveIndex(index)}
            className={cn(
              'w-20 h-20 rounded-xl border-2 flex items-center justify-center transition-all cursor-pointer',
              'bg-gradient-to-br',
              placeholderColors[index % placeholderColors.length],
              activeIndex === index
                ? 'border-brand-blue shadow-sm'
                : 'border-border hover:border-brand-blue/50'
            )}
          >
            <Activity className="w-8 h-8 text-brand-blue/40" />
          </button>
        ))}
      </div>
    </div>
  );
}
