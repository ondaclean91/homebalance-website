export interface ServiceInfo {
  id: string;
  category: 'cleaning' | 'grout' | 'elastic-coat';
  code: string;
  title: string;
  engTitle: string;
  tagline: string;
  description: string;
  imageGuide: string;
  features: string[];
}

export type ServiceType =
  | '입주청소'
  | '이사청소'
  | '거주청소'
  | '줄눈시공'
  | '탄성코트';

export interface ReviewItem {
  id: string;
  title: string;
  serviceType: ServiceType;
  region: string;
  content: string;
  thumbnail: string;
  images: string[];
  createdAt: string;
  isVisible: boolean;
  featured: boolean;
  dwellingType?: string; // e.g., 34평형 아파트
  rating?: number;
  satisfactionPoints?: string[];
}

export type FaqCategory =
  | 'all'
  | 'cleaning'
  | 'grout'
  | 'elastic-coat'
  | 'booking'
  | 'policy'
  | 'reservation'
  | 'as';

export interface FaqItem {
  id: string;
  category: FaqCategory;
  categoryLabel: string;
  question: string;
  answer: string;
}

export type InquiryStatus = '접수완료' | '상담중' | '예약완료' | '취소' | '신규' | '보류' | '종료';

export interface InquiryItem {
  id: string;
  receivedAt: string;
  customerName: string;
  phoneNumber: string;
  phone?: string;
  region?: string;
  service?: string;
  desiredService?: string;
  dwellingInfo?: string;
  desiredDate?: string;
  content?: string;
  status: InquiryStatus;
  assignee?: string;
  memo: string;
  createdAt?: string;
}

export type PageId =
  | 'home'
  | 'brand'
  | 'cleaning'
  | 'grout'
  | 'elastic-coat'
  | 'reviews'
  | 'faq'
  | 'admin';
