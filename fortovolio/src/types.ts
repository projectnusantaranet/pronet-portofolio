export interface PricingPlan {
  id: string;
  name: string;
  speed: string;
  price: number;
  period: string;
  popular?: boolean;
  tagline: string;
  suitableFor: string;
  features: string[];
  color: string;
}

export interface FeatureReason {
  id: string;
  title: string;
  description: string;
  iconName: string;
  color: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  location: string;
  category: 'Rumah' | 'UMKM' | 'Gamer' | 'Office' | 'School';
  rating: number;
  comment: string;
  avatar: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  category: 'Umum' | 'Teknis' | 'Pembayaran' | 'Layanan';
}

export interface StatItem {
  label: string;
  value: number;
  suffix: string;
  icon: string;
  description: string;
}

export interface CoverageArea {
  district: string;
  subdistricts: string[];
  status: 'Tersedia' | 'Perluasan Network' | 'Segera Hadir';
  coveragePercentage: number;
}

export interface RegistrationFormData {
  fullName: string;
  phone: string;
  address: string;
  selectedPackage: string;
  notes: string;
}
