'use client';

import { motion } from 'framer-motion';
import GalleryFrame from './GalleryFrame';

const galleryItems = [
  {
    title: 'Facade and Front Office',
    images: [
      '/images/Forade%20and%20Front%20Office/img1.jpeg',
      '/images/Forade%20and%20Front%20Office/img2.jpeg',
      '/images/Forade%20and%20Front%20Office/img3.jpeg',
    ],
  },
  {
    title: 'Hall Area',
    images: [
      '/images/2BHK/img%20(1).jpeg',
      '/images/2BHK/img%20(2).jpeg',
    ],
  },
  {
    title: 'Spacious Rooms',
    images: [
      '/images/SuiteRoom/img%20(1).jpeg',
      '/images/ExecutiveRoom/img%20(3).jpeg',
    ],
  },
  {
    title: 'Kitchen and Dining',
    images: [
      '/images/KitchenandDining/Kitchen.jpeg',
      '/images/KitchenandDining/Dining.jpeg',
    ],
  },
];

export default function GallerySection() {
  return (
    <section className="relative py-12 sm:py-16 md:py-20 px-4 w-full overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 bg-gradient-to-b from-primary-bg via-secondary-bg/50 to-primary-bg" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] sm:w-[600px] md:w-[800px] h-[400px] sm:h-[600px] md:h-[800px] bg-accent-gold/5 rounded-full blur-3xl" />

      <div className="relative z-10 max-w-7xl mx-auto w-full">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-8 md:mb-10"
        >
          <h2 id="gallery-heading" className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-light text-text-primary mb-3">
            Visual <span className="text-gradient">Journey</span>
          </h2>
          <p className="text-xs sm:text-sm md:text-base text-text-secondary max-w-2xl mx-auto px-4">
            Explore the spaces and experiences that make Gravity Homestays truly exceptional.
          </p>
        </motion.div>

        {/* Mobile: horizontal scroll slider */}
        <div className="sm:hidden flex gap-4 overflow-x-auto snap-x snap-mandatory scroll-pl-4 pb-4 pt-1 -mx-4 px-4 scrollbar-hide">
          {galleryItems.map((item, index) => (
            <div key={index} className="snap-start flex-shrink-0 w-[82vw] max-w-[320px]">
              <GalleryFrame {...item} index={index} />
            </div>
          ))}
          <div className="flex-shrink-0 w-1" />
        </div>

        {/* Tablet+: grid */}
        <div className="hidden sm:grid grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {galleryItems.map((item, index) => (
            <GalleryFrame key={index} {...item} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
