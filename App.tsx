import React, { useState, useEffect, useRef } from 'react';
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Link,
  useLocation,
  useNavigate,
  useParams,
} from 'react-router-dom';
import {
  Menu,
  X,
  Phone,
  Mail,
  MapPin,
  Facebook,
  ArrowRight,
  ArrowLeft,
  ChevronRight,
  Users,
  Calendar,
  BookOpen,
  Stethoscope,
  Heart,
  CheckCircle2,
  Globe,
  GraduationCap,
  Briefcase,
  HelpCircle,
  ChevronDown,
  Clock,
  Quote,
  AlertCircle,
  Award,
  ExternalLink,
} from 'lucide-react';
import {
  MotionConfig,
  motion,
  AnimatePresence,
  useInView,
  useReducedMotion,
  animate,
} from 'motion/react';

import { SpeedInsights } from '@vercel/speed-insights/react';

import { Language } from './types';
import {
  SERVICES,
  ARTICLES,
  FAQS,
  CHAMBERS,
  DOCTOR_IMAGES,
  FACEBOOK_URL,
} from './constants';
import { DoctorImage } from './components/DoctorImage';
import { SEOHead } from './components/SEOHead';

const SMOOTH_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

// --- Animated Counting Number ---

const AnimatedCounter = ({
  target,
  suffix = '',
  formatComma = true,
}: {
  target: number;
  suffix?: string;
  formatComma?: boolean;
}) => {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });
  const prefersReducedMotion = useReducedMotion();
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    if (prefersReducedMotion) {
      setDisplayValue(target);
      return;
    }

    const controls = animate(0, target, {
      duration: 1.4,
      ease: SMOOTH_EASE,
      onUpdate: (latest) => {
        setDisplayValue(Math.round(latest));
      },
    });

    return () => controls.stop();
  }, [isInView, target, prefersReducedMotion]);

  const formatted = formatComma
    ? displayValue.toLocaleString('en-US')
    : String(displayValue);

  return (
    <span ref={ref} className="tabular-nums">
      {formatted}
      {suffix}
    </span>
  );
};

// --- Navigation Bar (Strict 3-Zone Top Bar Contract) ---

