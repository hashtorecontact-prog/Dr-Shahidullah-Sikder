import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Language } from '../types';

const ROUTE_SEO: Record<string, { title: string; description: string }> = {
  '/': {
    title: 'Prof. Dr. Md. Shahidullah Sikder | Best Dermatologist, Venereologist & Cosmetologist in Dhaka',
    description:
      'Consult Prof. Dr. Md. Shahidullah Sikder (MBBS, DCM, MD, FRCP Glasgow, UK), an internationally reputed senior dermatologist, venereologist & cosmetologist in Dhaka, Bangladesh with 40+ years of experience.',
  },
  '/about': {
    title: 'About Prof. Dr. Md. Shahidullah Sikder | Dermatologist, Venereologist & Cosmetologist',
    description:
      'Learn about the academic foundations (MBBS University of Chittagong, Bangladesh; DCM University of Dhaka, Bangladesh; MD; FRCP Glasgow, UK) and 40+ years of dermatology, venereology, and medical cosmetology excellence respected in Bangladesh and internationally.',
  },
  '/services': {
    title: 'Dermatology & Cosmetology Treatments | Prof. Dr. Md. Shahidullah Sikder Dhaka',
    description:
      'Comprehensive treatment for acne, psoriasis, vitiligo, eczema, chemical peels, laser scar revision, PRP therapy, and anti-aging cosmetology in Dhaka, Bangladesh.',
  },
  '/journals': {
    title: 'Dermatology & Cosmetology Medical Journals | Prof. Dr. Md. Shahidullah Sikder',
    description:
      'Clinical insights and medical articles on psoriasis, tropical dermatology, acne management, and skin care by Prof. Dr. Md. Shahidullah Sikder.',
  },
  '/contact': {
    title: 'Chambers & Appointment | Prof. Dr. Md. Shahidullah Sikder Dhanmondi, Dhaka',
    description:
      'Visit Prof. Dr. Md. Shahidullah Sikder at Lab Science Diagnostic (01714-533198) or Popular Diagnostic Centre, Room 310, Building 06, Dhanmondi (01986-442110), Sat-Thu.',
  },
};

export const SEOHead = ({ lang }: { lang: Language }) => {
  const { pathname } = useLocation();

  useEffect(() => {
    const meta = ROUTE_SEO[pathname] || ROUTE_SEO['/'];
    document.title = meta.title;
    document.documentElement.lang = lang === 'BN' ? 'bn' : 'en';

    const updateMeta = (selector: string, content: string) => {
      const el = document.querySelector(selector);
      if (el) el.setAttribute('content', content);
    };

    updateMeta('meta[name="description"]', meta.description);
    updateMeta('meta[property="og:title"]', meta.title);
    updateMeta('meta[property="og:description"]', meta.description);
    updateMeta('meta[name="twitter:title"]', meta.title);
    updateMeta('meta[name="twitter:description"]', meta.description);
  }, [pathname, lang]);

  return null;
};
