import React, { useState, useMemo } from 'react';
import { 
  Globe2, 
  Phone, 
  Copy, 
  Check, 
  MessageSquare, 
  Radio, 
  ArrowLeft, 
  Search, 
  ShieldCheck, 
  Sparkles,
  ChevronRight,
  Zap,
  Clock
} from 'lucide-react';
import { Country, PhoneNumber } from '../types';
import { CountryFlag } from './CountryFlag';

interface CountryPageProps {
  countryCode: string;
  countries: Country[];
  numbers: PhoneNumber[];
  onNavigate: (view: string, param?: string) => void;
  onCopyText: (text: string, label: string) => void;
}

export const CountryPage: React.FC<CountryPageProps> = ({
  countryCode,
  countries,
  numbers,
  onNavigate,
  onCopyText,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const country = useMemo(() => {
    return (
      countries.find((c) => c.code.toLowerCase() === countryCode.toLowerCase()) || {
        code: countryCode.toUpperCase(),
        name: countryCode.toUpperCase(),
        dialCode: '+1',
        flag: '🌐',
        numberCount: 0,
        totalMessages: 0,
      }
    );
  }, [countries, countryCode]);

  // Numbers belonging to this country
  const countryNumbers = useMemo(() => {
    return numbers.filter(
      (n) => n.countryCode.toLowerCase() === countryCode.toLowerCase()
    );
  }, [numbers, countryCode]);

  // Filtered by search within country
  const filteredNumbers = useMemo(() => {
    if (!searchQuery.trim()) return countryNumbers;
    const q = searchQuery.toLowerCase();
    return countryNumbers.filter(
      (n) =>
        n.phoneNumber.toLowerCase().includes(q) ||
        n.rawNumber.includes(q) ||
        (n.carrier && n.carrier.toLowerCase().includes(q))
    );
  }, [countryNumbers, searchQuery]);

  const handleCopy = (id: string, text: string) => {
    onCopyText(text, 'Phone number copied to clipboard!');
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2500);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 bg-grid-pattern">
      {/* BREADCRUMB NAVIGATION */}
      <nav className="flex items-center gap-2 text-xs text-slate-500 font-medium">
        <button
          onClick={() => onNavigate('home')}
          className="hover:text-sky-600 transition-colors flex items-center gap-1 cursor-pointer"
        >
          <Globe2 className="w-3.5 h-3.5" />
          Home
        </button>
        <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
        <span className="text-slate-900 font-bold flex items-center gap-1.5 bg-white px-2.5 py-1 rounded-lg border border-slate-200 shadow-2xs">
          <CountryFlag countryCode={country.code} countryName={country.name} size="xs" />
          <span>{country.name} ({country.dialCode})</span>
        </span>
      </nav>

      {/* COUNTRY HERO HEADER */}
      <div className="p-6 sm:p-10 rounded-3xl bg-white border border-slate-200 shadow-sm relative overflow-hidden">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10">
          <div className="flex items-center gap-4 sm:gap-6">
            {/* Big Round Country Flag with 3D Border */}
            <div className="w-18 h-18 sm:w-22 sm:h-22 rounded-full overflow-hidden bg-slate-100 border-4 border-slate-200 shadow-md flex items-center justify-center shrink-0">
              <CountryFlag
                countryCode={country.code}
                countryName={country.name}
                size="2xl"
                className="w-full h-full border-none shadow-none"
              />
            </div>

            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-2xl sm:text-4xl font-black text-slate-950 tracking-tight font-heading">
                  {country.name} Temporary Numbers
                </h1>
              </div>
              <p className="text-xs sm:text-sm text-slate-600 mt-1 max-w-xl leading-relaxed">
                Receive free SMS online with {country.name} ({country.dialCode}) disposable virtual numbers. Sub-3s delivery with instant OTP extraction.
              </p>
            </div>
          </div>

          {/* Quick country stats badge */}
          <div className="flex items-center gap-3 self-start md:self-auto">
            <div className="px-5 py-3 rounded-2xl bg-slate-50 border border-slate-200 text-center shadow-2xs">
              <span className="text-xl sm:text-2xl font-black text-emerald-600 font-mono block">
                {countryNumbers.length}
              </span>
              <p className="text-[10px] uppercase font-bold text-slate-500 mt-0.5">Active Lines</p>
            </div>
            <div className="px-5 py-3 rounded-2xl bg-slate-50 border border-slate-200 text-center shadow-2xs">
              <span className="text-xl sm:text-2xl font-black text-sky-600 font-mono block">
                {country.dialCode}
              </span>
              <p className="text-[10px] uppercase font-bold text-slate-500 mt-0.5">Country Code</p>
            </div>
          </div>
        </div>

        {/* Back button */}
        <div className="mt-8 pt-4 border-t border-slate-100 flex items-center justify-between">
          <button
            onClick={() => onNavigate('home')}
            className="text-xs font-bold text-slate-600 hover:text-sky-600 flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>&larr; Back to All Countries</span>
          </button>
          <span className="text-xs text-sky-700 font-bold hidden sm:flex items-center gap-1.5">
            <Radio className="w-3 h-3 text-sky-600 animate-pulse" />
            Live Inbound Gateway Connected
          </span>
        </div>
      </div>

      {/* SEARCH AND FILTER BAR */}
      {countryNumbers.length > 0 && (
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="relative w-full sm:w-80">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              placeholder={`Filter ${country.name} numbers...`}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white border border-slate-200 text-slate-900 placeholder-slate-400 text-xs focus:outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-500/15 shadow-2xs"
            />
          </div>

          <div className="text-xs text-slate-500 font-bold self-end sm:self-auto">
            Showing <span className="text-slate-900">{filteredNumbers.length}</span> of {countryNumbers.length} active numbers
          </div>
        </div>
      )}

      {/* NUMBERS GRID */}
      {filteredNumbers.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredNumbers.map((num) => (
            <div
              key={num.id}
              className="p-6 rounded-3xl bg-white border border-slate-200 hover:border-sky-400 transition-all duration-300 shadow-xs hover:shadow-xl flex flex-col justify-between group hover:-translate-y-1"
            >
              <div className="space-y-4">
                {/* Header */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <CountryFlag
                      countryCode={num.countryCode || country.code}
                      countryName={country.name}
                      size="md"
                    />
                    <div>
                      <span className="text-xs font-bold text-slate-900 block font-heading">{country.name}</span>
                      <span className="text-[11px] text-slate-500 font-medium">{num.carrier || 'Carrier Gateway Line'}</span>
                    </div>
                  </div>

                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold bg-emerald-50 text-emerald-700 border border-emerald-200 flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping"></span>
                    Active
                  </span>
                </div>

                {/* Formatted Number Display with Copy */}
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

                {/* Message Snippet */}
                <div className="p-3 rounded-xl bg-slate-50/70 border border-slate-200/80 text-xs space-y-1">
                  <div className="flex items-center justify-between text-[11px] text-slate-500">
                    <span className="font-bold text-slate-700">Latest SMS:</span>
                    <span className="text-[10px] font-mono">{num.lastActive || 'Live stream'}</span>
                  </div>
                  <p className="text-slate-600 text-xs italic line-clamp-1">
                    "{num.lastMessageSnippet || 'Waiting for incoming SMS...'}"
                  </p>
                </div>
              </div>

              {/* Action Bar */}
              <div className="pt-4 mt-2 border-t border-slate-100 flex items-center justify-between gap-3">
                <span className="text-[11px] text-slate-500 font-mono font-medium">
                  {num.totalMessages.toLocaleString()} messages
                </span>
                <button
                  onClick={() => onNavigate('number', num.id)}
                  className="px-4 py-2 rounded-xl bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-400 hover:to-blue-500 text-white text-xs font-bold shadow-md shadow-sky-500/20 flex items-center gap-1.5 transition-all cursor-pointer"
                >
                  <MessageSquare className="w-3.5 h-3.5" />
                  <span>Receive SMS</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="p-12 text-center rounded-3xl bg-white border border-slate-200 text-slate-600 shadow-sm space-y-4">
          <div className="w-16 h-16 rounded-3xl bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-400 mx-auto">
            <Radio className="w-8 h-8 text-sky-500 animate-pulse" />
          </div>
          <div className="space-y-1 max-w-md mx-auto">
            <p className="font-bold text-slate-900 text-base">
              {searchQuery ? `No numbers matching "${searchQuery}"` : `Ready for Inbound ${country.name} Lines`}
            </p>
            <p className="text-xs text-slate-500">
              {searchQuery
                ? 'Try clearing your search query to see other available numbers.'
                : 'Inbound virtual phone lines are provisioned and ready to receive incoming webhook messages.'}
            </p>
          </div>
          <div className="pt-2">
            <button
              onClick={() => onNavigate('home')}
              className="px-5 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-xs font-bold shadow-md cursor-pointer inline-flex items-center gap-2"
            >
              <Globe2 className="w-4 h-4" />
              <span>Explore All Countries</span>
            </button>
          </div>
        </div>
      )}

      {/* SEO ARTICLE FOR THIS COUNTRY */}
      <div className="p-6 sm:p-8 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-6">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 text-xs font-bold border border-emerald-200">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
            <span>Country Verification Guide</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-black text-slate-950 tracking-tight font-heading">
            How to Use Free {country.name} ({country.dialCode}) Numbers for Verification
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed max-w-3xl">
            Our <strong>{country.name} virtual phone numbers</strong> allow you to receive SMS verification codes and OTP passwords online for free. Whether you are signing up for WhatsApp, Google, Telegram, OpenAI ChatGPT, TikTok, or Discord, you can use these public numbers to protect your privacy and keep your personal SIM number private.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2 border-t border-slate-100">
          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-1">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Country Dial Code</span>
            <p className="text-xs font-bold text-slate-800">{country.dialCode}</p>
            <p className="text-[11px] text-slate-500">ISO: {country.code}</p>
          </div>
          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-1">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Routing Speed</span>
            <p className="text-xs font-bold text-slate-800">Sub-3 Second Ingestion</p>
            <p className="text-[11px] text-emerald-600 font-bold">100% Free</p>
          </div>
          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-1">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Privacy Protection</span>
            <p className="text-xs font-bold text-slate-800">100% Anonymous</p>
            <p className="text-[11px] text-slate-500">No Signup Required</p>
          </div>
        </div>
      </div>
    </div>
  );
};
