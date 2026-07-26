import { PricingPlan, FeatureReason, Testimonial, FaqItem, StatItem, CoverageArea } from '../types';

export const COMPANY_INFO = {
  name: 'PRONET',
  tagline: 'Internet Cepat, Stabil & Terjangkau untuk Rumah dan Bisnis',
  subtext: 'PRONET menghadirkan layanan internet fiber optik berkualitas tinggi dengan koneksi stabil, kecepatan maksimal, dan dukungan teknisi profesional.',
  aboutTitle: 'Tentang Kami',
  aboutDescription: 'PRONET merupakan penyedia layanan internet lokal yang berkomitmen menghadirkan akses internet cepat, stabil, dan terjangkau bagi masyarakat, UMKM, sekolah, kantor, hingga instansi pemerintah.\n\nDengan dukungan jaringan fiber optic modern serta teknisi berpengalaman, PRONET terus mengembangkan infrastruktur demi memberikan pengalaman internet terbaik.',
  phone: '082154702798',
  whatsappNumber: '6282154702798',
  email: 'Projectnetworks.net@gmail.com',
  supportEmail: 'Projectnetworks.net@gmail.com',
  address: 'Jl. Pangeran Natakusuma Gg.Jambi No.12',
  operatingHours: 'Senin - Minggu: 08.00 - 22.00 WIB (NOC 24/7 Monitoring)',
  googleMapsEmbedUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3989.817088921473!2d109.3245!3d-0.0381!2m3!1f0!1f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e1d59103fb27581%3A0x868e4c7bc78f7a63!2sJl.%20Pangeran%20Natakusuma%2C%20Pontianak!5e0!3m2!1sen!2sid!4v1700000000000!5m2!1sen!2sid'
};

export const REASONS_LIST: FeatureReason[] = [
  {
    id: '1',
    title: 'Internet Fiber Optic',
    description: 'Menggunakan teknologi kabel serat optik murni 100% untuk transmisi data super cepat & minim interferensi.',
    iconName: 'Zap',
    color: 'bg-blue-500/10 text-blue-600 dark:text-blue-400'
  },
  {
    id: '2',
    title: 'Koneksi Stabil 24 Jam',
    description: 'Jaringan redudansi ganda menjamin koneksi online tanpa terputus kapan pun Anda membutuhkannya.',
    iconName: 'ShieldCheck',
    color: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400'
  },
  {
    id: '3',
    title: 'Kecepatan Tinggi',
    description: 'Rasio unduh & unggah seimbang dengan latensi rendah (low ping), sangat pas untuk gaming & video conference HD.',
    iconName: 'Gauge',
    color: 'bg-indigo-500/10 text-indigo-600 dark:text-indigo-400'
  },
  {
    id: '4',
    title: 'Harga Terjangkau',
    description: 'Biaya langganan bulanan transparan tanpa biaya tersembunyi dan tanpa batasan kuota FUP.',
    iconName: 'Tag',
    color: 'bg-green-500/10 text-green-600 dark:text-green-400'
  },
  {
    id: '5',
    title: 'Teknisi Berpengalaman',
    description: 'Tim teknisi lokal bersertifikat yang siap membantu instalasi dan penanganan kendala langsung di lapangan.',
    iconName: 'Wrench',
    color: 'bg-cyan-500/10 text-cyan-600 dark:text-cyan-400'
  },
  {
    id: '6',
    title: 'Customer Support Responsif',
    description: 'Layanan pelanggan via WhatsApp & Live Chat cepat merespons pertanyaan dan keluhan pelanggan.',
    iconName: 'Headphones',
    color: 'bg-purple-500/10 text-purple-600 dark:text-purple-400'
  },
  {
    id: '7',
    title: 'Monitoring Jaringan',
    description: 'Tim NOC (Network Operations Center) mengawasi performa jaringan secara konsisten selama 24 jam penuh.',
    iconName: 'Activity',
    color: 'bg-amber-500/10 text-amber-600 dark:text-amber-400'
  },
  {
    id: '8',
    title: 'Instalasi Cepat',
    description: 'Proses survei dan aktivasi cepat, dalam 1-2 hari kerja internet siap langsung digunakan di tempat Anda.',
    iconName: 'Clock',
    color: 'bg-rose-500/10 text-rose-600 dark:text-rose-400'
  }
];

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: 'lite',
    name: 'Paket Lite',
    speed: '10 Mbps',
    price: 150000,
    period: 'bulan',
    popular: false,
    tagline: 'Hemat & Praktis',
    suitableFor: 'Cocok untuk 1-3 Perangkat Terhubung',
    features: [
      '1-3 Perangkat Terhubung',
      'Kecepatan hingga 10 Mbps',
      '100% Unlimited Tanpa FUP',
      'Symmetric Speed (Download/Upload)',
      'Cocok untuk Browsing, Sosmed & Zoom',
      'Gratis Sewa Modem Wi-Fi Standard',
      'Support Teknis Standard'
    ],
    color: 'border-slate-200 dark:border-slate-800'
  },
  {
    id: 'family',
    name: 'Paket Family',
    speed: '15 Mbps',
    price: 200000,
    period: 'bulan',
    popular: true,
    tagline: 'Pilihan Keluarga Favorit',
    suitableFor: 'Cocok untuk 1-6 Perangkat Terhubung',
    features: [
      '1-6 Perangkat Terhubung',
      'Kecepatan hingga 15 Mbps',
      '100% Unlimited Tanpa FUP',
      'Streaming Full HD Tanpa Buffering',
      'Low Latency untuk Online Gaming'
    ],
    color: 'border-blue-500 dark:border-blue-500 shadow-xl shadow-blue-500/10'
  },
  {
    id: 'pro',
    name: 'Paket PRO',
    speed: '20 Mbps',
    price: 250000,
    period: 'bulan',
    popular: false,
    tagline: 'Performa Bisnis & Kantor',
    suitableFor: 'Cocok untuk 1-9 Perangkat Terhubung',
    features: [
      '1-9 Perangkat Terhubung',
      'Kecepatan dedicated hingga 20 Mbps',
      '100% Unlimited Tanpa FUP',
      'Symmetric Speed (Download/Upload)',
      'Bebas Hambatan untuk Multi-Device'
    ],
    color: 'border-slate-200 dark:border-slate-800'
  }
];

