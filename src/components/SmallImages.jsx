import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { smallImages } from '../assets/images';

const SmallImages = () => {
  const sectionRef = useRef(null);
  const { t } = useTranslation();

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.2 }
    );

    const elements = sectionRef.current?.querySelectorAll('.animate-on-scroll');
    elements?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <section 
      ref={sectionRef}
      className="py-16 md:py-24 bg-gradient-to-b from-wedding-off-white to-wedding-beige-light"
      id="gallery"
    >
      <div className="container mx-auto px-4 max-w-6xl">
        {/* Decorative Line */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center space-x-4">
            <div className="h-px bg-wedding-gold w-24 md:w-32"></div>
            <div className="w-3 h-3 bg-wedding-gold rounded-full"></div>
            <div className="h-px bg-wedding-gold w-24 md:w-32"></div>
          </div>
        </div>

        {/* Main Content */}
        <div className="max-w-5xl mx-auto">
          {/* Images Gallery */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 mb-16"
          >
            {/* Left Image */}
            <div className="relative group">
              <div className="aspect-[3/4] rounded-2xl overflow-hidden shadow-2xl">
                <img
                  src={smallImages[0]}
                  alt="Couple photo 1"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
            </div>

            {/* Center Large Image */}
            <div className="relative group md:transform md:scale-110 z-10">
              <div className="aspect-[3/4] rounded-2xl overflow-hidden shadow-2xl bg-white p-3">
                <div className="w-full h-full rounded-xl overflow-hidden">
                  <img
                    src="/cropped2.jpg"
                    alt="Main couple photo"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    loading="lazy"
                  />
                </div>
              </div>
              {/* Decorative elements around the main photo */}
              <div className="absolute -top-2 -left-2 w-6 h-6 border-t-2 border-l-2 border-wedding-gold opacity-60"></div>
              <div className="absolute -bottom-2 -right-2 w-6 h-6 border-b-2 border-r-2 border-wedding-gold opacity-60"></div>
            </div>

            {/* Right Image */}
            <div className="relative group">
              <div className="aspect-[3/4] rounded-2xl overflow-hidden shadow-2xl">
                <img
                  src={smallImages[1]}
                  alt="Couple photo 2"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
            </div>
          </motion.div>

          {/* Quote Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <blockquote className="font-serif text-2xl md:text-3xl italic text-wedding-charcoal/80 max-w-4xl mx-auto leading-relaxed mb-6">
              "{t('gallery.quote')}"
            </blockquote>
            <div className="flex items-center justify-center space-x-4 mb-4">
              <div className="h-px bg-wedding-gold/40 w-12"></div>
              <div className="w-1 h-1 bg-wedding-gold/40 rounded-full"></div>
              <div className="h-px bg-wedding-gold/40 w-12"></div>
            </div>
            <cite className="font-sans text-lg text-wedding-charcoal/60 not-italic">
              {t('gallery.quoteAuthor')}
            </cite>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default SmallImages;
