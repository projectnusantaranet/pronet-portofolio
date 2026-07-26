import React, { useState, useEffect } from 'react';
import { Wifi, Sun, Moon, Menu, X, PhoneCall, Calculator, Search, ShieldAlert } from 'lucide-react';
import { COMPANY_INFO } from '../data/content';
import { PronetLogo } from './PronetLogo';

interface NavbarProps {
  darkMode: boolean;
  setDarkMode: (val: boolean) => void;
  onOpenCalculator: () => void;
  onOpenCoverageModal: () => void;
  onSelectPackageForForm: (planId: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  darkMode,
  setDarkMode,
  onOpenCalculator,
  onOpenCoverageModal,
  onSelectPackageForForm
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('beranda');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);

      const sections = ['beranda', 'tentang', 'kenapa-kami', 'paket', 'proses', 'testimoni', 'faq', 'kontak'];
      const scrollPosition = window.scrollY + 120;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Beranda', href: '#beranda', id: 'beranda' },
    { name: 'Tentang', href: '#tentang', id: 'tentang' },
    { name: 'Keunggulan', href: '#kenapa-kami', id: 'kenapa-kami' },
    { name: 'Paket', href: '#paket', id: 'paket' },
    { name: 'Proses', href: '#proses', id: 'proses' },
    { name: 'Testimoni', href: '#testimoni', id: 'testimoni' },
    { name: 'FAQ', href: '#faq', id: 'faq' },
    { name: 'Kontak', href: '#kontak', id: 'kontak' },
  ];

  return (
    <header
      id="main-navbar"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/90 dark:bg-slate-900/90 backdrop-blur-md shadow-md py-3 border-b border-slate-200/50 dark:border-slate-800/50'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Logo */}
          <a href="#beranda" id="nav-brand-link" className="flex items-center group hover:opacity-95 transition-opacity">
            <PronetLogo size="md" />
          </a>

          {/* Desktop Nav Links */}
          <nav id="desktop-nav" className="hidden lg:flex items-center gap-1 xl:gap-2 bg-slate-100/80 dark:bg-slate-800/60 p-1.5 rounded-full border border-slate-200/60 dark:border-slate-700/50 backdrop-blur-sm">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  id={`nav-link-${link.id}`}
                  href={link.href}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-full transition-all ${
                    isActive
                      ? 'bg-[#0F4CFF] text-white shadow-sm'
                      : 'text-slate-600 dark:text-slate-300 hover:text-[#0F4CFF] dark:hover:text-blue-400'
                  }`}
                >
                  {link.name}
                </a>
              );
            })}
          </nav>

          {/* Right Action Controls */}
          <div className="hidden lg:flex items-center gap-2.5">
            {/* Speed Calculator Launcher */}
            <button
              id="btn-nav-calculator"
              onClick={onOpenCalculator}
              title="Kalkulator Rekomendasi Paket"
              className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-blue-50 dark:hover:bg-blue-950/50 hover:text-[#0F4CFF] transition-all text-xs font-medium flex items-center gap-1.5 border border-slate-200 dark:border-slate-700"
            >
              <Calculator className="w-4 h-4 text-[#0F4CFF]" />
              <span>Hitung Speed</span>
            </button>

            {/* Dark Mode Toggle */}
            <button
              id="btn-nav-theme-toggle"
              onClick={() => setDarkMode(!darkMode)}
              title={darkMode ? 'Mode Terang' : 'Mode Gelap'}
              className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:text-[#0F4CFF] transition-colors border border-slate-200 dark:border-slate-700"
            >
              {darkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-slate-700" />}
            </button>

            {/* CTA Button */}
            <a
              id="btn-nav-register-cta"
              href="#kontak"
              onClick={() => onSelectPackageForForm('family')}
              className="px-4 py-2.5 rounded-xl bg-[#00C853] hover:bg-emerald-600 text-white text-xs font-bold shadow-md shadow-emerald-500/20 hover:shadow-lg transition-all flex items-center gap-1.5 active:scale-95"
            >
              <PhoneCall className="w-3.5 h-3.5" />
              <span>Daftar Sekarang</span>
            </a>
          </div>

          {/* Mobile Right Controls */}
          <div className="flex items-center gap-2 lg:hidden">
            <button
              id="btn-mobile-theme-toggle"
              onClick={() => setDarkMode(!darkMode)}
              className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200"
            >
              {darkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-slate-700" />}
            </button>

            <button
              id="btn-mobile-menu-toggle"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-100 focus:outline-none"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div id="mobile-menu-drawer" className="lg:hidden bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 px-4 pt-3 pb-6 space-y-3 shadow-xl">
          <div className="grid grid-cols-2 gap-2 pb-2 border-b border-slate-100 dark:border-slate-800">
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2 rounded-lg text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-blue-50 dark:hover:bg-slate-800 hover:text-[#0F4CFF]"
              >
                {link.name}
              </a>
            ))}
          </div>

          <div className="flex flex-col gap-2 pt-2">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenCalculator();
              }}
              className="w-full py-2.5 px-4 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 text-xs font-semibold flex items-center justify-center gap-2"
            >
              <Calculator className="w-4 h-4 text-[#0F4CFF]" />
              <span>Kalkulator Kebutuhan Speed</span>
            </button>

            <a
              href="#kontak"
              onClick={() => {
                setMobileMenuOpen(false);
                onSelectPackageForForm('family');
              }}
              className="w-full py-3 rounded-xl bg-[#00C853] hover:bg-emerald-600 text-white text-center text-sm font-bold shadow-md shadow-emerald-500/20 flex items-center justify-center gap-2"
            >
              <PhoneCall className="w-4 h-4" />
              <span>Daftar Sekarang</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