export const PROCESS_STEPS = [
  {
    step: 1,
    title: 'Hubungi Admin',
    desc: 'Isi formulir pendaftaran atau klik tombol WhatsApp untuk menghubungi tim sales admin PRONET.',
    icon: 'MessageSquareText'
  },
  {
    step: 2,
    title: 'Survey Lokasi',
    desc: 'Teknisi PRONET melakukan pengecekan tiang serat optik dan jaringan terdekat di alamat Anda.',
    icon: 'MapPin'
  },
  {
    step: 3,
    title: 'Instalasi',
    desc: 'Penarikan kabel fiber optik, pemasangan optical socket, serta konfigurasi router Wi-Fi.',
    icon: 'Hammer'
  },
  {
    step: 4,
    title: 'Aktivasi',
    desc: 'Proses verifikasi sinyal optik (redam sinyal ideal) dan aktivasi paket internet pilihan Anda.',
    icon: 'CheckCircle2'
  },
  {
    step: 5,
    title: 'Internet Siap Digunakan',
    desc: 'Selesai! Nikmati koneksi internet cepat, stabil, dan unlimited untuk semua perangkat Anda.',
    icon: 'Wifi'
  }
];

export const STATS: StatItem[] = [
  {
    label: 'Pelanggan Aktif',
    value: 2000,
    suffix: '+',
    icon: 'Users',
    description: 'Rumah, sekolah & bisnis terhubung'
  },
  {
    label: 'Network Uptime',
    value: 99.9,
    suffix: '%',
    icon: 'Activity',
    description: 'Jaringan andal dan siaga 24/7'
  },
  {
    label: 'Teknisi Handal',
    value: 15,
    suffix: '+',
    icon: 'UserCheck',
    description: 'Tim ahli lokal bersertifikat'
  },
  {
    label: 'Tahun Pengalaman',
    value: 5,
    suffix: ' Tahun',
    icon: 'Award',
    description: 'Melayani dengan dedikasi tinggi'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    name: 'Budi Santoso',
    role: 'Pemilik Rumah & Pekerja Remote',
    location: 'Sukasari, Bandung',
    category: 'Rumah',
    rating: 5,
    comment: 'Sejak pasang PRONET Paket Family 15 Mbps, meeting Zoom kerjaan dan anak sekolah online gak pernah lag lagi. Harganya juga sangat masuk akal tanpa drama FUP!',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200&auto=format&fit=crop'
  },
  {
    id: '2',
    name: 'Siti Rahmawati',
    role: 'Pemilik Warkop & Cafe Digital',
    location: 'Kopo, Bandung',
    category: 'UMKM',
    rating: 5,
    comment: 'Pengunjung warkop saya makin betah nongkrong karena Wi-Fi PRONET kencang banget. Pakai Paket PRO 20 Mbps terhubung 15 HP sekaligus tetap stabil.',
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=200&auto=format&fit=crop'
  },
  {
    id: '3',
    name: 'Rian Hidayat',
    role: 'Gamer & Live Streamer',
    location: 'Cibiru, Bandung',
    category: 'Gamer',
    rating: 5,
    comment: 'Main Valorant dan Mobile Legends ping stabil hijau terus di 8-12ms. Upload pas live streaming di YouTube juga lancar jaya. Mantap PRONET!',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop'
  },
  {
    id: '4',
    name: 'Dra. Endang Purwanti',
    role: 'Kepala Sekolah Yayasan Pendidikan',
    location: 'Batu Buat, Cimahi',
    category: 'School',
    rating: 5,
    comment: 'PRONET sangat kooperatif. Saat ada kebutuhan ujian berbasis komputer (CBT), teknisinya sigap membantu pendampingan hingga acara sukses.',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=200&auto=format&fit=crop'
  },
  {
    id: '5',
    name: 'Hendra Wijaya',
    role: 'Manager Operasional CV Digital Karya',
    location: 'Batununggal, Bandung',
    category: 'Office',
    rating: 5,
    comment: 'Koneksi internet kantor kami tidak boleh terputus. PRONET membuktikan layanan 99.9% uptime dengan penanganan responsif jika ada tiang roboh.',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=200&auto=format&fit=crop'
  },
  {
    id: '6',
    name: 'Maya Indah',
    role: 'Ibu Rumah Tangga',
    location: 'Antapani, Bandung',
    category: 'Rumah',
    rating: 5,
    comment: 'Nonton Netflix 4K lancar tanpa loading muter-muter. Pasang kemarin sore, paginya teknisi sudah siap pasang kabel. Pelayanan super cepat!',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=200&auto=format&fit=crop'
  }
];

