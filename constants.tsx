import { Service, JournalArticle, ChamberLocation } from './types';

export const DOCTOR_IMAGES = {
  heroBanner: '1e-Jtrm-oIwrr6GbbopgpiSkJ4yED2jhO',
  editorialBanner: '1EJuaeK_H9VnRnBjXeMJ6SNLxy4XMS3Nt',
  landscape: '1L4St6jtZDTarOdSOWhf1txXA9ggIfKTi',
  portraitPrimary: '1eRLeY_fNzj8n8hzPx4c-tiWJxHZBvoYO',
  portraitSecondary: '1VZDYZZrKUI8f0qD7fRmYjqAk7Z7NjOop',
  chamber: '1jhtYAHFGvrZ2bZHxgtrJ3H3XMvzDFQLN',
} as const;

export const FACEBOOK_URL = 'https://www.facebook.com/profile.php?id=61584334001536';

export const CHAMBERS: ChamberLocation[] = [
  {
    id: 'lab-science',
    name: 'Lab Science Diagnostic',
    bnName: 'ল্যাব সায়েন্স ডায়াগনস্টিক',
    address: '153/1, Green Road (Near Panthapath), Dhanmondi, Dhaka-1205',
    bnAddress: '১৫৩/১, গ্রীন রোড (পান্থপথের কাছে), ধানমন্ডি, ঢাকা-১২০৫',
    daysHours: 'Sat - Thu: 5:00 PM - 9:00 PM',
    bnDaysHours: 'শনি - বৃহঃ: বিকাল ৫টা - রাত ৯টা',
    phoneDisplay: '01714-533198',
    phoneHref: 'tel:+8801714533198',
    hotlineDisplay: '01819992556',
    hotlineHref: 'tel:+8801819992556',
  },
  {
    id: 'popular-dhn',
    name: 'Popular Diagnostic Centre',
    bnName: 'পপুলার ডায়াগনস্টিক সেন্টার',
    address: 'Room No: 310, Building 06, Road #2, Dhanmondi R/A, Dhaka-1205, Bangladesh',
    bnAddress: 'রুম নং: ৩১০, বিল্ডিং ০৬, রোড #২, ধানমন্ডি আ/এ, ঢাকা-১২০৫, বাংলাদেশ',
    daysHours: 'Sat - Thu: 10:00 AM - 1:00 PM',
    bnDaysHours: 'শনি - বৃহঃ: সকাল ১০টা - দুপুর ১টা',
    phoneDisplay: '01986-442110',
    phoneHref: 'tel:+8801986442110',
    hotlineDisplay: '09666787801',
    hotlineHref: 'tel:09666787801',
  },
];

