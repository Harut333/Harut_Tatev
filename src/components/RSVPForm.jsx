import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { FaUser, FaEnvelope, FaUsers, FaHeart, FaCheck, FaTimes } from 'react-icons/fa';
import axios from 'axios';

const RSVPForm = () => {
  const { t } = useTranslation();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    guests: '1',
    attendance: 'yes',
    message: '',
    dietaryRestrictions: '',
    songRequests: ''
  });
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null); // 'success', 'error', null
  const [errors, setErrors] = useState({});
  const sectionRef = useRef(null);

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

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = t('rsvp.form.errors.nameRequired');
    }

    if (!formData.email.trim()) {
      newErrors.email = t('rsvp.form.errors.emailRequired');
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = t('rsvp.form.errors.emailInvalid');
    }

    if (!formData.guests || parseInt(formData.guests) < 1) {
      newErrors.guests = t('rsvp.form.errors.guestsRequired');
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));

    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus(null);

    try {
      // Simulate API call - replace with your actual backend endpoint
      const response = await axios.post('/api/rsvp', {
        ...formData,
        submittedAt: new Date().toISOString()
      });

      // For demo purposes, we'll simulate a successful response
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      setSubmitStatus('success');
      
      // Reset form after successful submission
      setTimeout(() => {
        setFormData({
          name: '',
          email: '',
          guests: '1',
          attendance: 'yes',
          message: '',
          dietaryRestrictions: '',
          songRequests: ''
        });
        setSubmitStatus(null);
      }, 3000);

    } catch (error) {
      console.error('RSVP submission error:', error);
      setSubmitStatus('error');
      
      // Clear error status after 5 seconds
      setTimeout(() => {
        setSubmitStatus(null);
      }, 5000);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section 
      ref={sectionRef}
      className="py-16 md:py-24 bg-wedding-off-white"
      id="rsvp"
    >
      <div className="container mx-auto px-4 max-w-4xl">
        {/* Section Header */}
        <div className="text-center mb-16 animate-on-scroll">
          <h2 className="font-serif text-3xl md:text-4xl font-semibold text-wedding-charcoal mb-4">
            {t('rsvp.title')}
          </h2>
          <div className="flex items-center justify-center space-x-4 mb-6">
            <div className="h-px bg-wedding-gold w-16 md:w-24"></div>
            <div className="w-2 h-2 bg-wedding-gold rounded-full"></div>
            <div className="h-px bg-wedding-gold w-16 md:w-24"></div>
          </div>
          <p className="font-sans text-lg text-wedding-charcoal/80 max-w-2xl mx-auto">
            {t('rsvp.subtitle')}
          </p>
        </div>

        {/* RSVP Form */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="bg-white rounded-lg shadow-lg p-8 md:p-12 animate-on-scroll"
        >
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Name and Email Row */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Name Field */}
              <div>
                <label htmlFor="name" className="block font-semibold text-wedding-charcoal mb-2">
                  <FaUser className="inline mr-2 text-wedding-gold" />
                  {t('rsvp.form.name.label')}
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-wedding-gold focus:border-transparent transition-all duration-300 ${
                    errors.name ? 'border-red-400 bg-red-50' : 'border-wedding-beige hover:border-wedding-gold'
                  }`}
                  placeholder={t('rsvp.form.name.placeholder')}
                  required
                />
                {errors.name && (
                  <p className="mt-1 text-sm text-red-600">{errors.name}</p>
                )}
              </div>

              {/* Email Field */}
              <div>
                <label htmlFor="email" className="block font-semibold text-wedding-charcoal mb-2">
                  <FaEnvelope className="inline mr-2 text-wedding-gold" />
                  {t('rsvp.form.email.label')}
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-wedding-gold focus:border-transparent transition-all duration-300 ${
                    errors.email ? 'border-red-400 bg-red-50' : 'border-wedding-beige hover:border-wedding-gold'
                  }`}
                  placeholder={t('rsvp.form.email.placeholder')}
                  required
                />
                {errors.email && (
                  <p className="mt-1 text-sm text-red-600">{errors.email}</p>
                )}
              </div>
            </div>

            {/* Attendance and Guests Row */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Attendance Field */}
              <div>
                <label htmlFor="attendance" className="block font-semibold text-wedding-charcoal mb-2">
                  <FaHeart className="inline mr-2 text-wedding-gold" />
                  {t('rsvp.form.attendance.label')}
                </label>
                <select
                  id="attendance"
                  name="attendance"
                  value={formData.attendance}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-wedding-beige rounded-lg focus:ring-2 focus:ring-wedding-gold focus:border-transparent transition-all duration-300 hover:border-wedding-gold"
                >
                  <option value="yes">{t('rsvp.form.attendance.yes')}</option>
                  <option value="no">{t('rsvp.form.attendance.no')}</option>
                </select>
              </div>

              {/* Number of Guests */}
              <div>
                <label htmlFor="guests" className="block font-semibold text-wedding-charcoal mb-2">
                  <FaUsers className="inline mr-2 text-wedding-gold" />
                  {t('rsvp.form.guests.label')}
                </label>
                <select
                  id="guests"
                  name="guests"
                  value={formData.guests}
                  onChange={handleInputChange}
                  className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-wedding-gold focus:border-transparent transition-all duration-300 ${
                    errors.guests ? 'border-red-400 bg-red-50' : 'border-wedding-beige hover:border-wedding-gold'
                  }`}
                  disabled={formData.attendance === 'no'}
                >
                  <option value="1">{t('rsvp.form.guests.options.justMe')}</option>
                  <option value="2">{t('rsvp.form.guests.options.two')}</option>
                  <option value="3">{t('rsvp.form.guests.options.three')}</option>
                  <option value="4">{t('rsvp.form.guests.options.four')}</option>
                  <option value="5">{t('rsvp.form.guests.options.fivePlus')}</option>
                </select>
                {errors.guests && (
                  <p className="mt-1 text-sm text-red-600">{errors.guests}</p>
                )}
              </div>
            </div>

            {/* Dietary Restrictions */}
            {formData.attendance === 'yes' && (
              <div>
                <label htmlFor="dietaryRestrictions" className="block font-semibold text-wedding-charcoal mb-2">
                  {t('rsvp.form.dietary.label')}
                </label>
                <input
                  type="text"
                  id="dietaryRestrictions"
                  name="dietaryRestrictions"
                  value={formData.dietaryRestrictions}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-wedding-beige rounded-lg focus:ring-2 focus:ring-wedding-gold focus:border-transparent transition-all duration-300 hover:border-wedding-gold"
                  placeholder={t('rsvp.form.dietary.placeholder')}
                />
              </div>
            )}

            {/* Song Requests */}
            {formData.attendance === 'yes' && (
              <div>
                <label htmlFor="songRequests" className="block font-semibold text-wedding-charcoal mb-2">
                  {t('rsvp.form.songs.label')}
                </label>
                <input
                  type="text"
                  id="songRequests"
                  name="songRequests"
                  value={formData.songRequests}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-wedding-beige rounded-lg focus:ring-2 focus:ring-wedding-gold focus:border-transparent transition-all duration-300 hover:border-wedding-gold"
                  placeholder={t('rsvp.form.songs.placeholder')}
                />
              </div>
            )}

            {/* Message Field */}
            <div>
              <label htmlFor="message" className="block font-semibold text-wedding-charcoal mb-2">
                {t('rsvp.form.message.label')}
              </label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleInputChange}
                rows="4"
                className="w-full px-4 py-3 border border-wedding-beige rounded-lg focus:ring-2 focus:ring-wedding-gold focus:border-transparent transition-all duration-300 hover:border-wedding-gold resize-none"
                placeholder={t('rsvp.form.message.placeholder')}
              ></textarea>
            </div>

            {/* Submit Button */}
            <div className="text-center pt-4">
              <button
                type="submit"
                disabled={isSubmitting}
                className={`inline-flex items-center justify-center px-8 py-4 font-semibold text-lg rounded-lg transition-all duration-300 transform ${
                  isSubmitting
                    ? 'bg-wedding-beige text-wedding-charcoal/60 cursor-not-allowed'
                    : 'bg-wedding-gold hover:bg-wedding-gold-dark text-white hover:scale-105 shadow-lg hover:shadow-xl'
                }`}
              >
                {isSubmitting ? (
                  <>
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-wedding-charcoal/60 mr-3"></div>
                    {t('rsvp.form.submitting')}
                  </>
                ) : (
                  <>
                    <FaHeart className="mr-2" />
                    {t('rsvp.form.submit')}
                  </>
                )}
              </button>
            </div>
          </form>

          {/* Success/Error Messages */}
          {submitStatus && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className={`mt-6 p-4 rounded-lg text-center ${
                submitStatus === 'success'
                  ? 'bg-green-100 text-green-800 border border-green-200'
                  : 'bg-red-100 text-red-800 border border-red-200'
              }`}
            >
              <div className="flex items-center justify-center mb-2">
                {submitStatus === 'success' ? (
                  <FaCheck className="text-2xl mr-2" />
                ) : (
                  <FaTimes className="text-2xl mr-2" />
                )}
                <h3 className="font-semibold text-lg">
                  {submitStatus === 'success' ? t('rsvp.form.success.title') : t('rsvp.form.error.title')}
                </h3>
              </div>
              <p>
                {submitStatus === 'success'
                  ? t('rsvp.form.success.message')
                  : t('rsvp.form.error.message')
                }</p>
            </motion.div>
          )}
        </motion.div>

        {/* RSVP Deadline */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="text-center mt-12 animate-on-scroll"
        >
          <div className="bg-wedding-gold-light rounded-lg p-6 max-w-2xl mx-auto">
            <h3 className="font-serif text-xl font-semibold text-wedding-charcoal mb-2">
              {t('rsvp.deadline.title')}
            </h3>
            <p className="font-sans text-wedding-charcoal/80 mb-2">
              {t('rsvp.deadline.message')}
            </p>
            <p className="font-sans text-sm text-wedding-charcoal/70">
              {t('rsvp.deadline.note')}
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default RSVPForm;
