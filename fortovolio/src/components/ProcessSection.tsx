import React from 'react';
import { PROCESS_STEPS } from '../data/content';
import { MessageSquareText, MapPin, Hammer, CheckCircle2, Wifi, ArrowRight } from 'lucide-react';

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  MessageSquareText,
  MapPin,
  Hammer,
  CheckCircle2,
  Wifi
};

export const ProcessSection: React.FC = () => {
  return (
    <section id="proses" className="py-20 md:py-28 bg-white dark:bg-slate-900 transition-colors relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 dark:bg-blue-950/80 text-[#0F4CFF] dark:text-blue-300 text-xs font-bold uppercase tracking-wider">
            <span>Langkah Mudah</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-slate-900 dark:text-white tracking-tight">
            Proses Berlangganan <span className="text-[#0F4CFF]">PRONET</span>
          </h2>

          <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300">
            Hanya butuh 5 langkah cepat dari pendaftaran hingga internet berkecepatan tinggi aktif di tempat Anda.
          </p>
        </div>

        {/* Timeline Grid (Horizontal on Large Screen, Vertical on Small Screen) */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-6 relative">
          
          {PROCESS_STEPS.map((stepItem, index) => {
            const IconComp = iconMap[stepItem.icon] || Wifi;
            const isLast = index === PROCESS_STEPS.length - 1;

            return (
              <div
                key={stepItem.step}
                className="relative flex flex-col items-center text-center p-6 rounded-[20px] bg-[#F5F7FA] dark:bg-slate-800/80 border border-slate-200/60 dark:border-slate-700/60 hover:shadow-lg transition-all group"
              >
                {/* Connecting Line for Desktop */}
                {!isLast && (
                  <div className="hidden md:block absolute top-12 left-1/2 w-full h-0.5 bg-slate-200 dark:bg-slate-700 -z-0 pointer-events-none" />
                )}

                {/* Step Badge & Icon */}
                <div className="relative z-10 w-16 h-16 rounded-2xl bg-white dark:bg-slate-900 border-2 border-[#0F4CFF] text-[#0F4CFF] dark:text-blue-400 flex items-center justify-center font-black text-xl shadow-md group-hover:scale-110 group-hover:bg-[#0F4CFF] group-hover:text-white transition-all mb-4">
                  <IconComp className="w-8 h-8" />
                  <span className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-[#00C853] text-white text-xs font-bold flex items-center justify-center shadow-sm">
                    {stepItem.step}
                  </span>
                </div>

                <h3 className="text-base font-bold text-slate-900 dark:text-white mb-2 group-hover:text-[#0F4CFF] transition-colors">
                  {stepItem.title}
                </h3>

                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                  {stepItem.desc}
                </p>

              </div>
            );
          })}

        </div>

        {/* Bottom Callout */}
        <div className="mt-12 text-center">
          <a
            href="#kontak"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#00C853] hover:bg-emerald-600 text-white font-bold text-xs shadow-lg shadow-emerald-500/20 transition-all active:scale-95"
          >
            <span>Mulai Langkah Pertama Sekarang</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>

      </div>
    </section>
  );
};
