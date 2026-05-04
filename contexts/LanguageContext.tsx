'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';

export type Language = 'de' | 'tr';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: keyof typeof translations.de) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<Language>('de');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const saved = localStorage.getItem('language') as Language;
    if (saved && (saved === 'de' || saved === 'tr')) {
      setLanguageState(saved);
    }
  }, []);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem('language', lang);
  };

  const t = (key: keyof typeof translations.de) => {
    return translations[language][key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within LanguageProvider');
  }
  return context;
}

const translations = {
  de: {
    // Header
    home: 'Startseite',
    products: 'Produkte',
    about: 'Über Uns',
    headerContact: 'Kontakt',
    menu: 'Menü',
    
    // Popup
    popupTitle: 'Sprache wählen',
    popupSubtitle: 'Wählen Sie Ihre bevorzugte Sprache',
    popupCta: 'Jetzt Partner werden',
    
    // Hero
    heroTitle: 'Fliegengitter Fenster',
    heroSubtitle: 'Premium Insektenschutzsysteme aus der Türkei für die Schweiz und ganz Europa',
    heroCta: 'Angebot anfordern',
    
    // Products
    productsTitle: 'Unsere Produkte',
    productsSubtitle: 'Hochwertige Lösungen für jeden Bedarf',
    
    // Brand Value
    brandTitle: 'Warum Wir?',
    brandSubtitle: 'Exzellenz in jedem Detail',
    
    // Experience
    experienceTitle: 'Unsere Erfahrung',
    experienceSubtitle: 'Jahre der Expertise',
    
    // Process
    processTitle: 'So Arbeiten Wir',
    processSubtitle: 'Einfach und effizient',
    
    // Applications
    applicationsTitle: 'Anwendungsbeispiele',
    applicationsSubtitle: 'Vielseitige Einsatzmöglichkeiten',
    
    // Trust
    trustTitle: 'Warum Vertrauen?',
    trustSubtitle: 'Garantierte Qualität',
    
    // Target Market
    marketTitle: 'Unser Markt',
    marketSubtitle: 'Schweiz und Europa',
    
    // Quality
    qualityTitle: 'Produktqualität',
    qualitySubtitle: 'Nur das Beste',
    
    // FAQ
    faqTitle: 'Häufige Fragen',
    faqSubtitle: 'Alles was Sie wissen müssen',
    
    // CTA
    ctaTitle: 'Bereit für Premium Insektenschutz?',
    ctaSubtitle: 'Kontaktieren Sie uns jetzt',
    ctaButton: 'Kostenlose Beratung',
    
    // Footer
    contact: 'Kontakt',
    copyright: '© 2025 Fliegengitter Fenster. Alle Rechte vorbehalten.',
    manufactured: 'Hergestellt von',
    
    // Mobile Footer
    call: 'Anrufen',
    whatsapp: 'WhatsApp',
  },
  tr: {
    // Header
    home: 'Ana Sayfa',
    products: 'Ürünler',
    about: 'Hakkımızda',
    headerContact: 'İletişim',
    menu: 'Menü',
    
    // Popup
    popupTitle: 'Dil Seçin',
    popupSubtitle: 'Tercih ettiğiniz dili seçin',
    popupCta: 'Hemen Bayi Olun',
    
    // Hero
    heroTitle: 'Fliegengitter Fenster',
    heroSubtitle: 'Türkiye\'den İsviçre ve tüm Avrupa için premium böcek koruma sistemleri',
    heroCta: 'Teklif İste',
    
    // Products
    productsTitle: 'Ürünlerimiz',
    productsSubtitle: 'Her ihtiyaç için yüksek kaliteli çözümler',
    
    // Brand Value
    brandTitle: 'Neden Biz?',
    brandSubtitle: 'Her detayda mükemmellik',
    
    // Experience
    experienceTitle: 'Deneyimimiz',
    experienceSubtitle: 'Yılların uzmanlığı',
    
    // Process
    processTitle: 'Nasıl Çalışıyoruz',
    processSubtitle: 'Basit ve verimli',
    
    // Applications
    applicationsTitle: 'Uygulama Örnekleri',
    applicationsSubtitle: 'Çeşitli kullanım alanları',
    
    // Trust
    trustTitle: 'Neden Güvenin?',
    trustSubtitle: 'Garantili kalite',
    
    // Target Market
    marketTitle: 'Pazarımız',
    marketSubtitle: 'İsviçre ve Avrupa',
    
    // Quality
    qualityTitle: 'Ürün Kalitesi',
    qualitySubtitle: 'Sadece en iyi',
    
    // FAQ
    faqTitle: 'Sıkça Sorulan Sorular',
    faqSubtitle: 'Bilmeniz gereken her şey',
    
    // CTA
    ctaTitle: 'Premium Böcek Korumaya Hazır mısınız?',
    ctaSubtitle: 'Hemen iletişime geçin',
    ctaButton: 'Ücretsiz Danışma',
    
    // Footer
    contact: 'İletişim',
    copyright: '© 2025 Fliegengitter Fenster. Tüm hakları saklıdır.',
    manufactured: 'Üretici',
    
    // Mobile Footer
    call: 'Ara',
    whatsapp: 'WhatsApp',
  },
};
