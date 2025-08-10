import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { 
  FaClock, 
  FaCamera, 
  FaChild, 
  FaGift, 
  FaPhone, 
  FaHeart,
  FaUtensils,
  FaMusic 
} from 'react-icons/fa';

const Rules = () => {
  const { t } = useTranslation();
  const sectionRef = useRef(null);

  const rules = [
    {
      id: 1,
      icon: FaClock,
      title: t('rules.punctuality.title'),
      description: t('rules.punctuality.description'),
      color: 'text-wedding-gold',
      bgColor: 'bg-wedding-gold-light'
    },
    {
      id: 2,
      icon: FaCamera,
      title: t('rules.photography.title'),
      description: t('rules.photography.description'),
      color: 'text-wedding-pink-dark',
      bgColor: 'bg-wedding-pink-light'
    },
    {
      id: 3,
      icon: FaChild,
      title: t('rules.adultsOnly.title'),
      description: t('rules.adultsOnly.description'),
      color: 'text-wedding-beige-dark',
      bgColor: 'bg-wedding-beige-light'
    },
    {
      id: 4,
      icon: FaGift,
      title: t('rules.gifts.title'),
      description: t('rules.gifts.description'),
      color: 'text-wedding-gold-dark',
      bgColor: 'bg-wedding-gold-light'
    },
    {
      id: 5,
      icon: FaPhone,
      title: t('rules.contact.title'),
      description: t('rules.contact.description'),
      color: 'text-wedding-pink-dark',
      bgColor: 'bg-wedding-pink-light'
    },
    {
      id: 6,
      icon: FaUtensils,
      title: t('rules.dietary.title'),
      description: t('rules.dietary.description'),
      color: 'text-wedding-beige-dark',
      bgColor: 'bg-wedding-beige-light'
    },
    {
      id: 7,
      icon: FaMusic,
      title: t('rules.music.title'),
      description: t('rules.music.description'),
      color: 'text-wedding-gold',
      bgColor: 'bg-wedding-gold-light'
    },
    {
      id: 8,
      icon: FaHeart,
      title: t('rules.celebration.title'),
      description: t('rules.celebration.description'),
      color: 'text-wedding-pink-dark',
      bgColor: 'bg-wedding-pink-light'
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
      className="py-16 md:py-24 bg-wedding-beige-light"
      id="guidelines"
    >
      <div className="container mx-auto px-4 max-w-6xl">
        {/* Section Header */}
        <div className="text-center mb-16 animate-on-scroll">
          <h2 className="font-serif text-3xl md:text-4xl font-semibold text-wedding-charcoal mb-4">
            {t('rules.title')}
          </h2>
          <div className="flex items-center justify-center space-x-4 mb-6">
            <div className="h-px bg-wedding-gold w-16 md:w-24"></div>
            <div className="w-2 h-2 bg-wedding-gold rounded-full"></div>
            <div className="h-px bg-wedding-gold w-16 md:w-24"></div>
          </div>
          <p className="font-sans text-lg text-wedding-charcoal/80 max-w-2xl mx-auto">
            {t('rules.subtitle')}
          </p>
        </div>

        {/* Rules Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6 lg:gap-8">
          {rules.map((rule, index) => (
            <motion.div
              key={rule.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-white rounded-lg shadow-md hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1 overflow-hidden"
            >
              {/* Card Header */}
              <div className="p-6 pb-4">
                <div className="flex items-start space-x-4">
                  {/* Icon */}
                  <div className={`${rule.bgColor} p-3 rounded-full flex-shrink-0`}>
                    <rule.icon className={`text-xl ${rule.color}`} />
                  </div>
                  
                  {/* Content */}
                  <div className="flex-1">
                    <h3 className="font-serif text-xl font-semibold text-wedding-charcoal mb-2">
                      {rule.title}
                    </h3>
                    <p className="font-sans text-wedding-charcoal/80 leading-relaxed">
                      {rule.description}
                    </p>
                  </div>
                </div>
              </div>

              {/* Decorative Bottom Border */}
              <div className={`h-1 ${rule.bgColor}`}></div>
            </motion.div>
          ))}
        </div>

        {/* Special Message */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          viewport={{ once: true }}
          className="text-center mt-16 animate-on-scroll"
        >
          <div className="bg-white rounded-lg p-8 md:p-12 max-w-4xl mx-auto shadow-md relative overflow-hidden">
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-5">
              <div className="absolute inset-0 bg-gradient-to-br from-wedding-gold via-wedding-pink to-wedding-beige"></div>
            </div>
            
            {/* Content */}
            <div className="relative z-10">
              <div className="w-16 h-16 bg-wedding-gold rounded-full flex items-center justify-center mx-auto mb-6">
                <FaHeart className="text-white text-2xl" />
              </div>
              
              <h3 className="font-serif text-2xl md:text-3xl font-semibold text-wedding-charcoal mb-6">
                {t('rules.thankYou.title')}
              </h3>
              
              <p className="font-sans text-lg text-wedding-charcoal/80 leading-relaxed max-w-3xl mx-auto mb-6">
                {t('rules.thankYou.message')}
              </p>

              {/* Quote */}
              <blockquote className="font-serif text-xl italic text-wedding-charcoal/70 border-l-4 border-wedding-gold pl-6 max-w-2xl mx-auto">
                {t('rules.thankYou.quote')}
                <cite className="block mt-2 font-sans text-sm not-italic text-wedding-charcoal/60">
                  {t('rules.thankYou.quoteAuthor')}
                </cite>
              </blockquote>
            </div>
          </div>
        </motion.div>

        {/* Contact Information */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1 }}
          viewport={{ once: true }}
          className="text-center mt-12 animate-on-scroll"
        >
          <div className="bg-wedding-gold-light rounded-lg p-6 max-w-2xl mx-auto">
            <h4 className="font-serif text-xl font-semibold text-wedding-charcoal mb-4">
              {t('rules.contact.questionTitle')}
            </h4>
            <p className="font-sans text-wedding-charcoal/80 mb-4">
              {t('rules.contact.questionMessage')}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="tel:+374-XX-XXX-XXX"
                className="inline-flex items-center justify-center bg-wedding-gold hover:bg-wedding-gold-dark text-white font-semibold py-2 px-6 rounded-lg transition-colors duration-300"
              >
                <FaPhone className="mr-2" />
                {t('rules.contact.callButton')}
              </a>
              <a
                href="mailto:wedding@tatevharut.com"
                className="inline-flex items-center justify-center bg-white hover:bg-wedding-beige text-wedding-charcoal font-semibold py-2 px-6 rounded-lg transition-colors duration-300 border border-wedding-gold"
              >
                <FaCamera className="mr-2" />
                {t('rules.contact.emailButton')}
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Rules;
