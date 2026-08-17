import React from 'react';
import { 
  Radio, 
  ShieldCheck, 
  Heart, 
  ExternalLink, 
  HelpCircle, 
  Mail, 
  FileText, 
  Globe2,
  Sparkles
} from 'lucide-react';
import { Country } from '../types';
import { BrandLogo } from './BrandLogo';

interface FooterProps {
  countries: Country[];
  onNavigate: (view: string, param?: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ countries, onNavigate }) => {
  return (
    <footer className="bg-white border-t border-slate-200 text-slate-600 mt-20">
      {/* Top Banner Feature Bar */}
      <div className="border-b border-slate-200/80 bg-slate-50/80 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 text-center md:text-left">
            <div className="flex items-center gap-3.5 justify-center md:justify-start">
              <div className="w-10 h-10 rounded-2xl bg-sky-50 border border-sky-200 flex items-center justify-center text-sky-600 shadow-2xs">
                <Sparkles className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-slate-900 font-heading">100% Free Service</h4>
                <p className="text-xs text-slate-500">No credit card or registration needed</p>
              </div>
            </div>

            <div className="flex items-center gap-3.5 justify-center md:justify-start">
              <div className="w-10 h-10 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-600 shadow-2xs">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-slate-900 font-heading">Privacy Protection</h4>
                <p className="text-xs text-slate-500">Never expose your real SIM card</p>
              </div>
            </div>

            <div className="flex items-center gap-3.5 justify-center md:justify-start">
              <div className="w-10 h-10 rounded-2xl bg-blue-50 border border-blue-200 flex items-center justify-center text-blue-600 shadow-2xs">
                <Radio className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-slate-900 font-heading">Instant Live SMS Delivery</h4>
                <p className="text-xs text-slate-500">Sub-second real-time OTP routing</p>
              </div>
            </div>

            <div className="flex items-center gap-3.5 justify-center md:justify-start">
              <div className="w-10 h-10 rounded-2xl bg-purple-50 border border-purple-200 flex items-center justify-center text-purple-600 shadow-2xs">
                <Globe2 className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-slate-900 font-heading">Global Country Coverage</h4>
                <p className="text-xs text-slate-500">USA, UK, CA, BD, DE, and more</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mb-12">
          {/* Brand Col */}
          <div className="lg:col-span-2 space-y-4">
            <BrandLogo size="md" onClick={() => onNavigate('home')} />
            <p className="text-xs leading-relaxed text-slate-600 max-w-sm">
              Virtual / Number provides disposable, temporary phone numbers worldwide to receive SMS online and OTP verification codes instantly. Safeguard your personal information and prevent unwanted spam.
            </p>
            <div className="pt-2 flex flex-wrap gap-2 text-[11px] text-slate-600">
              <span className="px-2.5 py-1 rounded-lg bg-slate-100 border border-slate-200 font-medium">WhatsApp OTP</span>
              <span className="px-2.5 py-1 rounded-lg bg-slate-100 border border-slate-200 font-medium">Telegram Verification</span>
              <span className="px-2.5 py-1 rounded-lg bg-slate-100 border border-slate-200 font-medium">Google 2FA</span>
              <span className="px-2.5 py-1 rounded-lg bg-slate-100 border border-slate-200 font-medium">Real-Time Ingestion</span>
            </div>
          </div>

          {/* Popular Countries Col */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900 mb-4 font-heading">
              Popular Countries
            </h4>
            <ul className="space-y-2 text-xs">
              {countries.slice(0, 6).map((c) => (
                <li key={c.code}>
                  <button
                    onClick={() => onNavigate('country', c.code)}
                    className="hover:text-sky-600 transition-colors flex items-center gap-2 cursor-pointer font-medium"
                  >
                    <span>{c.flag}</span>
                    <span>{c.name} ({c.dialCode})</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Guides & SEO Articles */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900 mb-4 font-heading">
              Guides & Tutorials
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button
                  onClick={() => onNavigate('blog-detail', 'how-to-receive-sms-online-free-otp-verification-guide')}
                  className="hover:text-sky-600 transition-colors text-left cursor-pointer font-medium"
                >
                  How to Receive SMS Online Free
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('blog-detail', 'top-reasons-to-use-temporary-virtual-phone-numbers')}
                  className="hover:text-sky-600 transition-colors text-left cursor-pointer font-medium"
                >
                  7 Reasons for Virtual Numbers
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('blog-detail', 'complete-guide-whatsapp-telegram-verification-virtual-numbers')}
                  className="hover:text-sky-600 transition-colors text-left cursor-pointer font-medium"
                >
                  WhatsApp & Telegram Setup
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('blog-detail', 'how-telnyx-webhook-delivers-real-time-sms-verification')}
                  className="hover:text-sky-600 transition-colors text-left cursor-pointer font-medium"
                >
                  Webhook Delivery Architecture
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('blog')}
                  className="text-sky-600 hover:text-sky-800 font-bold transition-colors cursor-pointer"
                >
                  View All Guides &rarr;
                </button>
              </li>
            </ul>
          </div>

          {/* Legal & Support */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900 mb-4 font-heading">
              Legal & Support
            </h4>
            <ul className="space-y-2 text-xs font-medium">
              <li>
                <button
                  onClick={() => onNavigate('privacy-policy')}
                  className="hover:text-sky-600 transition-colors flex items-center gap-1.5 cursor-pointer"
                >
                  <ShieldCheck className="w-3.5 h-3.5 text-slate-400" />
                  <span>Privacy Policy (GDPR)</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('terms')}
                  className="hover:text-sky-600 transition-colors flex items-center gap-1.5 cursor-pointer"
                >
                  <FileText className="w-3.5 h-3.5 text-slate-400" />
                  <span>Terms of Service</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('about-contact')}
                  className="hover:text-sky-600 transition-colors flex items-center gap-1.5 cursor-pointer"
                >
                  <Mail className="w-3.5 h-3.5 text-slate-400" />
                  <span>About Us & Support</span>
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom copyright line */}
        <div className="pt-8 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© 2026 Virtual / Number. Free Disposable Virtual Numbers for Online Verification. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1 text-slate-600 font-medium">
              <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
              Live SMS Gateway Active
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};
