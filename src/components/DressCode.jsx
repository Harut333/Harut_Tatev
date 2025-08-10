import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { FaFemale, FaMale, FaPalette, FaTshirt } from 'react-icons/fa';
import { dressCodeImages } from '../assets/images';
import Modal from './Modal';

const DressCode = () => {
  const { t } = useTranslation();
  const [selectedGender, setSelectedGender] = useState(null);
  const sectionRef = useRef(null);

  const dressCodeData = {
    women: {
      title: 'For Women',
      icon: FaFemale,
      colors: [
        { name: 'Dusty Rose', hex: '#D4A5A5', description: 'Soft and romantic' },
        { name: 'Sage Green', hex: '#9CAF88', description: 'Natural elegance' },
        { name: 'Champagne', hex: '#F5E6A3', description: 'Classic sophistication' },
        { name: 'Lavender', hex: '#C8A2C8', description: 'Delicate beauty' },
        { name: 'Navy Blue', hex: '#2E4057', description: 'Timeless grace' }
      ],
      suggestions: [
        'Midi or maxi dresses',
        'Elegant blouses with skirts',
        'Dressy jumpsuits',
        'Comfortable heels or flats'
      ],
      avoid: [
        'White or ivory (reserved for bride)',
        'Neon or overly bright colors',
        'Very short hemlines',
        'Casual wear or sneakers'
      ],
      images: dressCodeImages.women
    },
    men: {
      title: 'For Men',
      icon: FaMale,
      colors: [
        { name: 'Navy Blue', hex: '#2E4057', description: 'Classic choice' },
        { name: 'Charcoal Gray', hex: '#36454F', description: 'Sophisticated' },
        { name: 'Forest Green', hex: '#355E3B', description: 'Nature-inspired' },
        { name: 'Burgundy', hex: '#800020', description: 'Rich and warm' },
        { name: 'Tan/Beige', hex: '#C19A6B', description: 'Light and fresh' }
      ],
      suggestions: [
        'Dress shirts with slacks',
        'Blazers or sport coats',
        'Ties or bow ties (optional)',
        'Dress shoes or loafers'
      ],
      avoid: [
        'Shorts or casual wear',
        'Flip-flops or sneakers',
        'Overly formal tuxedos',
        'T-shirts or tank tops'
      ],
      images: dressCodeImages.men
    }
  };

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

  const openModal = (gender) => {
    setSelectedGender(gender);
  };

  const closeModal = () => {
    setSelectedGender(null);
  };

  return (
    <section 
      ref={sectionRef}
      className="py-16 md:py-24 bg-wedding-off-white"
      id="dress-code"
    >
      <div className="container mx-auto px-4 max-w-6xl">
        {/* Section Header */}
        <div className="text-center mb-16 animate-on-scroll">
          <h2 className="font-serif text-3xl md:text-4xl font-semibold text-wedding-charcoal mb-4">
            {t('dressCode.title')}
          </h2>
          <div className="flex items-center justify-center space-x-4 mb-6">
            <div className="h-px bg-wedding-gold w-16 md:w-24"></div>
            <div className="w-2 h-2 bg-wedding-gold rounded-full"></div>
            <div className="h-px bg-wedding-gold w-16 md:w-24"></div>
          </div>
          <p className="font-sans text-lg text-wedding-charcoal/80 max-w-2xl mx-auto">
            {t('dressCode.subtitle')}
          </p>
        </div>

        {/* Dress Code Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {/* Women's Dress Code */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 cursor-pointer"
            onClick={() => openModal('women')}
            role="button"
            tabIndex={0}
            aria-label="View women's dress code details"
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                openModal('women');
              }
            }}
          >
            {/* Header */}
            <div className="bg-gradient-to-br from-wedding-pink to-wedding-pink-dark p-8 text-center text-white relative overflow-hidden">
              <div className="absolute inset-0 opacity-10">
                <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent"></div>
              </div>
              <div className="relative z-10">
                <FaFemale className="text-5xl mx-auto mb-4" />
                <h3 className="font-serif text-2xl font-semibold">
                  For Women
                </h3>
                <p className="font-sans text-sm opacity-90 mt-2">
                  Garden Party Elegant
                </p>
              </div>
            </div>

            {/* Preview Content */}
            <div className="p-6">
              <div className="mb-4">
                <h4 className="font-semibold text-wedding-charcoal mb-2 flex items-center">
                  <FaPalette className="text-wedding-gold mr-2" />
                  Suggested Colors
                </h4>
                <div className="flex space-x-2">
                  {dressCodeData.women.colors.slice(0, 4).map((color, index) => (
                    <div
                      key={index}
                      className="w-8 h-8 rounded-full border-2 border-white shadow-md"
                      style={{ backgroundColor: color.hex }}
                      title={color.name}
                    ></div>
                  ))}
                  <div className="w-8 h-8 rounded-full bg-wedding-beige border-2 border-white shadow-md flex items-center justify-center">
                    <span className="text-xs text-wedding-charcoal">+</span>
                  </div>
                </div>
              </div>

              <div className="text-center">
                <span className="text-wedding-gold font-semibold text-sm flex items-center justify-center">
                  <FaTshirt className="mr-2" />
                  View Style Guide
                </span>
              </div>
            </div>
          </motion.div>

          {/* Men's Dress Code */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 cursor-pointer"
            onClick={() => openModal('men')}
            role="button"
            tabIndex={0}
            aria-label="View men's dress code details"
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                openModal('men');
              }
            }}
          >
            {/* Header */}
            <div className="bg-gradient-to-br from-wedding-gold to-wedding-gold-dark p-8 text-center text-white relative overflow-hidden">
              <div className="absolute inset-0 opacity-10">
                <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent"></div>
              </div>
              <div className="relative z-10">
                <FaMale className="text-5xl mx-auto mb-4" />
                <h3 className="font-serif text-2xl font-semibold">
                  For Men
                </h3>
                <p className="font-sans text-sm opacity-90 mt-2">
                  Smart Casual
                </p>
              </div>
            </div>

            {/* Preview Content */}
            <div className="p-6">
              <div className="mb-4">
                <h4 className="font-semibold text-wedding-charcoal mb-2 flex items-center">
                  <FaPalette className="text-wedding-gold mr-2" />
                  Suggested Colors
                </h4>
                <div className="flex space-x-2">
                  {dressCodeData.men.colors.slice(0, 4).map((color, index) => (
                    <div
                      key={index}
                      className="w-8 h-8 rounded-full border-2 border-white shadow-md"
                      style={{ backgroundColor: color.hex }}
                      title={color.name}
                    ></div>
                  ))}
                  <div className="w-8 h-8 rounded-full bg-wedding-beige border-2 border-white shadow-md flex items-center justify-center">
                    <span className="text-xs text-wedding-charcoal">+</span>
                  </div>
                </div>
              </div>

              <div className="text-center">
                <span className="text-wedding-gold font-semibold text-sm flex items-center justify-center">
                  <FaTshirt className="mr-2" />
                  View Style Guide
                </span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* General Guidelines */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="text-center mt-16 animate-on-scroll"
        >
          <div className="bg-wedding-beige-light rounded-lg p-8 max-w-3xl mx-auto">
            <h3 className="font-serif text-2xl font-semibold text-wedding-charcoal mb-6">
              Garden Party Guidelines
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
              <div>
                <div className="w-16 h-16 bg-wedding-gold rounded-full flex items-center justify-center mx-auto mb-3">
                  <FaPalette className="text-white text-xl" />
                </div>
                <h4 className="font-semibold text-wedding-charcoal mb-2">Soft Colors</h4>
                <p className="text-sm text-wedding-charcoal/80">
                  Pastels, earth tones, and muted colors work beautifully
                </p>
              </div>
              <div>
                <div className="w-16 h-16 bg-wedding-pink rounded-full flex items-center justify-center mx-auto mb-3">
                  <FaTshirt className="text-white text-xl" />
                </div>
                <h4 className="font-semibold text-wedding-charcoal mb-2">Comfortable</h4>
                <p className="text-sm text-wedding-charcoal/80">
                  Choose outfits suitable for outdoor celebration
                </p>
              </div>
              <div>
                <div className="w-16 h-16 bg-wedding-beige-dark rounded-full flex items-center justify-center mx-auto mb-3">
                  <FaFemale className="text-white text-xl" />
                </div>
                <h4 className="font-semibold text-wedding-charcoal mb-2">Elegant</h4>
                <p className="text-sm text-wedding-charcoal/80">
                  Dress to celebrate this special occasion
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Modal for Detailed Dress Code */}
      <Modal
        isOpen={!!selectedGender}
        onRequestClose={closeModal}
        contentLabel={`Dress code for ${selectedGender}`}
      >
        {selectedGender && (
          <div className="max-w-4xl mx-auto">
            <div className="mb-6">
              <h2 className="font-serif text-3xl font-semibold text-wedding-charcoal mb-4 flex items-center">
                {React.createElement(dressCodeData[selectedGender].icon, { className: "mr-3 text-wedding-gold" })}
                {dressCodeData[selectedGender].title}
              </h2>
            </div>

            {/* Color Palette */}
            <div className="mb-8">
              <h3 className="font-serif text-xl font-semibold text-wedding-charcoal mb-4">
                Recommended Colors
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                {dressCodeData[selectedGender].colors.map((color, index) => (
                  <div key={index} className="text-center">
                    <div
                      className="w-16 h-16 rounded-full border-3 border-white shadow-lg mx-auto mb-2"
                      style={{ backgroundColor: color.hex }}
                    ></div>
                    <h4 className="font-semibold text-sm text-wedding-charcoal">{color.name}</h4>
                    <p className="text-xs text-wedding-charcoal/70">{color.description}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Example Outfits */}
            <div className="mb-8">
              <h3 className="font-serif text-xl font-semibold text-wedding-charcoal mb-4">
                Style Inspiration
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {dressCodeData[selectedGender].images.map((image, index) => (
                  <div key={index} className="relative group">
                    <img
                      src={image}
                      alt={`${selectedGender} outfit example ${index + 1}`}
                      className="w-full h-64 object-cover rounded-lg shadow-md group-hover:shadow-lg transition-shadow duration-300"
                    />
                    <div className="absolute inset-0 bg-wedding-gold/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-lg"></div>
                  </div>
                ))}
              </div>
            </div>

            {/* Suggestions and Guidelines */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-6">
              <div>
                <h3 className="font-serif text-lg font-semibold text-wedding-charcoal mb-3 text-green-700">
                  ✓ Suggestions
                </h3>
                <ul className="space-y-2">
                  {dressCodeData[selectedGender].suggestions.map((suggestion, index) => (
                    <li key={index} className="text-wedding-charcoal/80 flex items-start">
                      <span className="text-green-600 mr-2">•</span>
                      {suggestion}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="font-serif text-lg font-semibold text-wedding-charcoal mb-3 text-red-700">
                  ✗ Please Avoid
                </h3>
                <ul className="space-y-2">
                  {dressCodeData[selectedGender].avoid.map((avoid, index) => (
                    <li key={index} className="text-wedding-charcoal/80 flex items-start">
                      <span className="text-red-600 mr-2">•</span>
                      {avoid}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Close Button */}
            <div className="text-center">
              <button
                onClick={closeModal}
                className="bg-wedding-gold hover:bg-wedding-gold-dark text-white font-semibold py-3 px-8 rounded-lg transition-colors duration-300"
              >
                Got It!
              </button>
            </div>
          </div>
        )}
      </Modal>
    </section>
  );
};

export default DressCode;
