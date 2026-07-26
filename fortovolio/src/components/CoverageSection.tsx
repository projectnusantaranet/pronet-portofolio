import React, { useState } from 'react';
import { COVERAGE_AREAS } from '../data/content';
import { Search, MapPin, CheckCircle2, AlertCircle, Clock, Building, Compass, Sparkles } from 'lucide-react';

interface CoverageSectionProps {
  initialSearchQuery?: string;
  onOpenCoverageModal: () => void;
}

export const CoverageSection: React.FC<CoverageSectionProps> = ({ initialSearchQuery = '', onOpenCoverageModal }) => {
  const [searchTerm, setSearchTerm] = useState(initialSearchQuery);
  const [checkResult, setCheckResult] = useState<{ checked: boolean; isAvailable: boolean; areaName: string } | null>(null);

  const filteredAreas = COVERAGE_AREAS.filter(area => {
    if (!searchTerm) return true;
    const term = searchTerm.toLowerCase();
    const matchDistrict = area.district.toLowerCase().includes(term);
    const matchSubdistrict = area.subdistricts.some(sub => sub.toLowerCase().includes(term));
    return matchDistrict || matchSubdistrict;
  });

  const handleInstantCheck = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchTerm.trim()) return;

    const term = searchTerm.toLowerCase();
    const matchFound = COVERAGE_AREAS.some(area =>
      area.district.toLowerCase().includes(term) ||
      area.subdistricts.some(s => s.toLowerCase().includes(term))
    );

    setCheckResult({
      checked: true,
      isAvailable: matchFound,
      areaName: searchTerm.trim()
    });
  };

  return (
    <section id="area" className="py-20 md:py-28 bg-[#F5F7FA] dark:bg-slate-950 transition-colors relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-100/80 dark:bg-blue-950/80 text-[#0F4CFF] dark:text-blue-300 text-xs font-bold uppercase tracking-wider">
            <Compass className="w-3.5 h-3.5" />
            <span>Cakupan Layanan Network</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-slate-900 dark:text-white tracking-tight">
            Cek Jangkauan Fiber <span className="text-[#0F4CFF]">PRONET</span>
          </h2>

          <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300">
            Jaringan fiber optik PRONET terus diperluas ke berbagai wilayah perumahan, perkampungan, dan pusat bisnis.
          </p>
        </div>

        {/* Interactive Search Bar */}
        <div className="max-w-2xl mx-auto mb-10">
          <form onSubmit={handleInstantCheck} className="p-2 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xl flex items-center gap-2">
            <div className="pl-3 text-slate-400">
              <MapPin className="w-5 h-5 text-[#0F4CFF]" />
            </div>
            <input
              type="text"
              id="input-coverage-search"
              placeholder="Cari nama Desa, Kelurahan, Kecamatan, atau Kota..."
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value);
                setCheckResult(null);
              }}
              className="w-full bg-transparent text-sm text-slate-800 dark:text-white placeholder-slate-400 focus:outline-none"
            />
            <button
              type="submit"
              id="btn-coverage-search"
              className="px-5 py-3 rounded-xl bg-[#0F4CFF] hover:bg-blue-700 text-white text-xs font-bold transition-colors flex items-center gap-1.5 whitespace-nowrap"
            >
              <Search className="w-4 h-4" />
              <span>Cek Area</span>
            </button>
          </form>

          {/* Search Result Instant Banner */}
          {checkResult && checkResult.checked && (
            <div className={`mt-4 p-4 rounded-2xl border text-xs sm:text-sm font-semibold flex items-center justify-between gap-3 animate-fadeIn ${
              checkResult.isAvailable
                ? 'bg-emerald-50 dark:bg-emerald-950/60 border-emerald-300 dark:border-emerald-800 text-emerald-800 dark:text-emerald-300'
                : 'bg-amber-50 dark:bg-amber-950/60 border-amber-300 dark:border-amber-800 text-amber-800 dark:text-amber-300'
            }`}>
              <div className="flex items-center gap-2.5">
                {checkResult.isAvailable ? (
                  <CheckCircle2 className="w-5 h-5 text-[#00C853] shrink-0" />
                ) : (
                  <AlertCircle className="w-5 h-5 text-amber-500 shrink-0" />
                )}
                <span>
                  {checkResult.isAvailable
                    ? `Kabar gembira! Area "${checkResult.areaName}" sudah tercover jaringan Fiber Optic PRONET.`
                    : `Area "${checkResult.areaName}" sedang dalam tahap perencanaan ekspansi jaringan.`}
                </span>
              </div>
              <a
                href="#kontak"
                className="px-3.5 py-2 rounded-xl bg-[#00C853] hover:bg-emerald-600 text-white text-xs font-bold whitespace-nowrap shadow-sm"
              >
                {checkResult.isAvailable ? 'Daftar Pemasangan' : 'Request Perluasan'}
              </a>
            </div>
          )}
        </div>

        {/* Coverage Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredAreas.map((area, idx) => {
            const isReady = area.status === 'Tersedia';
            return (
              <div
                key={idx}
                className="p-6 rounded-[20px] bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm hover:shadow-lg transition-all"
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="w-10 h-10 rounded-xl bg-blue-50 dark:bg-blue-950/60 text-[#0F4CFF] flex items-center justify-center font-bold">
                    <Building className="w-5 h-5" />
                  </div>
                  <span className={`px-2.5 py-1 rounded-full text-[10px] font-extrabold uppercase ${
                    isReady
                      ? 'bg-emerald-100 dark:bg-emerald-950 text-[#00C853]'
                      : 'bg-amber-100 dark:bg-amber-950 text-amber-600'
                  }`}>
                    {area.status}
                  </span>
                </div>

                <h3 className="text-base font-bold text-slate-900 dark:text-white mb-2">
                  {area.district}
                </h3>

                <p className="text-xs text-slate-500 dark:text-slate-400 mb-4">
                  Kesiapan jaringan: <strong className="text-slate-800 dark:text-slate-200">{area.coveragePercentage}% Coverage</strong>
                </p>

                {/* Progress bar */}
                <div className="w-full h-1.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden mb-4">
                  <div
                    className="h-full bg-gradient-to-r from-[#0F4CFF] to-[#00C853] rounded-full"
                    style={{ width: `${area.coveragePercentage}%` }}
                  />
                </div>

                {/* Subdistricts Pills */}
                <div className="space-y-1.5">
                  <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider block">
                    Kelurahan/Wilayah:
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {area.subdistricts.map((sub, sIdx) => (
                      <span
                        key={sIdx}
                        className="px-2 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-[11px] font-medium"
                      >
                        {sub}
                      </span>
                    ))}
                  </div>
                </div>

              </div>
            );
          })}
        </div>

        {/* Modal Request Callout */}
        <div className="mt-12 text-center">
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Lokasi atau RT/RW Anda belum terdaftar di atas?{' '}
            <button
              onClick={onOpenCoverageModal}
              className="text-[#0F4CFF] font-bold underline hover:text-blue-700"
            >
              Klik di sini untuk mengirim koordinat survey lokasi gratis.
            </button>
          </p>
        </div>

      </div>
    </section>
  );
};