export const SERVICES: Service[] = [
  // Chronic
  {
    id: '1',
    title: 'Acne & Scar Treatment',
    bnTitle: 'ব্রণ ও দাগের চিকিৎসা',
    description: 'Evidence-based therapy for persistent hormonal, cystic, and inflammatory acne along with modern scar management.',
    bnDescription: 'সিস্টিক, হরমোনজনিত ও সব ধরনের ব্রণ এবং ত্বকের দাগের আধুনিক ও প্রমাণ-ভিত্তিক চিকিৎসা।',
    category: 'Chronic',
    icon: 'Sparkles',
  },
  {
    id: '2',
    title: 'Psoriasis Management',
    bnTitle: 'সোরিয়াসিস ব্যবস্থাপনা',
    description: 'Comprehensive long-term care protocols for plaque, guttate, and complex systemic psoriasis.',
    bnDescription: 'দীর্ঘস্থায়ী সোরিয়াসিস নিয়ন্ত্রণে আধুনিক ও সমন্বিত দীর্ঘমেয়াদী চিকিৎসা ব্যবস্থাপনা।',
    category: 'Chronic',
    icon: 'Activity',
  },
  {
    id: '3',
    title: 'Alopecia & Hair Loss',
    bnTitle: 'অ্যালোপেসিয়া ও চুল পড়া',
    description: 'Diagnostic evaluation and targeted medical therapy for alopecia areata, thinning hair, and scalp disorders.',
    bnDescription: 'অ্যালোপেসিয়া এরিয়াটা, চুল পড়া ও মাথার ত্বকের সমস্যার নির্ভুল রোগ নির্ণয় ও চিকিৎসা।',
    category: 'Chronic',
    icon: 'UserRound',
  },
  {
    id: '4',
    title: 'Atopic Dermatitis & Eczema',
    bnTitle: 'অ্যাটোপিক ডার্মাটাইটিস ও একজিমা',
    description: 'Gentle barrier-restoring eczema management tailored for sensitive adult and pediatric skin.',
    bnDescription: 'শিশু ও প্রাপ্তবয়স্কদের সংবেদনশীল ত্বকের একজিমা ও প্রদাহের বিশেষায়িত যত্ন।',
    category: 'Chronic',
    icon: 'Stethoscope',
  },
  {
    id: '5',
    title: 'Vitiligo Care',
    bnTitle: 'শ্বেতী রোগের চিকিৎসা',
    description: 'Modern medical and repigmentation protocols aimed at stabilizing and restoring skin pigment.',
    bnDescription: 'ত্বকের স্বাভাবিক রঙ ফিরিয়ে আনতে আধুনিক রিপিমেন্টেশন থেরাপি ও মেডিকেল চিকিৎসা।',
    category: 'Chronic',
    icon: 'Sun',
  },
  {
    id: '6',
    title: 'Melasma & Pigmentation',
    bnTitle: 'মেছতা ও পিগমেন্টেশন',
    description: 'Safe, dermatologist-guided protocols to fade stubborn melasma and uneven facial pigmentation.',
    bnDescription: 'আধুনিক ও নিরাপদ প্রোটোকলের মাধ্যমে মেছতা ও মুখের কালো দাগ দূর করার কার্যকর চিকিৎসা।',
    category: 'Chronic',
    icon: 'User',
  },
  {
    id: '7',
    title: 'Rosacea Care',
    bnTitle: 'রোসেসিয়া চিকিৎসা',
    description: 'Targeted treatment to calm chronic facial redness, flushing, and vascular sensitivity.',
    bnDescription: 'মুখের দীর্ঘস্থায়ী লালচে ভাব ও সংবেদনশীলতা কমানোর জন্য বিশেষায়িত চিকিৎসা সেবা।',
    category: 'Chronic',
    icon: 'Smile',
  },

  // Acute
  {
    id: '8',
    title: 'Skin Allergies & Urticaria',
    bnTitle: 'ত্বকের অ্যালার্জি ও আমবাত',
    description: 'Pinpointing allergen triggers and delivering rapid relief for hives, itching, and contact dermatitis.',
    bnDescription: 'অ্যালার্জির কারণ শনাক্ত করে আমবাত, চুলকানি ও কন্টাক্ট ডার্মাটাইটিসের দ্রুত চিকিৎসা।',
    category: 'Acute',
    icon: 'ShieldAlert',
  },
  {
    id: '9',
    title: 'Cellulitis & Infections',
    bnTitle: 'সেলুলাইটিস ও ব্যাকটেরিয়াল সংক্রমণ',
    description: 'Prompt clinical intervention for acute bacterial skin and soft tissue infections.',
    bnDescription: 'ত্বকের তীব্র ব্যাকটেরিয়াল সংক্রমণ ও সেলুলাইটিসের তাৎক্ষণিক এবং নির্ভরযোগ্য চিকিৎসা।',
    category: 'Acute',
    icon: 'Zap',
  },
  {
    id: '10',
    title: 'Impetigo Treatment',
    bnTitle: 'ইমপেটিগো চিকিৎসা',
    description: 'Effective topical and systemic therapy to resolve contagious bacterial skin sores rapidly.',
    bnDescription: 'ছোঁয়াচে ব্যাকটেরিয়াল ত্বকের ক্ষত দ্রুত নিরাময়ের জন্য কার্যকর চিকিৎসা ব্যবস্থা।',
    category: 'Acute',
    icon: 'Thermometer',
  },
  {
    id: '11',
    title: 'Herpes Simplex & Zoster',
    bnTitle: 'হার্পিস সিমপ্লেক্স ও জোস্টার',
    description: 'Timely antiviral care to shorten outbreaks and minimize nerve discomfort in shingles and herpes.',
    bnDescription: 'ভাইরাসজনিত হার্পিস ও শিংলেসের ব্যথা ও সংক্রমণ কমাতে সময়োপযোগী অ্যান্টিভাইরাল চিকিৎসা।',
    category: 'Acute',
    icon: 'Microscope',
  },
  {
    id: '12',
    title: 'Fungal & Ringworm Care',
    bnTitle: 'দাদ ও ছত্রাক সংক্রমণ',
    description: 'Accurate diagnosis and complete eradication of resistant fungal infections of skin, scalp, and nails.',
    bnDescription: 'ত্বক, মাথার তালু ও নখের দাদ বা ছত্রাক সংক্রমণের সম্পূর্ণ ও স্থায়ী সমাধান।',
    category: 'Acute',
    icon: 'Bug',
  },
  {
    id: '13',
    title: 'Viral Warts Removal',
    bnTitle: 'আঁচিল অপসারণ',
    description: 'Safe, minimally invasive clinical procedures for removing viral warts without scarring.',
    bnDescription: 'দাগহীন ও নিরাপদ আধুনিক পদ্ধতির মাধ্যমে ত্বকের আঁচিল অপসারণ।',
    category: 'Acute',
    icon: 'Scissors',
  },

  // Preventive
  {
    id: '14',
    title: 'Preventive Dermatology',
    bnTitle: 'প্রতিরোধমূলক চর্মরোগ চিকিৎসা',
    description: 'Proactive skin health screenings, barrier protection guidance, and early lesion assessment.',
    bnDescription: 'ভবিষ্যতের জটিলতা এড়াতে নিয়মিত ত্বক পরীক্ষা, সুরক্ষা পরামর্শ এবং প্রতিরোধমূলক যত্ন।',
    category: 'Preventive',
    icon: 'HeartPulse',
  },
  {
    id: '15',
    title: 'Hyperpigmentation Prevention',
    bnTitle: 'হাইপারপিগমেন্টেশন প্রতিরোধ',
    description: 'Clinical sun-protection strategies and preventive routines tailored to South Asian skin phototypes.',
    bnDescription: 'দক্ষিণ এশীয় ত্বকের ধরন অনুযায়ী কালো দাগ ও অসম রঙ প্রতিরোধের কার্যকর ক্লিনিকাল পরামর্শ।',
    category: 'Preventive',
    icon: 'Layers',
  },

  // Cosmetology
  {
    id: '16',
    title: 'Chemical Peels & Skin Brightening',
    bnTitle: 'কেমিক্যাল পিল ও ত্বকের উজ্জ্বলতা বৃদ্ধি',
    description: 'Dermatologist-supervised medical peels to safely reduce dullness, uneven tone, and sun-induced pigmentation.',
    bnDescription: 'বিশেষজ্ঞ চিকিৎসকের তত্ত্বাবধানে নিরাপদ মেডিকেল পিলের মাধ্যমে ত্বকের কালচে ভাব ও অসম রঙ দূর করা।',
    category: 'Cosmetology',
    icon: 'Sparkles',
  },
  {
    id: '17',
    title: 'Laser Scar & Acne Mark Revision',
    bnTitle: 'লেজার স্কার ও ব্রণের দাগ দূর করা',
    description: 'Targeted aesthetic laser and resurfacing protocols to smooth post-acne scars and refine skin texture.',
    bnDescription: 'আধুনিক লেজার ও রিসারফেসিং পদ্ধতির মাধ্যমে ব্রণের গর্ত, ক্ষতচিহ্ন ও দাগ মসৃণ করার চিকিৎসা।',
    category: 'Cosmetology',
    icon: 'Zap',
  },
  {
    id: '18',
    title: 'PRP Therapy for Hair & Skin',
    bnTitle: 'চুল ও ত্বকের জন্য পিআরপি থেরাপি',
    description: 'Autologous Platelet-Rich Plasma therapy to stimulate hair follicle regrowth and natural facial collagen renewal.',
    bnDescription: 'নতুন চুল গজানো এবং মুখের ত্বকের প্রাকৃতিক কোলাজেন বৃদ্ধিতে আধুনিক পিআরপি থেরাপি।',
    category: 'Cosmetology',
    icon: 'Activity',
  },
  {
    id: '19',
    title: 'Anti-Aging & Skin Rejuvenation',
    bnTitle: 'অ্যান্টি-এজিং ও ত্বক পুনরুজ্জীবন',
    description: 'Non-surgical clinical cosmetology treatments addressing fine lines, loss of firmness, and premature aging.',
    bnDescription: 'সার্জারি ছাড়াই ত্বকের বয়সের ছাপ, বলিরেখা কমানো ও সতেজতা ফিরিয়ে আনার আধুনিক কসমেটোলজি চিকিৎসা।',
    category: 'Cosmetology',
    icon: 'Sun',
  },
  {
    id: '20',
    title: 'Mole, Skin Tag & Milia Removal',
    bnTitle: 'তিল, স্কিন ট্যাগ ও মিলিয়া অপসারণ',
    description: 'Precision cosmetic electrocautery and minimally invasive removal with clean, scar-minimized healing.',
    bnDescription: 'দাগহীন ও নিরাপদ আধুনিক কসমেটিক পদ্ধতিতে অবাঞ্ছিত তিল, স্কিন ট্যাগ ও মিলিয়া অপসারণ।',
    category: 'Cosmetology',
    icon: 'Scissors',
  },
];

