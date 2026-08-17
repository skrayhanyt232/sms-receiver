import React, { useState } from 'react';
import { Shield, FileText, HelpCircle, Mail, Globe2, ChevronRight, CheckCircle2, Lock, Sparkles } from 'lucide-react';

interface LegalPageProps {
  onNavigate: (view: string, param?: string) => void;
  onCopyText?: (text: string, label: string) => void;
}

export const PrivacyPolicyPage: React.FC<LegalPageProps> = ({ onNavigate }) => {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 bg-grid-pattern">
      {/* BREADCRUMB */}
      <nav className="flex items-center gap-2 text-xs text-slate-500 font-medium">
        <button onClick={() => onNavigate('home')} className="hover:text-sky-600 transition-colors cursor-pointer flex items-center gap-1">
          <Globe2 className="w-3.5 h-3.5" />
          Home
        </button>
        <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
        <span className="text-slate-900 font-bold bg-white px-2.5 py-0.5 rounded border border-slate-200">Privacy Policy</span>
      </nav>

      <div className="space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold border border-emerald-200">
          <Shield className="w-3.5 h-3.5 text-emerald-600" />
          <span>GDPR & CCPA Compliant Disclosure</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-black text-slate-950 tracking-tight font-heading">
          Privacy Policy & Data Handling
        </h1>
        <p className="text-xs text-slate-500 font-medium">
          Last Updated: February 16, 2026 • Version 2.4
        </p>
      </div>

      <div className="text-slate-700 text-sm leading-relaxed space-y-6">
        <section className="p-6 rounded-3xl bg-white border border-slate-200 space-y-3 shadow-xs">
          <h2 className="text-lg font-bold text-slate-900 font-heading">1. Overview and Core Philosophy</h2>
          <p>
            At <strong>TempSMS Verification Hub</strong>, protecting your online anonymity is our foundational mission. We provide temporary disposable phone numbers specifically to safeguard your personal cellular identity from aggressive marketers, unwanted robocalls, and potential data leaks.
          </p>
        </section>

        <section className="p-6 rounded-3xl bg-white border border-slate-200 space-y-3 shadow-xs">
          <h2 className="text-lg font-bold text-slate-900 font-heading">2. Nature of Public Temporary SMS Messages</h2>
          <p>
            All phone numbers hosted on TempSMS are <strong>shared, public virtual lines</strong>. Any SMS received by these numbers is displayed publicly on the web interface for verification purposes.
          </p>
          <ul className="list-disc list-inside space-y-1 text-slate-600 text-xs pl-2">
            <li>Never use TempSMS numbers to receive sensitive financial or banking credentials.</li>
            <li>Messages are automatically flushed and purged from active memory every 24 hours.</li>
            <li>We do not correlate temporary numbers with your personal IP address or real identity.</li>
          </ul>
        </section>

        <section className="p-6 rounded-3xl bg-white border border-slate-200 space-y-3 shadow-xs">
          <h2 className="text-lg font-bold text-slate-900 font-heading">3. Information We Do NOT Collect</h2>
          <p>We believe in strict data minimization:</p>
          <ul className="list-disc list-inside space-y-1 text-slate-600 text-xs pl-2">
            <li>No registration, email, or user account creation is required.</li>
            <li>No credit card, payment details, or billing records are requested.</li>
            <li>No personal device identifiers or contact lists are ever accessed.</li>
          </ul>
        </section>

        <section className="p-6 rounded-3xl bg-white border border-slate-200 space-y-3 shadow-xs">
          <h2 className="text-lg font-bold text-slate-900 font-heading">4. Cookies and Advertising (Google AdSense Compliance)</h2>
          <p>
            TempSMS may utilize standard HTTP cookies and third-party advertising partners (such as Google AdSense) to serve contextually relevant advertisements and sustain free infrastructure costs.
          </p>
          <p className="text-xs text-slate-500">
            Third-party vendors, including Google, use cookies (such as the DoubleClick cookie) to serve ads based on a user's prior visits to this website. Users may opt out of personalized advertising by visiting Google Ads Settings (www.aboutads.info).
          </p>
        </section>

        <section className="p-6 rounded-3xl bg-white border border-slate-200 space-y-3 shadow-xs">
          <h2 className="text-lg font-bold text-slate-900 font-heading">5. Telnyx & Telecom Gateway Processing</h2>
          <p>
            Incoming SMS data is transmitted via encrypted HTTPS webhooks directly from Tier-1 telecommunications carriers (such as Telnyx). Data in transit is protected using TLS 1.3 encryption.
          </p>
        </section>

        <section className="p-6 rounded-3xl bg-white border border-slate-200 space-y-3 shadow-xs">
          <h2 className="text-lg font-bold text-slate-900 font-heading">6. Contact Data Privacy Officer</h2>
          <p>
            If you have questions regarding this Privacy Policy or wish to request data purging, please contact us at: <span className="font-mono text-sky-600 font-bold">privacy@tempsms-hub.online</span>.
          </p>
        </section>
      </div>
    </div>
  );
};

