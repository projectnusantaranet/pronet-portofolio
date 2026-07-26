import React, { useState } from 'react';
import { Wifi, ArrowRight, ShieldCheck, Zap, Activity, CheckCircle, Search, Sparkles, MapPin } from 'lucide-react';
import { COMPANY_INFO } from '../data/content';

interface HeroSectionProps {
  onOpenCalculator: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onOpenCalculator }) => {
  return (
    <section id="beranda" className="relative pt-28 pb-20 md:pt-36 md:pb-28 overflow-hidden bg-gradient-to-b from-blue-50/50 via-white to-[#F5F7FA] dark:from-slate-900 dark:via-slate-950 dark:to-slate-950 transition-colors">
      
      {/* Background Decorative Fiber Glow & Grid Effects */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#0F4CFF]/15 dark:bg-[#0F4CFF]/20 rounded-full blur-[120px] pointer-events-none animate-pulse-glow" />
      <div className="absolute top-10 right-10 w-72 h-72 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Text Column */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            
            {/* Top Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-100/80 dark:bg-blue-950/80 border border-blue-200 dark:border-blue-800 text-[#0F4CFF] dark:text-blue-300 text-xs font-semibold shadow-sm">
              <span className="w-2 h-2 rounded-full bg-[#00C853] animate-ping" />
              <Sparkles className="w-3.5 h-3.5" />
              <span>Provider ISP Fiber Optik Lokal Terpercaya</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-slate-900 dark:text-white tracking-tight leading-[1.15]">
              Internet Cepat, <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#0F4CFF] via-blue-600 to-indigo-600">Stabil & Terjangkau</span> untuk Rumah dan Bisnis
            </h1>

            {/* Subtitle */}
            <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 font-normal max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              {COMPANY_INFO.subtext}
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
              <a
                id="btn-hero-see-packages"
                href="#paket"
                className="w-full sm:w-auto px-7 py-4 rounded-2xl bg-[#00C853] hover:bg-emerald-600 text-white font-bold text-sm shadow-lg shadow-emerald-500/25 hover:shadow-emerald-500/40 transition-all flex items-center justify-center gap-2 group active:scale-95"
              >
                <span>Lihat Paket Internet</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>

              <a
                id="btn-hero-contact-us"
                href="#kontak"
                className="w-full sm:w-auto px-7 py-4 rounded-2xl bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 text-slate-900 dark:text-white font-bold text-sm border border-slate-200 dark:border-slate-700 shadow-sm transition-all flex items-center justify-center gap-2 active:scale-95"
              >
                <span>Hubungi Kami</span>
              </a>
            </div>

            {/* Key Value Props Bar */}
            <div className="pt-4 grid grid-cols-3 gap-2 sm:gap-4 border-t border-slate-200/80 dark:border-slate-800 max-w-lg mx-auto lg:mx-0 text-left">
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-[#00C853] shrink-0" />
                <span className="text-xs font-medium text-slate-700 dark:text-slate-300">100% Fiber Optik</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-[#00C853] shrink-0" />
                <span className="text-xs font-medium text-slate-700 dark:text-slate-300">Tanpa Kuota FUP</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-[#00C853] shrink-0" />
                <span className="text-xs font-medium text-slate-700 dark:text-slate-300">Super Low Ping</span>
              </div>
            </div>

          </div>

          {/* Right Visual Fiber Router Visualizer */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              
              {/* Outer Card Glass Frame */}
              <div className="relative rounded-[28px] p-6 sm:p-8 bg-gradient-to-br from-white/90 via-slate-50/90 to-blue-50/50 dark:from-slate-900/90 dark:via-slate-900/80 dark:to-slate-950/90 border border-white/80 dark:border-slate-800 shadow-2xl shadow-blue-500/10 backdrop-blur-xl">
                
                {/* Router Header Visual */}
                <div className="flex items-center justify-between pb-6 border-b border-slate-200/80 dark:border-slate-800">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-2xl bg-[#0F4CFF] text-white flex items-center justify-center shadow-md shadow-blue-500/30">
                      <Wifi className="w-7 h-7 animate-pulse" />
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-slate-900 dark:text-white">PRONET Optical Fiber</h3>
                      <p className="text-xs text-emerald-600 dark:text-emerald-400 font-semibold flex items-center gap-1">
                        <span className="w-2 h-2 rounded-full bg-[#00C853] inline-block animate-ping" />
                        Status: Network Online (100% Stable)
                      </p>
                    </div>
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-blue-100 dark:bg-blue-950 text-[#0F4CFF] text-[10px] font-black tracking-wider uppercase">
                    5G READY
                  </span>
                </div>

                {/* Animated Speed Meter Display */}
                <div className="py-8 text-center relative my-2">
                  <div className="inline-flex flex-col items-center justify-center p-6 rounded-full bg-gradient-to-tr from-[#0F4CFF]/10 via-blue-500/5 to-emerald-500/10 border border-blue-500/20 shadow-inner">
                    <Zap className="w-10 h-10 text-[#0F4CFF] mb-2 animate-bounce" />
                    <span className="text-4xl sm:text-5xl font-black tracking-tight text-slate-900 dark:text-white">
                      100<span className="text-lg font-bold text-[#0F4CFF]">Mbps</span>
                    </span>
                    <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 mt-1">
                      Pure Fiber Bandwidth
                    </span>
                  </div>
                </div>

                {/* Floating Real-time Telemetry Widgets */}
                <div className="grid grid-cols-2 gap-3 pt-2">
                  <div className="p-3.5 rounded-2xl bg-white dark:bg-slate-800/90 border border-slate-100 dark:border-slate-700/60 shadow-sm flex items-center gap-3">
                    <div className="w-9 h-9 rounded-xl bg-emerald-100 dark:bg-emerald-950/60 text-[#00C853] flex items-center justify-center font-bold text-xs">
                      <Activity className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-[10px] text-slate-500 dark:text-slate-400 font-medium">Latency Ping</p>
                      <p className="text-sm font-bold text-slate-900 dark:text-white">3 - 8 ms</p>
                    </div>
                  </div>

                  <div className="p-3.5 rounded-2xl bg-white dark:bg-slate-800/90 border border-slate-100 dark:border-slate-700/60 shadow-sm flex items-center gap-3">
                    <div className="w-9 h-9 rounded-xl bg-blue-100 dark:bg-blue-950/60 text-[#0F4CFF] flex items-center justify-center font-bold text-xs">
                      <ShieldCheck className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-[10px] text-slate-500 dark:text-slate-400 font-medium">Guaranteed Uptime</p>
                      <p className="text-sm font-bold text-slate-900 dark:text-white">99.9% NOC</p>
                    </div>
                  </div>
                </div>

                {/* Calculator Callout Pill */}
                <div className="mt-4 pt-4 border-t border-slate-200/60 dark:border-slate-800 flex items-center justify-between text-xs">
                  <span className="text-slate-600 dark:text-slate-300 font-medium">Bingung pilih paket sesuai HP & TV?</span>
                  <button
                    onClick={onOpenCalculator}
                    className="text-[#0F4CFF] font-bold hover:underline flex items-center gap-1"
                  >
                    <span>Cek Rekomendasi</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>

              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
