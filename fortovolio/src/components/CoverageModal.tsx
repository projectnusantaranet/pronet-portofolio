import React, { useState } from 'react';
import { X, MapPin, Send, CheckCircle2, Compass } from 'lucide-react';
import { COMPANY_INFO } from '../data/content';

interface CoverageModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CoverageModal: React.FC<CoverageModalProps> = ({ isOpen, onClose }) => {
  const [areaName, setAreaName] = useState('');
  const [contactName, setContactName] = useState('');
  const [phone, setPhone] = useState('');
  const [sent, setSent] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!areaName || !phone) return;

    setSent(true);

    const msg = `Halo Tim Network PRONET, saya ingin memohon survey & perluasan jaringan Fiber Optic di lokasi kami:\n\n` +
      `*Nama*: ${contactName || 'Calon Pelanggan'}\n` +
      `*No HP/WA*: ${phone}\n` +
      `*Lokasi/Desa/RT/RW*: ${areaName}\n\n` +
      `Mohon dicatat untuk perencanaan jaringan berikutnya. Terima kasih!`;

    const waUrl = `https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(msg)}`;
    setTimeout(() => {
      window.open(waUrl, '_blank');
    }, 1000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm animate-fadeIn">
      <div className="w-full max-w-md rounded-[28px] bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xl p-6 sm:p-8 relative">
        
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-500 hover:text-slate-900 dark:hover:text-white"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-3 mb-6">
          <div className="w-12 h-12 rounded-2xl bg-blue-50 dark:bg-blue-950 text-[#0F4CFF] flex items-center justify-center font-bold">
            <Compass className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-xl font-black text-slate-900 dark:text-white">Request Perluasan Fiber</h3>
            <p className="text-xs text-slate-500">Kirim nama kampung / RT/RW Anda untuk jadwal survey</p>
          </div>
        </div>

        {sent ? (
          <div className="text-center py-8 space-y-3">
            <CheckCircle2 className="w-12 h-12 text-[#00C853] mx-auto" />
            <h4 className="text-lg font-bold text-slate-900 dark:text-white">Request Berhasil Dikirim!</h4>
            <p className="text-xs text-slate-600 dark:text-slate-300">
              Tim perencanaan jaringan PRONET akan mencatat data koordinat lokasi Anda.
            </p>
            <button
              onClick={onClose}
              className="mt-4 px-6 py-2.5 rounded-xl bg-[#0F4CFF] text-white text-xs font-bold"
            >
              Tutup
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                Nama Lengkap
              </label>
              <input
                type="text"
                required
                placeholder="Contoh: Rian Hidayat"
                value={contactName}
                onChange={(e) => setContactName(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl bg-[#F5F7FA] dark:bg-slate-800 border text-xs text-slate-900 dark:text-white focus:outline-none focus:border-[#0F4CFF]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                Nomor WhatsApp <span className="text-red-500">*</span>
              </label>
              <input
                type="tel"
                required
                placeholder="Contoh: 081234567890"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl bg-[#F5F7FA] dark:bg-slate-800 border text-xs text-slate-900 dark:text-white focus:outline-none focus:border-[#0F4CFF]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                Nama Desa / Kelurahan / RT RW <span className="text-red-500">*</span>
              </label>
              <textarea
                required
                rows={3}
                placeholder="Sebutkan patokan kampung, RT/RW, dan perkiraan jumlah tetangga yang juga berminat"
                value={areaName}
                onChange={(e) => setAreaName(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl bg-[#F5F7FA] dark:bg-slate-800 border text-xs text-slate-900 dark:text-white focus:outline-none focus:border-[#0F4CFF]"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3.5 rounded-xl bg-[#00C853] hover:bg-emerald-600 text-white font-bold text-xs shadow-md flex items-center justify-center gap-2"
            >
              <Send className="w-4 h-4" />
              <span>Kirim Permohonan Survey</span>
            </button>
          </form>
        )}

      </div>
    </div>
  );
};
