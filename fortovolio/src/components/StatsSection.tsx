import React, { useEffect, useState, useRef } from 'react';
import { STATS } from '../data/content';
import { Users, Activity, UserCheck, Award } from 'lucide-react';

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Users,
  Activity,
  UserCheck,
  Award
};

export const StatsSection: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="py-16 bg-gradient-to-r from-blue-900 via-slate-900 to-blue-950 text-white relative overflow-hidden"
    >
      {/* Background Decorative Pattern */}
      <div className="absolute inset-0 bg-[radial-gradient(#00C853_1px,transparent_1px)] [background-size:32px_32px] opacity-10 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {STATS.map((stat, idx) => {
            const IconComp = iconMap[stat.icon] || Users;
            return (
              <div
                key={idx}
                className="p-6 rounded-[20px] bg-white/5 border border-white/10 backdrop-blur-sm text-center flex flex-col items-center justify-center hover:bg-white/10 transition-colors group"
              >
                <div className="w-12 h-12 rounded-2xl bg-[#0F4CFF] text-white flex items-center justify-center mb-3 group-hover:scale-110 transition-transform shadow-lg shadow-blue-500/30">
                  <IconComp className="w-6 h-6" />
                </div>

                <div className="text-3xl sm:text-4xl font-black tracking-tight text-white mb-1">
                  {isVisible ? (
                    <span>
                      {stat.value.toLocaleString('id-ID')}
                      {stat.suffix}
                    </span>
                  ) : (
                    <span>0</span>
                  )}
                </div>

                <h4 className="text-sm font-bold text-blue-200 uppercase tracking-wider mb-1">
                  {stat.label}
                </h4>

                <p className="text-[11px] text-slate-300">
                  {stat.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
