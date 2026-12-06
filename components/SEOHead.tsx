import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Language } from '../types';
import { ARTICLES, FAQS, SITE_URL } from '../constants';

interface RouteMeta {
  title: string;
  description: string;
  breadcrumbName: string;
  noindex?: boolean;
}

const ROUTE_SEO: Record<string, RouteMeta> = {
  '/': {
    title: 'Prof. Dr. Md. Shahidullah Sikder | Senior Dermatologist, Venereologist & Cosmetologist in Dhaka',
    description:
      'Consult Prof. Dr. Md. Shahidullah Sikder (MBBS, DCM, MD, FRCP Glasgow, UK), Senior Dermatologist, Venereologist & Cosmetologist in Dhaka with 40+ years of experience.',
    breadcrumbName: 'Home',
  },
  '/about': {
    title: 'About Prof. Dr. Md. Shahidullah Sikder | Dermatologist & Skin Specialist in Dhaka',
    description:
      'Verified academic credentials (MBBS, DCM, MD, FRCP Glasgow, UK), Bangladesh Medical University leadership, and 40+ years of dermatology & cosmetology care.',
    breadcrumbName: 'About',
  },
  '/services': {
    title: 'Dermatology, Venereology & Cosmetology Services in Dhaka | Prof. Dr. Sikder',
    description:
      'Evidence-based skin disease, acne, eczema, psoriasis, venereology, chemical peel, laser scar, and PRP hair & skin treatments in Dhanmondi, Dhaka.',
    breadcrumbName: 'Services',
  },
  '/journals': {
    title: 'Medical Journals & Skin Care Guides | Prof. Dr. Md. Shahidullah Sikder',
    description:
      'Clinically reviewed dermatology and cosmetology articles on psoriasis, tropical fungal skin prevention, and adult acne care in Bangladesh.',
    breadcrumbName: 'Journals',
  },
  '/contact': {
    title: 'Chambers & Appointment in Dhanmondi, Dhaka | Prof. Dr. Md. Shahidullah Sikder',
    description:
      'Book an appointment at Lab Science Diagnostic (01714-533198) or Popular Diagnostic Centre, Room 310, Building 06, Dhanmondi, Dhaka (01986-442110), Sat–Thu.',
    breadcrumbName: 'Contact',
  },
};

const ensureMetaTag = (attr: 'name' | 'property', key: string, content: string) => {
  let el = document.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
};

const ensureCanonical = (href: string) => {
  let link = document.querySelector('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', href);
};

