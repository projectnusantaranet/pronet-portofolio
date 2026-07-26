import React, { useState } from 'react';
import { COMPANY_INFO } from '../data/content';
import { X, Send } from 'lucide-react';

export const WhatsAppFloating: React.FC = () => {
  const [openPopup, setOpenPopup] = useState(false);
  const [customMsg, setCustomMsg] = useState('');

  const handleSendWA = (msg: string) => {
    const text = encodeURIComponent(msg || 'Halo Admin PRONET, saya ingin bertanya mengenai pasang baru internet fiber.');
    window.open(`https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${text}`, '_blank');
    setOpenPopup(false);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end pointer-events-none">
      
      {/* Quick Popup Window */}
      {openPopup && (
        <div className="mb-3 w-80 p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xl pointer-events-auto animate-fadeIn">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-[#00C853] text-white flex items-center justify-center font-bold text-xs">
                <i className="fa-brands fa-whatsapp text-lg" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-slate-900 dark:text-white">Admin Sales PRONET</h4>
                <p className="text-[10px] text-emerald-500 font-medium">Online • Respon Cepat</p>
              </div>
            </div>
            <button
              onClick={() => setOpenPopup(false)}
              className="p-1 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="py-3 text-xs text-slate-600 dark:text-slate-300 space-y-2">
            <div className="p-2.5 rounded-xl bg-emerald-50 dark:bg-slate-800 text-slate-800 dark:text-slate-200 text-xs">
              Halo! 👋 Ada yang bisa kami bantu seputar pasang baru atau cek jaringan internet PRONET?
            </div>
          </div>

          <div className="space-y-2">
            <button
              onClick={() => handleSendWA('Halo, saya mau tanya promo pasang gratis PRONET.')}
              className="w-full text-left p-2 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-emerald-50 dark:hover:bg-slate-700 text-[11px] font-medium text-slate-700 dark:text-slate-300 transition-colors"
            >
              💬 Tanya Promo Pasang Gratis
            </button>
            <button
              onClick={() => handleSendWA('Halo, saya ingin cek ketersediaan fiber di RT/RW saya.')}
              className="w-full text-left p-2 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-emerald-50 dark:hover:bg-slate-700 text-[11px] font-medium text-slate-700 dark:text-slate-300 transition-colors"
            >
              📍 Cek Lokasi Fiber Optik
            </button>
          </div>

          <div className="mt-3 flex items-center gap-1.5 pt-2 border-t border-slate-100 dark:border-slate-800">
            <input
              type="text"
              placeholder="Tulis pesan..."
              value={customMsg}
              onChange={(e) => setCustomMsg(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSendWA(customMsg)}
              className="w-full px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-xs text-slate-800 dark:text-white placeholder-slate-400 focus:outline-none"
            />
            <button
              onClick={() => handleSendWA(customMsg)}
              className="p-2 rounded-lg bg-[#00C853] text-white hover:bg-emerald-600"
            >
              <Send className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}

      {/* Main Floating Trigger Button */}
      <button
        id="btn-floating-whatsapp"
        onClick={() => setOpenPopup(!openPopup)}
        className="pointer-events-auto p-4 rounded-full bg-[#00C853] hover:bg-emerald-600 text-white shadow-xl shadow-emerald-500/40 hover:scale-110 active:scale-95 transition-all flex items-center justify-center group"
        title="Chat WhatsApp PRONET"
      >
        <i className="fa-brands fa-whatsapp text-2xl" />
        <span className="max-w-0 overflow-hidden whitespace-nowrap group-hover:max-w-xs group-hover:ml-2 transition-all duration-300 text-xs font-bold">
          Chat WhatsApp
        </span>
      </button>

    </div>
  );
};
