import React from 'react';
import { COMPANY_INFO } from '../data/content';
import { Building2, Home, Store, GraduationCap, Server, CheckCircle2, Shield, Radio, Cpu } from 'lucide-react';

export const AboutSection: React.FC = () => {
  const targetSegments = [
    { title: 'Rumah & Keluarga', icon: Home, desc: 'Streaming 4K, Smart TV, & Belajar Online' },
    { title: 'UMKM & Toko', icon: Store, desc: 'Mesin Kasir POS, CCTV, & Jualan Live Online' },
    { title: 'Kantor & Perusahaan', icon: Building2, desc: 'Dedicated Bandwidth, VPN, & IP Public' },
    { title: 'Sekolah & Edukasi', icon: GraduationCap, desc: 'Ujian Komputer CBT & Lab Komputer' },
  ];

  return (
    <section id="tentang" className="py-20 md:py-28 bg-white dark:bg-slate-900 transition-colors relative overflow-hidden">
      
      {/* Background Subtle Lines */}
      <div className="absolute inset-0 bg-[radial-gradient(#0F4CFF_1px,transparent_1px)] [background-size:24px_24px] opacity-[0.03] dark:opacity-[0.07] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column Graphic Stack */}
          <div className="lg:col-span-5 relative order-2 lg:order-1">
            <div className="relative rounded-[24px] overflow-hidden shadow-2xl border border-slate-200 dark:border-slate-800 bg-slate-900 group">
              <img
                src="https://images.unsplash.com/photo-1544197150-b99a580bb7a8?q=80&w=900&auto=format&fit=crop"
                alt="PRONET Fiber Optic Server Network"
                referrerPolicy="no-referrer"
                className="w-full h-[400px] object-cover opacity-90 group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />
              
              {/* Floating Badge */}
              <div className="absolute bottom-6 left-6 right-6 p-5 rounded-2xl bg-white/90 dark:bg-slate-900/90 backdrop-blur-md border border-white/50 dark:border-slate-800 shadow-xl">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#00C853] text-white flex items-center justify-center font-bold">
                    <Server className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-slate-900 dark:text-white">Infrastruktur FTTH Murni</h4>
                    <p className="text-xs text-slate-600 dark:text-slate-300">Fiber To The Home langsung ke rumah Anda</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Accent Floating Card */}
            <div className="hidden sm:flex absolute -top-6 -right-6 p-4 rounded-2xl bg-[#0F4CFF] text-white shadow-xl shadow-blue-500/30 items-center gap-3 max-w-xs">
              <Cpu className="w-8 h-8 shrink-0 text-amber-300 animate-pulse" />
              <div>
                <p className="text-xs font-semibold text-blue-100">Redudansi Backbone</p>
                <p className="text-sm font-bold">Multi ISP Upstream 10Gbps</p>
              </div>
            </div>
          </div>

          {/* Right Column Content */}
          <div className="lg:col-span-7 space-y-6 order-1 lg:order-2">
            
            {/* Section Tag */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 dark:bg-blue-950/60 border border-blue-200 dark:border-blue-900 text-[#0F4CFF] dark:text-blue-400 text-xs font-bold uppercase tracking-wider">
              <Shield className="w-3.5 h-3.5" />
              <span>Mengenal PRONET</span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight leading-tight">
              {COMPANY_INFO.aboutTitle}
            </h2>

            <div className="space-y-4 text-slate-600 dark:text-slate-300 text-base leading-relaxed">
              <p>
                <strong>PRONET</strong> merupakan penyedia layanan internet lokal yang berkomitmen menghadirkan akses internet cepat, stabil, dan terjangkau bagi masyarakat, UMKM, sekolah, kantor, hingga instansi pemerintah.
              </p>
              <p>
                Dengan dukungan jaringan fiber optic modern serta teknisi berpengalaman, PRONET terus mengembangkan infrastruktur demi memberikan pengalaman internet terbaik tanpa hambatan bagi seluruh lapisan masyarakat.
              </p>
            </div>

            {/* Target Audience Segments Grid */}
            <div className="pt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
              {targetSegments.map((segment, idx) => {
                const IconComponent = segment.icon;
                return (
                  <div
                    key={idx}
                    className="p-3.5 rounded-2xl bg-[#F5F7FA] dark:bg-slate-800/80 border border-slate-200/60 dark:border-slate-700/60 flex items-start gap-3 hover:border-blue-300 dark:hover:border-blue-700 transition-colors"
                  >
                    <div className="w-9 h-9 rounded-xl bg-[#0F4CFF]/10 text-[#0F4CFF] dark:text-blue-400 flex items-center justify-center shrink-0 mt-0.5">
                      <IconComponent className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-slate-900 dark:text-white">{segment.title}</h4>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400">{segment.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Quality Commitment Badges */}
            <div className="pt-4 flex flex-wrap items-center gap-4 border-t border-slate-100 dark:border-slate-800 text-xs font-semibold text-slate-700 dark:text-slate-300">
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#00C853]" />
                <span>Teknologi GPON Terbaru</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#00C853]" />
                <span>Teknisi Lokal 24 Jam</span>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};
