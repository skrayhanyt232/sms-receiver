import React, { useState, useEffect, useMemo } from 'react';
import { 
  Globe2, 
  Phone, 
  Copy, 
  Check, 
  RefreshCw, 
  Radio, 
  ArrowLeft, 
  ShieldCheck, 
  Clock, 
  Search, 
  ChevronRight,
  Info
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { Country, PhoneNumber, SMSMessage } from '../types';
import { CountryFlag } from './CountryFlag';

interface NumberPageProps {
  numberId: string;
  numbers: PhoneNumber[];
  countries: Country[];
  onNavigate: (view: string, param?: string) => void;
  onCopyText: (text: string, label: string) => void;
}

export const NumberPage: React.FC<NumberPageProps> = ({
  numberId,
  numbers,
  countries,
  onNavigate,
  onCopyText,
}) => {
  const [messages, setMessages] = useState<SMSMessage[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [copiedNumber, setCopiedNumber] = useState(false);
  const [copiedOtpId, setCopiedOtpId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [serviceFilter, setServiceFilter] = useState('ALL');
  const [countdown, setCountdown] = useState(5);

  const phoneData = useMemo(() => {
    return numbers.find((n) => n.id === numberId) || {
      id: numberId,
      phoneNumber: '+1 (555) 000-0000',
      rawNumber: '15550000000',
      countryCode: 'US',
      countryName: 'United States',
      flag: '🇺🇸',
      status: 'active' as const,
      totalMessages: 0,
      createdAt: '2026-01-01',
      lastReceivedAt: new Date().toISOString(),
      carrier: 'Carrier Gateway Line',
    };
  }, [numbers, numberId]);

  const country = useMemo(() => {
    return countries.find((c) => c.code.toLowerCase() === phoneData.countryCode.toLowerCase()) || {
      code: phoneData.countryCode,
      name: phoneData.countryName,
      dialCode: '+1',
      flag: phoneData.flag,
      numberCount: 1,
      totalMessages: 0,
    };
  }, [countries, phoneData]);

  // Fetch messages from backend API
  const fetchMessages = async (showSpinner = false) => {
    if (showSpinner) setRefreshing(true);
    try {
      const res = await fetch(`/api/numbers/${numberId}/messages`);
      if (res.ok) {
        const data = await res.json();
        setMessages(data);
      }
    } catch (err) {
      console.error('Failed to fetch messages', err);
    } finally {
      setLoading(false);
      setRefreshing(false);
      setCountdown(5);
    }
  };

  // Initial load
  useEffect(() => {
    fetchMessages(true);
  }, [numberId]);

  // Auto-refresh interval with countdown
  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          fetchMessages(false);
          return 5;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [numberId]);

  const handleCopyNumber = () => {
    onCopyText(phoneData.phoneNumber, 'Phone number copied to clipboard!');
    setCopiedNumber(true);
    setTimeout(() => setCopiedNumber(false), 2000);
  };

  const handleCopyOtp = (otp: string, msgId: string) => {
    navigator.clipboard.writeText(otp);
    onCopyText(otp, `OTP Code ${otp} copied!`);
    setCopiedOtpId(msgId);
    confetti({
      particleCount: 40,
      spread: 60,
      origin: { y: 0.8 },
    });
    setTimeout(() => setCopiedOtpId(null), 2000);
  };

  // Filter messages
  const filteredMessages = useMemo(() => {
    let result = messages;
    if (serviceFilter !== 'ALL') {
      result = result.filter((m) => {
        const s = m.sender.toLowerCase();
        const b = (m.body || m.message || '').toLowerCase();
        const sf = serviceFilter.toLowerCase();
        return s.includes(sf) || b.includes(sf);
      });
    }
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (m) =>
          m.sender.toLowerCase().includes(q) ||
          (m.body || m.message || '').toLowerCase().includes(q) ||
          (m.otpCode && m.otpCode.toLowerCase().includes(q))
      );
    }
    return result;
  }, [messages, serviceFilter, searchQuery]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 bg-grid-pattern">
      {/* BREADCRUMB NAVIGATION */}
      <nav className="flex items-center gap-2 text-xs text-slate-500 font-medium overflow-x-auto pb-1">
        <button
          onClick={() => onNavigate('home')}
          className="hover:text-sky-600 transition-colors flex items-center gap-1 cursor-pointer whitespace-nowrap"
        >
          <Globe2 className="w-3.5 h-3.5 text-slate-400" />
          <span>Home</span>
        </button>
        <ChevronRight className="w-3 h-3 text-slate-300 shrink-0" />
        <button
          onClick={() => onNavigate('country', phoneData.countryCode)}
          className="hover:text-sky-600 transition-colors flex items-center gap-1.5 cursor-pointer whitespace-nowrap font-medium text-slate-700"
        >
          <CountryFlag countryCode={phoneData.countryCode} size="xs" />
          <span>{phoneData.countryName} Numbers</span>
        </button>
        <ChevronRight className="w-3 h-3 text-slate-300 shrink-0" />
        <span className="text-sky-700 font-mono font-bold whitespace-nowrap">
          {phoneData.phoneNumber}
        </span>
      </nav>

      {/* BACK BUTTON */}
      <div>
        <button
          onClick={() => onNavigate('country', phoneData.countryCode)}
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-white hover:bg-slate-50 border border-slate-200 text-xs font-bold text-slate-700 shadow-2xs transition-all cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to {phoneData.countryName} Phone Numbers</span>
        </button>
      </div>

      {/* ==========================================
          HERO NUMBER CALLOUT CARD - CLEAN LIGHT THEME
          ========================================== */}
      <div className="rounded-3xl bg-white border border-slate-200 p-6 sm:p-8 shadow-sm space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-start sm:items-center gap-4 sm:gap-6">
            {/* Country Flag */}
            <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl overflow-hidden bg-slate-100 border border-slate-200 flex items-center justify-center shrink-0 shadow-xs">
              <CountryFlag
                countryCode={phoneData.countryCode}
                countryName={phoneData.countryName}
                size="xl"
                className="w-14 h-14 sm:w-16 sm:h-16"
              />
            </div>

            <div className="space-y-1">
              <div className="text-[11px] font-extrabold uppercase tracking-widest text-slate-500 flex items-center gap-1.5">
                <Phone className="w-3.5 h-3.5 text-sky-600" />
                <span>Copy Number for Form Registration:</span>
              </div>
              <div className="font-mono text-2xl sm:text-4xl lg:text-5xl font-black text-slate-950 tracking-tight select-all">
                {phoneData.phoneNumber}
              </div>
              <p className="text-[11px] text-slate-500 font-mono flex items-center gap-2">
                <span>Raw International Format: +{phoneData.rawNumber}</span>
                <span>•</span>
                <span className="text-sky-700 font-semibold">{phoneData.countryName}</span>
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={handleCopyNumber}
              className={`px-6 sm:px-8 py-4 rounded-2xl font-black text-sm sm:text-base flex items-center justify-center gap-2 shadow-lg transition-all duration-300 cursor-pointer ${
                copiedNumber
                  ? 'bg-emerald-600 text-white shadow-emerald-600/30'
                  : 'bg-gradient-to-r from-sky-500 via-cyan-500 to-blue-600 hover:from-sky-400 hover:to-blue-500 text-white shadow-sky-500/25 hover:shadow-sky-500/40 hover:-translate-y-0.5'
              }`}
              id="copy-number-main-btn"
            >
              {copiedNumber ? (
                <>
                  <Check className="w-5 h-5" />
                  <span>COPIED NUMBER!</span>
                </>
              ) : (
                <>
                  <Copy className="w-5 h-5" />
                  <span>COPY PHONE NUMBER</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* INFO NOTICE BANNER */}
        <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 text-amber-900 text-xs flex items-start gap-3">
          <Info className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
          <div className="space-y-1">
            <p className="font-bold">Public Disposable Inbox Notice</p>
            <p className="text-amber-800 leading-relaxed text-[11px]">
              This is a shared public number. Anyone visiting this page can view incoming SMS messages. Please do NOT use this number for private financial institutions, banking passwords, or personal recovery pins.
            </p>
          </div>
        </div>
      </div>

      {/* ==========================================
          LIVE INBOX SECTION - CLEAN WHITE LIGHT THEME
          ========================================== */}
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-3 h-3 rounded-full bg-emerald-500 animate-ping"></div>
            <div>
              <h2 className="text-xl sm:text-2xl font-black text-slate-950 tracking-tight font-heading">
                Live SMS Inbox ({filteredMessages.length})
              </h2>
              <p className="text-xs text-slate-500">
                Incoming messages arrive in real time via live telecom webhooks.
              </p>
            </div>
          </div>

          {/* Auto Refresh and Manual Refresh Controls */}
          <div className="flex items-center gap-3 self-start sm:self-auto">
            <div className="px-3.5 py-2 rounded-xl bg-white border border-slate-200 text-xs font-mono text-slate-700 flex items-center gap-2 shadow-2xs">
              <span className="w-2 h-2 rounded-full bg-sky-500"></span>
              <span>Auto-refresh: <strong className="text-sky-600">{countdown}s</strong></span>
            </div>

            <button
              onClick={() => fetchMessages(true)}
              disabled={refreshing}
              className="px-4 py-2 rounded-xl bg-white hover:bg-slate-50 border border-slate-200 text-slate-700 text-xs font-bold flex items-center gap-2 shadow-2xs transition-all cursor-pointer disabled:opacity-50"
              id="manual-refresh-inbox-btn"
            >
              <RefreshCw className={`w-3.5 h-3.5 text-sky-600 ${refreshing ? 'animate-spin' : ''}`} />
              <span>{refreshing ? 'Updating...' : 'Refresh Inbox'}</span>
            </button>
          </div>
        </div>

        {/* SERVICE FILTER CHIPS & SEARCH */}
        <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3">
          {/* Quick Service Tabs */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
            {[
              { key: 'ALL', label: 'All Senders' },
              { key: 'WhatsApp', label: 'WhatsApp' },
              { key: 'Telegram', label: 'Telegram' },
              { key: 'Google', label: 'Google' },
              { key: 'OpenAI', label: 'OpenAI / ChatGPT' },
              { key: 'TikTok', label: 'TikTok' },
              { key: 'Discord', label: 'Discord' },
            ].map((tab) => (
              <button
                key={tab.key}
                onClick={() => setServiceFilter(tab.key)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
                  serviceFilter === tab.key
                    ? 'bg-sky-600 text-white shadow-sm'
                    : 'bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 shadow-2xs'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Search within messages */}
          <div className="relative w-full md:w-64">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              placeholder="Search sender, code, or text..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-3 py-2 rounded-xl bg-white border border-slate-200 text-slate-900 placeholder-slate-400 text-xs focus:outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-500/15 shadow-2xs"
            />
          </div>
        </div>

        {/* MESSAGE STREAM CARDS */}
        {loading ? (
          <div className="p-16 text-center rounded-3xl bg-white border border-slate-200 space-y-3 shadow-sm">
            <RefreshCw className="w-8 h-8 text-sky-600 animate-spin mx-auto" />
            <p className="text-sm font-bold text-slate-900">Connecting to Inbound SMS Gateway...</p>
            <p className="text-xs text-slate-500">Checking for latest OTP verification messages</p>
          </div>
        ) : filteredMessages.length === 0 ? (
          <div className="p-12 sm:p-16 text-center rounded-3xl bg-white border border-slate-200 space-y-4 shadow-sm">
            <div className="w-16 h-16 rounded-3xl bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-400 mx-auto">
              <Radio className="w-8 h-8 animate-pulse text-sky-500" />
            </div>
            <div className="space-y-1 max-w-md mx-auto">
              <h3 className="text-base sm:text-lg font-bold text-slate-900 font-heading">
                Waiting for incoming SMS...
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Send an OTP code to <span className="font-mono font-bold text-sky-700">{phoneData.phoneNumber}</span> now. The message will appear here automatically within 3 seconds.
              </p>
            </div>
            <div className="pt-2 flex flex-wrap items-center justify-center gap-2">
              <button
                onClick={() => fetchMessages(true)}
                className="px-5 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-xs font-bold shadow-md cursor-pointer transition-all flex items-center gap-2"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>Refresh Live Stream</span>
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            {filteredMessages.map((msg) => (
              <div
                key={msg.id}
                className="p-5 sm:p-6 rounded-3xl bg-white border border-slate-200/90 hover:border-sky-300 hover:shadow-lg transition-all duration-300 space-y-4 shadow-xs"
              >
                {/* Header: Sender & Received Time */}
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-2xl bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-700 font-bold text-sm shadow-2xs font-heading">
                      {msg.sender.slice(0, 2).toUpperCase()}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-extrabold text-slate-900 text-base font-heading">
                          {msg.sender}
                        </span>
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-sky-50 text-sky-700 border border-sky-200">
                          Verified Sender
                        </span>
                      </div>
                      <span className="text-[11px] text-slate-500 flex items-center gap-1 font-medium">
                        <Clock className="w-3 h-3" />
                        {new Date(msg.receivedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })} • {new Date(msg.receivedAt).toLocaleDateString()}
                      </span>
                    </div>
                  </div>

                  {/* OTP HIGHLIGHT PILL WITH 1-CLICK COPY */}
                  {msg.otpCode && (
                    <div className="flex items-center gap-2 bg-sky-50 border border-sky-200 p-1.5 pl-3 rounded-2xl shadow-2xs">
                      <span className="text-[11px] font-extrabold text-sky-800 uppercase tracking-wider">
                        OTP CODE:
                      </span>
                      <span className="font-mono text-base font-black text-sky-950 bg-white px-3 py-1 rounded-xl border border-sky-200 shadow-2xs select-all">
                        {msg.otpCode}
                      </span>
                      <button
                        onClick={() => handleCopyOtp(msg.otpCode!, msg.id)}
                        className={`p-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                          copiedOtpId === msg.id
                            ? 'bg-emerald-600 text-white'
                            : 'bg-sky-600 hover:bg-sky-700 text-white shadow-2xs'
                        }`}
                        title="Copy OTP Code"
                      >
                        {copiedOtpId === msg.id ? (
                          <Check className="w-4 h-4" />
                        ) : (
                          <Copy className="w-4 h-4" />
                        )}
                      </button>
                    </div>
                  )}
                </div>

                {/* Message Body */}
                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-sm text-slate-800 leading-relaxed font-sans select-text">
                  {msg.body || msg.message}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* ==========================================
          NUMBER SEO GUIDE & VERIFICATION INFO
          ========================================== */}
      <div className="p-6 sm:p-8 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-6">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-50 text-sky-800 text-xs font-bold border border-sky-200">
            <ShieldCheck className="w-3.5 h-3.5 text-sky-600" />
            <span>Dedicated Inbound Number Guide</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-black text-slate-950 tracking-tight font-heading">
            Receive SMS Online on {phoneData.phoneNumber} ({phoneData.countryName})
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed max-w-3xl">
            This <strong>{phoneData.countryName} virtual phone number</strong> is actively connected to our telecom carrier gateway. You can freely use <code>{phoneData.phoneNumber}</code> to receive verification codes and OTP SMS messages from online services including Google, WhatsApp, Telegram, OpenAI ChatGPT, PayPal, TikTok, Discord, and Instagram.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2 border-t border-slate-100">
          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-1">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Number Format</span>
            <p className="text-xs font-mono font-bold text-slate-800">{phoneData.phoneNumber}</p>
            <p className="text-[11px] text-slate-500 font-mono">Raw: +{phoneData.rawNumber}</p>
          </div>
          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-1">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Gateway Status</span>
            <p className="text-xs font-bold text-slate-800">Live Inbound Stream</p>
            <p className="text-[11px] text-emerald-600 font-bold">Sub-3s Live Ingestion</p>
          </div>
          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-1">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Privacy Level</span>
            <p className="text-xs font-bold text-slate-800">100% Anonymous</p>
            <p className="text-[11px] text-slate-500">No logs or signup required</p>
          </div>
        </div>
      </div>
    </div>
  );
};
