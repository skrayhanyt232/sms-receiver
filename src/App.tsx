import React, { useState, useEffect, useCallback } from 'react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomePage } from './components/HomePage';
import { CountryPage } from './components/CountryPage';
import { NumberPage } from './components/NumberPage';
import { BlogPage } from './components/BlogPage';
import { BlogDetailPage } from './components/BlogDetailPage';
import { PrivacyPolicyPage, TermsOfUsePage, AboutContactPage } from './components/LegalPages';
import { AdminPanel } from './components/AdminPanel';
import { ToastContainer, ToastMessage } from './components/Toast';
import { SEOHead } from './components/SEOHead';
import { Country, PhoneNumber, BlogPost, AdminStats } from './types';
import { INITIAL_COUNTRIES, INITIAL_NUMBERS, INITIAL_BLOGS } from './data/initialData';

export default function App() {
  // Navigation State
  const [currentView, setCurrentView] = useState<string>('home');
  const [viewParam, setViewParam] = useState<string>('US');

  // Application Data States
  const [countries, setCountries] = useState<Country[]>(INITIAL_COUNTRIES);
  const [numbers, setNumbers] = useState<PhoneNumber[]>(INITIAL_NUMBERS);
  const [blogs, setBlogs] = useState<BlogPost[]>(INITIAL_BLOGS);
  const [stats, setStats] = useState<AdminStats | null>(null);

  // Toast Notification State
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const addToast = (type: 'success' | 'error' | 'info', title: string, description?: string) => {
    const id = `toast-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`;
    setToasts((prev) => [...prev, { id, type, title, description }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3500);
  };

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  const handleCopyText = (text: string, label: string) => {
    if (text) {
      navigator.clipboard.writeText(text).catch(() => {});
    }
    addToast('success', label || 'Copied to clipboard!');
  };

  // Fetch initial data from server APIs
  const refreshData = useCallback(async () => {
    try {
      const [countriesRes, numbersRes, blogsRes, statsRes] = await Promise.allSettled([
        fetch('/api/countries'),
        fetch('/api/numbers'),
        fetch('/api/blogs'),
        fetch('/api/stats'),
      ]);

      if (countriesRes.status === 'fulfilled' && countriesRes.value.ok) {
        setCountries(await countriesRes.value.json());
      }
      if (numbersRes.status === 'fulfilled' && numbersRes.value.ok) {
        setNumbers(await numbersRes.value.json());
      }
      if (blogsRes.status === 'fulfilled' && blogsRes.value.ok) {
        setBlogs(await blogsRes.value.json());
      }
      if (statsRes.status === 'fulfilled' && statsRes.value.ok) {
        setStats(await statsRes.value.json());
      }
    } catch (err) {
      console.error('Error syncing with backend', err);
    }
  }, []);

  // URL route parsing function
  const parseRouteFromLocation = useCallback(() => {
    const pathname = window.location.pathname.toLowerCase().replace(/\/+$/, '');
    const urlParams = new URLSearchParams(window.location.search);
    const viewQuery = urlParams.get('view');
    const paramQuery = urlParams.get('id') || urlParams.get('country') || urlParams.get('slug');
    const adminKey = urlParams.get('key') || urlParams.get('admin');

    // 1. Direct pathname matching (e.g. /admin, /blog, /country/us)
    if (pathname === '/admin') {
      setCurrentView('admin');
      return;
    }

    if (pathname.startsWith('/country/')) {
      const code = pathname.split('/')[2];
      if (code) {
        setCurrentView('country');
        setViewParam(code.toUpperCase());
        return;
      }
    }

    if (pathname.startsWith('/number/')) {
      const id = pathname.split('/')[2];
      if (id) {
        setCurrentView('number');
        setViewParam(id);
        return;
      }
    }

    if (pathname === '/blog') {
      setCurrentView('blog');
      return;
    }

    if (pathname.startsWith('/blog/')) {
      const slug = pathname.split('/')[2];
      if (slug) {
        setCurrentView('blog-detail');
        setViewParam(slug);
        return;
      }
    }

    if (pathname === '/privacy' || pathname === '/privacy-policy') {
      setCurrentView('privacy-policy');
      return;
    }

    if (pathname === '/terms' || pathname === '/terms-of-use') {
      setCurrentView('terms-of-use');
      return;
    }

    if (pathname === '/about' || pathname === '/contact' || pathname === '/about-contact') {
      setCurrentView('about-contact');
      return;
    }

    // 2. Query parameter matching (?view=admin or ?admin=true)
    if (adminKey || viewQuery === 'admin') {
      setCurrentView('admin');
    } else if (viewQuery) {
      setCurrentView(viewQuery);
      if (paramQuery) setViewParam(paramQuery);
    } else if (pathname === '' || pathname === '/') {
      setCurrentView('home');
    }
  }, []);

  useEffect(() => {
    refreshData();
    parseRouteFromLocation();

    // Listen to browser forward/back buttons
    window.addEventListener('popstate', parseRouteFromLocation);
    return () => {
      window.removeEventListener('popstate', parseRouteFromLocation);
    };
  }, [refreshData, parseRouteFromLocation]);

  // Handle navigation with clean URL path support
  const handleNavigate = (view: string, param?: string) => {
    setCurrentView(view);
    if (param) setViewParam(param);
    window.scrollTo({ top: 0, behavior: 'smooth' });

    // Update browser URL with clean paths
    let targetPath = '/';
    if (view === 'admin') {
      targetPath = '/admin';
    } else if (view === 'country' && param) {
      targetPath = `/country/${param.toLowerCase()}`;
    } else if (view === 'number' && param) {
      targetPath = `/number/${encodeURIComponent(param)}`;
    } else if (view === 'blog') {
      targetPath = '/blog';
    } else if (view === 'blog-detail' && param) {
      targetPath = `/blog/${encodeURIComponent(param)}`;
    } else if (view === 'privacy-policy') {
      targetPath = '/privacy';
    } else if (view === 'terms-of-use' || view === 'terms') {
      targetPath = '/terms';
    } else if (view === 'about-contact') {
      targetPath = '/contact';
    }

    window.history.pushState({}, '', targetPath);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#f8fafc] text-slate-900 selection:bg-sky-500 selection:text-white font-sans antialiased">
      {/* Real-Time Dynamic Search Engine Optimization (SEO) & Schema.org JSON-LD */}
      <SEOHead
        view={currentView}
        currentParam={viewParam}
        countries={countries}
        numbers={numbers}
        blogs={blogs}
      />

      {/* Top Navbar */}
      <Navbar
        currentView={currentView}
        onNavigate={handleNavigate}
        isAdminLoggedIn={!!localStorage.getItem('tempsms_admin_token')}
      />

      {/* Main Content Area */}
      <main className="flex-1">
        {currentView === 'home' && (
          <HomePage
            countries={countries}
            numbers={numbers}
            blogs={blogs}
            stats={stats}
            onNavigate={handleNavigate}
            onCopyText={handleCopyText}
          />
        )}

        {currentView === 'country' && (
          <CountryPage
            countryCode={viewParam}
            countries={countries}
            numbers={numbers}
            onNavigate={handleNavigate}
            onCopyText={handleCopyText}
          />
        )}

        {currentView === 'number' && (
          <NumberPage
            numberId={viewParam}
            numbers={numbers}
            countries={countries}
            onNavigate={handleNavigate}
            onCopyText={handleCopyText}
          />
        )}

        {currentView === 'blog' && (
          <BlogPage
            blogs={blogs}
            onNavigate={handleNavigate}
          />
        )}

        {currentView === 'blog-detail' && (
          <BlogDetailPage
            slug={viewParam}
            blogs={blogs}
            onNavigate={handleNavigate}
            onCopyText={handleCopyText}
          />
        )}

        {currentView === 'privacy-policy' && (
          <PrivacyPolicyPage onNavigate={handleNavigate} onCopyText={handleCopyText} />
        )}

        {(currentView === 'terms-of-use' || currentView === 'terms') && (
          <TermsOfUsePage onNavigate={handleNavigate} onCopyText={handleCopyText} />
        )}

        {currentView === 'about-contact' && (
          <AboutContactPage onNavigate={handleNavigate} onCopyText={handleCopyText} />
        )}

        {currentView === 'admin' && (
          <AdminPanel
            countries={countries}
            numbers={numbers}
            blogs={blogs}
            onNavigate={handleNavigate}
            onCopyText={handleCopyText}
            onRefreshData={refreshData}
          />
        )}
      </main>

      {/* Footer */}
      <Footer countries={countries} onNavigate={handleNavigate} />

      {/* Toast Container */}
      <ToastContainer toasts={toasts} onDismiss={removeToast} />
    </div>
  );
}
