import React from 'react';
import { REASONS_LIST } from '../data/content';
import { Zap, ShieldCheck, Gauge, Tag, Wrench, Headphones, Activity, Clock, Sparkles } from 'lucide-react';

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Zap,
  ShieldCheck,
  Gauge,
  Tag,
  Wrench,
  Headphones,
  Activity,
  Clock
};

export const WhyUsSection: React.FC = () => {
  return (
    <section id="kenapa-kami" className="py-20 md:py-28 bg-[#F5F7FA] dark:bg-slate-950 transition-colors relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-100/80 dark:bg-blue-950/80 text-[#0F4CFF] dark:text-blue-300 text-xs font-bold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Keunggulan Layanan</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-slate-900 dark:text-white tracking-tight">
            Kenapa Memilih <span className="text-[#0F4CFF]">PRONET</span>?
          </h2>

          <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300">
            Kami mengutamakan kualitas jaringan dan kepuasan pelanggan dengan standar layanan ISP profesional.
          </p>
        </div>

        {/* 8 Feature Cards Grid with border-radius 20px (rounded-[20px]) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {REASONS_LIST.map((item) => {
            const IconComponent = iconMap[item.iconName] || Zap;
            return (
              <div
                key={item.id}
                id={`why-card-${item.id}`}
                className="group p-6 rounded-[20px] bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm hover:shadow-xl hover:shadow-blue-500/10 hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  {/* Icon Circle */}
                  <div className={`w-14 h-14 rounded-2xl ${item.color} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform`}>
                    <IconComponent className="w-7 h-7" />
                  </div>

                  <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2 group-hover:text-[#0F4CFF] transition-colors">
                    {item.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                    {item.description}
                  </p>
                </div>

                {/* Bottom Decorative Line */}
                <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-[10px] font-bold uppercase tracking-wider text-slate-400 group-hover:text-[#0F4CFF] transition-colors">
                  <span>Standard PRONET</span>
                  <span>100% Quality</span>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