export const ARTICLES: JournalArticle[] = [
  {
    id: 'a1',
    title: 'Modern Approaches to Chronic Psoriasis',
    bnTitle: 'দীর্ঘস্থায়ী সোরিয়াসিসের আধুনিক চিকিৎসা পদ্ধতি',
    date: 'Oct 15, 2023',
    bnDate: '১৫ অক্টোবর, ২০২৩',
    readTime: '5 min read',
    bnReadTime: '৫ মিনিট পাঠ',
    excerpt: 'Exploring targeted systemic therapies and patient-centered protocols for sustained psoriasis remission in South Asia.',
    bnExcerpt: 'দীর্ঘস্থায়ী সোরিয়াসিস নিয়ন্ত্রণে আধুনিক থেরাপি এবং রোগী-বান্ধব চিকিৎসা পদ্ধতির বিস্তারিত আলোচনা।',
    category: 'Research',
    bnCategory: 'গবেষণা',
    content: [
      'Psoriasis is a chronic immune-mediated inflammatory condition that extends well beyond the surface of the skin, affecting quality of life and systemic wellbeing.',
      'In clinical practice across Bangladesh, early diagnostic differentiation and consistent maintenance therapy significantly reduce severe flare-ups. Prof. Dr. Md. Shahidullah Sikder emphasizes individualized treatment regimens combining topical barrier restoration with modern systemic options when clinically indicated.',
      'Patient education around trigger avoidance, stress management, and gentle daily skin care remains fundamental to achieving long-term remission.'
    ],
    bnContent: [
      'সোরিয়াসিস কেবল ত্বকের বাহ্যিক সমস্যা নয়, বরং এটি একটি দীর্ঘস্থায়ী রোগ প্রতিরোধ ক্ষমতাজনিত প্রদাহ যা রোগীর দৈনন্দিন জীবনযাত্রায় প্রভাব ফেলে।',
      'বাংলাদেশের প্রেক্ষাপটে সঠিক সময়ে রোগ নির্ণয় এবং নিয়মিত চিকিৎসা গ্রহণ করলে সোরিয়াসিসের তীব্রতা অনেকটাই কমিয়ে আনা সম্ভব। অধ্যাপক ড. মো. শহীদুল্লাহ সিকদার প্রতিটি রোগীর ত্বকের ধরন অনুযায়ী সমন্বিত চিকিৎসা প্রোটোকল অনুসরণ করেন।',
      'সঠিক ময়েশ্চারাইজার ব্যবহার, মানসিক চাপ নিয়ন্ত্রণ এবং চিকিৎসকের পরামর্শ অনুযায়ী নিয়মিত ফলোআপ দীর্ঘমেয়াদী সুস্থতার মূল চাবিকাঠি।'
    ],
  },
  {
    id: 'a2',
    title: 'Preventive Dermatology in Tropical Climates',
    bnTitle: 'গ্রীষ্মমন্ডলীয় জলবায়ুতে প্রতিরোধমূলক চর্মরোগ বিজ্ঞান',
    date: 'Dec 02, 2023',
    bnDate: '০২ ডিসেম্বর, ২০২৩',
    readTime: '4 min read',
    bnReadTime: '৪ মিনিট পাঠ',
    excerpt: 'How high humidity, heat, and UV exposure influence fungal infections and skin barrier health in Dhaka.',
    bnExcerpt: 'বাংলাদেশের উষ্ণ ও আর্দ্র আবহাওয়ায় ছত্রাক সংক্রমণ এবং ত্বকের সুরক্ষা নিয়ে প্রয়োজনীয় চিকিৎসা পরামর্শ।',
    category: 'Clinical Insights',
    bnCategory: 'ক্লিনিকাল বিশ্লেষণ',
    content: [
      'Dhaka’s warm, humid climate creates favorable conditions for superficial fungal infections, miliaria, and UV-induced pigmentation disorders.',
      'A common challenge observed in clinical consultations is the premature use of over-the-counter steroid creams, which temporarily mask redness while worsening underlying fungal infections.',
      'Preventive dermatology focuses on breathable cotton clothing, prompt treatment of minor rashes by a qualified specialist, and daily broad-spectrum sun protection.'
    ],
    bnContent: [
      'ঢাকা ও বাংলাদেশের উষ্ণ ও আর্দ্র আবহাওয়ায় ত্বকে ছত্রাক সংক্রমণ (দাদ), ঘামাচি এবং রোদে পোড়া দাগের প্রবণতা অনেক বেশি থাকে।',
      'চিকিৎসা ক্ষেত্রে প্রায়ই দেখা যায়, অনেকেই চিকিৎসকের পরামর্শ ছাড়া স্টেরয়েডযুক্ত মলম ব্যবহার করেন, যা সাময়িকভাবে আরাম দিলেও পরবর্তীতে ছত্রাক সংক্রমণ আরও জটিল করে তোলে।',
      'সুস্থ ত্বকের জন্য সুতির আরামদায়ক পোশাক পরিধান, রোদ থেকে সুরক্ষা এবং যেকোনো চর্মরোগের শুরুতেই বিশেষজ্ঞ চিকিৎসকের পরামর্শ নেওয়া অত্যন্ত জরুরি।'
    ],
  },
  {
    id: 'a3',
    title: 'Managing Adult Acne: A Comprehensive Guide',
    bnTitle: 'প্রাপ্তবয়স্কদের ব্রণ ব্যবস্থাপনা: একটি পূর্ণাঙ্গ নির্দেশিকা',
    date: 'Feb 10, 2024',
    bnDate: '১০ ফেব্রুয়ারি, ২০২৪',
    readTime: '6 min read',
    bnReadTime: '৬ মিনিট পাঠ',
    excerpt: 'Understanding hormonal triggers, non-comedogenic routines, and scar-prevention strategies for lasting skin clarity.',
    bnExcerpt: 'হরমোনজনিত ব্রণের কারণ এবং ত্বকে দাগ না রেখে স্থায়ীভাবে ব্রণ নিয়ন্ত্রণের বৈজ্ঞানিক উপায়।',
    category: 'Patient Guide',
    bnCategory: 'রোগী নির্দেশিকা',
    content: [
      'Adult acne requires a distinct diagnostic approach compared to adolescent breakouts, as hormonal fluctuations, lifestyle factors, and skin sensitivity play larger roles.',
      'Early dermatologist-guided intervention prevents deep inflammatory nodules from leaving permanent post-acne scarring.',
      'Combining targeted medical topicals with gentle cleansing and strict avoidance of harsh scrubbing helps restore clear, resilient skin.'
    ],
    bnContent: [
      'প্রাপ্তবয়স্কদের ব্রণের ধরন ও কারণ কিশোর বয়সের ব্রণের চেয়ে কিছুটা আলাদা। এক্ষেত্রে হরমোনের পরিবর্তন, মানসিক চাপ ও জীবনযাত্রার প্রভাব বেশি থাকে।',
      'ব্রণ খুঁটাখুঁটি না করে শুরু থেকেই বিশেষজ্ঞ চিকিৎসকের তত্ত্বাবধানে চিকিৎসা নিলে মুখে স্থায়ী গর্ত বা কালো দাগ পড়া প্রতিরোধ করা যায়।',
      'ত্বকের ধরন বুঝে সঠিক ফেসওয়াশ ও চিকিৎসকের নির্ধারিত ওষুধ ব্যবহার করলে দীর্ঘমেয়াদী পরিষ্কার ও সুস্থ ত্বক পাওয়া সম্ভব।'
    ],
  },
];

