'use client';

import { useState } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';

export default function Header() {
  const { language, setLanguage } = useLanguage();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 bg-white/95 backdrop-blur-sm shadow-sm z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
              </svg>
            </div>
            <span className="font-bold text-xl text-secondary">{language === 'de' ? 'Fliegengitter' : 'Sineklik'}</span>
          </div>

          <nav className="hidden md:flex items-center gap-8">
            <a href="#" className="text-secondary hover:text-primary transition-colors">
              {language === 'de' ? 'Startseite' : 'Ana Sayfa'}
            </a>
            <a href="#products" className="text-secondary hover:text-primary transition-colors">
              {language === 'de' ? 'Produkte' : 'Ürünler'}
            </a>
            <a href="#about" className="text-secondary hover:text-primary transition-colors">
              {language === 'de' ? 'Über Uns' : 'Hakkımızda'}
            </a>
            <a href="#contact" className="text-secondary hover:text-primary transition-colors">
              {language === 'de' ? 'Kontakt' : 'İletişim'}
            </a>
          </nav>

          <div className="flex items-center gap-4">
            <div className="hidden sm:flex items-center gap-2">
              <button
                onClick={() => setLanguage('de')}
                className={`px-3 py-1.5 rounded-lg transition-all ${
                  language === 'de' 
                    ? 'bg-primary/20 text-primary font-semibold' 
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                🇨🇭
              </button>
              <button
                onClick={() => setLanguage('tr')}
                className={`px-3 py-1.5 rounded-lg transition-all ${
                  language === 'tr' 
                    ? 'bg-primary/20 text-primary font-semibold' 
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                🇹🇷
              </button>
            </div>

            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
              aria-label="Menü"
            >
              <svg className="w-6 h-6 text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {isMobileMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {isMobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-200">
            <nav className="flex flex-col gap-4">
              <a href="#" className="text-secondary hover:text-primary transition-colors py-2">
                {language === 'de' ? 'Startseite' : 'Ana Sayfa'}
              </a>
              <a href="#products" className="text-secondary hover:text-primary transition-colors py-2">
                {language === 'de' ? 'Produkte' : 'Ürünler'}
              </a>
              <a href="#about" className="text-secondary hover:text-primary transition-colors py-2">
                {language === 'de' ? 'Über Uns' : 'Hakkımızda'}
              </a>
              <a href="#contact" className="text-secondary hover:text-primary transition-colors py-2">
                {language === 'de' ? 'Kontakt' : 'İletişim'}
              </a>
              <div className="flex items-center gap-2 pt-4 border-t border-gray-200">
                <button
                  onClick={() => setLanguage('de')}
                  className={`flex-1 px-3 py-2 rounded-lg transition-all ${
                    language === 'de' 
                      ? 'bg-primary/20 text-primary font-semibold' 
                      : 'bg-gray-100 text-gray-600'
                  }`}
                >
                  🇨🇭 Deutsch
                </button>
                <button
                  onClick={() => setLanguage('tr')}
                  className={`flex-1 px-3 py-2 rounded-lg transition-all ${
                    language === 'tr' 
                      ? 'bg-primary/20 text-primary font-semibold' 
                      : 'bg-gray-100 text-gray-600'
                  }`}
                >
                  🇹🇷 Türkçe
                </button>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