export const TermsOfUsePage: React.FC<LegalPageProps> = ({ onNavigate }) => {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 bg-grid-pattern">
      {/* BREADCRUMB */}
      <nav className="flex items-center gap-2 text-xs text-slate-500 font-medium">
        <button onClick={() => onNavigate('home')} className="hover:text-sky-600 transition-colors cursor-pointer flex items-center gap-1">
          <Globe2 className="w-3.5 h-3.5" />
          Home
        </button>
        <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
        <span className="text-slate-900 font-bold bg-white px-2.5 py-0.5 rounded border border-slate-200">Terms of Use</span>
      </nav>

      <div className="space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-bold border border-blue-200">
          <FileText className="w-3.5 h-3.5 text-blue-600" />
          <span>User Agreement & Conditions</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-black text-slate-950 tracking-tight font-heading">
          Terms of Use & Service Agreement
        </h1>
        <p className="text-xs text-slate-500 font-medium">
          Effective Date: February 16, 2026
        </p>
      </div>

      <div className="text-slate-700 text-sm leading-relaxed space-y-6">
        <section className="p-6 rounded-3xl bg-white border border-slate-200 space-y-3 shadow-xs">
          <h2 className="text-lg font-bold text-slate-900 font-heading">1. Acceptance of Terms</h2>
          <p>
            By accessing or utilizing any virtual phone number or service on TempSMS, you explicitly agree to be bound by these Terms of Use and all applicable laws and regulations. If you disagree with any part, you must discontinue use immediately.
          </p>
        </section>

        <section className="p-6 rounded-3xl bg-white border border-slate-200 space-y-3 shadow-xs">
          <h2 className="text-lg font-bold text-slate-900 font-heading">2. Permitted & Acceptable Use</h2>
          <p>TempSMS is provided strictly for:</p>
          <ul className="list-disc list-inside space-y-1 text-slate-600 text-xs pl-2">
            <li>Software QA and registration testing for developers.</li>
            <li>Protecting personal privacy when registering on public forums and trial platforms.</li>
            <li>Receiving non-sensitive automated SMS verification codes (OTP).</li>
          </ul>
        </section>

        <section className="p-6 rounded-3xl bg-white border border-slate-200 space-y-3 shadow-xs">
          <h2 className="text-lg font-bold text-slate-900 font-heading">3. Strictly Prohibited Activities</h2>
          <p>
            You agree NOT to utilize TempSMS numbers for any unlawful or malicious conduct, including but not limited to:
          </p>
          <ul className="list-disc list-inside space-y-1 text-rose-600 text-xs pl-2 font-medium">
            <li>Financial fraud, stolen credit cards, or unauthorized banking access.</li>
            <li>Harassment, illegal spam distribution, or threatening communications.</li>
            <li>Impersonating law enforcement, governmental entities, or financial institutions.</li>
            <li>Automated denial-of-service or scraping attacks against our gateway infrastructure.</li>
          </ul>
        </section>

        <section className="p-6 rounded-3xl bg-white border border-slate-200 space-y-3 shadow-xs">
          <h2 className="text-lg font-bold text-slate-900 font-heading">4. Disclaimer of Warranty & Service Availability</h2>
          <p>
            TempSMS is provided on an "AS IS" and "AS AVAILABLE" basis without warranties of any kind. We do not guarantee continuous, uninterrupted, or error-free reception of SMS messages, as carrier delivery depends on external telecommunication networks.
          </p>
        </section>

        <section className="p-6 rounded-3xl bg-white border border-slate-200 space-y-3 shadow-xs">
          <h2 className="text-lg font-bold text-slate-900 font-heading">5. Limitation of Liability</h2>
          <p>
            Under no circumstances shall TempSMS or its operators be liable for any direct, indirect, incidental, or consequential damages resulting from the use or inability to use the service.
          </p>
        </section>
      </div>
    </div>
  );
};

