import React from 'react';
import { COMPANY_INFO } from '../data/content';
import { Wifi, PhoneCall, Mail, MapPin, Clock, ArrowUp, ShieldCheck } from 'lucide-react';
import { PronetLogo } from './PronetLogo';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-slate-950 text-slate-300 pt-16 pb-12 border-t border-slate-800 relative transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 pb-12 border-b border-slate-800">
          
          {/* Col 1: Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <a href="#beranda" className="inline-block hover:opacity-95 transition-opacity">
              <PronetLogo size="lg" />
            </a>

            <p className="text-xs text-slate-400 leading-relaxed max-w-sm">
              PRONET adalah penyedia layanan internet fiber optik lokal terdepan yang menghadirkan akses internet berkualitas, stabil, dan terjangkau bagi masyarakat Indonesia.
            </p>
          </div>

          {/* Col 2: Contact Info */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider">Hubungi Kami</h4>
            <div className="space-y-2.5 text-xs text-slate-400">
              <p className="flex items-center gap-2">
                <PhoneCall className="w-4 h-4 text-[#00C853]" />
                <span className="text-white font-medium">{COMPANY_INFO.phone}</span>
              </p>
              <p className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#0F4CFF]" />
                <span>{COMPANY_INFO.email}</span>
              </p>
              <p className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <span>{COMPANY_INFO.address}</span>
              </p>
              <p className="flex items-center gap-2 pt-1 text-[11px] text-slate-500">
                <Clock className="w-3.5 h-3.5" />
                <span>{COMPANY_INFO.operatingHours}</span>
              </p>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>Copyright © 2026 PRONET. All rights reserved.</p>

          <div className="flex items-center gap-4">
            <span className="hover:text-slate-300 cursor-pointer">Kebijakan Privasi</span>
            <span>•</span>
            <span className="hover:text-slate-300 cursor-pointer">Syarat & Ketentuan</span>
            <span>•</span>
            <button
              onClick={scrollToTop}
              className="p-2 rounded-lg bg-slate-800 text-slate-300 hover:text-white hover:bg-blue-600 transition-colors"
              title="Ke Atas"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
};
