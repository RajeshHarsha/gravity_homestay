'use client';

import { useState } from 'react';
import { cn } from '@/lib/utils';
import Image from 'next/image';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface GalleryFrameProps {
  images?: string[];
  title: string;
  index: number;
}

export default function GalleryFrame({ images = [], title }: GalleryFrameProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % images.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  const goToImage = (index: number) => {
    setCurrentImageIndex(index);
  };

  return (
    <div
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="relative group cursor-pointer w-full h-full"
    >
      <div
        className={cn(
          "relative overflow-hidden rounded-2xl",
          "border-2 border-navy",
          "bg-white",
          "transition-all duration-300",
          isHovered ? "shadow-2xl shadow-navy/20 -translate-y-1" : "shadow-md"
        )}
      >
        {/* Image carousel */}
        <div className="aspect-[4/3] bg-gradient-to-br from-secondary-bg to-primary-bg flex items-center justify-center relative overflow-hidden">
          {images.length > 0 ? (
            <>
              <Image
                src={images[currentImageIndex]}
                alt={`${title} at Gravity Homestays`}
                fill
                className={cn(
                  "object-cover transition-transform duration-500",
                  isHovered ? "scale-105" : "scale-100"
                )}
                sizes="(max-width: 640px) 85vw, (max-width: 1024px) 50vw, 33vw"
                loading="lazy"
              />
              {/* Carousel controls */}
              {images.length > 1 && (
                <>
                  <button
                    onClick={prevImage}
                    className="absolute left-2 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white p-1.5 rounded-full transition-colors z-10"
                    aria-label="Previous image"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    onClick={nextImage}
                    className="absolute right-2 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white p-1.5 rounded-full transition-colors z-10"
                    aria-label="Next image"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                  {/* Dots indicator */}
                  <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-1.5 z-10">
                    {images.map((_, index) => (
                      <button
                        key={index}
                        onClick={() => goToImage(index)}
                        className={`w-2 h-2 rounded-full transition-colors ${
                          index === currentImageIndex ? 'bg-white' : 'bg-white/50'
                        }`}
                        aria-label={`Go to image ${index + 1}`}
                      />
                    ))}
                  </div>
                </>
              )}
            </>
          ) : (
            <div className="text-center">
              <div className="w-12 h-12 sm:w-16 sm:h-16 border-2 border-accent-gold/30 rounded-lg mx-auto mb-2 sm:mb-3 flex items-center justify-center">
                <span className="text-accent-gold/50 text-xl sm:text-2xl">📷</span>
              </div>
              <p className="text-text-secondary text-xs sm:text-sm">{title}</p>
            </div>
          )}

          {/* Title bar at bottom */}
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy/90 via-navy/50 to-transparent p-3 sm:p-4 pt-8">
            <p className="text-white font-medium text-xs sm:text-sm drop-shadow-sm">
              {title}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
