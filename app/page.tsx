'use client';

import Header from '@/components/Header';
import Footer from '@/components/Footer';
import MobileFooter from '@/components/MobileFooter';
import DesktopWhatsApp from '@/components/DesktopWhatsApp';
import Popup from '@/components/Popup';
import Hero from '@/components/Hero';
import Products from '@/components/Products';
import BrandValue from '@/components/BrandValue';
import Experience from '@/components/Experience';
import Process from '@/components/Process';
import Applications from '@/components/Applications';
import Trust from '@/components/Trust';
import Market from '@/components/Market';
import Quality from '@/components/Quality';
import FAQ from '@/components/FAQ';
import CTA from '@/components/CTA';
import { LanguageProvider } from '@/contexts/LanguageContext';

function HomeContent() {
  return (
    <main className="flex-1">
      <Popup />
      <Header />
      
      <div className="pt-16">
        <Hero />
        <Products />
        <BrandValue />
        <Experience />
        <Process />
        <Applications />
        <Trust />
        <Market />
        <Quality />
        <FAQ />
        <CTA />
      </div>

      <Footer />
      <MobileFooter />
      <DesktopWhatsApp />
    </main>
  );
}

export default function Home() {
  return (
    <LanguageProvider>
      <HomeContent />
    </LanguageProvider>
  );
}
