import React, { useState, useEffect } from 'react';
import { ArrowUp } from 'lucide-react';

export const BackToTop: React.FC = () => {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShow(window.scrollY > 400);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (!show) return null;

  return (
    <button
      id="btn-back-to-top"
      onClick={scrollToTop}
      className="fixed bottom-24 right-6 z-40 p-3 rounded-2xl bg-white dark:bg-slate-800 text-[#0F4CFF] border border-slate-200 dark:border-slate-700 shadow-xl hover:bg-[#0F4CFF] hover:text-white transition-all hover:scale-110 active:scale-95 animate-fadeIn"
      title="Kembali Ke Atas"
    >
      <ArrowUp className="w-5 h-5" />
    </button>
  );
};