export const FAQS: FaqItem[] = [
  {
    id: '1',
    question: 'Apakah Unlimited?',
    answer: 'Ya, seluruh paket internet PRONET 100% Unlimited tanpa kuota FUP (Fair Usage Policy). Anda bisa memakai internet sepuasnya tanpa takut kecepatan diturunkan.',
    category: 'Umum'
  },
  {
    id: '2',
    question: 'Berapa biaya instalasi?',
    answer: 'Biaya instalasi normal adalah Rp150.000. Namun, saat ini terdapat promo Gratis Biaya Instalasi untuk paket Family & PRO dengan masa komitmen tertentu!',
    category: 'Pembayaran'
  },
  {
    id: '3',
    question: 'Apakah ada FUP?',
    answer: 'Sama sekali TIDAK ADA FUP. Kecepatan langganan Anda akan tetap konstan dan stabil dari awal hingga akhir bulan.',
    category: 'Umum'
  },
  {
    id: '4',
    question: 'Berapa lama pemasangan?',
    answer: 'Proses instalasi umumnya memakan waktu 1-2 hari kerja setelah survei lokasi dinyatakan lolos jaringan optik.',
    category: 'Teknis'
  },
  {
    id: '6',
    question: 'Bagaimana cara pembayaran?',
    answer: 'Pembayaran dapat dilakukan dengan mudah melalui Transfer Bank (BCA, Mandiri, BRI, BNI), QRIS, Minimarket (Indomaret/Alfamart), serta E-Wallet (Gopay, OVO, Dana).',
    category: 'Pembayaran'
  },
  {
    id: '7',
    question: 'Apakah ada kontrak?',
    answer: 'Masa berlangganan fleksibel. Kontrak standar minimal adalah 6 bulan. Apabila berhenti sebelum 6 bulan, terdapat ketentuan penarikan perangkat router.',
    category: 'Layanan'
  },
  {
    id: '8',
    question: 'Apakah tersedia layanan bisnis?',
    answer: 'Ya, kami menyediakan layanan Dedicated Bandwidth 1:1, Fiber Corporate, Wi-Fi Voucher Cafe, dan Solusi Jaringan Costum sesuai kebutuhan bisnis Anda.',
    category: 'Layanan'
  },
  {
    id: '9',
    question: 'Bagaimana jika internet bermasalah?',
    answer: 'Anda dapat langsung menghubungi Helpdesk Customer Support via WhatsApp atau fitur Live Chat di website ini. Tim NOC kami siaga mengecek kondisi ONT/router Anda secara remote.',
    category: 'Teknis'
  },
  {
    id: '10',
    question: 'Bagaimana menghubungi teknisi?',
    answer: 'Silakan laporkan kendala ke WhatsApp CS (0812-3456-7890). Jika masalah tidak dapat diselesaikan secara remote, tiket teknisi kunjungan lapangan akan diterbitkan secepatnya.',
    category: 'Teknis'
  }
];

export const COVERAGE_AREAS: CoverageArea[] = [
  {
    district: 'Bandung Utara & Tengah',
    subdistricts: ['Coblong', 'Sukasari', 'Cidadap', 'Sumur Bandung', 'Bandung Wetan'],
    status: 'Tersedia',
    coveragePercentage: 98
  },
  {
    district: 'Bandung Selatan & Timur',
    subdistricts: ['Buahbatu', 'Arcamanik', 'Cibiru', 'Ujungberung', 'Antapani'],
    status: 'Tersedia',
    coveragePercentage: 95
  },
  {
    district: 'Bandung Barat & Cimahi',
    subdistricts: ['Cicendo', 'Andir', 'Cimahi Utara', 'Cimahi Tengah', 'Padalarang'],
    status: 'Tersedia',
    coveragePercentage: 90
  },
  {
    district: 'Kabupaten & Wilayah Perluasan',
    subdistricts: ['Baleendah', 'Dayeuhkolot', 'Banjaran', 'Cileunyi'],
    status: 'Perluasan Network',
    coveragePercentage: 75
  }
];