export const SEOHead = ({ lang }: { lang: Language }) => {
  const { pathname } = useLocation();

  useEffect(() => {
    const normalizedPath = pathname === '/' ? '/' : pathname.replace(/\/+$/, '');
    const articleMatch = normalizedPath.startsWith('/journals/')
      ? ARTICLES.find((a) => `/journals/${a.slug}` === normalizedPath)
      : undefined;

    let meta: RouteMeta;
    if (articleMatch) {
      meta = {
        title: `${articleMatch.title} | Prof. Dr. Md. Shahidullah Sikder`,
        description: articleMatch.excerpt,
        breadcrumbName: articleMatch.title,
      };
    } else if (ROUTE_SEO[normalizedPath]) {
      meta = ROUTE_SEO[normalizedPath];
    } else {
      meta = {
        title: 'Page Not Found | Prof. Dr. Md. Shahidullah Sikder',
        description:
          'The requested page could not be found on the official dermatology, venereology, and cosmetology website of Prof. Dr. Md. Shahidullah Sikder.',
        breadcrumbName: 'Not Found',
        noindex: true,
      };
    }

    const canonicalUrl = `${SITE_URL}${normalizedPath === '/' ? '/' : normalizedPath}`;

    document.title = meta.title;
    document.documentElement.lang = lang === 'BN' ? 'bn' : 'en';

    ensureCanonical(canonicalUrl);
    ensureMetaTag('name', 'title', meta.title);
    ensureMetaTag('name', 'description', meta.description);
    ensureMetaTag(
      'name',
      'robots',
      meta.noindex
        ? 'noindex, follow'
        : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'
    );

    ensureMetaTag('property', 'og:type', articleMatch ? 'article' : 'website');
    ensureMetaTag('property', 'og:url', canonicalUrl);
    ensureMetaTag('property', 'og:title', meta.title);
    ensureMetaTag('property', 'og:description', meta.description);

    ensureMetaTag('name', 'twitter:url', canonicalUrl);
    ensureMetaTag('name', 'twitter:title', meta.title);
    ensureMetaTag('name', 'twitter:description', meta.description);

    // Build route-specific JSON-LD without duplicating sitewide entities in index.html
    const breadcrumbItems: Record<string, unknown>[] = [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: `${SITE_URL}/`,
      },
    ];

    if (normalizedPath !== '/' && !meta.noindex) {
      if (articleMatch) {
        breadcrumbItems.push({
          '@type': 'ListItem',
          position: 2,
          name: 'Medical Journals',
          item: `${SITE_URL}/journals`,
        });
        breadcrumbItems.push({
          '@type': 'ListItem',
          position: 3,
          name: articleMatch.title,
          item: canonicalUrl,
        });
      } else {
        breadcrumbItems.push({
          '@type': 'ListItem',
          position: 2,
          name: meta.breadcrumbName,
          item: canonicalUrl,
        });
      }
    }

    const graphNodes: Record<string, unknown>[] = [];

    if (!meta.noindex) {
      graphNodes.push({
        '@type': 'WebPage',
        '@id': `${canonicalUrl}#webpage`,
        url: canonicalUrl,
        name: meta.title,
        description: meta.description,
        inLanguage: lang === 'BN' ? 'bn' : 'en',
        isPartOf: { '@id': `${SITE_URL}/#website` },
        about: { '@id': `${SITE_URL}/#physician` },
        breadcrumb: { '@id': `${canonicalUrl}#breadcrumb` },
      });

      graphNodes.push({
        '@type': 'BreadcrumbList',
        '@id': `${canonicalUrl}#breadcrumb`,
        itemListElement: breadcrumbItems,
      });

      if (normalizedPath === '/') {
        graphNodes.push({
          '@type': 'FAQPage',
          '@id': `${SITE_URL}/#faq`,
          mainEntity: FAQS.map((item) => ({
            '@type': 'Question',
            name: item.q,
            acceptedAnswer: {
              '@type': 'Answer',
              text: item.a,
            },
          })),
        });
      }

      if (articleMatch) {
        graphNodes.push({
          '@type': 'BlogPosting',
          '@id': `${canonicalUrl}#article`,
          headline: articleMatch.title,
          description: articleMatch.excerpt,
          datePublished: articleMatch.datePublished,
          dateModified: articleMatch.dateModified,
          articleSection: articleMatch.category,
          inLanguage: 'en',
          author: { '@id': `${SITE_URL}/#person` },
          reviewedBy: { '@id': `${SITE_URL}/#person` },
          publisher: { '@id': `${SITE_URL}/#physician` },
          mainEntityOfPage: { '@id': `${canonicalUrl}#webpage` },
          citation: articleMatch.references.map((ref) => ref.url),
        });
      }
    }

    let ldScript = document.getElementById('route-structured-data') as HTMLScriptElement | null;
    if (!ldScript) {
      ldScript = document.createElement('script');
      ldScript.id = 'route-structured-data';
      ldScript.type = 'application/ld+json';
      document.head.appendChild(ldScript);
    }

    ldScript.textContent =
      graphNodes.length > 0
        ? JSON.stringify({
            '@context': 'https://schema.org',
            '@graph': graphNodes,
          })
        : '';
  }, [pathname, lang]);

  return null;
};