export const AboutContactPage: React.FC<LegalPageProps> = ({ onNavigate }) => {
  const [submitted, setSubmitted] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [msg, setMsg] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-12 bg-grid-pattern">
      {/* BREADCRUMB */}
      <nav className="flex items-center gap-2 text-xs text-slate-500 font-medium">
        <button onClick={() => onNavigate('home')} className="hover:text-sky-600 transition-colors cursor-pointer flex items-center gap-1">
          <Globe2 className="w-3.5 h-3.5" />
          Home
        </button>
        <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
        <span className="text-slate-900 font-bold bg-white px-2.5 py-0.5 rounded border border-slate-200">About Us & Support</span>
      </nav>

      {/* HEADER */}
      <div className="space-y-4 text-center max-w-2xl mx-auto">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-50 text-sky-700 text-xs font-bold border border-sky-200">
          <HelpCircle className="w-3.5 h-3.5 text-sky-600" />
          <span>Transparency & Support Hub</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-black text-slate-950 tracking-tight font-heading">
          About TempSMS & Contact Us
        </h1>
        <p className="text-slate-600 text-sm leading-relaxed">
          We build open privacy tools to help internet users protect their personal identity while navigating modern web applications.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
        {/* About info */}
        <div className="space-y-6 p-6 sm:p-8 rounded-3xl bg-white border border-slate-200 text-xs sm:text-sm text-slate-700 leading-relaxed shadow-xs">
          <h2 className="text-lg font-bold text-slate-900 font-heading">Our Mission</h2>
          <p>
            Phone numbers have become universal tracking identifiers across the web. We believe that everyone has the fundamental right to verify online accounts without being compelled to trade away their real private telephone records.
          </p>
          <div className="space-y-3 pt-2">
            <div className="flex items-center gap-2 text-slate-900 font-semibold">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              <span>Direct Telnyx Webhook Carrier Interconnect</span>
            </div>
            <div className="flex items-center gap-2 text-slate-900 font-semibold">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              <span>Zero Logging of User Identity</span>
            </div>
            <div className="flex items-center gap-2 text-slate-900 font-semibold">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              <span>Global Virtual Coverage across 12+ Countries</span>
            </div>
          </div>

          <div className="pt-4 border-t border-slate-100 text-slate-500 text-xs">
            <p><strong>Office Location:</strong> Tech Hub Center, Level 14, High-Speed VoIP Gateway Operations.</p>
            <p className="mt-1"><strong>Direct Inquiries:</strong> <span className="font-mono text-sky-600 font-bold">contact@tempsms-hub.online</span></p>
          </div>
        </div>

        {/* Contact Form */}
        <div className="p-6 sm:p-8 rounded-3xl bg-white border border-slate-200 shadow-lg space-y-4">
          <h3 className="text-base font-bold text-slate-900 font-heading">Send Us a Message</h3>
          <p className="text-xs text-slate-500">
            Have questions about carrier routes, Telnyx integrations, or number requests? Send us a note.
          </p>

          {submitted ? (
            <div className="p-6 rounded-2xl bg-emerald-50 border border-emerald-200 text-center space-y-2">
              <CheckCircle2 className="w-8 h-8 text-emerald-600 mx-auto" />
              <h4 className="font-bold text-slate-900 text-sm">Thank You for Reaching Out!</h4>
              <p className="text-xs text-slate-600">
                Your message has been received. Our support team will review your inquiry shortly.
              </p>
              <button
                onClick={() => setSubmitted(false)}
                className="mt-3 px-4 py-1.5 rounded-xl bg-slate-900 text-xs font-semibold text-white"
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-3 text-xs">
              <div>
                <label className="block font-bold text-slate-700 mb-1">Your Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Alex Miller"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 focus:outline-none focus:border-sky-500 shadow-2xs"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Email Address</label>
                <input
                  type="email"
                  required
                  placeholder="e.g. alex@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 focus:outline-none focus:border-sky-500 shadow-2xs"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Message / Inquiry</label>
                <textarea
                  rows={4}
                  required
                  placeholder="Describe your request or question..."
                  value={msg}
                  onChange={(e) => setMsg(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 focus:outline-none focus:border-sky-500 shadow-2xs resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-gradient-to-r from-sky-500 via-cyan-500 to-blue-600 hover:from-sky-400 hover:to-blue-500 text-white font-bold text-xs shadow-md shadow-sky-500/20 transition-all cursor-pointer font-heading"
              >
                Submit Inquiry
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
