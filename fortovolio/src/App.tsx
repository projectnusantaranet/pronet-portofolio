import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { WhyUsSection } from './components/WhyUsSection';
import { PricingSection } from './components/PricingSection';
import { ProcessSection } from './components/ProcessSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { StatsSection } from './components/StatsSection';
import { FaqSection } from './components/FaqSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { WhatsAppFloating } from './components/WhatsAppFloating';
import { LiveChatWidget } from './components/LiveChatWidget';
import { SpeedCalculatorModal } from './components/SpeedCalculatorModal';
import { BackToTop } from './components/BackToTop';

export default function App() {
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('pronet_theme') === 'dark' ||
        (!('pronet_theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches);
    }
    return false;
  });

  const [isCalculatorOpen, setIsCalculatorOpen] = useState(false);
  const [selectedPlanForForm, setSelectedPlanForForm] = useState<string>('family');

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
      localStorage.setItem('pronet_theme', 'dark');
    } else {
      root.classList.remove('dark');
      localStorage.setItem('pronet_theme', 'light');
    }
  }, [darkMode]);

  const handleSelectPackageForForm = (planId: string) => {
    setSelectedPlanForForm(planId);
    const contactSection = document.getElementById('kontak');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#F5F7FA] dark:bg-slate-950 text-slate-800 dark:text-slate-100 selection:bg-[#0F4CFF] selection:text-white transition-colors duration-300 font-['Poppins',sans-serif]">
      
      {/* Sticky Header Navbar */}
      <Navbar
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        onOpenCalculator={() => setIsCalculatorOpen(true)}
        onOpenCoverageModal={() => {}}
        onSelectPackageForForm={handleSelectPackageForForm}
      />

      {/* Main Content Sections */}
      <main>
        <HeroSection
          onOpenCalculator={() => setIsCalculatorOpen(true)}
        />

        <AboutSection />

        <WhyUsSection />

        <PricingSection
          onSelectPackage={handleSelectPackageForForm}
          onOpenCalculator={() => setIsCalculatorOpen(true)}
        />

        <ProcessSection />

        <TestimonialsSection />

        <StatsSection />

        <FaqSection />

        <ContactSection selectedPackageFromNav={selectedPlanForForm} />
      </main>

      {/* Footer */}
      <Footer />

      {/* Floating Helpers & Widgets */}
      <WhatsAppFloating />
      <LiveChatWidget />
      <BackToTop />

      {/* Modals */}
      <SpeedCalculatorModal
        isOpen={isCalculatorOpen}
        onClose={() => setIsCalculatorOpen(false)}
        onSelectPlan={handleSelectPackageForForm}
      />

    </div>
  );
}
