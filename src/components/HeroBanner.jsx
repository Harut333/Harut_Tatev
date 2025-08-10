import React, { useEffect, useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination, EffectFade, Navigation } from 'swiper/modules';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { heroImages } from '../assets/images';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/effect-fade';
import 'swiper/css/navigation';

const HeroBanner = () => {
  const [isLoaded, setIsLoaded] = useState(false);
  const { t } = useTranslation();

  // Define custom object-position for each slide to better center faces
  // Adjust these values based on where the couple appears in each image
  const slideObjectPositions = [
    // Slide 1 (cropped2.jpg) - adjust Y position to center faces
    { 
      desktop: 'center 20%', 
      mobile: 'center 15%',
      description: 'Cropped portrait - focus on upper body and faces'
    },
    // Slide 2 (1F5A3417.jpg) - main couple photo
    { 
      desktop: 'center 35%', 
      mobile: 'center 25%',
      description: 'Main wedding photo - balanced composition'
    },
    // Slide 3 (Unsplash image) - generic positioning
    { 
      desktop: 'center center', 
      mobile: 'center 30%',
      description: 'Stock photo - center positioning'
    },
  ];

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  return (
    <section 
      className="relative h-[90vh] md:h-screen min-h-[600px] max-h-[100vh] w-full overflow-hidden" 
      id="hero"
    >
      {/* Swiper Container - Mobile-first responsive design */}
      <Swiper
        modules={[Autoplay, Pagination, EffectFade, Navigation]}
        spaceBetween={0}
        slidesPerView={1}
        effect="fade"
        fadeEffect={{
          crossFade: true
        }}
        autoplay={{
          delay: 5000, // Reduced for better UX
          disableOnInteraction: false,
          pauseOnMouseEnter: true,
        }}
        pagination={{
          clickable: true,
          dynamicBullets: true,
          el: '.swiper-pagination-custom',
        }}
        navigation={{
          nextEl: '.swiper-button-next-custom',
          prevEl: '.swiper-button-prev-custom',
        }}
        loop={true}
        allowTouchMove={true}
        grabCursor={true}
        speed={800}
        className="h-full w-full"
        // Preserve aspect ratio and prevent stretching
        onSlideChange={() => {}}
        onSwiper={() => {}}
      >
        {heroImages.map((image, index) => {
          const objectPos = slideObjectPositions[index] || slideObjectPositions[0];
          
          return (
            <SwiperSlide key={index}>
              <div className="relative h-full w-full">
                {/* 
                  Responsive Image with Custom Object Position
                  
                  How to adjust object-position for each slide:
                  1. Edit slideObjectPositions array above
                  2. desktop: Controls positioning on screens ≥768px
                  3. mobile: Controls positioning on screens <768px
                  4. Format: 'horizontal vertical' (e.g., 'center 20%', 'left 30%')
                  5. Common values:
                     - Horizontal: left, center, right, or percentages (0% to 100%)
                     - Vertical: top, center, bottom, or percentages (0% to 100%)
                  
                  Examples for face positioning:
                  - Portrait photos: 'center 15%' to 'center 25%'
                  - Landscape photos: 'center 40%' to 'center 60%'
                  - Off-center subjects: 'left 30%' or 'right 30%'
                */}
                <img
                  src={image}
                  alt={`Wedding photo ${index + 1} - ${objectPos.description}`}
                  className={`
                    h-full w-full 
                    object-cover 
                    transition-all duration-700 ease-out
                    ${index === 0 ? 'object-[center_15%] md:object-[center_20%]' : ''}
                    ${index === 1 ? 'object-[center_25%] md:object-[center_35%]' : ''}
                    ${index === 2 ? 'object-[center_30%] md:object-[center_center]' : ''}
                  `}
                  style={{
                    // Fallback for browsers that don't support object-[position] syntax
                    objectPosition: window.innerWidth < 768 ? objectPos.mobile : objectPos.desktop
                  }}
                  loading={index === 0 ? "eager" : "lazy"}
                  onLoad={() => {
                    // Ensure proper positioning after image loads
                    if (typeof window !== 'undefined') {
                      const img = document.querySelectorAll('.swiper-slide img')[index];
                      if (img) {
                        img.style.objectPosition = window.innerWidth < 768 ? objectPos.mobile : objectPos.desktop;
                      }
                    }
                  }}
                />
                
                {/* Enhanced Dark Gradient Overlay for Better Text Contrast */}
                <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-black/60" />
                
                {/* Additional overlay for mobile to ensure text readability */}
                <div className="absolute inset-0 bg-black/10 md:bg-transparent" />
              </div>
            </SwiperSlide>
          );
        })}
      </Swiper>

      {/* Custom Navigation Arrows - Touch-friendly and responsive */}
      <div className="swiper-button-prev-custom absolute left-2 md:left-4 top-1/2 transform -translate-y-1/2 z-20 w-10 h-10 md:w-12 md:h-12 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center cursor-pointer transition-all duration-300 backdrop-blur-sm touch-manipulation">
        <svg className="w-5 h-5 md:w-6 md:h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
      </div>
      <div className="swiper-button-next-custom absolute right-2 md:right-4 top-1/2 transform -translate-y-1/2 z-20 w-10 h-10 md:w-12 md:h-12 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center cursor-pointer transition-all duration-300 backdrop-blur-sm touch-manipulation">
        <svg className="w-5 h-5 md:w-6 md:h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
      </div>

      {/* Custom Pagination - Responsive positioning */}
      <div className="swiper-pagination-custom absolute bottom-12 md:bottom-16 left-1/2 transform -translate-x-1/2 z-20"></div>

      {/* Content Overlay - Responsive text positioning */}
      <div className="absolute inset-0 flex items-center justify-center z-10 px-4">
        <div className="text-center text-white w-full max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={isLoaded ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1, delay: 0.5 }}
            className="space-y-3 md:space-y-6"
          >
            {/* Couple Names - Responsive typography */}
            <h1 className="font-serif text-2xl sm:text-4xl md:text-6xl lg:text-7xl font-bold tracking-wide drop-shadow-2xl">
              {t('hero.coupleNames')}
            </h1>
            
            {/* Decorative Line - Responsive sizing */}
            <div className="flex items-center justify-center space-x-3 md:space-x-4">
              <div className="h-px bg-white/70 w-8 sm:w-12 md:w-16 lg:w-24"></div>
              <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 md:w-3 md:h-3 bg-wedding-gold rounded-full shadow-lg"></div>
              <div className="h-px bg-white/70 w-8 sm:w-12 md:w-16 lg:w-24"></div>
            </div>

            {/* Wedding Date - Responsive spacing and typography */}
            <div className="space-y-1 md:space-y-2">
              {/* <p className="font-sans text-sm sm:text-base md:text-lg lg:text-xl font-light tracking-wider drop-shadow-lg">
                {t('hero.gettingMarried')}
              </p> */}
              <p className="font-serif text-lg sm:text-xl md:text-3xl lg:text-4xl font-semibold text-wedding-gold drop-shadow-lg">
                {t('hero.weddingDate')}
              </p>
            </div>

            {/* Location - Responsive typography
            <p className="font-sans text-xs sm:text-sm md:text-base lg:text-lg font-light tracking-wide opacity-90 drop-shadow-lg">
              {t('hero.location')}
            </p> */}

            {/* Call to Action - Touch-friendly button */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isLoaded ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.8, delay: 1.2 }}
              className="pt-3 md:pt-6"
            >
              <button
                onClick={() => document.getElementById('rsvp')?.scrollIntoView({ behavior: 'smooth' })}
                className="bg-wedding-gold hover:bg-wedding-gold-dark text-white font-semibold py-2 md:py-3 px-5 md:px-8 rounded-full transition-all duration-300 transform hover:scale-105 active:scale-95 shadow-xl text-xs sm:text-sm md:text-base touch-manipulation"
                aria-label={t('hero.rsvpButton')}
              >
                {t('hero.rsvpButton')}
              </button>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator - Responsive positioning */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={isLoaded ? { opacity: 1 } : {}}
        transition={{ duration: 1, delay: 2 }}
        className="absolute bottom-4 md:bottom-8 left-1/2 transform -translate-x-1/2 z-10"
      >
        <div className="flex flex-col items-center space-y-1 md:space-y-2 text-white/80">
          <span className="text-xs md:text-sm font-light tracking-wide">{t('hero.scrollDown')}</span>
          <div className="w-5 h-8 md:w-6 md:h-10 border-2 border-white/50 rounded-full flex justify-center">
            <div className="w-0.5 md:w-1 h-2 md:h-3 bg-white/60 rounded-full mt-1.5 md:mt-2 animate-bounce"></div>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default HeroBanner;