const Navbar = ({ lang, setLang }: { lang: Language; setLang: (l: Language) => void }) => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: lang === 'EN' ? 'Home' : 'হোম', path: '/' },
    { name: lang === 'EN' ? 'About' : 'পরিচিতি', path: '/about' },
    { name: lang === 'EN' ? 'Services' : 'সেবা', path: '/services' },
    { name: lang === 'EN' ? 'Journals' : 'জার্নাল', path: '/journals' },
    { name: lang === 'EN' ? 'Contact' : 'যোগাযোগ', path: '/contact' },
  ];

  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  return (
    <header className="fixed top-0 inset-x-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-3 md:gap-8 h-16 md:h-18">
          {/* Zone 1: Single-line Brand Wordmark */}
          <Link
            to="/"
            className="text-emerald-950 font-bold text-sm sm:text-base lg:text-lg tracking-tight truncate min-w-0 hover:text-emerald-800 transition-colors"
          >
            Prof. Dr. Md. Shahidullah Sikder
          </Link>

          {/* Zone 2: Clean Single-Line Navigation Links */}
          <nav
            aria-label="Primary Navigation"
            className="hidden md:flex items-center gap-7"
          >
            {navLinks.map((link) => {
              const active = location.pathname === link.path;
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`relative py-2 text-sm font-semibold whitespace-nowrap shrink-0 transition-colors ${
                    active
                      ? 'text-emerald-800'
                      : 'text-slate-600 hover:text-slate-900'
                  } ${lang === 'BN' ? 'lang-bn' : ''}`}
                >
                  {link.name}
                  {active && (
                    <motion.span
                      layoutId="nav-underline"
                      transition={{ duration: 0.2, ease: SMOOTH_EASE }}
                      className="absolute bottom-0 left-0 right-0 h-0.5 bg-emerald-800 rounded-full"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Zone 3: Language Toggle (Desktop) + Menu Trigger (Mobile) */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setLang(lang === 'EN' ? 'BN' : 'EN')}
              aria-label={lang === 'EN' ? 'Switch language to Bangla' : 'Switch language to English'}
              className="hidden md:inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-emerald-900 text-white text-xs font-semibold whitespace-nowrap shrink-0 hover:bg-emerald-800 transition-colors cursor-pointer"
            >
              <Globe size={14} />
              <span>{lang === 'EN' ? 'EN | বাংলা' : 'বাংলা | EN'}</span>
            </button>

            <button
              type="button"
              onClick={() => setIsOpen(!isOpen)}
              aria-expanded={isOpen}
              aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="md:hidden inline-flex items-center justify-center p-2 rounded-lg border border-slate-200 bg-white text-slate-800 hover:bg-slate-50 transition-colors cursor-pointer"
            >
              {isOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18, ease: SMOOTH_EASE }}
            className="md:hidden bg-white border-b border-slate-200 shadow-sm"
          >
            <nav className="px-4 py-4 space-y-1">
              {navLinks.map((link) => {
                const active = location.pathname === link.path;
                return (
                  <Link
                    key={link.path}
                    to={link.path}
                    onClick={() => setIsOpen(false)}
                    className={`block px-4 py-2.5 rounded-xl text-sm font-semibold transition-colors ${
                      active
                        ? 'bg-emerald-50 text-emerald-900'
                        : 'text-slate-700 hover:bg-slate-50'
                    } ${lang === 'BN' ? 'lang-bn' : ''}`}
                  >
                    {link.name}
                  </Link>
                );
              })}

              <div className="pt-3 mt-2 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => {
                    setLang(lang === 'EN' ? 'BN' : 'EN');
                    setIsOpen(false);
                  }}
                  className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-900 text-white text-xs font-semibold hover:bg-emerald-800 transition-colors cursor-pointer"
                >
                  <Globe size={14} />
                  <span>{lang === 'EN' ? 'Switch to বাংলা (BN)' : 'Switch to English (EN)'}</span>
                </button>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

// --- Footer ---

const Footer = ({ lang, setLang }: { lang: Language; setLang: (l: Language) => void }) => (
  <footer className={`bg-slate-950 text-slate-400 pt-16 pb-10 border-t border-slate-900 ${lang === 'BN' ? 'lang-bn' : ''}`}>
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
      <div className="space-y-4">
        <h2 className="text-white font-bold text-lg tracking-tight">
          Prof. Dr. Md. Shahidullah Sikder
        </h2>
        <p className="text-sm leading-relaxed text-slate-400">
          {lang === 'EN'
            ? 'Providing internationally acclaimed dermatological, venereological, and medical cosmetology care across Bangladesh and beyond, with special emphasis on preventive skin health.'
            : 'প্রতিরোধমূলক ত্বকের যত্ন এবং দীর্ঘমেয়াদী সুস্থতার উপর বিশেষ গুরুত্ব দিয়ে বাংলাদেশ ও আন্তর্জাতিক মানের উন্নত চর্মরোগ, যৌনরোগ ও কসমেটোলজি চিকিৎসা প্রদান করা হয়।'}
        </p>
        <div className="pt-1">
          <a
            href={FACEBOOK_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Official Facebook Page"
            className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-200 hover:bg-emerald-800 hover:border-emerald-700 hover:text-white transition-colors text-xs font-semibold"
          >
            <Facebook size={16} />
            <span>{lang === 'EN' ? 'Official Facebook' : 'অফিসিয়াল ফেসবুক'}</span>
          </a>
        </div>
      </div>

      <div>
        <h3 className="text-slate-200 font-semibold mb-5 text-sm">
          {lang === 'EN' ? 'Navigation' : 'দ্রুত লিঙ্ক'}
        </h3>
        <ul className="space-y-2.5 text-sm">
          {[
            { en: 'Home', bn: 'হোম', path: '/' },
            { en: 'About', bn: 'পরিচিতি', path: '/about' },
            { en: 'Services', bn: 'সেবা', path: '/services' },
            { en: 'Journals', bn: 'জার্নাল', path: '/journals' },
            { en: 'Contact', bn: 'যোগাযোগ', path: '/contact' },
          ].map((item) => (
            <li key={item.path}>
              <Link to={item.path} className="hover:text-emerald-400 transition-colors">
                {lang === 'EN' ? item.en : item.bn}
              </Link>
            </li>
          ))}
        </ul>
      </div>

      <div>
        <h3 className="text-slate-200 font-semibold mb-5 text-sm">
          {lang === 'EN' ? 'Clinical Focus' : 'চিকিৎসা সেবাসমূহ'}
        </h3>
        <ul className="space-y-2.5 text-sm">
          <li>{lang === 'EN' ? 'Acne & Laser Scar Care' : 'ব্রণ ও লেজার স্কার চিকিৎসা'}</li>
          <li>{lang === 'EN' ? 'Psoriasis & Eczema Care' : 'সোরিয়াসিস ও একজিমা ব্যবস্থাপনা'}</li>
          <li>{lang === 'EN' ? 'Medical Cosmetology & Peels' : 'মেডিকেল কসমেটোলজি ও পিল'}</li>
          <li>{lang === 'EN' ? 'PRP Therapy for Hair & Skin' : 'চুল ও ত্বকের পিআরপি থেরাপি'}</li>
          <li>{lang === 'EN' ? 'Preventive Dermatology' : 'প্রতিরোধমূলক চর্মরোগ চিকিৎসা'}</li>
        </ul>
      </div>

      <div className="space-y-4">
        <h3 className="text-slate-200 font-semibold mb-5 text-sm">
          {lang === 'EN' ? 'Chambers & Language' : 'চেম্বার ও ভাষা'}
        </h3>
        <div className="space-y-2 text-xs text-slate-400 tabular-nums">
          <p>
            <span className="text-slate-200 font-medium">Lab Science Diagnostic:</span>{' '}
            <a href="tel:+8801714533198" className="hover:text-emerald-400 transition-colors">
              01714-533198
            </a>
          </p>
          <p>
            <span className="text-slate-200 font-medium">Popular Diagnostic Centre:</span>{' '}
            <a href="tel:+8801986442110" className="hover:text-emerald-400 transition-colors">
              01986-442110
            </a>
          </p>
        </div>
        <button
          type="button"
          onClick={() => setLang(lang === 'EN' ? 'BN' : 'EN')}
          className="inline-flex items-center gap-2 text-sm text-slate-300 hover:text-white transition-colors cursor-pointer pt-2"
        >
          <Globe size={15} />
          <span>{lang === 'EN' ? 'Switch to Bangla (বাংলা)' : 'Switch to English'}</span>
        </button>
      </div>
    </div>

    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 pt-8 border-t border-slate-900 flex flex-col sm:flex-row justify-between items-center gap-3 text-xs text-slate-500 text-center sm:text-left">
      <p>
        &copy; {new Date().getFullYear()} Prof. Dr. Md. Shahidullah Sikder · MBBS, DCM, MD, FRCP (Glasgow, UK).
      </p>
      <p>
        {lang === 'EN' ? 'Dhanmondi, Dhaka-1205, Bangladesh' : 'ধানমন্ডি, ঢাকা-১২০৫, বাংলাদেশ'}{' '}
        <span aria-hidden="true">·</span>{' '}
        <span>
          {lang === 'EN' ? 'Built by ' : 'নির্মাণে '}
          <span className="text-slate-300 font-medium">Hashtore</span>
        </span>
      </p>
    </div>
  </footer>
);

// --- FAQ Section ---

const FAQSection = ({ lang }: { lang: Language }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className={`py-20 lg:py-24 bg-slate-50 border-t border-slate-200/70 ${lang === 'BN' ? 'lang-bn' : ''}`}>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 space-y-3">
          <div className="inline-flex p-3 bg-white border border-slate-200 text-emerald-800 rounded-2xl">
            <HelpCircle size={26} />
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
            {lang === 'EN' ? 'Frequently Asked Questions' : 'সাধারণ জিজ্ঞাসা'}
          </h2>
          <p className="text-slate-600 text-base max-w-xl mx-auto">
            {lang === 'EN'
              ? 'Essential details regarding consultation scheduling, chambers in Dhanmondi, and dermatological care.'
              : 'অ্যাপয়েন্টমেন্ট, ধানমন্ডি চেম্বারের সময়সূচী এবং চর্মরোগ চিকিৎসা সংক্রান্ত প্রয়োজনীয় তথ্য।'}
          </p>
        </div>

        <div className="space-y-3">
          {FAQS.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className={`bg-white border rounded-2xl overflow-hidden transition-colors ${
                  isOpen ? 'border-emerald-300' : 'border-slate-200/80 hover:border-slate-300'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="w-full flex items-center justify-between gap-3 p-4 sm:p-6 text-left cursor-pointer"
                >
                  <span className={`font-semibold text-slate-900 ${lang === 'BN' ? 'text-base sm:text-lg' : 'text-sm sm:text-lg'}`}>
                    {lang === 'EN' ? faq.q : faq.bnQ}
                  </span>
                  <ChevronDown
                    size={18}
                    className={`text-slate-500 shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-emerald-800' : ''
                    }`}
                  />
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.2, ease: SMOOTH_EASE }}
                      className="overflow-hidden"
                    >
                      <div className="px-4 sm:px-6 pb-4 sm:pb-6 pt-0 text-slate-600 leading-relaxed border-t border-slate-100">
                        <p className={`pt-3 sm:pt-4 ${lang === 'BN' ? 'text-sm sm:text-base' : 'text-sm sm:text-base'}`}>
                          {lang === 'EN' ? faq.a : faq.bnA}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

// --- Breadcrumb Navigation ---

const Breadcrumb = ({
  items,
  lang,
}: {
  items: { label: string; to?: string }[];
  lang: Language;
}) => (
  <nav aria-label="Breadcrumb" className="mb-5 sm:mb-6">
    <ol className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-slate-500">
      <li>
        <Link to="/" className="hover:text-emerald-800 transition-colors">
          {lang === 'EN' ? 'Home' : 'হোম'}
        </Link>
      </li>
      {items.map((item, idx) => (
        <React.Fragment key={idx}>
          <li aria-hidden="true" className="text-slate-400">
            <ChevronRight size={13} />
          </li>
          <li>
            {item.to ? (
              <Link to={item.to} className="hover:text-emerald-800 transition-colors">
                {item.label}
              </Link>
            ) : (
              <span className="text-slate-800 font-semibold" aria-current="page">
                {item.label}
              </span>
            )}
          </li>
        </React.Fragment>
      ))}
    </ol>
  </nav>
);

// --- Pages ---

const Home = ({ lang }: { lang: Language }) => {
  return (
    <div className={`pt-16 md:pt-18 ${lang === 'BN' ? 'lang-bn' : ''}`}>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-b from-emerald-50/60 via-white to-white py-10 sm:py-16 lg:py-24 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: SMOOTH_EASE }}
              className="lg:col-span-6 flex flex-col justify-center space-y-5 sm:space-y-6 min-w-0"
            >
              <div className="text-xs sm:text-sm font-semibold text-emerald-800 tracking-wide">
                {lang === 'EN'
                  ? 'Senior Dermatologist, Venereologist & Cosmetologist · Dhaka, Bangladesh'
                  : 'সিনিয়র চর্ম, যৌনরোগ ও কসমেটোলজি বিশেষজ্ঞ · ঢাকা, বাংলাদেশ'}
              </div>

              <h1 className="text-2xl sm:text-4xl lg:text-[3.1rem] font-extrabold text-slate-900 leading-[1.15] tracking-tight">
                {lang === 'EN'
                  ? 'Trusted Dermatology & Cosmetology with 40+ Years of Excellence'
                  : '৪০ বছরেরও বেশি অভিজ্ঞতায় নির্ভরযোগ্য চর্মরোগ ও কসমেটোলজি চিকিৎসা'}
              </h1>

              <p className="text-sm sm:text-lg text-slate-600 max-w-xl leading-relaxed">
                {lang === 'EN'
                  ? 'An internationally reputed specialist, Prof. Dr. Md. Shahidullah Sikder provides evidence-based diagnosis and personalized care for acute, chronic, preventive skin disorders, and modern medical cosmetology treatments across Bangladesh and beyond.'
                  : 'বাংলাদেশ ও আন্তর্জাতিক অঙ্গনে সুপরিচিত অধ্যাপক ড. মো. শহীদুল্লাহ সিকদার তীব্র, দীর্ঘস্থায়ী, প্রতিরোধমূলক চর্মরোগ এবং আধুনিক মেডিকেল কসমেটোলজি চিকিৎসার জন্য প্রমাণ-ভিত্তিক ও নির্ভরযোগ্য সেবা প্রদান করেন।'}
              </p>

              <div className="flex flex-wrap items-center gap-3 sm:gap-4 pt-1">
                <Link
                  to="/contact"
                  className="px-5 py-3 sm:px-7 sm:py-3.5 bg-emerald-900 text-white rounded-xl font-semibold hover:bg-emerald-800 transition-colors inline-flex items-center gap-2 text-xs sm:text-base whitespace-nowrap shrink-0"
                >
                  <span>{lang === 'EN' ? 'Book Consultation' : 'অ্যাপয়েন্টমেন্ট নিন'}</span>
                  <ArrowRight size={16} />
                </Link>
                <Link
                  to="/services"
                  className="px-5 py-3 sm:px-7 sm:py-3.5 bg-white text-slate-800 border border-slate-300 rounded-xl font-semibold hover:bg-slate-50 transition-colors inline-flex items-center text-xs sm:text-base whitespace-nowrap shrink-0"
                >
                  {lang === 'EN' ? 'Explore Services' : 'সেবাসমূহ দেখুন'}
                </Link>
              </div>

              <div className="pt-4 border-t border-slate-200/80 flex flex-wrap items-center gap-x-3 sm:gap-x-4 gap-y-1.5 text-xs sm:text-sm text-slate-500 font-medium">
                <span>MBBS (University of Chittagong, Bangladesh)</span>
                <span aria-hidden="true">·</span>
                <span>DCM (University of Dhaka, Bangladesh)</span>
                <span aria-hidden="true">·</span>
                <span>MD (Dermatology)</span>
                <span aria-hidden="true">·</span>
                <span>FRCP (Glasgow, UK)</span>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, ease: SMOOTH_EASE }}
              className="lg:col-span-6 flex min-w-0"
            >
              <div className="w-full rounded-2xl sm:rounded-3xl overflow-hidden border border-slate-200/80 bg-slate-100 shadow-sm h-[240px] sm:h-[360px] lg:h-auto lg:min-h-[460px]">
                <DoctorImage
                  driveId={DOCTOR_IMAGES.heroBanner}
                  alt="Prof. Dr. Md. Shahidullah Sikder - Senior Dermatologist, Venereologist & Cosmetologist in Dhaka, Bangladesh"
                  priority
                  width={1200}
                  height={800}
                  className="w-full h-full object-cover object-center"
                />
              </div>
            </motion.div>
          </div>

          {/* 4-Column Quantitative Proof Strip */}
          <div className="mt-8 sm:mt-12 lg:mt-16 grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-3 lg:gap-0 lg:border lg:border-slate-200/80 lg:rounded-2xl lg:bg-white lg:divide-x lg:divide-slate-200/80">
            <div className="p-3.5 sm:p-5 lg:p-7 rounded-xl border border-slate-200/80 bg-white lg:border-0 lg:rounded-none min-w-0">
              <div className="text-xl sm:text-2xl lg:text-3xl font-bold text-slate-900 tracking-tight tabular-nums">
                <AnimatedCounter target={40} suffix="+" formatComma={false} />
              </div>
              <div className="text-[11px] sm:text-sm text-slate-600 font-medium mt-1 leading-snug">
                {lang === 'EN' ? 'Years of Clinical Practice' : 'বছরের চিকিৎসা অভিজ্ঞতা'}
              </div>
            </div>

            <div className="p-3.5 sm:p-5 lg:p-7 rounded-xl border border-slate-200/80 bg-white lg:border-0 lg:rounded-none min-w-0">
              <div className="text-xl sm:text-2xl lg:text-3xl font-bold text-slate-900 tracking-tight tabular-nums">
                <AnimatedCounter target={500000} suffix="+" formatComma />
              </div>
              <div className="text-[11px] sm:text-sm text-slate-600 font-medium mt-1 leading-snug">
                {lang === 'EN' ? 'Local & International Patients' : 'দেশ-বিদেশের চিকিৎসাপ্রাপ্ত রোগী'}
              </div>
            </div>

            <div className="p-3.5 sm:p-5 lg:p-7 rounded-xl border border-slate-200/80 bg-white lg:border-0 lg:rounded-none min-w-0">
              <div className="text-xl sm:text-2xl lg:text-3xl font-bold text-slate-900 tracking-tight tabular-nums">
                <AnimatedCounter target={20} suffix="+" formatComma={false} />
              </div>
              <div className="text-[11px] sm:text-sm text-slate-600 font-medium mt-1 leading-snug">
                {lang === 'EN' ? 'Specialized Protocols' : 'বিশেষায়িত চিকিৎসা শাখা'}
              </div>
            </div>

            <div className="p-3.5 sm:p-5 lg:p-7 rounded-xl border border-slate-200/80 bg-white lg:border-0 lg:rounded-none min-w-0">
              <div className="text-xl sm:text-2xl lg:text-3xl font-bold text-slate-900 tracking-tight tabular-nums">
                Sat–Thu
              </div>
              <div className="text-[11px] sm:text-sm text-slate-600 font-medium mt-1 leading-snug">
                {lang === 'EN' ? 'Two Dhanmondi Chambers' : 'ধানমন্ডির দুটি চেম্বার'}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Physician Profile Brief */}
      <section className="py-20 lg:py-24 bg-slate-50 border-y border-slate-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
            <div className="lg:col-span-5 flex">
              <div className="w-full rounded-3xl overflow-hidden border border-slate-200 bg-white shadow-sm aspect-[4/5] lg:aspect-auto">
                <DoctorImage
                  driveId={DOCTOR_IMAGES.portraitPrimary}
                  alt="Prof. Dr. Md. Shahidullah Sikder, Senior Dermatologist, Venereologist and Cosmetologist in Dhaka"
                  width={800}
                  height={1000}
                  className="w-full h-full object-cover object-top"
                />
              </div>
            </div>

            <div className="lg:col-span-7 flex flex-col justify-center space-y-8">
              <div className="space-y-3">
                <div className="text-xs sm:text-sm font-semibold text-emerald-800">
                  {lang === 'EN' ? 'Clinical Leadership' : 'চিকিৎসা নেতৃত্ব ও পরিচিতি'}
                </div>
                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-slate-900 tracking-tight">
                  Prof. Dr. Md. Shahidullah Sikder
                </h2>
                <p className="text-emerald-800 font-semibold text-base sm:text-lg">
                  {lang === 'EN'
                    ? 'Senior Consultant Dermatologist, Venereologist & Cosmetologist'
                    : 'সিনিয়র কনসালটেন্ট চর্ম, যৌনরোগ ও কসমেটোলজি বিশেষজ্ঞ'}
                </p>
              </div>

              <p className="text-slate-600 leading-relaxed text-base sm:text-lg">
                {lang === 'EN'
                  ? 'His legacy of medical excellence built on four decades of clinical practice, research, and patient-centered care. Widely respected and reputed across Bangladesh & in the international arena, he specializes in diagnosing complex inflammatory, allergic, and chronic skin conditions alongside safe, evidence-based medical cosmetology.'
                  : 'তার চিকিৎসা শ্রেষ্ঠত্বের ইতিহাস চার দশকেরও বেশি সময়ের গবেষণা, নিষ্ঠা ও রোগী-কেন্দ্রিক সেবার ওপর ভিত্তি করে গড়ে উঠেছে। বাংলাদেশে এবং আন্তর্জাতিক অঙ্গনেও সুপরিচিত ও সমাদৃত এই বিশেষজ্ঞ জটিল চর্ম ও যৌনরোগের নির্ভুল চিকিৎসার পাশাপাশি নিরাপদ ও আধুনিক কসমেটোলজি সেবায় অনন্য অবদান রেখে চলেছেন।'}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  {
                    icon: <GraduationCap size={18} />,
                    title: 'MBBS · DCM · MD · FRCP',
                    sub:
                      lang === 'EN'
                        ? 'Chittagong & Dhaka Universities, BD & Glasgow, UK'
                        : 'চট্টগ্রাম ও ঢাকা বিশ্ববিদ্যালয়, বাংলাদেশ ও গ্লাসগো, যুক্তরাজ্য',
                  },
                  {
                    icon: <Briefcase size={18} />,
                    title:
                      lang === 'EN'
                        ? 'Lab Science Diagnostic & Popular Diagnostic Centre'
                        : 'ল্যাব সায়েন্স ডায়াগনস্টিক ও পপুলার ডায়াগনস্টিক সেন্টার',
                    sub: lang === 'EN' ? 'Dhanmondi Chambers (Sat–Thu)' : 'ধানমন্ডি চেম্বার (শনি–বৃহঃ)',
                  },
                  {
                    icon: <Users size={18} />,
                    title: lang === 'EN' ? '500,000+ Patients Served' : '৫ লক্ষাধিক রোগীর চিকিৎসা',
                    sub: lang === 'EN' ? 'Reputed in Bangladesh & globally' : 'বাংলাদেশ ও আন্তর্জাতিক অঙ্গনে সমাদৃত',
                  },
                  {
                    icon: <CheckCircle2 size={18} />,
                    title: lang === 'EN' ? 'Medical Cosmetology' : 'মেডিকেল কসমেটোলজি',
                    sub: lang === 'EN' ? 'Chemical peels, laser & PRP care' : 'পিল, লেজার ও পিআরপি চিকিৎসা',
                  },
                ].map((item, i) => (
                  <div
                    key={i}
                    className="flex items-start gap-3.5 p-4 rounded-2xl bg-white border border-slate-200/80"
                  >
                    <div className="p-2 rounded-lg bg-emerald-50 text-emerald-800 shrink-0 mt-0.5">
                      {item.icon}
                    </div>
                    <div>
                      <div className="font-semibold text-slate-900 text-sm">{item.title}</div>
                      <div className="text-xs text-slate-500 mt-0.5">{item.sub}</div>
                    </div>
                  </div>
                ))}
              </div>

              <div>
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 px-7 py-3.5 bg-slate-900 text-white rounded-xl font-semibold hover:bg-emerald-900 transition-colors text-sm sm:text-base whitespace-nowrap"
                >
                  <span>{lang === 'EN' ? 'Read Full Biography' : 'সম্পূর্ণ জীবনী পড়ুন'}</span>
                  <ChevronRight size={18} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Specialized Services Bento Preview */}
      <section className="py-20 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="space-y-3 max-w-2xl">
              <div className="text-xs sm:text-sm font-semibold text-emerald-800">
                {lang === 'EN' ? 'Specialized Care' : 'বিশেষায়িত চিকিৎসা'}
              </div>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-slate-900 tracking-tight">
                {lang === 'EN'
                  ? 'Dermatology, Venereology & Cosmetology Care'
                  : 'ত্বক, চুল, নখ ও কসমেটোলজির পূর্ণাঙ্গ চিকিৎসা'}
              </h2>
            </div>
            <Link
              to="/services"
              className="inline-flex items-center gap-2 text-emerald-900 font-semibold text-sm sm:text-base hover:text-emerald-700 transition-colors whitespace-nowrap shrink-0"
            >
              <span>{lang === 'EN' ? 'View All 20+ Services' : 'সকল ২০+ সেবা দেখুন'}</span>
              <ArrowRight size={18} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {SERVICES.filter((s) => ['1', '2', '8', '14', '16', '18'].includes(s.id)).map((service, idx) => (
              <motion.div
                key={service.id}
                whileHover={{ y: -3 }}
                transition={{ duration: 0.18, ease: SMOOTH_EASE }}
                className={`p-5 sm:p-7 rounded-2xl border border-slate-200/80 bg-white flex flex-col justify-between transition-shadow hover:shadow-md min-w-0 ${
                  idx === 0 ? 'md:col-span-2 lg:col-span-1 bg-emerald-50/30' : ''
                }`}
              >
                <div>
                  <div className="flex items-center justify-between text-xs text-slate-500 font-medium mb-3 sm:mb-4">
                    <span className="tabular-nums font-mono">0{idx + 1}</span>
                    <span>
                      {lang === 'EN'
                        ? service.category
                        : service.category === 'Acute'
                        ? 'তীব্র'
                        : service.category === 'Chronic'
                        ? 'দীর্ঘস্থায়ী'
                        : service.category === 'Cosmetology'
                        ? 'কসমেটোলজি'
                        : 'প্রতিরোধমূলক'}
                    </span>
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold text-slate-900 mb-2">
                    {lang === 'EN' ? service.title : service.bnTitle}
                  </h3>
                  <p className="text-slate-600 text-sm leading-relaxed">
                    {lang === 'EN' ? service.description : service.bnDescription}
                  </p>
                </div>

                <div className="pt-4 sm:pt-6 mt-4 sm:mt-6 border-t border-slate-100">
                  <Link
                    to="/services"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-800 hover:text-emerald-950 transition-colors"
                  >
                    <span>{lang === 'EN' ? 'Learn more' : 'বিস্তারিত জানুন'}</span>
                    <ArrowRight size={15} />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Editorial Banner (Image: banner) */}
      <section className="py-6 sm:py-10 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden border border-slate-200 min-h-[280px] sm:min-h-[380px] flex items-center">
            <DoctorImage
              driveId={DOCTOR_IMAGES.editorialBanner}
              alt="Prof. Dr. Md. Shahidullah Sikder Clinical Dermatology Consultation Banner in Dhanmondi, Dhaka"
              width={1400}
              height={700}
              className="absolute inset-0 w-full h-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-emerald-950/92 via-emerald-950/78 to-emerald-950/35" />
            <div className="relative z-10 p-6 sm:p-12 lg:p-16 max-w-2xl space-y-4 sm:space-y-5 text-white">
              <div className="text-xs sm:text-sm font-semibold text-emerald-300 tracking-wide">
                {lang === 'EN' ? 'Patient-Centered Care · Dhanmondi, Dhaka' : 'রোগী-কেন্দ্রিক সেবা · ধানমন্ডি, ঢাকা'}
              </div>
              <h2 className="text-xl sm:text-3xl lg:text-4xl font-bold leading-tight tracking-tight">
                {lang === 'EN'
                  ? 'Consult Directly at Lab Science Diagnostic or Popular Diagnostic Centre'
                  : 'ল্যাব সায়েন্স ডায়াগনস্টিক অথবা পপুলার ডায়াগনস্টিক সেন্টারে সরাসরি পরামর্শ নিন'}
              </h2>
              <p className="text-emerald-100/90 text-xs sm:text-base leading-relaxed">
                {lang === 'EN'
                  ? 'Available Saturday through Thursday with dedicated morning and evening consultation hours for accurate diagnosis and ongoing skin wellness.'
                  : 'শনিবার থেকে বৃহস্পতিবার সকাল ও বিকালের নির্ধারিত সময়ে নির্ভুল রোগ নির্ণয় ও ত্বকের সুস্বাস্থ্যের জন্য নিয়মিত পরামর্শ প্রদান করা হয়।'}
              </p>
              <div className="flex flex-wrap gap-3 pt-1">
                <Link
                  to="/contact"
                  className="px-5 py-2.5 sm:px-6 sm:py-3 bg-white text-emerald-950 rounded-xl font-semibold text-xs sm:text-sm hover:bg-emerald-50 transition-colors inline-flex items-center gap-2 whitespace-nowrap"
                >
                  <span>{lang === 'EN' ? 'View Chamber Schedules' : 'চেম্বারের সময়সূচী দেখুন'}</span>
                  <ArrowRight size={15} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <FAQSection lang={lang} />
    </div>
  );
};

const About = ({ lang }: { lang: Language }) => {
  const degrees = [
    { title: 'MBBS', desc: 'University of Chittagong, Bangladesh' },
    { title: 'DCM', desc: 'University of Dhaka, Bangladesh' },
    { title: 'MD (Dermatology)', desc: 'IPGMR (now BSMMU)' },
    { title: 'FRCP (Glasgow, UK)', desc: 'Royal College of Physicians' },
  ];

  return (
    <div className={`pt-24 md:pt-28 pb-20 sm:pb-24 bg-white ${lang === 'BN' ? 'lang-bn' : ''}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 sm:space-y-20">
        <div>
          <Breadcrumb items={[{ label: lang === 'EN' ? 'About' : 'পরিচিতি' }]} lang={lang} />
          {/* Biography Top Split */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-start">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: SMOOTH_EASE }}
            className="lg:col-span-5 space-y-5 sm:space-y-6 min-w-0"
          >
            <div className="space-y-2">
              <div className="text-xs sm:text-sm font-semibold text-emerald-800">
                {lang === 'EN' ? 'Professional Biography' : 'পেশাগত পরিচিতি'}
              </div>
              <h1 className="text-2xl sm:text-4xl lg:text-[2.5rem] font-extrabold text-slate-900 leading-[1.12] tracking-tight">
                Prof. Dr. Md. Shahidullah Sikder
              </h1>
            </div>

            <div className="w-full rounded-2xl sm:rounded-3xl overflow-hidden border border-slate-200 bg-slate-100 shadow-sm">
              <DoctorImage
                driveId={DOCTOR_IMAGES.portraitSecondary}
                alt="Prof. Dr. Md. Shahidullah Sikder Senior Dermatologist, Venereologist and Cosmetologist"
                priority
                className="w-full h-auto block"
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.05, ease: SMOOTH_EASE }}
            className="lg:col-span-7 flex flex-col justify-center space-y-5 sm:space-y-6 min-w-0"
          >
            <blockquote className="p-5 sm:p-6 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-2">
              <Quote size={18} className="text-emerald-800" />
              <p className="text-base sm:text-xl text-slate-800 font-medium italic leading-relaxed">
                {lang === 'EN'
                  ? 'Preventive dermatology and ethical medical cosmetology form his cornerstone for long-term skin health and patient confidence.'
                  : 'প্রতিরোধমূলক চর্মরোগ বিজ্ঞান ও নিরাপদ মেডিকেল কসমেটোলজি দীর্ঘমেয়াদী সুস্থতা ও রোগীর আত্মবিশ্বাসের জন্য তার মূল ভিত্তি।'}
              </p>
            </blockquote>

            <div className="space-y-4 text-slate-600 leading-relaxed text-sm sm:text-lg">
              <p>
                {lang === 'EN'
                  ? 'He is an internationally reputed senior dermatologist, venereologist, and cosmetologist with more than 40 years of profound clinical experience in Bangladesh and the global medical community. Having treated over 500,000 patients from home and abroad, he has earned enduring trust for diagnostic accuracy, ethical aesthetic care, and compassionate treatment.'
                  : 'তিনি বাংলাদেশ ও আন্তর্জাতিক অঙ্গনে ৪০ বছরেরও বেশি অভিজ্ঞতাসম্পন্ন একজন অত্যন্ত সুপরিচিত ও সমাদৃত সিনিয়র চর্ম, যৌনরোগ ও কসমেটোলজি বিশেষজ্ঞ। দেশ-বিদেশের ৫ লক্ষাধিক রোগীকে সেবা প্রদান করে তিনি নির্ভুল রোগ নির্ণয়, নিরাপদ কসমেটোলজি ও সহমর্মী চিকিৎসার জন্য ব্যাপক আস্থা অর্জন করেছেন।'}
              </p>
              <p>
                {lang === 'EN'
                  ? 'His distinguished academic credentials include MBBS from the University of Chittagong, Bangladesh, DCM from the University of Dhaka, Bangladesh, MD in Dermatology, and FRCP from Glasgow, UK, reflecting strong international clinical recognition. His ongoing dedication to medical research continues to advance evidence-based care for chronic inflammatory disorders as well as modern cosmetology procedures.'
                  : 'তার শিক্ষাগত যোগ্যতার মধ্যে রয়েছে এমবিবিএস (চট্টগ্রাম বিশ্ববিদ্যালয়, বাংলাদেশ), ডিসিএম (ঢাকা বিশ্ববিদ্যালয়, বাংলাদেশ), এমডি (ডার্মাটোলজি) এবং এফআরসিপি (গ্লাসগো, যুক্তরাজ্য), যা তার আন্তর্জাতিক স্বীকৃতির উজ্জ্বল প্রমাণ। গবেষণার প্রতি তার প্রতিশ্রুতি দীর্ঘস্থায়ী চর্মরোগ এবং আধুনিক কসমেটোলজি চিকিৎসায় গুরুত্বপূর্ণ ভূমিকা রাখছে।'}
              </p>
              <div className="p-5 sm:p-6 rounded-2xl bg-emerald-50/80 border border-emerald-200/90 space-y-2.5">
                <div className="flex items-center gap-2 text-emerald-900 font-bold text-xs sm:text-sm tracking-wide">
                  <Award size={17} className="text-emerald-800 shrink-0" />
                  <span>
                    {lang === 'EN'
                      ? 'Academic & Institutional Leadership'
                      : 'প্রাতিষ্ঠানিক নেতৃত্ব ও সম্মাননা'}
                  </span>
                </div>
                <p className="text-slate-800 font-medium leading-relaxed text-sm sm:text-base">
                  {lang === 'EN'
                    ? 'He has held key leadership positions at Bangladesh Medical University, serving as Professor, Chairman, and Head of the Department of Dermatology and Venereology, as well as Pro Vice-Chancellor of the University. He is also the President of the Bangladesh Academy of Dermatology.'
                    : 'এছাড়াও তিনি বাংলাদেশ মেডিকেল বিশ্ববিদ্যালয়ে চর্ম ও যৌনরোগ বিভাগের অধ্যাপক, চেয়ারম্যান ও বিভাগীয় প্রধান এবং বিশ্ববিদ্যালয়ের প্রো-ভাইস চ্যান্সেলর হিসেবে গুরুত্বপূর্ণ দায়িত্ব পালন করেছেন। বর্তমানে তিনি বাংলাদেশ একাডেমি অব ডার্মাটোলজির প্রেসিডেন্ট হিসেবে দায়িত্ব পালন করছেন।'}
                </p>
              </div>
            </div>

            <div className="pt-1 flex flex-wrap items-center gap-4">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-6 py-3 sm:px-7 sm:py-3.5 bg-emerald-900 text-white font-semibold rounded-xl hover:bg-emerald-800 transition-colors text-xs sm:text-base whitespace-nowrap"
              >
                <span>{lang === 'EN' ? 'Schedule Appointment' : 'অ্যাপয়েন্টমেন্ট নিন'}</span>
                <ArrowRight size={17} />
              </Link>
              <Link
                to="/services"
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-emerald-900 hover:text-emerald-700 transition-colors"
              >
                <span>{lang === 'EN' ? 'View Clinical Services' : 'চিকিৎসা সেবাসমূহ দেখুন'}</span>
                <ChevronRight size={15} />
              </Link>
            </div>
          </motion.div>
          </div>
        </div>

        {/* Landscape Clinical Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-0 lg:gap-8 items-center rounded-2xl sm:rounded-3xl border border-slate-200/80 bg-slate-50 overflow-hidden">
          <div className="lg:col-span-7 h-56 sm:h-96 lg:h-[420px]">
            <DoctorImage
              driveId={DOCTOR_IMAGES.landscape}
              alt="Prof. Dr. Md. Shahidullah Sikder Clinical Dermatology and Cosmetology Consultation"
              width={1200}
              height={800}
              className="w-full h-full object-cover object-center"
            />
          </div>
          <div className="lg:col-span-5 p-5 sm:p-8 lg:p-10 space-y-3 sm:space-y-4 min-w-0">
            <div className="text-xs font-semibold text-emerald-800">
              {lang === 'EN' ? 'Dermatology & Cosmetology' : 'চর্মরোগ ও কসমেটোলজি'}
            </div>
            <h2 className="text-xl sm:text-3xl font-bold text-slate-900 tracking-tight">
              {lang === 'EN'
                ? 'Precision Diagnosis & Personalized Protocols'
                : 'নির্ভুল রোগ নির্ণয় ও ব্যক্তিগতকৃত চিকিৎসা'}
            </h2>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              {lang === 'EN'
                ? 'Every consultation combines thorough clinical evaluation with tailored dermatology and cosmetology treatment plans designed for South Asian skin types and tropical environmental factors.'
                : 'প্রতিটি রোগীর ত্বকের ধরন এবং বাংলাদেশের আবহাওয়া বিবেচনায় নিয়ে আধুনিক ও কার্যকর চর্মরোগ ও কসমেটোলজি চিকিৎসা পরিকল্পনা তৈরি করা হয়।'}
            </p>
          </div>
        </div>

        {/* Academic Foundations & Clinical Focus */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          <div className="bg-slate-50 p-5 sm:p-8 lg:p-10 rounded-2xl sm:rounded-3xl space-y-5 sm:space-y-6 border border-slate-200/80 min-w-0">
            <h2 className="text-lg sm:text-2xl text-slate-900 flex items-center gap-3 font-bold">
              <GraduationCap className="text-emerald-800 shrink-0" size={24} />
              <span>{lang === 'EN' ? 'Academic Foundations' : 'একাডেমিক যোগ্যতা'}</span>
            </h2>
            <div className="divide-y divide-slate-200">
              {degrees.map((item, i) => (
                <div
                  key={item.title}
                  className="py-3.5 sm:py-4 flex flex-col sm:flex-row sm:justify-between sm:items-center gap-1"
                >
                  <div className="flex items-center gap-2.5 sm:gap-3">
                    <span className="text-xs font-mono text-emerald-800 tabular-nums font-semibold">
                      0{i + 1}.
                    </span>
                    <span className="font-bold text-slate-900 text-sm sm:text-lg">
                      {item.title}
                    </span>
                  </div>
                  <span className="text-slate-600 text-xs sm:text-sm font-medium pl-6 sm:pl-0">
                    {item.desc}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-emerald-950 text-white p-5 sm:p-8 lg:p-10 rounded-2xl sm:rounded-3xl space-y-6 flex flex-col justify-between min-w-0">
            <div className="space-y-3 sm:space-y-4">
              <h2 className="text-lg sm:text-2xl flex items-center gap-3 font-bold tracking-wide">
                <Heart className="text-emerald-300 shrink-0" size={24} />
                <span>{lang === 'EN' ? 'Clinical Focus' : 'ক্লিনিকাল প্রতিশ্রুতি'}</span>
              </h2>
              <p className="text-emerald-100/90 leading-relaxed text-sm sm:text-lg tracking-wide">
                {lang === 'EN'
                  ? 'He specializes in treating acute and chronic skin diseases—including psoriasis, vitiligo, eczema, hair loss, hyperpigmentation, and other cosmetic dermatological disorders—alongside evidence-based medical cosmetology such as chemical peels, laser scar revision, PRP therapy, and non-surgical skin rejuvenation.'
                  : 'তিনি সোরিয়াসিস, শ্বেতী রোগ, একজিমা, চুল পড়া, হাইপারপিগমেন্টেশন এবং অন্যান্য কসমেটিক ডার্মাটোলজিক্যাল সমস্যার পাশাপাশি কেমিক্যাল পিল, লেজার স্কার রিভিশন, পিআরপি থেরাপি ও অ্যান্টি-এজিংসহ আধুনিক মেডিকেল কসমেটোলজি চিকিৎসা প্রদান করেন।'}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:gap-4 pt-2 sm:pt-4">
              <div className="p-4 sm:p-5 bg-emerald-900/80 rounded-xl sm:rounded-2xl border border-emerald-800">
                <div className="text-2xl sm:text-3xl font-bold tabular-nums">
                  <AnimatedCounter target={40} suffix="+" formatComma={false} />
                </div>
                <div className="text-[11px] sm:text-xs font-medium text-emerald-200 mt-1">
                  {lang === 'EN' ? 'Years of Experience' : 'বছরের অভিজ্ঞতা'}
                </div>
              </div>
              <div className="p-4 sm:p-5 bg-emerald-900/80 rounded-xl sm:rounded-2xl border border-emerald-800">
                <div className="text-2xl sm:text-3xl font-bold tabular-nums">
                  <AnimatedCounter target={500} suffix="k+" formatComma={false} />
                </div>
                <div className="text-[11px] sm:text-xs font-medium text-emerald-200 mt-1">
                  {lang === 'EN' ? 'Patients Treated' : 'চিকিৎসাপ্রাপ্ত রোগী'}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const Services = ({ lang }: { lang: Language }) => {
  const [selectedCategory, setSelectedCategory] = useState<
    'All' | 'Acute' | 'Chronic' | 'Preventive' | 'Cosmetology'
  >('All');

  const filterTabs: {
    id: 'All' | 'Acute' | 'Chronic' | 'Preventive' | 'Cosmetology';
    en: string;
    bn: string;
  }[] = [
    { id: 'All', en: 'All Services', bn: 'সকল সেবা' },
    { id: 'Acute', en: 'Acute Conditions', bn: 'তীব্র চর্মরোগ' },
    { id: 'Chronic', en: 'Chronic Care', bn: 'দীর্ঘস্থায়ী রোগ' },
    { id: 'Preventive', en: 'Preventive', bn: 'প্রতিরোধমূলক' },
    { id: 'Cosmetology', en: 'Cosmetology', bn: 'কসমেটোলজি' },
  ];

  const filteredServices =
    selectedCategory === 'All'
      ? SERVICES
      : SERVICES.filter((s) => s.category === selectedCategory);

  return (
    <div className={`pt-24 md:pt-28 pb-20 sm:pb-24 bg-white min-h-screen ${lang === 'BN' ? 'lang-bn' : ''}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumb items={[{ label: lang === 'EN' ? 'Services' : 'সেবাসমূহ' }]} lang={lang} />
        <div className="max-w-3xl mb-8 sm:mb-12 space-y-3 sm:space-y-4">
          <div className="text-xs sm:text-sm font-semibold text-emerald-800">
            {lang === 'EN' ? 'Clinical & Aesthetic Services' : 'চর্মরোগ ও কসমেটোলজি সেবাসমূহ'}
          </div>
          <h1 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight leading-[1.12]">
            {lang === 'EN'
              ? 'Dermatology, Venereology & Cosmetology Services'
              : 'চর্মরোগ, যৌনরোগ ও কসমেটোলজি চিকিৎসার ক্ষেত্র'}
          </h1>
          <p className="text-sm sm:text-lg text-slate-600 leading-relaxed">
            {lang === 'EN'
              ? 'Widely respected across Bangladesh and in the international arena, he offers multi-disciplinary dermatological, venereological, and medical cosmetology care across 20+ specialized areas using modern diagnostic and aesthetic protocols.'
              : 'বাংলাদেশ ও আন্তর্জাতিক অঙ্গনে সুপরিচিত এই চিকিৎসক আধুনিক ডায়াগনস্টিক ও নান্দনিক প্রোটোকল ব্যবহার করে ২০টিরও বেশি বিশেষায়িত ক্ষেত্রে চর্ম, যৌনরোগ ও কসমেটোলজির বহুমুখী সেবা প্রদান করেন।'}
          </p>
        </div>

        {/* Interactive Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter dermatology and cosmetology services by category"
          className="flex flex-wrap items-center gap-1 p-1.5 bg-slate-100 rounded-xl mb-8 sm:mb-12 border border-slate-200/80 w-full sm:w-fit"
        >
          {filterTabs.map((tab) => {
            const active = selectedCategory === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(tab.id)}
                className={`px-3 py-1.5 sm:px-4 sm:py-2 text-xs sm:text-sm font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-white text-emerald-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {lang === 'EN' ? tab.en : tab.bn}
              </button>
            );
          })}
        </div>

        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6"
        >
          {filteredServices.map((service, idx) => (
            <motion.article
              layout
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25, delay: Math.min(idx * 0.03, 0.2), ease: SMOOTH_EASE }}
              key={service.id}
              className="p-5 sm:p-7 bg-white border border-slate-200/80 rounded-2xl hover:border-emerald-300 transition-colors flex flex-col justify-between min-w-0"
            >
              <div>
                <div className="flex items-center justify-between text-xs text-slate-500 font-medium mb-4">
                  <span className="font-mono tabular-nums">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span>
                    {lang === 'EN'
                      ? service.category === 'Cosmetology'
                        ? 'Cosmetology'
                        : `${service.category} Care`
                      : service.category === 'Acute'
                      ? 'তীব্র চর্মরোগ'
                      : service.category === 'Chronic'
                      ? 'দীর্ঘস্থায়ী রোগ'
                      : service.category === 'Cosmetology'
                      ? 'কসমেটোলজি সেবা'
                      : 'প্রতিরোধমূলক'}
                  </span>
                </div>
                <div className="w-11 h-11 rounded-xl bg-emerald-50 text-emerald-800 flex items-center justify-center mb-5">
                  <Stethoscope size={22} />
                </div>
                <h2 className="text-xl font-bold text-slate-900 mb-3 leading-snug">
                  {lang === 'EN' ? service.title : service.bnTitle}
                </h2>
                <p className="text-slate-600 text-sm leading-relaxed">
                  {lang === 'EN' ? service.description : service.bnDescription}
                </p>
              </div>

              <div className="pt-5 mt-6 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                <span>
                  {lang === 'EN' ? 'Evidence-based protocol' : 'প্রমাণ-ভিত্তিক প্রোটোকল'}
                </span>
                <Link
                  to="/contact"
                  className="text-emerald-800 font-semibold hover:text-emerald-950 inline-flex items-center gap-1"
                >
                  <span>{lang === 'EN' ? 'Consult' : 'পরামর্শ'}</span>
                  <ArrowRight size={13} />
                </Link>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </div>
  );
};

const Journals = ({ lang }: { lang: Language }) => {
  return (
    <div className={`pt-24 md:pt-28 pb-20 sm:pb-24 bg-slate-50 min-h-screen ${lang === 'BN' ? 'lang-bn' : ''}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumb items={[{ label: lang === 'EN' ? 'Medical Journals' : 'মেডিকেল জার্নাল' }]} lang={lang} />
        <div className="max-w-3xl mb-10 sm:mb-14 space-y-3 sm:space-y-4">
          <div className="text-xs sm:text-sm font-semibold text-emerald-800">
            {lang === 'EN' ? 'Publications & Insights' : 'প্রকাশনা ও গবেষণা'}
          </div>
          <h1 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight leading-[1.12]">
            {lang === 'EN' ? 'Medical Journals' : 'মেডিকেল জার্নাল'}
          </h1>
          <p className="text-sm sm:text-lg text-slate-600 leading-relaxed">
            {lang === 'EN'
              ? 'Internationally reputed for his clinical expertise, he explores evidence-based advances in dermatology, venereology, and medical cosmetology while sharing educational guidance for patients.'
              : 'জাতীয় ও আন্তর্জাতিক অঙ্গনে সুপরিচিত এই বিশেষজ্ঞ ক্লিনিকাল চর্মরোগ বিজ্ঞান ও মেডিকেল কসমেটোলজির আধুনিক অগ্রগতি এবং রোগীদের জন্য সচেতনতামূলক নির্দেশনা এখানে বিশ্লেষণ করেন।'}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {ARTICLES.map((article, idx) => (
            <motion.article
              key={article.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: idx * 0.06, ease: SMOOTH_EASE }}
              className="bg-white rounded-2xl border border-slate-200/80 p-5 sm:p-8 flex flex-col justify-between hover:border-emerald-300 transition-colors min-w-0"
            >
              <div>
                {/* Unboxed clean metadata with typographic separators */}
                <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 font-medium mb-4">
                  <span className="text-emerald-800 font-semibold">
                    {lang === 'EN' ? article.category : article.bnCategory}
                  </span>
                  <span aria-hidden="true">·</span>
                  <time dateTime={article.datePublished}>
                    {lang === 'EN' ? article.date : article.bnDate}
                  </time>
                  <span aria-hidden="true">·</span>
                  <span>{lang === 'EN' ? article.readTime : article.bnReadTime}</span>
                </div>

                <h2 className="text-xl font-bold text-slate-900 mb-3 leading-snug">
                  <Link
                    to={`/journals/${article.slug}`}
                    className="hover:text-emerald-800 transition-colors"
                  >
                    {lang === 'EN' ? article.title : article.bnTitle}
                  </Link>
                </h2>
                <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                  {lang === 'EN' ? article.excerpt : article.bnExcerpt}
                </p>
              </div>

              <div className="pt-6 mt-6 border-t border-slate-100 flex items-center justify-between gap-3">
                <Link
                  to={`/journals/${article.slug}`}
                  className="inline-flex items-center gap-2 text-emerald-800 font-semibold text-sm hover:text-emerald-950 transition-colors"
                >
                  <BookOpen size={16} />
                  <span>{lang === 'EN' ? 'Read Publication' : 'প্রকাশনা পড়ুন'}</span>
                  <ArrowRight size={15} />
                </Link>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </div>
  );
};

const JournalArticlePage = ({ lang }: { lang: Language }) => {
  const { slug } = useParams<{ slug: string }>();
  const article = ARTICLES.find((a) => a.slug === slug);

  if (!article) {
    return <NotFound lang={lang} />;
  }

  return (
    <div className={`pt-24 md:pt-28 pb-20 sm:pb-24 bg-slate-50 min-h-screen ${lang === 'BN' ? 'lang-bn' : ''}`}>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumb
          items={[
            { label: lang === 'EN' ? 'Medical Journals' : 'মেডিকেল জার্নাল', to: '/journals' },
            { label: lang === 'EN' ? article.title : article.bnTitle },
          ]}
          lang={lang}
        />

        <article className="bg-white rounded-2xl sm:rounded-3xl border border-slate-200/80 p-6 sm:p-10 lg:p-12 shadow-xs">
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 font-medium mb-4">
            <span className="text-emerald-800 font-semibold">
              {lang === 'EN' ? article.category : article.bnCategory}
            </span>
            <span aria-hidden="true">·</span>
            <time dateTime={article.datePublished}>
              {lang === 'EN' ? article.date : article.bnDate}
            </time>
            <span aria-hidden="true">·</span>
            <span>{lang === 'EN' ? article.readTime : article.bnReadTime}</span>
          </div>

          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 mb-5 leading-tight tracking-tight">
            {lang === 'EN' ? article.title : article.bnTitle}
          </h1>

          {/* Medical E-E-A-T Authorship & Clinical Review Metadata */}
          <div className="p-4 sm:p-5 rounded-2xl bg-slate-50 border border-slate-200/80 mb-8 space-y-1.5 text-xs sm:text-sm text-slate-600">
            <div>
              <span className="font-semibold text-slate-800">
                {lang === 'EN' ? 'Author: ' : 'লেখক: '}
              </span>
              <Link to="/about" className="text-emerald-800 hover:underline font-medium">
                {lang === 'EN' ? article.author : article.bnAuthor}
              </Link>
            </div>
            <div>
              <span className="font-semibold text-slate-800">
                {lang === 'EN' ? 'Medical Review: ' : 'ক্লিনিকাল পর্যালোচনা: '}
              </span>
              <span>{lang === 'EN' ? article.medicalReviewer : article.bnMedicalReviewer}</span>
            </div>
          </div>

          <div className="space-y-5 text-slate-700 text-base sm:text-lg leading-relaxed">
            {(lang === 'EN' ? article.content : article.bnContent).map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>

          {/* Credible Clinical References */}
          <section className="mt-10 pt-6 border-t border-slate-200">
            <h2 className="text-sm font-bold text-slate-900 mb-3">
              {lang === 'EN' ? 'Medical References & Clinical Guidelines' : 'চিকিৎসা তথ্যসূত্র ও গাইডলাইন'}
            </h2>
            <ul className="space-y-2 text-xs sm:text-sm text-slate-600">
              {article.references.map((ref) => (
                <li key={ref.url} className="flex items-start gap-2">
                  <ExternalLink size={14} className="text-emerald-800 shrink-0 mt-1" />
                  <a
                    href={ref.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-emerald-800 underline underline-offset-2"
                  >
                    {ref.title} — {ref.source}
                  </a>
                </li>
              ))}
            </ul>
          </section>

          <div className="mt-8 pt-6 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4">
            <Link
              to="/journals"
              className="inline-flex items-center gap-2 text-sm font-semibold text-slate-700 hover:text-emerald-900 transition-colors"
            >
              <ArrowLeft size={16} />
              <span>{lang === 'EN' ? 'All Medical Journals' : 'সকল জার্নাল দেখুন'}</span>
            </Link>
            <Link
              to="/contact"
              className="px-5 py-2.5 bg-emerald-900 text-white rounded-xl text-sm font-semibold hover:bg-emerald-800 transition-colors inline-flex items-center gap-2"
            >
              <span>{lang === 'EN' ? 'Book Consultation' : 'পরামর্শ নিন'}</span>
              <ArrowRight size={15} />
            </Link>
          </div>
        </article>
      </div>
    </div>
  );
};

const Contact = ({ lang }: { lang: Language }) => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [chamber, setChamber] = useState('Lab Science Diagnostic');
  const [message, setMessage] = useState('');
  const [serverError, setServerError] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setServerError(true);
  };

  return (
    <div className={`pt-24 md:pt-28 pb-20 sm:pb-24 bg-white ${lang === 'BN' ? 'lang-bn' : ''}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumb items={[{ label: lang === 'EN' ? 'Contact & Chambers' : 'যোগাযোগ ও চেম্বার' }]} lang={lang} />
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14">
          {/* Left Column: Chamber Locations */}
          <div className="lg:col-span-5 space-y-5 sm:space-y-6 min-w-0">
            <div className="space-y-2.5 sm:space-y-3">
              <div className="text-xs sm:text-sm font-semibold text-emerald-800">
                {lang === 'EN' ? 'Chambers in Dhanmondi, Dhaka' : 'ধানমন্ডি, ঢাকার চেম্বারসমূহ'}
              </div>
              <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
                {lang === 'EN' ? 'Contact & Chambers' : 'যোগাযোগ ও চেম্বার'}
              </h1>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                {lang === 'EN'
                  ? 'Find chamber locations, visiting hours, or call directly for appointment booking.'
                  : 'চেম্বারের ঠিকানা, দেখার সময়সূচী দেখুন অথবা অ্যাপয়েন্টমেন্টের জন্য সরাসরি কল করুন।'}
              </p>
            </div>

            <div className="space-y-4 sm:space-y-5">
              {CHAMBERS.map((loc) => (
                <div
                  key={loc.id}
                  className="bg-slate-50 p-5 sm:p-7 rounded-2xl border border-slate-200/80 hover:border-emerald-300 transition-colors min-w-0"
                >
                  <div className="flex items-start gap-3.5 sm:gap-4 min-w-0">
                    <div className="p-2.5 sm:p-3 bg-emerald-100 text-emerald-900 rounded-xl shrink-0">
                      <MapPin size={20} />
                    </div>
                    <div className="space-y-1.5 sm:space-y-2 min-w-0">
                      <h2 className="text-lg sm:text-xl font-bold text-slate-900">
                        {lang === 'EN' ? loc.name : loc.bnName}
                      </h2>
                      <p className="text-slate-600 text-xs sm:text-base leading-relaxed break-words">
                        {lang === 'EN' ? loc.address : loc.bnAddress}
                      </p>
                      <div className="flex items-center gap-2 text-emerald-900 font-semibold text-xs sm:text-sm pt-0.5 tabular-nums">
                        <Calendar size={14} className="shrink-0" />
                        <span>{lang === 'EN' ? loc.daysHours : loc.bnDaysHours}</span>
                      </div>
                      <div className="pt-0.5 space-y-1">
                        <a
                          href={loc.phoneHref}
                          className="inline-flex items-center gap-2 text-sm font-bold text-slate-900 hover:text-emerald-800 transition-colors tabular-nums"
                        >
                          <Phone size={14} className="text-emerald-800 shrink-0" />
                          <span>{loc.phoneDisplay}</span>
                        </a>
                        <div className="text-[11px] sm:text-xs text-slate-500 tabular-nums">
                          <span>{lang === 'EN' ? 'Hospital Hotline: ' : 'হাসপাতাল হটলাইন: '}</span>
                          <a
                            href={loc.hotlineHref}
                            className="hover:text-slate-700 transition-colors"
                          >
                            {loc.hotlineDisplay}
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Doctor at Chamber Photo */}
            <div className="rounded-2xl overflow-hidden border border-slate-200 bg-slate-100">
              <div className="aspect-[16/10]">
                <DoctorImage
                  driveId={DOCTOR_IMAGES.chamber}
                  alt="Prof. Dr. Md. Shahidullah Sikder consulting at his Dhanmondi chamber in Dhaka"
                  width={1200}
                  height={750}
                  className="w-full h-full object-cover object-center"
                />
              </div>
              <div className="px-4 sm:px-5 py-3 bg-slate-50 border-t border-slate-200/80 flex items-center justify-between gap-2 text-xs text-slate-600 font-medium">
                <span className="truncate">
                  {lang === 'EN'
                    ? 'Consultation Chamber · Dhanmondi'
                    : 'চেম্বার কনসালটেশন · ধানমন্ডি'}
                </span>
                <span className="inline-flex items-center gap-1.5 text-emerald-800 font-semibold shrink-0">
                  <Clock size={13} />
                  <span>{lang === 'EN' ? 'Sat – Thu' : 'শনি – বৃহঃ'}</span>
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: Direct Channels & Appointment Request Form */}
          <div className="lg:col-span-7 space-y-6 sm:space-y-8 min-w-0">
            <div className="p-5 sm:p-8 lg:p-10 bg-emerald-950 text-white rounded-2xl sm:rounded-3xl space-y-6 sm:space-y-8">
              <div className="space-y-2">
                <h2 className="text-xl sm:text-3xl font-bold tracking-tight">
                  {lang === 'EN' ? 'Direct Chamber Numbers & Inquiries' : 'সরাসরি যোগাযোগ ও তথ্য'}
                </h2>
                <p className="text-emerald-100/90 text-xs sm:text-base max-w-xl">
                  {lang === 'EN'
                    ? 'Call the respective chamber desk directly during consultation hours, or connect via email and Facebook.'
                    : 'অ্যাপয়েন্টমেন্টের জন্য সংশ্লিষ্ট চেম্বারের নম্বরে সরাসরি কল করুন অথবা ইমেইল ও ফেসবুকে যোগাযোগ করুন।'}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                <a
                  href="tel:+8801714533198"
                  className="flex items-center gap-3.5 p-3.5 sm:p-4 rounded-xl sm:rounded-2xl bg-emerald-900/80 border border-emerald-800 hover:bg-emerald-900 transition-colors min-w-0"
                >
                  <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-emerald-800 flex items-center justify-center shrink-0">
                    <Phone size={18} />
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs text-emerald-300 font-medium truncate">
                      {lang === 'EN' ? 'Lab Science Diagnostic' : 'ল্যাব সায়েন্স ডায়াগনস্টিক'}
                    </div>
                    <div className="text-base sm:text-lg font-bold tracking-tight tabular-nums">
                      01714-533198
                    </div>
                  </div>
                </a>

                <a
                  href="tel:+8801986442110"
                  className="flex items-center gap-3.5 p-3.5 sm:p-4 rounded-xl sm:rounded-2xl bg-emerald-900/80 border border-emerald-800 hover:bg-emerald-900 transition-colors min-w-0"
                >
                  <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-emerald-800 flex items-center justify-center shrink-0">
                    <Phone size={18} />
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs text-emerald-300 font-medium truncate">
                      {lang === 'EN' ? 'Popular Diagnostic Centre' : 'পপুলার ডায়াগনস্টিক সেন্টার'}
                    </div>
                    <div className="text-base sm:text-lg font-bold tracking-tight tabular-nums">
                      01986-442110
                    </div>
                  </div>
                </a>
              </div>

              <div className="text-[11px] sm:text-xs text-emerald-200/75 tabular-nums">
                <span>{lang === 'EN' ? 'Hospital Hotlines — ' : 'হাসপাতাল হটলাইন — '}</span>
                <span>{lang === 'EN' ? 'Lab Science Diagnostic: ' : 'ল্যাব সায়েন্স ডায়াগনস্টিক: '}</span>
                <a href="tel:+8801819992556" className="hover:text-emerald-100 transition-colors">
                  01819992556
                </a>
                <span aria-hidden="true"> · </span>
                <span>{lang === 'EN' ? 'Popular Diagnostic Centre: ' : 'পপুলার ডায়াগনস্টিক সেন্টার: '}</span>
                <a href="tel:09666787801" className="hover:text-emerald-100 transition-colors">
                  09666787801
                </a>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-emerald-900">
                <a
                  href="mailto:info@drshikder.com"
                  className="inline-flex items-center gap-2.5 text-sm sm:text-base font-medium text-emerald-100 hover:text-white transition-colors break-all"
                >
                  <Mail size={17} className="text-emerald-300 shrink-0" />
                  <span>info@drshikder.com</span>
                </a>

                <a
                  href={FACEBOOK_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/10 hover:bg-white hover:text-emerald-950 transition-colors text-xs sm:text-sm font-semibold border border-white/10"
                >
                  <Facebook size={15} />
                  <span>{lang === 'EN' ? 'Official Facebook Page' : 'অফিসিয়াল ফেসবুক পেজ'}</span>
                </a>
              </div>
            </div>

            {/* Interactive Appointment Inquiry Form */}
            <div className="p-5 sm:p-8 lg:p-10 rounded-2xl sm:rounded-3xl border border-slate-200/80 bg-slate-50">
              <h3 className="text-lg sm:text-2xl font-bold text-slate-900 mb-1.5 sm:mb-2">
                {lang === 'EN' ? 'Request an Appointment Callback' : 'অ্যাপয়েন্টমেন্টের জন্য বার্তা পাঠান'}
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 mb-5 sm:mb-6">
                {lang === 'EN'
                  ? 'Submit patient details and preferred chamber to prepare an inquiry note.'
                  : 'রোগীর নাম, মোবাইল নম্বর এবং পছন্দের চেম্বার উল্লেখ করে বার্তা পাঠান।'}
              </p>

              <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                {serverError && (
                  <div
                    role="alert"
                    className="p-4 rounded-xl bg-amber-50 border border-amber-300 text-amber-950 text-xs sm:text-sm space-y-2.5"
                  >
                    <div className="flex items-start gap-2.5 font-semibold">
                      <AlertCircle size={18} className="text-amber-700 shrink-0 mt-0.5" />
                      <span>
                        {lang === 'EN'
                          ? 'Server is currently under development. Online form submission is unavailable right now—please try calling the chamber contact numbers directly.'
                          : 'সার্ভার বর্তমানে উন্নয়ন পর্যায়ে (Under Development) থাকায় অনলাইন ফর্মটি কাজ করছে না। অনুগ্রহ করে সরাসরি চেম্বারের কন্টাক্ট নম্বরে যোগাযোগ করুন।'}
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-3 pl-7 text-xs font-bold tabular-nums">
                      <a
                        href="tel:+8801714533198"
                        className="inline-flex items-center gap-1.5 text-emerald-900 underline hover:text-emerald-700"
                      >
                        <Phone size={13} />
                        <span>Lab Science Diagnostic: 01714-533198</span>
                      </a>
                      <a
                        href="tel:+8801986442110"
                        className="inline-flex items-center gap-1.5 text-emerald-900 underline hover:text-emerald-700"
                      >
                        <Phone size={13} />
                        <span>Popular Diagnostic Centre: 01986-442110</span>
                      </a>
                    </div>
                  </div>
                )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="patient-name" className="block text-xs font-semibold text-slate-700 mb-1.5">
                        {lang === 'EN' ? 'Patient Name' : 'রোগীর নাম'}
                      </label>
                      <input
                        id="patient-name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder={lang === 'EN' ? 'Full name' : 'পূর্ণ নাম লিখুন'}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-slate-300 text-sm text-slate-900 focus:outline-none focus:border-emerald-800 focus:ring-2 focus:ring-emerald-800/15"
                      />
                    </div>
                    <div>
                      <label htmlFor="patient-phone" className="block text-xs font-semibold text-slate-700 mb-1.5">
                        {lang === 'EN' ? 'Mobile Number' : 'মোবাইল নম্বর'}
                      </label>
                      <input
                        id="patient-phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="017XXXXXXXX"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-slate-300 text-sm text-slate-900 tabular-nums focus:outline-none focus:border-emerald-800 focus:ring-2 focus:ring-emerald-800/15"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="chamber-select" className="block text-xs font-semibold text-slate-700 mb-1.5">
                      {lang === 'EN' ? 'Preferred Chamber' : 'পছন্দের চেম্বার'}
                    </label>
                    <select
                      id="chamber-select"
                      value={chamber}
                      onChange={(e) => setChamber(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-slate-300 text-sm text-slate-900 focus:outline-none focus:border-emerald-800 focus:ring-2 focus:ring-emerald-800/15"
                    >
                      <option value="Lab Science Diagnostic">
                        Lab Science Diagnostic (Green Road · Sat–Thu 5PM–9PM)
                      </option>
                      <option value="Popular Diagnostic Centre">
                        Popular Diagnostic Centre (Room 310, Building 06 · Sat–Thu 10AM–1PM)
                      </option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="patient-concern" className="block text-xs font-semibold text-slate-700 mb-1.5">
                      {lang === 'EN' ? 'Brief Skin Concern (Optional)' : 'সংক্ষিপ্ত বিবরণ (ঐচ্ছিক)'}
                    </label>
                    <textarea
                      id="patient-concern"
                      rows={3}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder={
                        lang === 'EN'
                          ? 'Briefly describe symptoms or preferred visiting day...'
                          : 'সমস্যার সংক্ষিপ্ত বিবরণ বা সম্ভাব্য দিন লিখুন...'
                      }
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-slate-300 text-sm text-slate-900 focus:outline-none focus:border-emerald-800 focus:ring-2 focus:ring-emerald-800/15"
                    />
                  </div>

                  <button
                    type="submit"
                    className="px-6 py-3 bg-emerald-900 text-white rounded-xl font-semibold text-sm hover:bg-emerald-800 transition-colors cursor-pointer inline-flex items-center gap-2"
                  >
                    <span>{lang === 'EN' ? 'Submit Inquiry' : 'তথ্য পাঠান'}</span>
                    <ArrowRight size={16} />
                  </button>
                </form>
            </div>
          </div>
        </div>

        {/* Google Map Embed */}
        <div className="mt-10 sm:mt-16 rounded-2xl sm:rounded-3xl overflow-hidden border border-slate-200 h-[280px] sm:h-[420px]">
          <iframe
            title="Dhanmondi Chamber Locations Map"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3652.128711422731!2d90.38481487584102!3d23.742813189115167!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3755b8b9264c1251%3A0x88f2861c8f1211e4!2sGreen%20Rd%2C%20Dhaka%201205!5e0!3m2!1sen!2sbd!4v1709400000000!5m2!1sen!2sbd"
            className="w-full h-full border-0"
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </div>
  );
};

// --- 404 Not Found Page ---

const NotFound = ({ lang }: { lang: Language }) => (
  <div className={`pt-28 pb-24 bg-white min-h-[70vh] flex items-center ${lang === 'BN' ? 'lang-bn' : ''}`}>
    <div className="max-w-xl mx-auto px-4 sm:px-6 text-center space-y-5">
      <div className="text-xs font-semibold text-emerald-800 uppercase tracking-wider">404</div>
      <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
        {lang === 'EN' ? 'Page Not Found' : 'পৃষ্ঠাটি খুঁজে পাওয়া যায়নি'}
      </h1>
      <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
        {lang === 'EN'
          ? 'The page you requested may have moved or does not exist. Explore clinical services or chamber contact details below.'
          : 'আপনি যে পৃষ্ঠাটি খুঁজছেন তা পাওয়া যায়নি। নিচে দেওয়া লিংক থেকে হোমপেজ বা চেম্বারের তথ্য দেখুন।'}
      </p>
      <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
        <Link
          to="/"
          className="px-6 py-3 bg-emerald-900 text-white rounded-xl font-semibold text-sm hover:bg-emerald-800 transition-colors"
        >
          {lang === 'EN' ? 'Back to Home' : 'হোমে ফিরে যান'}
        </Link>
        <Link
          to="/contact"
          className="px-6 py-3 bg-white text-slate-800 border border-slate-300 rounded-xl font-semibold text-sm hover:bg-slate-50 transition-colors"
        >
          {lang === 'EN' ? 'Chamber Contact' : 'চেম্বার ও যোগাযোগ'}
        </Link>
      </div>
    </div>
  </div>
);

// --- Main App Component ---

const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

const HashCompatibilityRedirect = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const hash = window.location.hash;
    if (hash && hash.startsWith('#/')) {
      const targetPath = hash.slice(1) || '/';
      navigate(targetPath, { replace: true });
    }
  }, [navigate]);

  return null;
};

const App: React.FC = () => {
  const [lang, setLang] = useState<Language>('EN');

  return (
    <MotionConfig reducedMotion="user">
      <Router>
        <div className="min-h-screen overflow-x-hidden bg-white text-slate-900 flex flex-col selection:bg-emerald-100 selection:text-emerald-950">
          <HashCompatibilityRedirect />
          <SEOHead lang={lang} />
          <ScrollToTop />
          <Navbar lang={lang} setLang={setLang} />
          <main className="flex-grow">
            <Routes>
              <Route path="/" element={<Home lang={lang} />} />
              <Route path="/about" element={<About lang={lang} />} />
              <Route path="/services" element={<Services lang={lang} />} />
              <Route path="/journals" element={<Journals lang={lang} />} />
              <Route path="/journals/:slug" element={<JournalArticlePage lang={lang} />} />
              <Route path="/contact" element={<Contact lang={lang} />} />
              <Route path="*" element={<NotFound lang={lang} />} />
            </Routes>
          </main>
          <Footer lang={lang} setLang={setLang} />
          <SpeedInsights />
        </div>
      </Router>
    </MotionConfig>
  );
};

export default App;
