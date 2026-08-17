import React, { useState } from 'react';
import { 
  Phone, 
  Globe2, 
  BookOpen, 
  Menu, 
  X, 
  HelpCircle, 
  Zap 
} from 'lucide-react';
import { BrandLogo } from './BrandLogo';

interface NavbarProps {
  currentView: string;
  onNavigate: (view: string, param?: string) => void;
  isAdminLoggedIn?: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({ currentView, onNavigate }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNav = (view: string, param?: string) => {
    onNavigate(view, param);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-xl border-b border-slate-200/80 transition-all shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-18">
          {/* BRAND LOGO: Virtual / Number */}
          <BrandLogo onClick={() => handleNav('home')} />

          {/* DESKTOP NAVIGATION */}
          <nav className="hidden md:flex items-center gap-1 bg-slate-100/80 p-1.5 rounded-2xl border border-slate-200/80 backdrop-blur-md">
            <button
              onClick={() => handleNav('home')}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                currentView === 'home'
                  ? 'bg-white text-sky-700 border border-slate-200 shadow-2xs'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-white/60'
              }`}
              id="nav-home-btn"
            >
              <span className="flex items-center gap-1.5">
                <Globe2 className="w-3.5 h-3.5 text-sky-600" />
                Countries
              </span>
            </button>

            <button
              onClick={() => handleNav('country', 'US')}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                currentView === 'country' || currentView === 'number'
                  ? 'bg-white text-sky-700 border border-slate-200 shadow-2xs'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-white/60'
              }`}
              id="nav-numbers-btn"
            >
              <span className="flex items-center gap-1.5">
                <Phone className="w-3.5 h-3.5 text-emerald-600" />
                Virtual Numbers
              </span>
            </button>

            <button
              onClick={() => handleNav('blog')}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                currentView === 'blog' || currentView === 'blog-detail'
                  ? 'bg-white text-sky-700 border border-slate-200 shadow-2xs'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-white/60'
              }`}
              id="nav-blog-btn"
            >
              <span className="flex items-center gap-1.5">
                <BookOpen className="w-3.5 h-3.5 text-indigo-600" />
                Guides & Blog
              </span>
            </button>

            <button
              onClick={() => handleNav('about-contact')}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                currentView === 'about-contact'
                  ? 'bg-white text-sky-700 border border-slate-200 shadow-2xs'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-white/60'
              }`}
              id="nav-about-btn"
            >
              <span className="flex items-center gap-1.5">
                <HelpCircle className="w-3.5 h-3.5 text-amber-600" />
                FAQ & Support
              </span>
            </button>
          </nav>

          {/* ACTION BUTTONS (NO ADMIN BUTTON) */}
          <div className="hidden md:flex items-center gap-3">
            <button
              onClick={() => handleNav('country', 'US')}
              className="flex items-center gap-2 px-4 py-2.5 text-xs font-extrabold rounded-xl bg-gradient-to-r from-sky-500 via-cyan-500 to-blue-600 hover:from-sky-400 hover:to-blue-500 text-white shadow-md shadow-sky-500/20 hover:shadow-sky-500/35 hover:-translate-y-0.5 active:translate-y-0 transition-all cursor-pointer"
              id="nav-get-number-cta"
            >
              <Zap className="w-3.5 h-3.5 text-yellow-300 fill-yellow-300" />
              <span>Receive SMS Now</span>
            </button>
          </div>

          {/* MOBILE MENU TOGGLE */}
          <div className="flex md:hidden items-center gap-2">
            <button
              onClick={() => handleNav('country', 'US')}
              className="px-3 py-1.5 text-xs font-bold rounded-xl bg-sky-600 text-white shadow-sm"
            >
              Free SMS
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 shadow-2xs"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* MOBILE DRAWER (NO ADMIN BUTTON) */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-slate-200 bg-white/95 backdrop-blur-xl px-4 pt-3 pb-6 space-y-2 shadow-lg">
          <button
            onClick={() => handleNav('home')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold transition-all ${
              currentView === 'home'
                ? 'bg-sky-50 text-sky-700 border border-sky-200'
                : 'text-slate-700 hover:bg-slate-50'
            }`}
          >
            <Globe2 className="w-4 h-4 text-sky-600" />
            <span>All Countries</span>
          </button>

          <button
            onClick={() => handleNav('country', 'US')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold transition-all ${
              currentView === 'country' || currentView === 'number'
                ? 'bg-sky-50 text-sky-700 border border-sky-200'
                : 'text-slate-700 hover:bg-slate-50'
            }`}
          >
            <Phone className="w-4 h-4 text-emerald-600" />
            <span>Virtual Phone Numbers</span>
          </button>

          <button
            onClick={() => handleNav('blog')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold transition-all ${
              currentView === 'blog' || currentView === 'blog-detail'
                ? 'bg-sky-50 text-sky-700 border border-sky-200'
                : 'text-slate-700 hover:bg-slate-50'
            }`}
          >
            <BookOpen className="w-4 h-4 text-purple-600" />
            <span>SEO Guides & Articles</span>
          </button>

          <button
            onClick={() => handleNav('about-contact')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold transition-all ${
              currentView === 'about-contact'
                ? 'bg-sky-50 text-sky-700 border border-sky-200'
                : 'text-slate-700 hover:bg-slate-50'
            }`}
          >
            <HelpCircle className="w-4 h-4 text-amber-600" />
            <span>About Us & Support</span>
          </button>
        </div>
      )}
    </header>
  );
};
