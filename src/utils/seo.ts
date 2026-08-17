import { Country, PhoneNumber, BlogPost } from '../types';

export interface SEOData {
  title: string;
  description: string;
  keywords: string;
  canonicalUrl: string;
  ogTitle: string;
  ogDescription: string;
  ogType: string;
  ogImage: string;
  jsonLd: Record<string, any>;
}

export function getSEOForPage(params: {
  view: string;
  currentParam?: string;
  countries: Country[];
  numbers: PhoneNumber[];
  blogs: BlogPost[];
  baseUrl?: string;
}): SEOData {
  const { view, currentParam, countries, numbers, blogs } = params;
  const baseUrl = params.baseUrl || (typeof window !== 'undefined' ? window.location.origin : 'https://tempsms.app');

  // 1. HOME / INDEX PAGE SEO
  if (view === 'home' || !view) {
    return {
      title: 'Free USA Phone Numbers | Receive SMS Online Free for OTP Verification (2026)',
      description: 'Receive SMS online instantly with Free USA, UK, Canada, and global temporary virtual phone numbers. Bypass SMS verification for WhatsApp, Google, Telegram, TikTok, Discord, and OpenAI with zero registration.',
      keywords: 'Free USA country, Free USA phone number, Free USA country number, Free USA temporary number, Receive SMS online USA free, USA virtual number for WhatsApp OTP, free sms receiver, bypass sms verification, free temp phone number, free UK phone number, free Canada phone number, fake number for otp, receive sms online free',
      canonicalUrl: `${baseUrl}/`,
      ogTitle: 'Free USA Phone Numbers & Receive SMS Online Free | Instant OTP Verification',
      ogDescription: 'Get free temporary USA, UK, and international phone numbers to receive SMS online and OTP codes in sub-3 seconds without registration.',
      ogType: 'website',
      ogImage: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=1200&q=80',
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'WebSite',
            '@id': `${baseUrl}/#website`,
            'url': `${baseUrl}/`,
            'name': 'TempSMS - Free USA & Global SMS Verification Hub',
            'description': 'Receive SMS online with free temporary virtual phone numbers from USA, UK, Canada, and 10+ countries for instant OTP verification.',
            'potentialAction': {
              '@type': 'SearchAction',
              'target': `${baseUrl}/?q={search_term_string}`,
              'query-input': 'required name=search_term_string'
            }
          },
          {
            '@type': 'Organization',
            '@id': `${baseUrl}/#organization`,
            'name': 'TempSMS Verification Hub',
            'url': `${baseUrl}/`,
            'logo': 'https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=600&q=80',
            'sameAs': [
              'https://twitter.com/tempsms',
              'https://github.com/tempsms'
            ]
          },
          {
            '@type': 'FAQPage',
            'mainEntity': [
              {
                '@type': 'Question',
                'name': 'How to get a Free USA country phone number for verification?',
                'acceptedAnswer': {
                  '@type': 'Answer',
                  'text': 'To get a Free USA temporary phone number, simply visit the USA Country section on TempSMS, choose any active +1 number, copy it into your desired app (WhatsApp, Google, Telegram), and watch your OTP verification code arrive instantly on our live inbox.'
                }
              },
              {
                '@type': 'Question',
                'name': 'Is it completely free to receive SMS online with USA numbers?',
                'acceptedAnswer': {
                  '@type': 'Answer',
                  'text': 'Yes! TempSMS provides 100% free virtual phone numbers. You do not need to register an account, download any software, or submit credit card details.'
                }
              },
              {
                '@type': 'Question',
                'name': 'Which apps accept Free USA temporary virtual numbers?',
                'acceptedAnswer': {
                  '@type': 'Answer',
                  'text': 'Our Free USA numbers work with WhatsApp, Telegram, Google/Gmail, OpenAI ChatGPT, TikTok, Discord, PayPal, Facebook, Instagram, Twitter/X, Uber, and hundreds of online platforms.'
                }
              }
            ]
          }
        ]
      }
    };
  }

  // 2. COUNTRY PAGE SEO (e.g. Free USA Country, Free UK Country, etc.)
  if (view === 'country') {
    const code = (currentParam || 'US').toUpperCase();
    const country = countries.find((c) => c.code.toUpperCase() === code) || {
      code,
      name: code === 'US' ? 'United States' : code,
      dialCode: code === 'US' ? '+1' : '+',
      flag: '🌐',
      numberCount: 14,
      totalMessages: 18420,
    };

    const isUSA = code === 'US';
    const title = isUSA
      ? 'Free USA Country Phone Numbers | Receive SMS Online USA (+1) Free OTP'
      : `Free ${country.name} Phone Numbers | Receive SMS Online (${country.dialCode}) Free OTP Verification`;

    const description = isUSA
      ? 'Get Free USA country temporary phone numbers (+1) to receive SMS online and OTP verification codes instantly. Free disposable USA numbers for WhatsApp, Google, Telegram, TikTok, Discord, and OpenAI.'
      : `Get Free ${country.name} (${country.dialCode}) temporary virtual phone numbers to receive SMS verification codes online instantly. Zero registration, sub-3s delivery.`;

    const keywords = isUSA
      ? 'Free USA country, Free USA phone number, Free USA country number, Free USA temporary number, Receive SMS online USA free, USA virtual number for WhatsApp OTP, Free United States phone number, +1 temporary number, USA disposable number for OTP, bypass phone verification USA, free USA SMS receiver'
      : `Free ${country.name} phone number, Receive SMS online ${country.name}, ${country.name} temporary number, ${country.dialCode} virtual number, ${country.name} disposable number for OTP, ${country.name} SMS verification free`;

    return {
      title,
      description,
      keywords,
      canonicalUrl: `${baseUrl}/country/${code.toLowerCase()}`,
      ogTitle: title,
      ogDescription: description,
      ogType: 'website',
      ogImage: country.flagSvg || 'https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=1200&q=80',
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'BreadcrumbList',
            'itemListElement': [
              {
                '@type': 'ListItem',
                'position': 1,
                'name': 'Home',
                'item': `${baseUrl}/`
              },
              {
                '@type': 'ListItem',
                'position': 2,
                'name': `${country.name} (${country.dialCode})`,
                'item': `${baseUrl}/country/${code.toLowerCase()}`
              }
            ]
          },
          {
            '@type': 'CollectionPage',
            'name': `${country.name} Temporary Virtual Phone Numbers`,
            'description': description,
            'url': `${baseUrl}/country/${code.toLowerCase()}`,
            'about': {
              '@type': 'Service',
              'name': `Free ${country.name} SMS Verification Service`,
              'provider': {
                '@type': 'Organization',
                'name': 'TempSMS'
              },
              'areaServed': country.name,
              'offers': {
                '@type': 'Offer',
                'price': '0',
                'priceCurrency': 'USD'
              }
            }
          },
          {
            '@type': 'FAQPage',
            'mainEntity': [
              {
                '@type': 'Question',
                'name': `How do I receive SMS online with a ${country.name} number?`,
                'acceptedAnswer': {
                  '@type': 'Answer',
                  'text': `Select an active ${country.name} (${country.dialCode}) number from this page, copy it to your target website, and refresh this inbox to copy your OTP verification code in real-time.`
                }
              },
              {
                '@type': 'Question',
                'name': `Are ${country.name} virtual phone numbers free?`,
                'acceptedAnswer': {
                  '@type': 'Answer',
                  'text': `Yes, all ${country.name} phone numbers provided on TempSMS are 100% free to use for OTP and SMS verification with no signup required.`
                }
              }
            ]
          }
        ]
      }
    };
  }

  // 3. SINGLE NUMBER PAGE SEO
  if (view === 'number') {
    const numId = currentParam || '';
    const phone = numbers.find((n) => n.id === numId || n.rawNumber === numId) || {
      id: numId,
      phoneNumber: '+1 (206) 555-0149',
      rawNumber: '12065550149',
      countryCode: 'US',
      countryName: 'United States',
      dialCode: '+1',
      carrier: 'Telnyx VoIP',
      totalMessages: 1420,
    };

    const isUSA = phone.countryCode.toUpperCase() === 'US';
    const title = `${phone.phoneNumber} - Free ${phone.countryName} Phone Number | Receive SMS Online`;
    const description = `Receive SMS verification codes and OTP online instantly on ${phone.phoneNumber} (${phone.countryName}). Free temporary public number with real-time live inbox updates. Perfect for WhatsApp, Google, Telegram, and TikTok.`;
    const keywords = `${phone.phoneNumber}, ${phone.rawNumber}, receive sms on ${phone.phoneNumber}, free ${phone.countryName} phone number ${phone.phoneNumber}, ${isUSA ? 'Free USA country number, ' : ''}temporary phone number ${phone.phoneNumber}, ${phone.countryName} OTP verification, live SMS inbox ${phone.phoneNumber}`;

    return {
      title,
      description,
      keywords,
      canonicalUrl: `${baseUrl}/number/${phone.id}`,
      ogTitle: title,
      ogDescription: description,
      ogType: 'website',
      ogImage: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=1200&q=80',
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'BreadcrumbList',
            'itemListElement': [
              {
                '@type': 'ListItem',
                'position': 1,
                'name': 'Home',
                'item': `${baseUrl}/`
              },
              {
                '@type': 'ListItem',
                'position': 2,
                'name': phone.countryName,
                'item': `${baseUrl}/country/${phone.countryCode.toLowerCase()}`
              },
              {
                '@type': 'ListItem',
                'position': 3,
                'name': phone.phoneNumber,
                'item': `${baseUrl}/number/${phone.id}`
              }
            ]
          },
          {
            '@type': 'ItemPage',
            'name': `Receive SMS Online on ${phone.phoneNumber}`,
            'description': description,
            'url': `${baseUrl}/number/${phone.id}`,
            'mainEntity': {
              '@type': 'ContactPoint',
              'telephone': phone.phoneNumber,
              'contactType': 'SMS Verification Receiver',
              'areaServed': phone.countryName,
              'availableLanguage': ['English', 'Spanish', 'French', 'German', 'Bengali']
            }
          }
        ]
      }
    };
  }

  // 4. BLOG LIST PAGE SEO
  if (view === 'blog') {
    return {
      title: 'SMS Verification & Privacy Guides (25+ Articles) | TempSMS Blog',
      description: 'Explore in-depth articles on receiving SMS online free, VoIP telephony, 2FA security, preventing SIM-swapping, and bypassing OTP delays safely in 2026.',
      keywords: 'SMS verification guide, how to receive sms online free, VoIP telecom guide, SIM swap prevention, 2FA OTP security, temporary phone number guide, Telnyx webhooks',
      canonicalUrl: `${baseUrl}/blog`,
      ogTitle: 'SMS Verification & Digital Privacy Guides | TempSMS Blog',
      ogDescription: 'Read 25+ comprehensive tutorials and technical guides on telecom privacy, virtual numbers, and OTP verification.',
      ogType: 'blog',
      ogImage: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=1200&q=80',
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'Blog',
        'name': 'TempSMS Privacy & Telecom Knowledge Base',
        'url': `${baseUrl}/blog`,
        'description': 'Comprehensive guides and tutorials on virtual phone numbers, OTP verification, and cyber hygiene.'
      }
    };
  }

  // 5. BLOG DETAIL PAGE SEO
  if (view === 'blog-detail') {
    const slug = currentParam || '';
    const blog = blogs.find((b) => b.slug === slug || b.id === slug) || blogs[0];

    return {
      title: `${blog.title} | TempSMS Guides`,
      description: blog.metaDescription || blog.excerpt,
      keywords: blog.tags.join(', ') + ', receive sms online, temp number, otp verification, privacy',
      canonicalUrl: `${baseUrl}/blog/${blog.slug}`,
      ogTitle: blog.title,
      ogDescription: blog.excerpt,
      ogType: 'article',
      ogImage: blog.imageUrl,
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'BreadcrumbList',
            'itemListElement': [
              {
                '@type': 'ListItem',
                'position': 1,
                'name': 'Home',
                'item': `${baseUrl}/`
              },
              {
                '@type': 'ListItem',
                'position': 2,
                'name': 'Blog',
                'item': `${baseUrl}/blog`
              },
              {
                '@type': 'ListItem',
                'position': 3,
                'name': blog.title,
                'item': `${baseUrl}/blog/${blog.slug}`
              }
            ]
          },
          {
            '@type': 'BlogPosting',
            'headline': blog.title,
            'description': blog.metaDescription || blog.excerpt,
            'image': [blog.imageUrl],
            'datePublished': blog.publishedAt,
            'dateModified': blog.publishedAt,
            'author': {
              '@type': 'Person',
              'name': blog.author,
              'jobTitle': blog.authorRole
            },
            'publisher': {
              '@type': 'Organization',
              'name': 'TempSMS Verification Hub',
              'logo': {
                '@type': 'ImageObject',
                'url': 'https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=600&q=80'
              }
            },
            'mainEntityOfPage': {
              '@type': 'WebPage',
              '@id': `${baseUrl}/blog/${blog.slug}`
            }
          }
        ]
      }
    };
  }

  // 6. LEGAL & OTHER PAGES
  const legalTitles: Record<string, { title: string; desc: string }> = {
    'privacy-policy': {
      title: 'Privacy Policy | TempSMS Zero-Log Guarantee',
      desc: 'TempSMS privacy policy: learn how our zero-registration and ephemeral message storage ensures 100% user anonymity.'
    },
    'terms-of-use': {
      title: 'Terms of Use & Fair Usage Policy | TempSMS',
      desc: 'Terms of Service and legal guidelines for receiving SMS verification codes on temporary public phone numbers.'
    },
    'terms': {
      title: 'Terms of Use & Fair Usage Policy | TempSMS',
      desc: 'Terms of Service and legal guidelines for receiving SMS verification codes on temporary public phone numbers.'
    },
    'contact': {
      title: 'Contact Support & Enterprise Telecom Inquiries | TempSMS',
      desc: 'Get in touch with the TempSMS team for number requests, bug reports, and telecom API integration support.'
    },
    'admin': {
      title: 'Admin Control Center | TempSMS',
      desc: 'Admin dashboard for numbers, blogs, and Telnyx webhook integration.'
    }
  };

  const legal = legalTitles[view] || {
    title: 'TempSMS - Free USA & Global Temporary Phone Numbers',
    desc: 'Receive SMS online free with temporary virtual numbers for OTP verification.'
  };

  return {
    title: legal.title,
    description: legal.desc,
    keywords: 'Free USA country, receive sms online, temp phone number, otp verification, privacy policy, terms',
    canonicalUrl: `${baseUrl}/${view}`,
    ogTitle: legal.title,
    ogDescription: legal.desc,
    ogType: 'website',
    ogImage: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=1200&q=80',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      'name': legal.title,
      'description': legal.desc,
      'url': `${baseUrl}/${view}`
    }
  };
}
