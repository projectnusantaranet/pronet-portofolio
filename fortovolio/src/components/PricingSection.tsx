import React, { useState } from 'react';
import { PRICING_PLANS } from '../data/content';
import { PricingPlan } from '../types';
import { Check, Zap, Sparkles, Calculator, ArrowRight, ShieldCheck, Flame } from 'lucide-react';

interface PricingSectionProps {
  onSelectPackage: (planId: string) => void;
  onOpenCalculator: () => void;
}

export const PricingSection: React.FC<PricingSectionProps> = ({ onSelectPackage, onOpenCalculator }) => {

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      maximumFractionDigits: 0
    }).format(price);
  };

  return (
    <section id="paket" className="py-20 md:py-28 bg-white dark:bg-slate-900 transition-colors relative">
      
      {/* Background Accent Gradient Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] bg-blue-500/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 dark:bg-blue-950/80 text-[#0F4CFF] dark:text-blue-300 text-xs font-bold uppercase tracking-wider">
            <Zap className="w-3.5 h-3.5" />
            <span>Pilihan Paket Internet</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-slate-900 dark:text-white tracking-tight">
            Paket Internet Fiber Optic <span className="text-[#0F4CFF]">Tanpa Batas</span>
          </h2>

          <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300">
            Pilih paket yang sesuai dengan kebutuhan rumah, usaha UMKM, atau kantor Anda. Semua 100% Unlimited tanpa FUP.
          </p>
        </div>

        {/* Pricing Cards Grid (Cards with rounded-[20px] as specified) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch max-w-6xl mx-auto">
          {PRICING_PLANS.map((plan) => {
            return (
              <div
                key={plan.id}
                id={`plan-card-${plan.id}`}
                className={`relative rounded-[20px] p-8 flex flex-col justify-between transition-all duration-300 ${
                  plan.popular
                    ? 'bg-gradient-to-b from-blue-900/90 via-slate-900 to-slate-950 text-white shadow-2xl shadow-blue-500/20 scale-105 border-2 border-[#0F4CFF] z-20'
                    : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white shadow-lg hover:shadow-xl hover:-translate-y-1 z-10'
                }`}
              >
                {/* Popular Badge */}
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1.5 rounded-full bg-gradient-to-r from-amber-500 to-emerald-500 text-slate-950 text-xs font-black uppercase tracking-wider shadow-lg flex items-center gap-1.5">
                    <Flame className="w-4 h-4 fill-slate-950" />
                    <span>Paling Populer</span>
                  </div>
                )}

                <div>
                  {/* Plan Name & Tagline */}
                  <div className="flex items-center justify-between mb-2">
                    <h3 className={`text-2xl font-black ${plan.popular ? 'text-white' : 'text-slate-900 dark:text-white'}`}>
                      {plan.name}
                    </h3>
                    <span className={`px-2.5 py-1 rounded-full text-[11px] font-bold ${
                      plan.popular
                        ? 'bg-blue-500/20 text-blue-300 border border-blue-400/30'
                        : 'bg-blue-50 dark:bg-blue-950 text-[#0F4CFF] dark:text-blue-400'
                    }`}>
                      {plan.tagline}
                    </span>
                  </div>

                  <p className={`text-xs mb-6 ${plan.popular ? 'text-slate-300' : 'text-slate-500 dark:text-slate-400'}`}>
                    {plan.suitableFor}
                  </p>

                  {/* Speed Banner */}
                  <div className={`p-4 rounded-2xl mb-6 text-center ${
                    plan.popular
                      ? 'bg-blue-600/30 border border-blue-500/40 text-blue-200'
                      : 'bg-[#F5F7FA] dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700'
                  }`}>
                    <span className="text-3xl font-black tracking-tight">{plan.speed}</span>
                    <span className="text-xs font-semibold block text-emerald-500 mt-0.5">Symmetric Fiber Bandwidth</span>
                  </div>

                  {/* Pricing Display */}
                  <div className="mb-6">
                    <div className="flex items-baseline gap-1">
                      <span className="text-3xl sm:text-4xl font-black tracking-tight">
                        {formatPrice(plan.price)}
                      </span>
                      <span className={`text-xs font-semibold ${plan.popular ? 'text-slate-300' : 'text-slate-500'}`}>
                        /{plan.period}
                      </span>
                    </div>
                  </div>

                  {/* Feature Checkmarks */}
                  <ul className="space-y-3 mb-8 text-xs sm:text-sm">
                    {plan.features.map((feat, idx) => (
                      <li key={idx} className="flex items-start gap-2.5">
                        <div className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 mt-0.5 ${
                          plan.popular ? 'bg-[#00C853] text-white' : 'bg-emerald-100 dark:bg-emerald-950 text-[#00C853]'
                        }`}>
                          <Check className="w-3.5 h-3.5 stroke-[3]" />
                        </div>
                        <span className={plan.popular ? 'text-slate-200' : 'text-slate-700 dark:text-slate-300'}>
                          {feat}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Choose Package Action Button */}
                <a
                  id={`btn-select-plan-${plan.id}`}
                  href="#kontak"
                  onClick={() => onSelectPackage(plan.id)}
                  className={`w-full py-3.5 rounded-xl font-bold text-sm text-center shadow-md transition-all flex items-center justify-center gap-2 active:scale-95 ${
                    plan.popular
                      ? 'bg-[#00C853] hover:bg-emerald-500 text-white shadow-emerald-500/30'
                      : 'bg-[#0F4CFF] hover:bg-blue-700 text-white shadow-blue-500/20'
                  }`}
                >
                  <span>Pilih Paket</span>
                  <ArrowRight className="w-4 h-4" />
                </a>

              </div>
            );
          })}
        </div>

        {/* Speed Calculator Banner Prompt */}
        <div className="mt-16 max-w-4xl mx-auto p-6 rounded-[24px] bg-gradient-to-r from-blue-900 to-slate-900 text-white shadow-xl flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-white/10 text-amber-300 flex items-center justify-center shrink-0">
              <Calculator className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-base font-bold">Ragu berapa Mbps yang dibutuhkan?</h4>
              <p className="text-xs text-slate-300">
                Gunakan simulator interaktif kami untuk menghitung kebutuhan HP, Smart TV, dan Laptop rumah Anda.
              </p>
            </div>
          </div>
          <button
            id="btn-open-calc-banner"
            onClick={onOpenCalculator}
            className="px-5 py-3 rounded-xl bg-white text-[#0F4CFF] hover:bg-blue-50 font-bold text-xs whitespace-nowrap shadow-md transition-colors flex items-center gap-2"
          >
            <span>Hitung Kebutuhan Speed</span>
            <Sparkles className="w-4 h-4" />
          </button>
        </div>

      </div>
    </section>
  );
};
