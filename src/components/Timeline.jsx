import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { FaHeart, FaRing, FaGlassCheers, FaMusic } from 'react-icons/fa';

const Timeline = () => {
  const sectionRef = useRef(null);
  const { t } = useTranslation();

  const timelineEvents = [
    {
      id: 1,
      time: t('timeline.ceremony.time'),
      title: t('timeline.ceremony.title'),
      description: t('timeline.ceremony.description'),
      icon: FaHeart,
      color: 'text-wedding-pink-dark'
    },
    {
      id: 2,
      time: t('timeline.cocktails.time'),
      title: t('timeline.cocktails.title'),
      description: t('timeline.cocktails.description'),
      icon: FaGlassCheers,
      color: 'text-wedding-gold-dark'
    },
    {
      id: 3,
      time: t('timeline.reception.time'),
      title: t('timeline.reception.title'),
      description: t('timeline.reception.description'),
      icon: FaRing,
      color: 'text-wedding-beige-dark'
    },
    {
      id: 4,
      time: t('timeline.dancing.time'),
      title: t('timeline.dancing.title'),
      description: t('timeline.dancing.description'),
      icon: FaMusic,
      color: 'text-wedding-pink-dark'
    }
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.1 }
    );

    const elements = sectionRef.current?.querySelectorAll('.animate-on-scroll');
    elements?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <section 
      ref={sectionRef}
      className="py-16 md:py-24 bg-wedding-off-white"
      id="timeline"
    >
      <div className="container mx-auto px-4 max-w-6xl">
        {/* Section Header */}
        <div className="text-center mb-16 animate-on-scroll">
          <h2 className="font-serif text-3xl md:text-4xl font-semibold text-wedding-charcoal mb-4">
            {t('timeline.title')}
          </h2>
          <div className="flex items-center justify-center space-x-4 mb-6">
            <div className="h-px bg-wedding-gold w-16 md:w-24"></div>
            <div className="w-2 h-2 bg-wedding-gold rounded-full"></div>
            <div className="h-px bg-wedding-gold w-16 md:w-24"></div>
          </div>
          <p className="font-sans text-lg text-wedding-charcoal/80 max-w-2xl mx-auto">
            {t('timeline.subtitle')}
          </p>
        </div>

        {/* Timeline - Desktop Horizontal */}
        <div className="hidden lg:block">
          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute top-1/2 left-0 right-0 h-1 bg-wedding-gold transform -translate-y-1/2 z-10"></div>
            
            {/* Timeline Events */}
            <div className="grid grid-cols-4 gap-8">
              {timelineEvents.map((event, index) => (
                <motion.div
                  key={event.id}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                  viewport={{ once: true }}
                  className="relative text-center"
                >
                  {/* Event Card */}
                  <div className={`bg-white rounded-lg shadow-lg p-6 ${index % 2 === 0 ? 'mb-24' : 'mt-24'} relative z-20 hover:shadow-xl transition-shadow duration-300`}>
                    {/* Icon */}
                    <div className={`w-16 h-16 mx-auto mb-4 bg-wedding-beige-light rounded-full flex items-center justify-center ${event.color}`}>
                      <event.icon className="text-2xl" />
                    </div>
                    
                    {/* Time */}
                    <div className="text-wedding-gold font-semibold text-lg mb-2">
                      {event.time}
                    </div>
                    
                    {/* Title */}
                    <h3 className="font-serif text-xl font-semibold text-wedding-charcoal mb-2">
                      {event.title}
                    </h3>
                    
                    {/* Description */}
                    <p className="font-sans text-sm text-wedding-charcoal/70 leading-relaxed">
                      {event.description}
                    </p>
                  </div>

                  {/* Timeline Dot */}
                  <div className={`absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-wedding-gold rounded-full border-4 border-white shadow-lg z-30 ${index % 2 === 0 ? 'bottom-16' : 'top-16'}`}></div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Timeline - Mobile Vertical */}
        <div className="lg:hidden">
          <div className="relative">
            {/* Vertical Timeline Line */}
            <div className="absolute left-8 top-0 bottom-0 w-1 bg-wedding-gold"></div>
            
            {/* Timeline Events */}
            <div className="space-y-8">
              {timelineEvents.map((event, index) => (
                <motion.div
                  key={event.id}
                  initial={{ opacity: 0, x: 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                  viewport={{ once: true }}
                  className="relative pl-20"
                >
                  {/* Timeline Dot */}
                  <div className="absolute left-6 top-6 w-4 h-4 bg-wedding-gold rounded-full border-4 border-white shadow-lg"></div>
                  
                  {/* Event Card */}
                  <div className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow duration-300">
                    {/* Header */}
                    <div className="flex items-center mb-4">
                      <div className={`w-12 h-12 mr-4 bg-wedding-beige-light rounded-full flex items-center justify-center ${event.color}`}>
                        <event.icon className="text-lg" />
                      </div>
                      <div>
                        <div className="text-wedding-gold font-semibold text-lg">
                          {event.time}
                        </div>
                        <h3 className="font-serif text-xl font-semibold text-wedding-charcoal">
                          {event.title}
                        </h3>
                      </div>
                    </div>
                    
                    {/* Description */}
                    <p className="font-sans text-wedding-charcoal/70 leading-relaxed">
                      {event.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          viewport={{ once: true }}
          className="text-center mt-16 animate-on-scroll"
        >
          <div className="bg-wedding-beige-light rounded-lg p-8 max-w-2xl mx-auto">
            <h3 className="font-serif text-2xl font-semibold text-wedding-charcoal mb-4">
              {t('hero.weddingDate')}
            </h3>
            <p className="font-sans text-wedding-charcoal/80 mb-6">
              {t('timeline.subtitle')}
            </p>
            <div className="text-wedding-gold font-semibold text-lg">
              {t('hero.weddingDate')} • {t('timeline.ceremony.time')}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Timeline;
