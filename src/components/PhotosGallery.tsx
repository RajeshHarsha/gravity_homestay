'use client';

import { useEffect, useMemo, useState } from 'react';
import Image from 'next/image';
import { ArrowLeft, X, ChevronLeft, ChevronRight } from 'lucide-react';
import { photoCategories } from '@/data/photos';

const ALL_IMAGES = photoCategories.flatMap((c) =>
  c.images.map((src) => ({ src, category: c.title }))
);

export default function PhotosGallery() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [lightbox, setLightbox] = useState<{ src: string; title: string } | null>(null);

  const visibleCategories = useMemo(
    () =>
      selectedCategory === 'all'
        ? photoCategories
        : photoCategories.filter((c) => c.id === selectedCategory),
    [selectedCategory]
  );

  const flatImages = useMemo(
    () => visibleCategories.flatMap((c) => c.images.map((src) => ({ src, title: c.title }))),
    [visibleCategories]
  );

  const lightboxIndex = lightbox ? flatImages.findIndex((img) => img.src === lightbox.src) : -1;

  const closeLightbox = () => setLightbox(null);
  const showPrev = () => {
    if (lightboxIndex > 0) setLightbox(flatImages[lightboxIndex - 1]);
  };
  const showNext = () => {
    if (lightboxIndex >= 0 && lightboxIndex < flatImages.length - 1) setLightbox(flatImages[lightboxIndex + 1]);
  };

  useEffect(() => {
    if (!lightbox) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') showPrev();
      if (e.key === 'ArrowRight') showNext();
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lightbox, lightboxIndex, flatImages]);

  return (
    <div className="min-h-screen bg-primary-bg">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/90 backdrop-blur border-b border-navy/10">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
          <a href="/" className="flex items-center gap-2 text-navy font-semibold">
            <ArrowLeft className="w-4 h-4" />
            Back to Home
          </a>
          <span className="text-accent-gold font-medium tracking-widest text-sm">GRAVITY HOMESTAYS</span>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8">
        <h1 className="text-2xl sm:text-3xl font-light text-text-primary mb-2">
          Photo <span className="text-gradient">Gallery</span>
        </h1>
        <p className="text-text-secondary text-sm mb-6">
          Browse all {ALL_IMAGES.length} photos by category.
        </p>

        {/* Category tabs */}
        <div className="flex flex-wrap gap-2 mb-6">
          <button
            onClick={() => setSelectedCategory('all')}
            className={`px-4 py-2 rounded-full text-sm font-medium border transition-colors ${
              selectedCategory === 'all'
                ? 'bg-navy text-white border-navy'
                : 'bg-white text-text-primary border-navy/20 hover:border-accent-gold'
            }`}
          >
            All ({ALL_IMAGES.length})
          </button>
          {photoCategories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-4 py-2 rounded-full text-sm font-medium border transition-colors ${
                selectedCategory === cat.id
                  ? 'bg-navy text-white border-navy'
                  : 'bg-white text-text-primary border-navy/20 hover:border-accent-gold'
              }`}
            >
              {cat.title} ({cat.images.length})
            </button>
          ))}
        </div>

        {/* Gallery grid */}
        {visibleCategories.map((cat) => (
          <section key={cat.id} className="mb-10">
            <h2 className="text-lg font-semibold text-text-primary mb-3 border-l-4 border-accent-gold pl-3">
              {cat.title}
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
              {cat.images.map((src, i) => (
                <button
                  key={src}
                  type="button"
                  onClick={() => setLightbox({ src, title: cat.title })}
                  className="relative aspect-[4/3] rounded-lg overflow-hidden border border-navy/10 group cursor-zoom-in"
                  aria-label={`View ${cat.title} photo ${i + 1}`}
                >
                  <Image
                    src={src}
                    alt={`${cat.title} photo ${i + 1}`}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                  />
                </button>
              ))}
            </div>
          </section>
        ))}

      </main>

      {/* Lightbox popup */}
      {lightbox && (
        <div
          className="fixed inset-0 z-[100] bg-black/90 flex items-center justify-center p-4"
          onClick={closeLightbox}
          role="dialog"
          aria-modal="true"
          aria-label={lightbox.title}
        >
          <button
            type="button"
            onClick={closeLightbox}
            className="absolute top-4 right-4 text-white/80 hover:text-white bg-black/40 hover:bg-black/60 rounded-full p-2 transition-colors"
            aria-label="Close"
          >
            <X className="w-6 h-6" />
          </button>

          {lightboxIndex > 0 && (
            <button
              type="button"
              onClick={(e) => { e.stopPropagation(); showPrev(); }}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-white/80 hover:text-white bg-black/40 hover:bg-black/60 rounded-full p-2 transition-colors"
              aria-label="Previous photo"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
          )}
          {lightboxIndex >= 0 && lightboxIndex < flatImages.length - 1 && (
            <button
              type="button"
              onClick={(e) => { e.stopPropagation(); showNext(); }}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-white/80 hover:text-white bg-black/40 hover:bg-black/60 rounded-full p-2 transition-colors"
              aria-label="Next photo"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          )}

          <div className="relative max-w-5xl max-h-[85vh] w-full" onClick={(e) => e.stopPropagation()}>
            <Image
              src={lightbox.src}
              alt={lightbox.title}
              width={1600}
              height={1200}
              className="max-w-full max-h-[85vh] w-auto h-auto object-contain mx-auto rounded-lg"
              sizes="90vw"
              priority
            />
            <p className="text-white/70 text-sm text-center mt-3">{lightbox.title}</p>
          </div>
        </div>
      )}
    </div>
  );
}
