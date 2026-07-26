import React, { useState, useEffect } from 'react';
import { COMPANY_INFO, PRICING_PLANS } from '../data/content';
import { RegistrationFormData } from '../types';
import { PhoneCall, Mail, MapPin, Clock, Send, CheckCircle2, MessageSquare, ShieldCheck, Sparkles } from 'lucide-react';

interface ContactSectionProps {
  selectedPackageFromNav?: string;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ selectedPackageFromNav = 'family' }) => {
  const [formData, setFormData] = useState<RegistrationFormData>({
    fullName: '',
    phone: '',
    address: '',
    selectedPackage: selectedPackageFromNav,
    notes: ''
  });

  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (selectedPackageFromNav) {
      setFormData(prev => ({ ...prev, selectedPackage: selectedPackageFromNav }));
    }
  }, [selectedPackageFromNav]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.fullName || !formData.phone || !formData.address) return;

    setSubmitted(true);

    // Format WhatsApp text
    const selectedPlanName = PRICING_PLANS.find(p => p.id === formData.selectedPackage)?.name || formData.selectedPackage;
    const text = `Halo Admin PRONET, saya ingin mendaftar berlangganan internet:\n\n` +
      `*Nama*: ${formData.fullName}\n` +
      `*No HP*: ${formData.phone}\n` +
      `*Alamat*: ${formData.address}\n` +
      `*Paket*: ${selectedPlanName}\n` +
      `*Catatan*: ${formData.notes || '-'}\n\n` +
      `Mohon diinfokan jadwal survey lokasi. Terima kasih!`;

    const waUrl = `https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(text)}`;
    
    // Automatically launch WhatsApp window
    setTimeout(() => {
      window.open(waUrl, '_blank');
    }, 1200);
  };

  return (
    <section id="kontak" className="py-20 md:py-28 bg-[#F5F7FA] dark:bg-slate-950 transition-colors relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-100/80 dark:bg-blue-950/80 text-[#0F4CFF] dark:text-blue-300 text-xs font-bold uppercase tracking-wider">
            <PhoneCall className="w-3.5 h-3.5" />
            <span>Pendaftaran & Kontak</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-slate-900 dark:text-white tracking-tight">
            Hubungi <span className="text-[#0F4CFF]">PRONET</span> & Pasang Sekarang
          </h2>

          <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300">
            Isi formulir pendaftaran di bawah ini. Tim admin sales & teknisi PRONET akan segera menghubungi Anda.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Form (Card with rounded-[20px]) */}
          <div className="lg:col-span-7 bg-white dark:bg-slate-900 rounded-[20px] p-6 sm:p-10 border border-slate-200/80 dark:border-slate-800 shadow-xl">
            
            {submitted ? (
              <div className="text-center py-12 space-y-4 animate-fadeIn">
                <div className="w-16 h-16 rounded-full bg-emerald-100 dark:bg-emerald-950 text-[#00C853] mx-auto flex items-center justify-center">
                  <CheckCircle2 className="w-10 h-10" />
                </div>
                <h3 className="text-2xl font-bold text-slate-900 dark:text-white">Pendaftaran Berhasil Terkirim!</h3>
                <p className="text-sm text-slate-600 dark:text-slate-300 max-w-md mx-auto">
                  Terima kasih, <strong>{formData.fullName}</strong>. Anda sedang diarahkan ke WhatsApp Admin PRONET untuk konfirmasi jadwal survey lokasi.
                </p>
                <div className="pt-4">
                  <button
                    onClick={() => setSubmitted(false)}
                    className="px-6 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-bold hover:bg-slate-200"
                  >
                    Kirim Form Baru
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="border-b border-slate-100 dark:border-slate-800 pb-4 mb-2">
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white">Form Pendaftaran Layanan</h3>
                  <p className="text-xs text-slate-500">Proses aktivasi cepat 1-2 hari kerja</p>
                </div>

                {/* Nama Lengkap */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                    Nama Lengkap <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    name="fullName"
                    required
                    placeholder="Contoh: Budi Santoso"
                    value={formData.fullName}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl bg-[#F5F7FA] dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-[#0F4CFF]"
                  />
                </div>

                {/* Nomor HP / WA */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                    Nomor WhatsApp / HP <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    required
                    placeholder="Contoh: 081234567890"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl bg-[#F5F7FA] dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-[#0F4CFF]"
                  />
                </div>

                {/* Alamat Pemasangan */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                    Alamat Lengkap Pemasangan <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    name="address"
                    rows={3}
                    required
                    placeholder="Nama Jalan, RT/RW, Desa/Kelurahan, Kecamatan, Kabupaten/Kota"
                    value={formData.address}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl bg-[#F5F7FA] dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-[#0F4CFF]"
                  />
                </div>

                {/* Paket yang diminati */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                    Paket yang Diminati <span className="text-red-500">*</span>
                  </label>
                  <select
                    name="selectedPackage"
                    value={formData.selectedPackage}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl bg-[#F5F7FA] dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-[#0F4CFF]"
                  >
                    {PRICING_PLANS.map((plan) => (
                      <option key={plan.id} value={plan.id}>
                        {plan.name} - {plan.speed} (Rp{plan.price.toLocaleString('id-ID')}/bln){plan.popular ? ' [Populer]' : ''}
                      </option>
                    ))}
                    <option value="custom">Paket Custom Dedicated / Enterprise</option>
                  </select>
                </div>

                {/* Pesan Tambahan */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                    Pesan / Catatan Tambahan
                  </label>
                  <textarea
                    name="notes"
                    rows={2}
                    placeholder="Catatan patokan lokasi rumah, jam survey yang diinginkan, dll."
                    value={formData.notes}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl bg-[#F5F7FA] dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-[#0F4CFF]"
                  />
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  id="btn-submit-registration"
                  className="w-full py-4 rounded-xl bg-[#00C853] hover:bg-emerald-600 text-white font-bold text-sm shadow-lg shadow-emerald-500/25 transition-all flex items-center justify-center gap-2 active:scale-95 cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>Daftar Sekarang</span>
                </button>

                <p className="text-[11px] text-slate-500 text-center">
                  🔒 Data Anda terlindungi. Kami tidak akan pernah membagikan informasi pribadi Anda.
                </p>
              </form>
            )}

          </div>

          {/* Right Column: Contact Details & Google Maps Embed */}
          <div className="lg:col-span-5 space-y-6">
            
            <div className="p-6 sm:p-8 rounded-[20px] bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-lg space-y-6">
              <h3 className="text-xl font-bold text-slate-900 dark:text-white border-b border-slate-100 dark:border-slate-800 pb-3">
                Informasi Kantor PRONET
              </h3>

              <div className="space-y-4">
                {/* Phone & WA */}
                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-blue-50 dark:bg-blue-950/60 text-[#0F4CFF] flex items-center justify-center shrink-0">
                    <PhoneCall className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-slate-400 uppercase">WhatsApp & Telepon</h4>
                    <p className="text-sm font-bold text-slate-900 dark:text-white">{COMPANY_INFO.phone}</p>
                    <span className="text-[11px] text-emerald-600 dark:text-emerald-400 font-semibold">Respon cepat 24 jam</span>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-blue-50 dark:bg-blue-950/60 text-[#0F4CFF] flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-slate-400 uppercase">Email Support</h4>
                    <p className="text-sm font-bold text-slate-900 dark:text-white">{COMPANY_INFO.email}</p>
                  </div>
                </div>

                {/* Address */}
                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-blue-50 dark:bg-blue-950/60 text-[#0F4CFF] flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-slate-400 uppercase">Alamat Kantor</h4>
                    <p className="text-sm font-medium text-slate-800 dark:text-slate-200">{COMPANY_INFO.address}</p>
                  </div>
                </div>

                {/* Operating Hours */}
                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-blue-50 dark:bg-blue-950/60 text-[#0F4CFF] flex items-center justify-center shrink-0">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-slate-400 uppercase">Jam Operasional</h4>
                    <p className="text-xs font-medium text-slate-800 dark:text-slate-200">{COMPANY_INFO.operatingHours}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Google Maps Card */}
            <div className="rounded-[20px] overflow-hidden border border-slate-200/80 dark:border-slate-800 shadow-lg bg-slate-900 h-64 relative">
              <iframe
                title="Peta Lokasi Kantor PRONET"
                src={COMPANY_INFO.googleMapsEmbedUrl}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer"
              />
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
