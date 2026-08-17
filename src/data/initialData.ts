import { Country, PhoneNumber, SMSMessage, BlogPost } from '../types';
import { BLOG_POSTS } from './blogData';

export const INITIAL_COUNTRIES: Country[] = [
  {
    code: 'US',
    name: 'United States',
    dialCode: '+1',
    flag: '🇺🇸',
    flagSvg: 'https://flagcdn.com/w80/us.png',
    numberCount: 0,
    totalMessages: 0,
    featured: true,
  },
  {
    code: 'GB',
    name: 'United Kingdom',
    dialCode: '+44',
    flag: '🇬🇧',
    flagSvg: 'https://flagcdn.com/w80/gb.png',
    numberCount: 0,
    totalMessages: 0,
    featured: true,
  },
  {
    code: 'CA',
    name: 'Canada',
    dialCode: '+1',
    flag: '🇨🇦',
    flagSvg: 'https://flagcdn.com/w80/ca.png',
    numberCount: 0,
    totalMessages: 0,
    featured: true,
  },
  {
    code: 'DE',
    name: 'Germany',
    dialCode: '+49',
    flag: '🇩🇪',
    flagSvg: 'https://flagcdn.com/w80/de.png',
    numberCount: 0,
    totalMessages: 0,
    featured: true,
  },
  {
    code: 'FR',
    name: 'France',
    dialCode: '+33',
    flag: '🇫🇷',
    flagSvg: 'https://flagcdn.com/w80/fr.png',
    numberCount: 0,
    totalMessages: 0,
    featured: false,
  },
  {
    code: 'NL',
    name: 'Netherlands',
    dialCode: '+31',
    flag: '🇳🇱',
    flagSvg: 'https://flagcdn.com/w80/nl.png',
    numberCount: 0,
    totalMessages: 0,
    featured: false,
  },
  {
    code: 'SE',
    name: 'Sweden',
    dialCode: '+46',
    flag: '🇸🇪',
    flagSvg: 'https://flagcdn.com/w80/se.png',
    numberCount: 0,
    totalMessages: 0,
    featured: false,
  },
  {
    code: 'BD',
    name: 'Bangladesh',
    dialCode: '+880',
    flag: '🇧🇩',
    flagSvg: 'https://flagcdn.com/w80/bd.png',
    numberCount: 0,
    totalMessages: 0,
    featured: true,
  },
  {
    code: 'IN',
    name: 'India',
    dialCode: '+91',
    flag: '🇮🇳',
    flagSvg: 'https://flagcdn.com/w80/in.png',
    numberCount: 0,
    totalMessages: 0,
    featured: true,
  },
  {
    code: 'AU',
    name: 'Australia',
    dialCode: '+61',
    flag: '🇦🇺',
    flagSvg: 'https://flagcdn.com/w80/au.png',
    numberCount: 0,
    totalMessages: 0,
    featured: false,
  },
  {
    code: 'PL',
    name: 'Poland',
    dialCode: '+48',
    flag: '🇵🇱',
    flagSvg: 'https://flagcdn.com/w80/pl.png',
    numberCount: 0,
    totalMessages: 0,
    featured: false,
  },
  {
    code: 'ES',
    name: 'Spain',
    dialCode: '+34',
    flag: '🇪🇸',
    flagSvg: 'https://flagcdn.com/w80/es.png',
    numberCount: 0,
    totalMessages: 0,
    featured: false,
  },
];

// Clean empty array ready for real live numbers
export const INITIAL_NUMBERS: PhoneNumber[] = [];

// Clean empty array ready for live incoming SMS messages
export const INITIAL_MESSAGES: SMSMessage[] = [];

// Blog posts are preserved
export const INITIAL_BLOGS: BlogPost[] = BLOG_POSTS;