export const FAQS = [
  {
    q: 'How can an appointment be booked with Prof. Dr. Md. Shahidullah Sikder?',
    bnQ: 'অধ্যাপক ড. মো. শহীদুল্লাহ সিকদারের অ্যাপয়েন্টমেন্ট কীভাবে নেওয়া যাবে?',
    a: 'Appointments can be booked directly by calling Lab Science Diagnostic chamber at 01714-533198 or Popular Diagnostic Centre chamber at 01986-442110, or by checking visiting schedules on the Contact page.',
    bnA: 'সরাসরি ল্যাব সায়েন্স ডায়াগনস্টিক চেম্বারে (০১৭১৪-৫৩৩১৯৮) অথবা পপুলার ডায়াগনস্টিক সেন্টার চেম্বারে (০১৯৮৬-৪৪২১১০) কল করে অ্যাপয়েন্টমেন্ট নেওয়া যাবে।',
  },
  {
    q: 'Does Prof. Dr. Md. Shahidullah Sikder provide cosmetology and aesthetic skin treatments?',
    bnQ: 'তিনি কি কসমেটোলজি এবং ত্বকের সৌন্দর্যবর্ধক চিকিৎসা প্রদান করেন?',
    a: 'Yes, alongside clinical dermatology and venereology, he provides safe, dermatologist-supervised cosmetology procedures including chemical peels, laser acne scar revision, PRP therapy for hair and skin, anti-aging care, and mole or skin tag removal.',
    bnA: 'হ্যাঁ, চর্ম ও যৌনরোগ চিকিৎসার পাশাপাশি তিনি নিরাপদ ও আধুনিক কসমেটোলজি সেবা প্রদান করেন—যার মধ্যে রয়েছে কেমিক্যাল পিল, লেজার স্কার রিভিশন, চুল ও ত্বকের পিআরপি থেরাপি, অ্যান্টি-এজিং চিকিৎসা এবং তিল বা স্কিন ট্যাগ অপসারণ।',
  },
  {
    q: 'Does he treat skin allergies and chronic dermatological diseases?',
    bnQ: 'তিনি কি ত্বকের অ্যালার্জি ও দীর্ঘস্থায়ী চর্মরোগের চিকিৎসা করেন?',
    a: 'Yes, he specializes in both acute and chronic dermatological conditions, including skin allergies, hives, contact dermatitis, psoriasis, vitiligo, eczema, acne, and hair loss.',
    bnA: 'হ্যাঁ, তিনি ত্বকের অ্যালার্জি, আমবাত, একজিমা, সোরিয়াসিস, শ্বেতী রোগ, ব্রণ এবং চুল পড়া সহ সব ধরনের তীব্র ও দীর্ঘস্থায়ী চর্মরোগের বিশেষায়িত চিকিৎসা প্রদান করেন।',
  },
  {
    q: 'What are his chamber locations and consultation hours in Dhaka?',
    bnQ: 'ঢাকায় তার চেম্বারের ঠিকানা এবং দেখার সময়সূচী কী?',
    a: 'He consults Saturday to Thursday at two Dhanmondi locations: Popular Diagnostic Centre (Room No: 310, Building 06, Road #2, Dhanmondi R/A) from 10:00 AM to 1:00 PM, and Lab Science Diagnostic (153/1 Green Road, Near Panthapath, Dhanmondi) from 5:00 PM to 9:00 PM.',
    bnA: 'তিনি শনিবার থেকে বৃহস্পতিবার ধানমন্ডির দুটি চেম্বারে রোগী দেখেন: সকাল ১০টা থেকে দুপুর ১টা পর্যন্ত পপুলার ডায়াগনস্টিক সেন্টার (রুম নং: ৩১০, বিল্ডিং ০৬, রোড #২, ধানমন্ডি আ/এ) এবং বিকাল ৫টা থেকে রাত ৯টা পর্যন্ত ল্যাব সায়েন্স ডায়াগনস্টিক (১৫৩/১, গ্রীন রোড, পান্থপথের কাছে, ধানমন্ডি)-এ বসেন।',
  },
  {
    q: 'What are his academic and clinical qualifications?',
    bnQ: 'তার শিক্ষাগত ও পেশাগত যোগ্যতা কী?',
    a: 'His qualifications are MBBS (University of Chittagong, Bangladesh), DCM (University of Dhaka, Bangladesh), MD in Dermatology (IPGMR / BSMMU), and FRCP (Royal College of Physicians, Glasgow, UK), along with 40+ years of clinical experience.',
    bnA: 'তার উল্লেখযোগ্য ডিগ্রিসমূহ হলো এমবিবিএস (চট্টগ্রাম বিশ্ববিদ্যালয়, বাংলাদেশ), ডিসিএম (ঢাকা বিশ্ববিদ্যালয়, বাংলাদেশ), এমডি ইন ডার্মাটোলজি (আইপিজিএমআর/বিএসএমএমইউ) এবং এফআরসিপি (রয়্যাল কলেজ অব ফিজিশিয়ানস, গ্লাসগো, যুক্তরাজ্য)। তিনি ৪০ বছরেরও বেশি সময় ধরে চিকিৎসাসেবা দিচ্ছেন।',
  },
];
