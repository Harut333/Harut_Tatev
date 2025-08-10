import React, { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import HeroBanner from './components/HeroBanner';
import SmallImages from './components/SmallImages';
import Timeline from './components/Timeline';
import Roadmap from './components/Roadmap';
import DressCode from './components/DressCode';
import Rules from './components/Rules';
import RSVPForm from './components/RSVPForm';
import LanguageSwitcher from './components/LanguageSwitcher';

// Import i18n configuration
import './i18n';

function App() {
  const { t } = useTranslation();

  useEffect(() => {
    // Smooth scroll behavior for anchor links
    const handleAnchorClick = (e) => {
      const target = e.target.closest('a[href^="#"]');
      if (target) {
        e.preventDefault();
        const targetId = target.getAttribute('href').substring(1);
        const targetElement = document.getElementById(targetId);
        if (targetElement) {
          targetElement.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
          });
        }
      }
    };

    document.addEventListener('click', handleAnchorClick);
    return () => document.removeEventListener('click', handleAnchorClick);
  }, []);

  return (
    <div className="App">
      {/* Navigation Bar */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm shadow-sm transition-all duration-300">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            {/* Logo/Names */}
            <a 
              href="#hero" 
              className="font-serif text-xl font-semibold text-wedding-charcoal hover:text-wedding-gold transition-colors duration-300"
            >
              {t('hero.coupleNames')}
            </a>

            {/* Navigation Links */}
            <div className="hidden md:flex items-center space-x-6">
              <a 
                href="#gallery" 
                className="font-sans text-sm font-medium text-wedding-charcoal hover:text-wedding-gold transition-colors duration-300"
              >
                {t('navigation.gallery')}
              </a>
              <a 
                href="#timeline" 
                className="font-sans text-sm font-medium text-wedding-charcoal hover:text-wedding-gold transition-colors duration-300"
              >
                {t('navigation.timeline')}
              </a>
              <a 
                href="#locations" 
                className="font-sans text-sm font-medium text-wedding-charcoal hover:text-wedding-gold transition-colors duration-300"
              >
                {t('navigation.locations')}
              </a>
              <a 
                href="#dress-code" 
                className="font-sans text-sm font-medium text-wedding-charcoal hover:text-wedding-gold transition-colors duration-300"
              >
                {t('navigation.dressCode')}
              </a>
              <a 
                href="#guidelines" 
                className="font-sans text-sm font-medium text-wedding-charcoal hover:text-wedding-gold transition-colors duration-300"
              >
                {t('navigation.guidelines')}
              </a>
              
              {/* Language Switcher */}
              <LanguageSwitcher />
              
              <a 
                href="#rsvp" 
                className="bg-wedding-gold hover:bg-wedding-gold-dark text-white font-semibold py-2 px-4 rounded-full transition-all duration-300 transform hover:scale-105"
              >
                {t('navigation.rsvp')}
              </a>
            </div>

            {/* Mobile Menu */}
            <div className="md:hidden flex items-center space-x-2">
              <LanguageSwitcher />
              <a 
                href="#rsvp"
                className="bg-wedding-gold hover:bg-wedding-gold-dark text-white font-semibold py-2 px-4 rounded-full transition-all duration-300 text-sm"
              >
                {t('navigation.rsvp')}
              </a>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main>
        {/* Hero Section */}
        <HeroBanner />
        
        {/* Small Images Gallery */}
        <SmallImages />
        
        {/* Wedding Timeline */}
        <Timeline />
        
        {/* Venue Locations */}
        <Roadmap />
        
        {/* Dress Code */}
        <DressCode />
        
        {/* Wedding Guidelines */}
        <Rules />
        
        {/* RSVP Form */}
        <RSVPForm />
      </main>

      {/* Footer */}
      <footer className="bg-wedding-charcoal text-white py-12">
        <div className="container mx-auto px-4 text-center">
          <div className="mb-8">
            <h3 className="font-serif text-2xl font-semibold mb-2">
              {t('hero.coupleNames')}
            </h3>
            <p className="font-sans text-white/80">
              {t('hero.weddingDate')} • {t('hero.location')}
            </p>
          </div>

          {/* Quick Navigation */}
          <div className="flex flex-wrap justify-center gap-6 mb-8">
            <a 
              href="#gallery" 
              className="font-sans text-sm text-white/80 hover:text-wedding-gold transition-colors duration-300"
            >
              {t('navigation.gallery')}
            </a>
            <a 
              href="#timeline" 
              className="font-sans text-sm text-white/80 hover:text-wedding-gold transition-colors duration-300"
            >
              {t('navigation.timeline')}
            </a>
            <a 
              href="#locations" 
              className="font-sans text-sm text-white/80 hover:text-wedding-gold transition-colors duration-300"
            >
              {t('navigation.locations')}
            </a>
            <a 
              href="#dress-code" 
              className="font-sans text-sm text-white/80 hover:text-wedding-gold transition-colors duration-300"
            >
              {t('navigation.dressCode')}
            </a>
            <a 
              href="#rsvp" 
              className="font-sans text-sm text-white/80 hover:text-wedding-gold transition-colors duration-300"
            >
              {t('navigation.rsvp')}
            </a>
          </div>

          {/* Decorative Element */}
          <div className="flex items-center justify-center space-x-4 mb-6">
            <div className="h-px bg-white/30 w-16"></div>
            <div className="w-2 h-2 bg-wedding-gold rounded-full"></div>
            <div className="h-px bg-white/30 w-16"></div>
          </div>

          {/* Copyright */}
          <div className="text-center">
            <p className="font-sans text-sm text-white/60 mb-4">
              {t('footer.madeWith')} ❤️ {t('footer.forOurWedding')}
            </p>
            <p className="font-sans text-xs text-white/40">
              © 2025 {t('hero.coupleNames')} Wedding. All rights reserved.
            </p>
          </div>
        </div>
      </footer>

      {/* Scroll to Top Button */}
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className="fixed bottom-8 right-8 w-12 h-12 bg-wedding-gold hover:bg-wedding-gold-dark text-white rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-110 z-40 flex items-center justify-center"
        aria-label={t('common.backToTop')}
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
        </svg>
      </button>
    </div>
  );
}

export default App;
