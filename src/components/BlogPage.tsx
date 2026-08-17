import React, { useState, useMemo } from 'react';
import { 
  BookOpen, 
  Search, 
  Sparkles, 
  Clock, 
  User, 
  Tag, 
  ArrowRight, 
  Globe2, 
  ChevronRight,
  TrendingUp
} from 'lucide-react';
import { BlogPost } from '../types';

interface BlogPageProps {
  blogs: BlogPost[];
  onNavigate: (view: string, param?: string) => void;
}

export const BlogPage: React.FC<BlogPageProps> = ({ blogs, onNavigate }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const categories = ['All', 'Guides', 'Privacy & Security', 'VoIP & Telnyx', 'SMS Verification'];

  const filteredBlogs = useMemo(() => {
    return blogs.filter((post) => {
      const matchCat =
        selectedCategory === 'All' ||
        post.category.toLowerCase() === selectedCategory.toLowerCase();
      const matchSearch =
        !searchQuery.trim() ||
        post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        post.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
        post.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));
      return matchCat && matchSearch;
    });
  }, [blogs, selectedCategory, searchQuery]);

  const featuredPost = blogs[0];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-12 bg-grid-pattern">
      {/* BREADCRUMB */}
      <nav className="flex items-center gap-2 text-xs text-slate-500 font-medium">
        <button
          onClick={() => onNavigate('home')}
          className="hover:text-sky-600 transition-colors flex items-center gap-1 cursor-pointer"
        >
          <Globe2 className="w-3.5 h-3.5" />
          Home
        </button>
        <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
        <span className="text-slate-900 font-bold bg-white px-2.5 py-1 rounded-lg border border-slate-200 shadow-2xs">
          Guides & Blog
        </span>
      </nav>

      {/* HEADER SECTION */}
      <div className="max-w-3xl space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-50 text-sky-800 text-xs font-bold border border-sky-200">
          <BookOpen className="w-3.5 h-3.5 text-sky-600" />
          <span>Privacy & Verification Knowledge Base</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-black text-slate-950 tracking-tight leading-tight font-heading">
          Articles, Guides & <br />
          <span className="bg-gradient-to-r from-sky-600 via-cyan-600 to-blue-700 bg-clip-text text-transparent">
            Telecom Insights
          </span>
        </h1>
        <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
          Learn how to safeguard your personal phone number, bypass OTP delays, understand VoIP routing architectures, and prevent online telemetry tracking.
        </p>
      </div>

      {/* FEATURED POST BANNER */}
      {featuredPost && !searchQuery && selectedCategory === 'All' && (
        <div
          onClick={() => onNavigate('blog-detail', featuredPost.slug)}
          className="relative rounded-3xl bg-white border border-slate-200 hover:border-sky-400 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer group"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-7 p-6 sm:p-10 space-y-4">
              <div className="flex items-center gap-2">
                <span className="px-3 py-1 rounded-md text-[11px] font-bold uppercase tracking-wider bg-sky-600 text-white shadow-2xs">
                  Featured Guide
                </span>
                <span className="text-xs text-slate-500 font-medium">{featuredPost.readTime}</span>
              </div>

              <h2 className="text-xl sm:text-3xl font-black text-slate-950 leading-tight group-hover:text-sky-600 transition-colors font-heading">
                {featuredPost.title}
              </h2>

              <p className="text-xs sm:text-sm text-slate-600 line-clamp-3 leading-relaxed">
                {featuredPost.excerpt}
              </p>

              <div className="flex items-center gap-4 pt-2 text-xs text-slate-500 font-medium">
                <span className="font-bold text-slate-800">{featuredPost.author}</span>
                <span>•</span>
                <span>{featuredPost.publishedAt}</span>
              </div>

              <div className="pt-2">
                <span className="inline-flex items-center gap-1 text-xs font-bold text-sky-600 group-hover:translate-x-1 transition-transform">
                  <span>Read Full Article</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </div>

            <div className="lg:col-span-5 h-64 lg:h-full overflow-hidden bg-slate-100">
              <img
                src={featuredPost.imageUrl}
                alt={featuredPost.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
            </div>
          </div>
        </div>
      )}

      {/* FILTER TABS & SEARCH */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 pt-4 border-t border-slate-200">
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-sky-600 text-white shadow-sm'
                  : 'bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 shadow-2xs'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-72">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            placeholder="Search guides & tags..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 rounded-xl bg-white border border-slate-200 text-slate-900 placeholder-slate-400 text-xs focus:outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-500/15 shadow-2xs"
          />
        </div>
      </div>

      {/* ARTICLES GRID */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredBlogs.map((post) => (
          <div
            key={post.id}
            onClick={() => onNavigate('blog-detail', post.slug)}
            className="rounded-3xl bg-white border border-slate-200 hover:border-sky-400 overflow-hidden shadow-xs hover:shadow-xl transition-all duration-300 cursor-pointer flex flex-col group hover:-translate-y-1"
          >
            <div className="h-48 overflow-hidden relative bg-slate-100">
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

                <p className="text-xs text-slate-600 line-clamp-3 leading-relaxed">
                  {post.excerpt}
                </p>
              </div>

              {/* Tags and Footer */}
              <div className="space-y-3 pt-2">
                <div className="flex flex-wrap gap-1">
                  {post.tags.slice(0, 3).map((tag, i) => (
                    <span
                      key={i}
                      className="px-2 py-0.5 rounded-md text-[10px] bg-slate-100 text-slate-600 font-medium"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>

                <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                  <span className="text-slate-500 font-medium">{post.author}</span>
                  <span className="text-sky-600 font-bold group-hover:translate-x-1 transition-transform">
                    Read Article &rarr;
                  </span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredBlogs.length === 0 && (
        <div className="p-12 text-center rounded-3xl bg-white border border-slate-200 text-slate-600 shadow-sm">
          <BookOpen className="w-8 h-8 text-slate-400 mx-auto mb-2" />
          <p className="font-bold text-slate-900 text-base">No guides found matching your search</p>
          <p className="text-xs mt-1">Try searching for keywords like "WhatsApp", "VoIP", or "OTP".</p>
        </div>
      )}
    </div>
  );
};
