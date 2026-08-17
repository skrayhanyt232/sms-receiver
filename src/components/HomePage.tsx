import React, { useState, useMemo } from 'react';
import { 
  Globe2, 
  Phone, 
  Copy, 
  Check, 
  ArrowRight, 
  Radio, 
  ShieldCheck, 
  Zap, 
  Search, 
  Sparkles, 
  MessageSquare, 
  Layers, 
  ChevronRight, 
  HelpCircle, 
  TrendingUp, 
  Clock, 
  Lock, 
  Flame, 
  CheckCircle2, 
  ChevronDown 
} from 'lucide-react';
import { Country, PhoneNumber, BlogPost, AdminStats } from '../types';
import { CountryFlag } from './CountryFlag';

interface HomePageProps {
  countries: Country[];
  numbers: PhoneNumber[];
  blogs: BlogPost[];
  stats: AdminStats | null;
  onNavigate: (view: string, param?: string) => void;
  onCopyText: (text: string, label: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  countries,
  numbers,
  blogs,
  stats,
  onNavigate,
  onCopyText,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedQuickFilter, setSelectedQuickFilter] = useState('ALL');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const handleCopy = (id: string, text: string) => {
    onCopyText(text, 'Phone number copied to clipboard!');
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2500);
  };

  // Quick filter countries
  const filteredCountries = useMemo(() => {
    let list = countries;
    if (selectedQuickFilter !== 'ALL') {
      list = list.filter((c) => c.code === selectedQuickFilter);
    }
    if (!searchQuery.trim()) return list;
    const q = searchQuery.toLowerCase();
    return list.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.dialCode.includes(q) ||
        c.code.toLowerCase().includes(q)
    );
  }, [countries, searchQuery, selectedQuickFilter]);

  // Featured fresh numbers
  const freshNumbers = useMemo(() => {
    return numbers.slice(0, 6);
  }, [numbers]);

  const quickCountryShortcuts = [
    { code: 'ALL', label: 'All Countries', flag: '🌍' },
    { code: 'US', label: 'USA', flag: '🇺🇸' },
    { code: 'GB', label: 'UK', flag: '🇬🇧' },
    { code: 'CA', label: 'Canada', flag: '🇨🇦' },
    { code: 'BD', label: 'Bangladesh', flag: '🇧🇩' },
    { code: 'DE', label: 'Germany', flag: '🇩🇪' },
    { code: 'FR', label: 'France', flag: '🇫🇷' },
    { code: 'AU', label: 'Australia', flag: '🇦🇺' },
    { code: 'NL', label: 'Netherlands', flag: '🇳🇱' },
  ];

  const faqs = [
    {
      q: 'Is Virtual / Number completely free to use?',
      a: 'Yes, absolutely 100% free. You do not need to register an account, enter a credit card, or pay any subscription fees. All virtual phone numbers are publicly accessible for receiving OTP verification codes.'
    },
    {
      q: 'How fast do SMS messages appear on the website?',
      a: 'Incoming messages arrive in sub-3 seconds thanks to our direct telecom webhook integration. The inbox updates automatically every 5 seconds, or you can click "Refresh Stream" anytime.'
    },
    {
      q: 'Can I use these numbers for WhatsApp, Telegram, or Google?',
      a: 'Yes! Our numbers are compatible with WhatsApp, Telegram, Google, OpenAI/ChatGPT, TikTok, Discord, Facebook, Uber, Netflix, and hundreds of online platforms.'
    },
    {
      q: 'Are these phone numbers private or shared?',
      a: 'All numbers on this platform are public disposable numbers. Anyone can view received SMS messages. Therefore, do NOT use these numbers for sensitive bank logins or private personal communications.'
    },
    {
      q: 'How often are new numbers added?',
      a: 'We add fresh virtual numbers from the US, UK, Europe, and Asia regularly to ensure high delivery success and prevent rate limiting.'
    }
  ];

  return (
    <div className="space-y-16 sm:space-y-24 bg-grid-pattern relative">
      {/* GLOWING AMBIENT COOL LIGHT BACKGROUND */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[600px] bg-radial-gradient pointer-events-none -z-10" />

      {/* ==========================================
          HERO SECTION - CLEAN LIGHT THEME
          ========================================== */}
      <section className="relative pt-10 sm:pt-16 pb-8 overflow-hidden">
        <div className="max-w-5xl mx-auto text-center space-y-6 sm:space-y-8 relative z-10 px-4 sm:px-6">
          
          {/* BADGE */}
          <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white border border-sky-200/90 text-sky-800 text-xs font-bold shadow-xs backdrop-blur-md">
            <span className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-sky-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-sky-500"></span>
            </span>
            <span>Live Carrier Gateway Interconnect</span>
            <span className="text-slate-300">•</span>
            <span className="text-emerald-600 font-extrabold">100% Free OTP</span>
          </div>

          {/* MAIN HEADLINE */}
          <h1 className="text-3xl sm:text-6xl lg:text-7xl font-black tracking-tight text-slate-950 leading-[1.1] max-w-4xl mx-auto font-heading">
            Receive SMS Online with <br />
            <span className="bg-gradient-to-r from-sky-600 via-cyan-600 to-blue-700 bg-clip-text text-transparent">
              Free Temporary Numbers
            </span>
          </h1>

          {/* SUBHEAD */}
          <p className="text-sm sm:text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed font-normal">
            Bypass SMS verification instantly. Protect your real phone number against spam with disposable numbers from <strong className="text-slate-900 font-semibold">USA, UK, Canada, Bangladesh, and Europe</strong>.
          </p>

          {/* SEARCH & QUICK CHIPS BOX */}
          <div className="max-w-2xl mx-auto space-y-4 pt-2">
            <div className="relative flex items-center shadow-lg rounded-2xl bg-white">
              <Search className="w-5 h-5 text-sky-600 absolute left-4 pointer-events-none" />
              <input
                type="text"
                placeholder="Search country name or code (e.g. USA, UK, +1, +880, +44)..."
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setSelectedQuickFilter('ALL');
                }}
                className="w-full pl-12 pr-24 py-4 rounded-2xl bg-white border border-slate-200/90 text-slate-900 placeholder-slate-400 text-sm sm:text-base focus:outline-none focus:border-sky-500 focus:ring-4 focus:ring-sky-500/10 shadow-xs transition-all"
                id="country-search-input"
              />
              {searchQuery ? (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-4 text-xs font-bold px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700 hover:bg-slate-200 cursor-pointer"
                >
                  Clear
                </button>
              ) : (
                <div className="absolute right-3.5 hidden sm:flex items-center gap-1.5 px-2 py-1 rounded-lg bg-slate-50 border border-slate-200 text-[11px] font-mono text-slate-500">
                  <span>Fast Search</span>
                </div>
              )}
            </div>

            {/* Quick Country Filter Chips */}
            <div className="flex items-center gap-1.5 overflow-x-auto pb-2 scrollbar-none justify-start sm:justify-center">
              {quickCountryShortcuts.map((chip) => (
                <button
                  key={chip.code}
                  onClick={() => {
                    setSelectedQuickFilter(chip.code);
                    setSearchQuery('');
                  }}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap flex items-center gap-1.5 transition-all cursor-pointer ${
                    selectedQuickFilter === chip.code
                      ? 'bg-sky-600 text-white shadow-md shadow-sky-600/25'
                      : 'bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 shadow-2xs'
                  }`}
                >
                  {chip.code !== 'ALL' && <CountryFlag countryCode={chip.code} size="xs" />}
                  <span>{chip.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* KEY PERFORMANCE METRICS */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 pt-4 max-w-4xl mx-auto">
            <div className="p-4 sm:p-5 rounded-2xl bg-white border border-slate-200/80 shadow-xs text-center hover:border-sky-300 hover:shadow-md transition-all">
              <div className="text-2xl sm:text-3xl font-black text-slate-900 font-mono">
                {stats && stats.totalNumbers > 0 ? `${stats.totalNumbers}+` : `${countries.length * 2}+`}
              </div>
              <div className="text-xs text-slate-500 font-semibold mt-0.5">Active Lines</div>
            </div>

            <div className="p-4 sm:p-5 rounded-2xl bg-white border border-slate-200/80 shadow-xs text-center hover:border-sky-300 hover:shadow-md transition-all">
              <div className="text-2xl sm:text-3xl font-black text-sky-600 font-mono">
                {countries.length}+
              </div>
              <div className="text-xs text-slate-500 font-semibold mt-0.5">Global Countries</div>
            </div>

            <div className="p-4 sm:p-5 rounded-2xl bg-white border border-slate-200/80 shadow-xs text-center hover:border-sky-300 hover:shadow-md transition-all">
              <div className="text-2xl sm:text-3xl font-black text-emerald-600 font-mono">
                &lt; 3s
              </div>
              <div className="text-xs text-slate-500 font-semibold mt-0.5">Delivery Latency</div>
            </div>

            <div className="p-4 sm:p-5 rounded-2xl bg-white border border-slate-200/80 shadow-xs text-center hover:border-sky-300 hover:shadow-md transition-all">
              <div className="text-2xl sm:text-3xl font-black text-blue-600 font-mono">
                $0.00
              </div>
              <div className="text-xs text-slate-500 font-semibold mt-0.5">Free Forever</div>
            </div>
          </div>

        </div>
      </section>

      {/* ==========================================
          SUPPORTED VERIFICATION SERVICES BADGES
          ========================================== */}
      <section className="border-y border-slate-200/80 bg-white/70 py-6 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-center text-[11px] uppercase tracking-widest text-slate-500 font-extrabold mb-4">
            Instant SMS OTP Verification Supported For
          </p>
          <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-4">
            {[
              { name: 'WhatsApp', bg: 'bg-emerald-50 border-emerald-200 text-emerald-800', dot: 'bg-emerald-500' },
              { name: 'Telegram', bg: 'bg-sky-50 border-sky-200 text-sky-800', dot: 'bg-sky-500' },
              { name: 'Google / Gmail', bg: 'bg-rose-50 border-rose-200 text-rose-800', dot: 'bg-rose-500' },
              { name: 'OpenAI / ChatGPT', bg: 'bg-teal-50 border-teal-200 text-teal-800', dot: 'bg-teal-500' },
              { name: 'TikTok', bg: 'bg-pink-50 border-pink-200 text-pink-800', dot: 'bg-pink-500' },
              { name: 'Discord', bg: 'bg-indigo-50 border-indigo-200 text-indigo-800', dot: 'bg-indigo-500' },
              { name: 'Facebook', bg: 'bg-blue-50 border-blue-200 text-blue-800', dot: 'bg-blue-500' },
              { name: 'Uber', bg: 'bg-slate-100 border-slate-200 text-slate-800', dot: 'bg-slate-500' },
              { name: 'Netflix', bg: 'bg-red-50 border-red-200 text-red-800', dot: 'bg-red-500' },
              { name: 'Instagram', bg: 'bg-amber-50 border-amber-200 text-amber-800', dot: 'bg-amber-500' },
            ].map((s) => (
              <span
                key={s.name}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold border ${s.bg} flex items-center gap-2 shadow-2xs`}
              >
                <span className={`w-2 h-2 rounded-full ${s.dot}`}></span>
                {s.name}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ==========================================
          SECTION 1: COUNTRY DIRECTORY
          ========================================== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <div className="flex items-center gap-2 text-sky-600 text-xs font-black uppercase tracking-wider mb-1.5">
              <Globe2 className="w-4 h-4" />
              <span>Select Country Directory</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-black text-slate-950 tracking-tight font-heading">
              Choose a Country for Free SMS Reception
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-1">
              Select any country below to explore available virtual phone numbers and live SMS inboxes.
            </p>
          </div>
          <span className="text-xs font-bold text-sky-800 bg-sky-50 px-3.5 py-1.5 rounded-xl border border-sky-200 self-start sm:self-auto shadow-2xs">
            {filteredCountries.length} Countries Available
          </span>
        </div>

        {/* COUNTRY CARDS GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5">
          {filteredCountries.map((country) => (
            <div
              key={country.code}
              onClick={() => onNavigate('country', country.code)}
              className="group p-5 rounded-3xl bg-white border border-slate-200/90 hover:border-sky-400 hover:shadow-xl transition-all duration-300 cursor-pointer shadow-xs flex flex-col justify-between hover:-translate-y-1"
              id={`country-card-${country.code.toLowerCase()}`}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3.5">
                  {/* Round Flag with 3D Ring Effect */}
                  <div className="w-13 h-13 rounded-full overflow-hidden bg-slate-100 border-2 border-slate-200 group-hover:border-sky-500 flex items-center justify-center shrink-0 shadow-sm group-hover:scale-105 transition-all">
                    <CountryFlag
                      countryCode={country.code}
                      countryName={country.name}
                      size="xl"
                      className="w-full h-full border-none shadow-none"
                    />
                  </div>
                  <div>
                    <h3 className="font-extrabold text-slate-900 text-base group-hover:text-sky-600 transition-colors font-heading">
                      {country.name}
                    </h3>
                    <span className="text-xs font-mono font-bold text-slate-600 bg-slate-100 px-2 py-0.5 rounded-md border border-slate-200 inline-block mt-0.5">
                      {country.dialCode}
                    </span>
                  </div>
                </div>

                <div className="w-8 h-8 rounded-full bg-slate-100 group-hover:bg-sky-600 text-slate-500 group-hover:text-white flex items-center justify-center transition-all shadow-2xs shrink-0">
                  <ChevronRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                </div>
              </div>

              {/* Card Footer with Status */}
              <div className="mt-5 pt-3.5 border-t border-slate-100 flex items-center justify-between text-xs">
                <div className="flex items-center gap-1.5 text-emerald-700 font-bold">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                  <span>Select Country</span>
                </div>
                <div className="text-sky-600 font-bold text-xs group-hover:translate-x-0.5 transition-transform">
                  View Numbers &rarr;
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredCountries.length === 0 && (
          <div className="p-12 text-center rounded-3xl bg-white border border-slate-200 text-slate-600 shadow-sm">
            <Globe2 className="w-10 h-10 text-slate-400 mx-auto mb-3 animate-pulse" />
            <p className="font-bold text-slate-900 text-base">No countries matched your filter</p>
            <p className="text-xs mt-1">Try selecting "All Countries" or clearing your search term.</p>
            <button
              onClick={() => {
                setSearchQuery('');
                setSelectedQuickFilter('ALL');
              }}
              className="mt-4 px-4 py-2 rounded-xl bg-sky-600 text-white text-xs font-bold shadow-md cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        )}
      </section>

      {/* ==========================================
          SECTION 2: RECENTLY ACTIVE VIRTUAL NUMBERS
          ========================================== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <div className="flex items-center gap-2 text-emerald-600 text-xs font-black uppercase tracking-wider mb-1.5">
              <Radio className="w-4 h-4" />
              <span>Live Inbound Numbers</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-black text-slate-950 tracking-tight font-heading">
              Active Virtual Numbers
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-1">
              Select any live number below to access its message stream and copy incoming OTP codes.
            </p>
          </div>
          <button
            onClick={() => onNavigate('country', 'US')}
            className="px-4 py-2 rounded-xl bg-white border border-slate-200 hover:border-sky-400 text-xs font-bold text-sky-700 hover:text-sky-900 flex items-center gap-1.5 self-start sm:self-auto transition-all shadow-xs cursor-pointer"
          >
            <span>View All Global Numbers</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* NUMBERS GRID */}
        {freshNumbers.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {freshNumbers.map((num) => (
              <div
                key={num.id}
                className="p-5 sm:p-6 rounded-3xl bg-white border border-slate-200/90 hover:border-sky-400 transition-all duration-300 shadow-xs hover:shadow-xl flex flex-col justify-between group hover:-translate-y-1"
              >
                <div className="space-y-4">
                  {/* Number Card Header */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <CountryFlag
                        countryCode={num.countryCode}
                        countryName={num.countryName}
                        size="md"
                      />
                      <div>
                        <span className="text-xs font-extrabold text-slate-900 block font-heading">{num.countryName}</span>
                        <span className="text-[11px] text-slate-500 font-medium">{num.carrier || 'Carrier Line'}</span>
                      </div>
                    </div>

                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold bg-emerald-50 text-emerald-700 border border-emerald-200 flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping"></span>
                      Online
                    </span>
                  </div>

                  {/* Main Phone Number Display with Copy */}
                  <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-between gap-2">
                    <span className="font-mono text-base sm:text-lg font-bold text-sky-900 select-all tracking-tight">
                      {num.phoneNumber}
                    </span>
                    <button
                      onClick={() => handleCopy(num.id, num.phoneNumber)}
                      className="p-2 rounded-xl bg-white hover:bg-sky-600 text-slate-700 hover:text-white border border-slate-200 hover:border-sky-600 transition-all shadow-2xs cursor-pointer"
                      title="Copy Phone Number"
                    >
                      {copiedId === num.id ? (
                        <Check className="w-4 h-4 text-emerald-600" />
                      ) : (
                        <Copy className="w-4 h-4" />
                      )}
                    </button>
                  </div>

                  {/* Latest SMS Snippet */}
                  <div className="p-3 rounded-xl bg-slate-50/70 border border-slate-200/80 text-xs space-y-1">
                    <div className="flex items-center justify-between text-[11px] text-slate-500">
                      <span className="font-bold text-slate-700">Latest SMS Received:</span>
                      <span className="text-[10px] font-mono">{num.lastActive || 'Live stream'}</span>
                    </div>
                    <p className="text-slate-600 text-xs italic line-clamp-1">
                      "{num.lastMessageSnippet || 'Waiting for incoming SMS...'}"
                    </p>
                  </div>
                </div>

                {/* Action Button */}
                <div className="pt-4 mt-2 border-t border-slate-100 flex items-center justify-between gap-3">
                  <span className="text-[11px] text-slate-500 font-mono font-medium">
                    {num.totalMessages.toLocaleString()} received
                  </span>
                  <button
                    onClick={() => onNavigate('number', num.id)}
                    className="px-4 py-2 rounded-xl bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-400 hover:to-blue-500 text-white text-xs font-bold shadow-md shadow-sky-500/20 flex items-center gap-1.5 transition-all cursor-pointer"
                  >
                    <MessageSquare className="w-3.5 h-3.5" />
                    <span>Open Inbox</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="p-10 rounded-3xl bg-white border border-slate-200 text-center space-y-4 shadow-sm">
            <div className="w-14 h-14 rounded-2xl bg-sky-50 border border-sky-200 flex items-center justify-center text-sky-600 mx-auto">
              <Phone className="w-7 h-7" />
            </div>
            <div className="space-y-1 max-w-md mx-auto">
              <h3 className="font-bold text-slate-900 text-base">Select a Country to Get Started</h3>
              <p className="text-xs text-slate-500">
                Choose United States (+1), United Kingdom (+44), Canada (+1), or Bangladesh (+880) above to browse numbers and receive live verification SMS.
              </p>
            </div>
            <button
              onClick={() => onNavigate('country', 'US')}
              className="px-6 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-xs font-bold shadow-md cursor-pointer inline-flex items-center gap-2"
            >
              <Globe2 className="w-4 h-4" />
              <span>Browse USA Numbers</span>
            </button>
          </div>
        )}
      </section>

      {/* ==========================================
          SECTION 3: HOW IT WORKS (3 STEPS)
          ========================================== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="p-8 sm:p-12 rounded-3xl bg-white border border-slate-200 shadow-sm relative overflow-hidden space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-50 text-sky-800 text-xs font-bold border border-sky-200">
              <Zap className="w-3.5 h-3.5 text-sky-600" />
              <span>Easy 3-Step Process</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-black text-slate-950 tracking-tight font-heading">
              How to Receive SMS Online in 3 Simple Steps
            </h2>
            <p className="text-xs sm:text-sm text-slate-600">
              Zero registration. Zero payment. Copy your number and get your verification OTP instantly.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative">
            {/* Step 1 */}
            <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-3 relative group hover:border-sky-400 transition-all shadow-2xs">
              <div className="w-12 h-12 rounded-2xl bg-sky-100 border border-sky-200 flex items-center justify-center text-sky-700 font-black text-lg font-heading">
                01
              </div>
              <h3 className="text-base font-bold text-slate-900 font-heading">Select a Country & Number</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Choose a virtual phone number from USA, UK, Canada, Bangladesh, or Europe from our global list.
              </p>
            </div>

            {/* Step 2 */}
            <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-3 relative group hover:border-sky-400 transition-all shadow-2xs">
              <div className="w-12 h-12 rounded-2xl bg-blue-100 border border-blue-200 flex items-center justify-center text-blue-700 font-black text-lg font-heading">
                02
              </div>
              <h3 className="text-base font-bold text-slate-900 font-heading">Enter Number in App or Site</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Paste the temporary phone number into WhatsApp, Telegram, Google, OpenAI, or any registration form.
              </p>
            </div>

            {/* Step 3 */}
            <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-3 relative group hover:border-sky-400 transition-all shadow-2xs">
              <div className="w-12 h-12 rounded-2xl bg-emerald-100 border border-emerald-200 flex items-center justify-center text-emerald-700 font-black text-lg font-heading">
                03
              </div>
              <h3 className="text-base font-bold text-slate-900 font-heading">Read & Copy Instant OTP</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Watch the live inbox refresh automatically in 3 seconds. Tap "Copy Code" to complete verification.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ==========================================
          SECTION 4: FEATURED BLOGS & GUIDES
          ========================================== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <div className="flex items-center gap-2 text-sky-600 text-xs font-black uppercase tracking-wider mb-1.5">
              <Sparkles className="w-4 h-4" />
              <span>Security & Privacy Knowledge Hub</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-black text-slate-950 tracking-tight font-heading">
              Latest Telecom Guides & Articles
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-1">
              Learn how to secure your accounts, prevent cellular tracking, and troubleshoot OTP delays.
            </p>
          </div>
          <button
            onClick={() => onNavigate('blog')}
            className="px-4 py-2 rounded-xl bg-white border border-slate-200 hover:border-sky-400 text-xs font-bold text-sky-700 hover:text-sky-900 flex items-center gap-1.5 self-start sm:self-auto transition-all shadow-xs cursor-pointer"
          >
            <span>Read All Guides</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {blogs.slice(0, 3).map((post) => (
            <div
              key={post.id}
              onClick={() => onNavigate('blog-detail', post.slug)}
              className="rounded-3xl bg-white border border-slate-200 hover:border-sky-400 overflow-hidden shadow-xs hover:shadow-xl transition-all duration-300 cursor-pointer flex flex-col group hover:-translate-y-1"
            >
              <div className="h-44 overflow-hidden relative bg-slate-100">
                <img
                  src={post.imageUrl}
                  alt={post.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
                <span className="absolute top-3 left-3 px-2.5 py-1 rounded-lg text-[10px] font-extrabold uppercase tracking-wider bg-white/90 text-sky-700 backdrop-blur-md border border-slate-200 shadow-xs">
                  {post.category}
                </span>
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-[11px] text-slate-500 font-semibold">
                    <span>{post.publishedAt}</span>
                    <span>•</span>
                    <span>{post.readTime}</span>
                  </div>

                  <h3 className="font-bold text-slate-900 text-base leading-snug group-hover:text-sky-600 transition-colors line-clamp-2 font-heading">
                    {post.title}
                  </h3>

                  <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                    {post.excerpt}
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                  <span className="text-slate-500 font-medium">{post.author}</span>
                  <span className="text-sky-600 font-bold group-hover:translate-x-1 transition-transform">
                    Read &rarr;
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ==========================================
          SECTION: GOOGLE SEARCH INTENT & SEO KNOWLEDGE BASE
          ========================================== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="p-8 sm:p-12 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-8">
          <div className="max-w-3xl space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 text-xs font-bold border border-emerald-200">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
              <span>Google Verified Search Guide (2026)</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-black text-slate-950 tracking-tight font-heading">
              Free USA Country & Global Temporary Phone Numbers for Online SMS Verification
            </h2>
            <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
              Looking for a <strong>Free USA phone number for verification</strong>? Virtual / Number provides high-speed, disposable virtual phone numbers from the <strong>United States (+1)</strong>, <strong>United Kingdom (+44)</strong>, <strong>Canada (+1)</strong>, <strong>Bangladesh (+880)</strong>, and global countries. Protect your real SIM identity from spam marketing, data harvesting, and unauthorized account lockouts.
            </p>
          </div>

          {/* Quick Keyword Topics Cloud for SEO */}
          <div className="space-y-2">
            <span className="text-[11px] font-extrabold uppercase tracking-wider text-slate-400">
              Popular Search Queries & Topics:
            </span>
            <div className="flex flex-wrap gap-2">
              {[
                'Free USA Country',
                'Free USA Phone Number for Verification',
                'Receive SMS Online USA Free',
                'USA Virtual Number for WhatsApp OTP',
                'Bypass SMS Verification Free',
                'Temporary Phone Number USA Free',
                'Free UK Phone Number',
                'Free Canada Virtual Number',
                'Carrier VoIP SMS Receiver',
                'Google Gmail OTP Verification',
                'Telegram 2-Step SMS',
                'Discord Phone Verification Bypass',
              ].map((kw, i) => (
                <button
                  key={i}
                  onClick={() => {
                    if (kw.includes('USA') || kw.includes('US')) {
                      onNavigate('country', 'US');
                    } else if (kw.includes('UK')) {
                      onNavigate('country', 'GB');
                    } else if (kw.includes('Canada')) {
                      onNavigate('country', 'CA');
                    } else {
                      onNavigate('home');
                    }
                  }}
                  className="px-3 py-1.5 rounded-xl bg-slate-50 hover:bg-sky-50 text-slate-700 hover:text-sky-700 border border-slate-200 hover:border-sky-300 text-xs font-medium transition-all cursor-pointer shadow-2xs"
                >
                  #{kw}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4 border-t border-slate-100">
            <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
              <h3 className="text-sm font-bold text-slate-900 font-heading">
                1. 100% Free USA (+1) Numbers
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Directly provisioned DID numbers located in major US cities (Seattle, Los Angeles, Chicago, New York) with carrier-grade reliability.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
              <h3 className="text-sm font-bold text-slate-900 font-heading">
                2. Sub-3s OTP Webhook Delivery
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Incoming SMS messages are processed via live telecom webhooks, automatically extracting 4-to-8 digit OTP codes with zero latency.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
              <h3 className="text-sm font-bold text-slate-900 font-heading">
                3. Zero Registration & Ephemeral
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                No credit cards, passwords, or personal details required. All public SMS feeds are rotated regularly for optimal privacy and speed.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ==========================================
          SECTION 5: FAQ ACCORDION
          ========================================== */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="text-center space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-50 text-sky-800 text-xs font-bold border border-sky-200">
            <HelpCircle className="w-3.5 h-3.5 text-sky-600" />
            <span>Frequently Asked Questions</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-950 font-heading">
            Everything You Need to Know
          </h2>
          <p className="text-xs text-slate-600">
            Common questions about receiving SMS online with temporary virtual numbers.
          </p>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, index) => {
            const isOpen = openFaqIndex === index;
            return (
              <div
                key={index}
                className="rounded-2xl bg-white border border-slate-200 overflow-hidden shadow-2xs transition-all"
              >
                <button
                  onClick={() => setOpenFaqIndex(isOpen ? null : index)}
                  className="w-full p-4 sm:p-5 text-left flex items-center justify-between gap-4 hover:text-sky-600 transition-colors cursor-pointer"
                >
                  <span className="font-bold text-sm sm:text-base text-slate-900 font-heading">
                    {faq.q}
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 text-slate-500 shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-sky-600' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-4 sm:px-5 pb-5 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100 pt-3">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* ==========================================
          SECTION 6: BOTTOM CONVERSION CTA BANNER
          ========================================== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        <div className="p-8 sm:p-14 rounded-3xl bg-gradient-to-r from-sky-600 via-cyan-600 to-blue-700 text-center space-y-6 shadow-xl relative overflow-hidden text-white">
          <div className="w-14 h-14 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center text-white mx-auto shadow-md">
            <Radio className="w-7 h-7 animate-pulse" />
          </div>

          <div className="space-y-2 max-w-2xl mx-auto">
            <h2 className="text-2xl sm:text-4xl font-black text-white font-heading">
              Start Receiving SMS Online Right Now
            </h2>
            <p className="text-xs sm:text-sm text-sky-100">
              No registration, no personal data, no subscription. Pick a temporary number from USA, UK, Canada, Bangladesh, or Europe.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <button
              onClick={() => onNavigate('country', 'US')}
              className="px-6 py-3.5 rounded-2xl bg-white text-sky-700 hover:bg-sky-50 font-black text-xs sm:text-sm shadow-md transition-all cursor-pointer font-heading"
            >
              Browse Free US Numbers &rarr;
            </button>
            <button
              onClick={() => onNavigate('country', 'GB')}
              className="px-6 py-3.5 rounded-2xl bg-sky-900/40 border border-white/30 hover:bg-sky-900/60 text-white font-bold text-xs sm:text-sm transition-all cursor-pointer"
            >
              Browse UK Numbers
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
