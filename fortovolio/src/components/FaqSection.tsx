import React, { useState } from 'react';
import { FAQS } from '../data/content';
import { ChevronDown, HelpCircle, Search, Sparkles } from 'lucide-react';

export const FaqSection: React.FC = () => {
  const [openId, setOpenId] = useState<string | null>('1');
  const [selectedCategory, setSelectedCategory] = useState<string>('Semua');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const categories = ['Semua', 'Umum', 'Teknis', 'Pembayaran', 'Layanan'];

  const toggleAccordion = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  const filteredFaqs = FAQS.filter(faq => {
    const matchCategory = selectedCategory === 'Semua' || faq.category === selectedCategory;
    const matchQuery = !searchQuery ||
      faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchQuery.toLowerCase());
    return matchCategory && matchQuery;
  });

  return (
    <section id="faq" className="py-20 md:py-28 bg-white dark:bg-slate-900 transition-colors relative">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 dark:bg-blue-950/80 text-[#0F4CFF] dark:text-blue-300 text-xs font-bold uppercase tracking-wider">
            <HelpCircle className="w-3.5 h-3.5" />
            <span>Pertanyaan Populer</span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight">
            Paling Sering <span className="text-[#0F4CFF]">Ditanyakan (FAQ)</span>
          </h2>

          <p className="text-base text-slate-600 dark:text-slate-300">
            Temukan jawaban lengkap seputar kecepatan, biaya pemasangan, syarat berlangganan, dan dukungan teknis PRONET.
          </p>

          {/* Search Box */}
          <div className="pt-2 max-w-lg mx-auto">
            <div className="p-2 rounded-2xl bg-[#F5F7FA] dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex items-center gap-2">
              <Search className="w-5 h-5 text-slate-400 pl-1" />
              <input
                type="text"
                placeholder="Cari pertanyaan... (contoh: FUP, IP Public, Pembayaran)"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-transparent text-xs sm:text-sm text-slate-800 dark:text-white placeholder-slate-400 focus:outline-none"
              />
            </div>
          </div>

          {/* Category Filter Pills */}
          <div className="pt-2 flex flex-wrap items-center justify-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all ${
                  selectedCategory === cat
                    ? 'bg-[#0F4CFF] text-white'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Accordion List */}
        <div className="space-y-4">
          {filteredFaqs.length === 0 ? (
            <div className="p-8 text-center rounded-2xl bg-slate-50 dark:bg-slate-800 text-slate-500 text-sm">
              Tidak ditemukan pertanyaan yang cocok dengan "{searchQuery}".
            </div>
          ) : (
            filteredFaqs.map((faq) => {
              const isOpen = openId === faq.id;
              return (
                <div
                  key={faq.id}
                  id={`faq-item-${faq.id}`}
                  className="rounded-[20px] bg-[#F5F7FA] dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/60 overflow-hidden transition-all"
                >
                  <button
                    onClick={() => toggleAccordion(faq.id)}
                    className="w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4 font-bold text-slate-900 dark:text-white hover:text-[#0F4CFF] dark:hover:text-blue-400 transition-colors focus:outline-none"
                  >
                    <span className="text-sm sm:text-base flex items-center gap-3">
                      <span className="w-2 h-2 rounded-full bg-[#0F4CFF] shrink-0" />
                      {faq.question}
                    </span>
                    <div className={`w-8 h-8 rounded-full bg-white dark:bg-slate-700 flex items-center justify-center text-slate-600 dark:text-slate-200 shrink-0 transition-transform duration-300 ${isOpen ? 'rotate-180 bg-[#0F4CFF] text-white' : ''}`}>
                      <ChevronDown className="w-4 h-4" />
                    </div>
                  </button>

                  {isOpen && (
                    <div className="px-6 pb-6 pt-0 text-xs sm:text-sm text-slate-600 dark:text-slate-300 border-t border-slate-200/50 dark:border-slate-700/50 leading-relaxed mt-2 animate-fadeIn">
                      <p className="pt-4">{faq.answer}</p>
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>

      </div>
    </section>
  );
};
