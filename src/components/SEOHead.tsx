import React, { useEffect } from 'react';
import { Country, PhoneNumber, BlogPost } from '../types';
import { getSEOForPage } from '../utils/seo';

interface SEOHeadProps {
  view: string;
  currentParam?: string;
  countries: Country[];
  numbers: PhoneNumber[];
  blogs: BlogPost[];
}

export const SEOHead: React.FC<SEOHeadProps> = ({
  view,
  currentParam,
  countries,
  numbers,
  blogs,
}) => {
  useEffect(() => {
    const seo = getSEOForPage({
      view,
      currentParam,
      countries,
      numbers,
      blogs,
    });

    // 1. Update document title
    document.title = seo.title;

    // Helper to update or create meta tags
    const setMetaTag = (name: string, content: string, isProperty = false) => {
      const selector = isProperty ? `meta[property="${name}"]` : `meta[name="${name}"]`;
      let el = document.querySelector(selector) as HTMLMetaElement | null;
      if (!el) {
        el = document.createElement('meta');
        if (isProperty) {
          el.setAttribute('property', name);
        } else {
          el.setAttribute('name', name);
        }
        document.head.appendChild(el);
      }
      el.setAttribute('content', content);
    };

    // 2. Standard Meta Tags
    setMetaTag('description', seo.description);
    setMetaTag('keywords', seo.keywords);
    setMetaTag('robots', 'index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1');

    // 3. OpenGraph Social Tags
    setMetaTag('og:title', seo.ogTitle, true);
    setMetaTag('og:description', seo.ogDescription, true);
    setMetaTag('og:type', seo.ogType, true);
    setMetaTag('og:url', seo.canonicalUrl, true);
    setMetaTag('og:image', seo.ogImage, true);
    setMetaTag('og:site_name', 'TempSMS Verification Hub', true);

    // 4. Twitter Card Tags
    setMetaTag('twitter:card', 'summary_large_image');
    setMetaTag('twitter:title', seo.ogTitle);
    setMetaTag('twitter:description', seo.ogDescription);
    setMetaTag('twitter:image', seo.ogImage);

    // 5. Canonical Link
    let canonicalLink = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.setAttribute('href', seo.canonicalUrl);

    // 6. JSON-LD Structured Data Script
    let jsonLdScript = document.getElementById('seo-dynamic-jsonld') as HTMLScriptElement | null;
    if (!jsonLdScript) {
      jsonLdScript = document.createElement('script');
      jsonLdScript.id = 'seo-dynamic-jsonld';
      jsonLdScript.type = 'application/ld+json';
      document.head.appendChild(jsonLdScript);
    }
    jsonLdScript.text = JSON.stringify(seo.jsonLd);
  }, [view, currentParam, countries, numbers, blogs]);

  return null; // Side-effect only component
};
