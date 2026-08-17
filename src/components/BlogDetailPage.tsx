import React, { useState, useEffect } from 'react';
import { 
  Globe2, 
  BookOpen, 
  Clock, 
  User, 
  ArrowLeft, 
  Share2, 
  Check, 
  ChevronRight, 
  Sparkles,
  Phone,
  Tag
} from 'lucide-react';
import Markdown from 'react-markdown';
import { BlogPost } from '../types';

interface BlogDetailPageProps {
  slug: string;
  blogs: BlogPost[];
  onNavigate: (view: string, param?: string) => void;
  onCopyText: (text: string, label: string) => void;
}

export const BlogDetailPage: React.FC<BlogDetailPageProps> = ({
  slug,
  blogs,
  onNavigate,
  onCopyText,
}) => {
  const [post, setPost] = useState<BlogPost | null>(null);
  const [copiedLink, setCopiedLink] = useState(false);

  useEffect(() => {
    const found = blogs.find((b) => b.slug === slug || b.id === slug);
    if (found) {
      setPost(found);
      // increment view count on backend
      fetch(`/api/blogs/${found.slug}`).catch(() => {});
    }
  }, [slug, blogs]);

  const handleShare = () => {
    onCopyText(window.location.href, 'Article link copied to clipboard!');
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2500);
  };

  const relatedPosts = blogs
    .filter((b) => b.slug !== slug && (b.category === post?.category || true))
    .slice(0, 2);

  if (!post) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-16 text-center">
        <BookOpen className="w-12 h-12 text-slate-400 mx-auto mb-4" />
        <h2 className="text-2xl font-bold text-slate-900 font-heading">Article Not Found</h2>
        <p className="text-slate-600 mt-2 text-sm">The requested article could not be located.</p>
        <button
          onClick={() => onNavigate('blog')}
          className="mt-6 px-6 py-2.5 rounded-xl bg-sky-600 text-white text-sm font-bold shadow-md"
        >
          Back to Blog
        </button>
      </div>
    );
  }

  return (
    <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 bg-grid-pattern">
      {/* BREADCRUMBS */}
      <nav className="flex items-center gap-2 text-xs text-slate-500 font-medium overflow-x-auto pb-1">
        <button
          onClick={() => onNavigate('home')}
          className="hover:text-sky-600 transition-colors flex items-center gap-1 cursor-pointer whitespace-nowrap"
        >
          <Globe2 className="w-3.5 h-3.5" />
          Home
        </button>
        <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
        <button
          onClick={() => onNavigate('blog')}
          className="hover:text-sky-600 transition-colors whitespace-nowrap"
        >
          Blog
        </button>
        <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
        <span className="text-slate-900 font-bold truncate max-w-xs sm:max-w-md whitespace-nowrap bg-white px-2.5 py-0.5 rounded border border-slate-200">
          {post.title}
        </span>
      </nav>

      {/* ARTICLE HEADER */}
      <div className="space-y-4">
        <div className="flex items-center gap-2">
          <span className="px-3 py-1 rounded-md text-xs font-bold uppercase tracking-wider bg-sky-50 text-sky-700 border border-sky-200">
            {post.category}
          </span>
          <span className="text-xs text-slate-500 flex items-center gap-1 font-mono">
            <Clock className="w-3 h-3" />
            {post.readTime}
          </span>
        </div>

        <h1 className="text-2xl sm:text-4xl lg:text-5xl font-black text-slate-950 tracking-tight leading-tight font-heading">
          {post.title}
        </h1>

        <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
          {post.excerpt}
        </p>

        {/* AUTHOR & ACTIONS BAR */}
        <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-b border-slate-200 py-3 text-xs">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-700 font-bold">
              <User className="w-4 h-4" />
            </div>
            <div>
              <p className="font-bold text-slate-900">{post.author}</p>
              <p className="text-[11px] text-slate-500">{post.publishedAt}</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleShare}
              className="px-3.5 py-1.5 rounded-xl bg-white hover:bg-slate-50 border border-slate-200 text-slate-700 text-xs font-bold flex items-center gap-1.5 transition-all shadow-2xs cursor-pointer"
            >
              {copiedLink ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-600" />
                  <span className="text-emerald-700">Link Copied!</span>
                </>
              ) : (
                <>
                  <Share2 className="w-3.5 h-3.5" />
                  <span>Share Guide</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* ARTICLE COVER IMAGE */}
      <div className="rounded-3xl overflow-hidden border border-slate-200 shadow-md h-72 sm:h-96 bg-slate-100">
        <img
          src={post.imageUrl}
          alt={post.title}
          className="w-full h-full object-cover"
        />
      </div>

      {/* ARTICLE MARKDOWN CONTENT */}
      <div className="p-6 sm:p-10 rounded-3xl bg-white border border-slate-200 shadow-xs space-y-6">
        <div className="text-slate-800 text-sm sm:text-base leading-relaxed space-y-4 font-sans">
          <Markdown>{post.content}</Markdown>
        </div>

        {/* TAGS */}
        <div className="pt-6 border-t border-slate-100 flex flex-wrap items-center gap-2">
          <Tag className="w-4 h-4 text-slate-400" />
          {post.tags.map((tag, i) => (
            <span
              key={i}
              className="px-3 py-1 rounded-lg text-xs bg-slate-50 border border-slate-200 text-slate-700 font-semibold"
            >
              #{tag}
            </span>
          ))}
        </div>
      </div>

      {/* CALL TO ACTION BOX */}
      <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-sky-50 via-cyan-50 to-blue-50 border border-sky-200/80 space-y-4 shadow-2xs">
        <div className="flex items-center gap-2 text-sky-800 font-bold text-xs uppercase tracking-wider">
          <Phone className="w-4 h-4 text-sky-600" />
          <span>Ready to receive SMS online?</span>
        </div>
        <h3 className="text-lg sm:text-2xl font-black text-slate-950 font-heading">
          Get Instant Verification with Our Virtual Numbers
        </h3>
        <p className="text-xs sm:text-sm text-slate-600">
          Pick any temporary phone number from US, UK, Canada, Bangladesh, or Europe. Zero account registration required.
        </p>
        <button
          onClick={() => onNavigate('country', 'US')}
          className="px-6 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs shadow-md shadow-sky-600/20 flex items-center gap-2 cursor-pointer"
        >
          <span>Explore Temporary Numbers</span>
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>

      {/* RELATED POSTS */}
      {relatedPosts.length > 0 && (
        <div className="space-y-4 pt-8 border-t border-slate-200">
          <h3 className="text-lg font-bold text-slate-900 font-heading">Related Security Articles</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {relatedPosts.map((r) => (
              <div
                key={r.id}
                onClick={() => onNavigate('blog-detail', r.slug)}
                className="p-5 rounded-2xl bg-white border border-slate-200 hover:border-sky-400 transition-all cursor-pointer space-y-2 shadow-2xs hover:shadow-md group"
              >
                <span className="text-[10px] font-bold uppercase tracking-wider text-sky-700 bg-sky-50 px-2 py-0.5 rounded border border-sky-200">
                  {r.category}
                </span>
                <h4 className="font-bold text-slate-900 text-sm group-hover:text-sky-600 transition-colors line-clamp-1 font-heading">
                  {r.title}
                </h4>
                <p className="text-xs text-slate-500 line-clamp-2">{r.excerpt}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </article>
  );
};
