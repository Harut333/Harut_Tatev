import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { FaMapMarkerAlt, FaChurch, FaUtensils, FaParking } from 'react-icons/fa';
import Modal from './Modal';

const Roadmap = () => {
  const [selectedLocation, setSelectedLocation] = useState(null);
  const sectionRef = useRef(null);
  const { t } = useTranslation();

  const locations = [
    {
      id: 1,
      name: t('locations.ceremony.title'),
      address: t('locations.ceremony.address'),
      description: t('locations.ceremony.description'),
      time: t('locations.ceremony.time'),
      icon: FaChurch,
      color: 'bg-wedding-pink text-white',
      mapUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3047.8!2d44.5133!3d40.1872!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDDCsDExJzE0LjAiTiA0NMKwMzAnNDguMCJF!5e0!3m2!1sen!2sam!4v1620000000000!5m2!1sen!2sam',
      coordinates: { lat: 40.1872, lng: 44.5133 }
    },
    {
      id: 2,
      name: t('locations.reception.title'),
      address: t('locations.reception.address'),
      description: t('locations.reception.description'),
      time: t('locations.reception.time'),
      icon: FaUtensils,
      color: 'bg-wedding-gold text-white',
      mapUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3047.8!2d44.5088!3d40.1800!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDDCsDEwJzQ4LjAiTiA0NMKwMzAnMzEuNyJF!5e0!3m2!1sen!2sam!4v1620000000000!5m2!1sen!2sam',
      coordinates: { lat: 40.1800, lng: 44.5088 }
    },
    {
      id: 3,
      name: t('locations.hotel.title'),
      address: t('locations.hotel.address'),
      description: t('locations.hotel.description'),
      time: t('locations.hotel.time'),
      icon: FaMapMarkerAlt,
      color: 'bg-wedding-beige-dark text-white',
      mapUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3047.8!2d44.5120!3d40.1790!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDDCsDEwJzMyLjQiTiA0NMKwMzAnNDMuMiJF!5e0!3m2!1sen!2sam!4v1620000000000!5m2!1sen!2sam',
      coordinates: { lat: 40.1790, lng: 44.5120 }
    },
    {
      id: 4,
      name: t('locations.parking.title'),
      address: t('locations.parking.address'),
      description: t('locations.parking.description'),
      time: t('locations.parking.time'),
      icon: FaParking,
      color: 'bg-wedding-charcoal text-white',
      mapUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3047.8!2d44.5089!3d40.1761!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDDCsDEwJzM0LjAiTiA0NMKwMzAnMzIuMCJF!5e0!3m2!1sen!2sam!4v1620000000000!5m2!1sen!2sam',
      coordinates: { lat: 40.1761, lng: 44.5089 }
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
      { threshold: 0.2 }
    );

    const elements = sectionRef.current?.querySelectorAll('.animate-on-scroll');
    elements?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const openModal = (location) => {
    setSelectedLocation(location);
  };

  const closeModal = () => {
    setSelectedLocation(null);
  };

  return (
    <section 
      ref={sectionRef}
      className="py-16 md:py-24 bg-wedding-beige-light"
      id="locations"
    >
      <div className="container mx-auto px-4 max-w-6xl">
        {/* Section Header */}
        <div className="text-center mb-16 animate-on-scroll">
          <h2 className="font-serif text-3xl md:text-4xl font-semibold text-wedding-charcoal mb-4">
            {t('locations.title')}
          </h2>
          <div className="flex items-center justify-center space-x-4 mb-6">
            <div className="h-px bg-wedding-gold w-16 md:w-24"></div>
            <div className="w-2 h-2 bg-wedding-gold rounded-full"></div>
            <div className="h-px bg-wedding-gold w-16 md:w-24"></div>
          </div>
          <p className="font-sans text-lg text-wedding-charcoal/80 max-w-2xl mx-auto">
            {t('locations.subtitle')}
          </p>
        </div>

        {/* Interactive Map/Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {locations.map((location, index) => (
            <motion.div
              key={location.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 cursor-pointer"
              onClick={() => openModal(location)}
              role="button"
              tabIndex={0}
              aria-label={`View map for ${location.name}`}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  openModal(location);
                }
              }}
            >
              {/* Location Header */}
              <div className={`${location.color} p-6 text-center relative overflow-hidden`}>
                {/* Background Pattern */}
                <div className="absolute inset-0 opacity-10">
                  <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent"></div>
                </div>
                
                {/* Icon */}
                <div className="relative z-10">
                  <location.icon className="text-4xl mx-auto mb-3" />
                  <h3 className="font-serif text-xl font-semibold mb-1">
                    {location.name}
                  </h3>
                  <p className="font-sans text-sm opacity-90">
                    {location.time}
                  </p>
                </div>
              </div>

              {/* Location Details */}
              <div className="p-6">
                <p className="font-sans text-sm text-wedding-charcoal/80 mb-3 leading-relaxed">
                  {location.description}
                </p>
                
                <div className="flex items-start space-x-2 text-xs text-wedding-charcoal/60">
                  <FaMapMarkerAlt className="text-wedding-gold mt-0.5 flex-shrink-0" />
                  <span className="leading-relaxed">{location.address}</span>
                </div>

                {/* Call to Action */}
                <div className="mt-4 pt-4 border-t border-wedding-beige">
                  <span className="text-wedding-gold font-semibold text-sm flex items-center justify-center">
                    <FaMapMarkerAlt className="mr-2" />
                    {t('locations.viewOnMap')}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Additional Information */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          viewport={{ once: true }}
          className="text-center mt-16 animate-on-scroll"
        >
          <div className="bg-white rounded-lg p-8 max-w-4xl mx-auto shadow-md">
            <h3 className="font-serif text-2xl font-semibold text-wedding-charcoal mb-4">
              {t('locations.transportation.title')}
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
              <div>
                <h4 className="font-semibold text-wedding-charcoal mb-2">{t('locations.transportation.fromAirport.title')}:</h4>
                <p className="font-sans text-sm text-wedding-charcoal/80">
                  {t('locations.transportation.fromAirport.description')}
                </p>
              </div>
              <div>
                <h4 className="font-semibold text-wedding-charcoal mb-2">{t('locations.transportation.publicTransport.title')}:</h4>
                <p className="font-sans text-sm text-wedding-charcoal/80">
                  {t('locations.transportation.publicTransport.description')}
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Modal for Map Display */}
      <Modal
        isOpen={!!selectedLocation}
        onRequestClose={closeModal}
        contentLabel={`Map for ${selectedLocation?.name}`}
      >
        {selectedLocation && (
          <div className="max-w-4xl mx-auto">
            <div className="mb-6">
              <h2 className="font-serif text-2xl font-semibold text-wedding-charcoal mb-2">
                {selectedLocation.name}
              </h2>
              <p className="font-sans text-wedding-charcoal/80 mb-4">
                {selectedLocation.description}
              </p>
              <div className="flex items-start space-x-2 text-sm text-wedding-charcoal/70">
                <FaMapMarkerAlt className="text-wedding-gold mt-0.5 flex-shrink-0" />
                <span>{selectedLocation.address}</span>
              </div>
            </div>
            
            {/* Google Map Embed */}
            <div className="relative w-full h-96 rounded-lg overflow-hidden shadow-lg">
              <iframe
                src={selectedLocation.mapUrl}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title={`Map of ${selectedLocation.name}`}
              ></iframe>
            </div>

            {/* Action Buttons */}
            <div className="mt-6 flex flex-col sm:flex-row gap-4">
              <a
                href={`https://www.google.com/maps/dir/?api=1&destination=${selectedLocation.coordinates.lat},${selectedLocation.coordinates.lng}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 bg-wedding-gold hover:bg-wedding-gold-dark text-white font-semibold py-3 px-6 rounded-lg transition-colors duration-300 text-center"
              >
                {t('locations.getDirections')}
              </a>
              <button
                onClick={closeModal}
                className="flex-1 bg-wedding-beige hover:bg-wedding-beige-dark text-wedding-charcoal font-semibold py-3 px-6 rounded-lg transition-colors duration-300"
              >
                {t('common.close')}
              </button>
            </div>
          </div>
        )}
      </Modal>
    </section>
  );
};

export default Roadmap;
