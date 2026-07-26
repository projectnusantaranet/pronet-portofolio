import React, { useState } from 'react';
import { X, Calculator, Smartphone, Tv, Laptop, Gamepad2, ArrowRight, CheckCircle2, Sparkles } from 'lucide-react';
import { PRICING_PLANS } from '../data/content';

interface SpeedCalculatorModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectPlan: (planId: string) => void;
}

export const SpeedCalculatorModal: React.FC<SpeedCalculatorModalProps> = ({
  isOpen,
  onClose,
  onSelectPlan
}) => {
  const [phonesCount, setPhonesCount] = useState(3);
  const [tvsCount, setTvsCount] = useState(1);
  const [laptopsCount, setLaptopsCount] = useState(1);
  const [gamingPreference, setGamingPreference] = useState(false);

  if (!isOpen) return null;

  // Calculate total bandwidth recommendation
  // Base per phone = 2 Mbps
  // Base per Smart TV = 5 Mbps
  // Base per Laptop/PC = 4 Mbps
  // Gaming low ping add-on = 3 Mbps
  const estimatedSpeedRequired = (phonesCount * 2) + (tvsCount * 5) + (laptopsCount * 4) + (gamingPreference ? 5 : 0);

  let recommendedPlan = PRICING_PLANS[0]; // Paket Lite (10 Mbps)
  if (estimatedSpeedRequired > 18) {
    recommendedPlan = PRICING_PLANS[2]; // Paket PRO (20 Mbps)
  } else if (estimatedSpeedRequired > 10 || gamingPreference || tvsCount >= 2) {
    recommendedPlan = PRICING_PLANS[1]; // Paket Family (15 Mbps)
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm animate-fadeIn">
      <div className="w-full max-w-lg rounded-[28px] bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xl p-6 sm:p-8 relative max-h-[90vh] overflow-y-auto">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-500 hover:text-slate-900 dark:hover:text-white"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="flex items-center gap-3 mb-6">
          <div className="w-12 h-12 rounded-2xl bg-blue-50 dark:bg-blue-950 text-[#0F4CFF] flex items-center justify-center font-bold">
            <Calculator className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-xl font-black text-slate-900 dark:text-white">Kalkulator Speed Internet</h3>
            <p className="text-xs text-slate-500">Hitung perkiraan kebutuhan Mbps di tempat Anda</p>
          </div>
        </div>

        {/* Form Controls */}
        <div className="space-y-5 mb-8">
          
          {/* Phones */}
          <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/60 dark:border-slate-700/60 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Smartphone className="w-5 h-5 text-[#0F4CFF]" />
              <div>
                <p className="text-xs font-bold text-slate-900 dark:text-white">Smartphone / Tablet</p>
                <p className="text-[11px] text-slate-500">Medsos, WhatsApp, Youtube SD</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={() => setPhonesCount(Math.max(0, phonesCount - 1))}
                className="w-8 h-8 rounded-lg bg-white dark:bg-slate-700 border text-sm font-bold text-slate-700 dark:text-slate-200"
              >
                -
              </button>
              <span className="text-sm font-bold w-4 text-center">{phonesCount}</span>
              <button
                onClick={() => setPhonesCount(phonesCount + 1)}
                className="w-8 h-8 rounded-lg bg-white dark:bg-slate-700 border text-sm font-bold text-slate-700 dark:text-slate-200"
              >
                +
              </button>
            </div>
          </div>

          {/* Smart TVs */}
          <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/60 dark:border-slate-700/60 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Tv className="w-5 h-5 text-indigo-500" />
              <div>
                <p className="text-xs font-bold text-slate-900 dark:text-white">Smart TV / TV Box</p>
                <p className="text-[11px] text-slate-500">Streaming Netflix 4K, Vidio, Youtube HD</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={() => setTvsCount(Math.max(0, tvsCount - 1))}
                className="w-8 h-8 rounded-lg bg-white dark:bg-slate-700 border text-sm font-bold text-slate-700 dark:text-slate-200"
              >
                -
              </button>
              <span className="text-sm font-bold w-4 text-center">{tvsCount}</span>
              <button
                onClick={() => setTvsCount(tvsCount + 1)}
                className="w-8 h-8 rounded-lg bg-white dark:bg-slate-700 border text-sm font-bold text-slate-700 dark:text-slate-200"
              >
                +
              </button>
            </div>
          </div>

          {/* Laptops */}
          <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/60 dark:border-slate-700/60 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Laptop className="w-5 h-5 text-cyan-500" />
              <div>
                <p className="text-xs font-bold text-slate-900 dark:text-white">Laptop / Komputer Work</p>
                <p className="text-[11px] text-slate-500">Zoom Meeting, WFH, Kirim File Besar</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={() => setLaptopsCount(Math.max(0, laptopsCount - 1))}
                className="w-8 h-8 rounded-lg bg-white dark:bg-slate-700 border text-sm font-bold text-slate-700 dark:text-slate-200"
              >
                -
              </button>
              <span className="text-sm font-bold w-4 text-center">{laptopsCount}</span>
              <button
                onClick={() => setLaptopsCount(laptopsCount + 1)}
                className="w-8 h-8 rounded-lg bg-white dark:bg-slate-700 border text-sm font-bold text-slate-700 dark:text-slate-200"
              >
                +
              </button>
            </div>
          </div>

          {/* Gaming Toggle */}
          <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/60 dark:border-slate-700/60 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Gamepad2 className="w-5 h-5 text-emerald-500" />
              <div>
                <p className="text-xs font-bold text-slate-900 dark:text-white">Kebutuhan Online Gaming Low Ping</p>
                <p className="text-[11px] text-slate-500">Valorant, Mobile Legends, PUBG Mobile</p>
              </div>
            </div>
            <input
              type="checkbox"
              checked={gamingPreference}
              onChange={(e) => setGamingPreference(e.target.checked)}
              className="w-5 h-5 rounded text-[#0F4CFF] focus:ring-blue-500 cursor-pointer"
            />
          </div>

        </div>

        {/* Calculation Result Card */}
        <div className="p-5 rounded-2xl bg-gradient-to-br from-blue-900 to-slate-900 text-white shadow-xl space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-blue-200 flex items-center gap-1">
              <Sparkles className="w-4 h-4 text-amber-300" />
              Estimasi Total Perangkat: {phonesCount + tvsCount + laptopsCount} Dev
            </span>
            <span className="px-2.5 py-1 rounded-full bg-blue-500/30 text-blue-200 text-[10px] font-bold">
              Min. {estimatedSpeedRequired} Mbps
            </span>
          </div>

          <div className="border-t border-blue-800/80 pt-3">
            <p className="text-[11px] text-slate-300 uppercase font-bold tracking-wider">Rekomendasi Paket PRONET Terbaik:</p>
            <div className="flex items-center justify-between mt-1">
              <div>
                <h4 className="text-xl font-black text-amber-300">{recommendedPlan.name} ({recommendedPlan.speed})</h4>
                <p className="text-xs text-slate-200">Rp{recommendedPlan.price.toLocaleString('id-ID')}/bulan • Unlimited</p>
              </div>
              <button
                onClick={() => {
                  onSelectPlan(recommendedPlan.id);
                  onClose();
                  const contactSec = document.getElementById('kontak');
                  if (contactSec) contactSec.scrollIntoView({ behavior: 'smooth' });
                }}
                className="px-4 py-2.5 rounded-xl bg-[#00C853] hover:bg-emerald-500 text-white font-bold text-xs shadow-md flex items-center gap-1.5"
              >
                <span>Pilih Paket Ini</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
