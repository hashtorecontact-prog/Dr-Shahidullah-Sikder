export type Language = 'EN' | 'BN';

export interface Service {
  id: string;
  title: string;
  bnTitle: string;
  description: string;
  bnDescription: string;
  category: 'Acute' | 'Chronic' | 'Preventive' | 'Cosmetology';
  icon: string;
}

export interface MedicalReference {
  title: string;
  source: string;
  url: string;
}

export interface JournalArticle {
  id: string;
  slug: string;
  title: string;
  bnTitle: string;
  date: string;
  bnDate: string;
  datePublished: string;
  dateModified: string;
  readTime: string;
  bnReadTime: string;
  excerpt: string;
  bnExcerpt: string;
  content: string[];
  bnContent: string[];
  category: string;
  bnCategory: string;
  author: string;
  bnAuthor: string;
  medicalReviewer: string;
  bnMedicalReviewer: string;
  references: MedicalReference[];
}

export interface ChamberLocation {
  id: string;
  name: string;
  bnName: string;
  address: string;
  bnAddress: string;
  daysHours: string;
  bnDaysHours: string;
  phoneDisplay: string;
  phoneHref: string;
  hotlineDisplay: string;
  hotlineHref: string;
}
