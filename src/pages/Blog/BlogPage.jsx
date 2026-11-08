import React, { useState, useMemo } from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  BookOpen,
  Clock,
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  Sparkles,
  Search,
  Copy,
  Check,
  Terminal,
  ExternalLink,
  Award,
  FileText
} from 'lucide-react';
import { BLOG_POSTS, getBlogPostBySlug } from '../../data/blogPosts';
import { getAgentById } from '../../data/agentGigs';
import BorderBeam from '../../components/ModernAgentic/BorderBeam';

const BlogPage = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [copiedCode, setCopiedCode] = useState(false);

  const activePost = useMemo(() => (slug ? getBlogPostBySlug(slug) : null), [slug]);
  const linkedGig = useMemo(
    () => (activePost?.ctaGigId ? getAgentById(activePost.ctaGigId) : null),
    [activePost]
  );

  const categories = useMemo(() => {
    const cats = Array.from(new Set(BLOG_POSTS.map((p) => p.category)));
    return ['All', ...cats];
  }, []);

  const filteredPosts = useMemo(() => {
    return BLOG_POSTS.filter((post) => {
      const matchesCategory = selectedCategory === 'All' || post.category === selectedCategory;
      const q = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !q ||
        post.title.toLowerCase().includes(q) ||
        post.summary.toLowerCase().includes(q) ||
        post.category.toLowerCase().includes(q);
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  const handleCopyCode = (code) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2000);
  };

  // =========================================================================
  // ARTICLE READER VIEW (/blog/:slug)
  // =========================================================================
  if (activePost) {
    return (
      <div className="min-h-screen bg-[#070a13] text-slate-100 pt-24 pb-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb */}
          <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
            <button
              onClick={() => navigate('/blog')}
              className="inline-flex items-center gap-2 text-xs font-mono text-slate-400 hover:text-indigo-400 transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to All Playbooks</span>
            </button>
            <div className="flex items-center gap-3 text-xs font-mono text-slate-400">
              <span className={`px-2.5 py-1 rounded-full border ${activePost.badgeColor}`}>
                {activePost.category}
              </span>
              <span className="flex items-center gap-1">
                <Clock className="w-3.5 h-3.5 text-indigo-400" />
                {activePost.readTime}
              </span>
            </div>
          </div>

          {/* Title & Subtitle */}
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
            <h1 className="text-3xl sm:text-5xl font-bold font-space text-white tracking-tight leading-tight mb-4">
              {activePost.title}
            </h1>
            <p className="text-base sm:text-xl text-slate-300 leading-relaxed mb-6">
              {activePost.subtitle}
            </p>

            {/* Metrics Bar */}
            <div className="grid grid-cols-3 gap-3 sm:gap-4 mb-8">
              {activePost.metrics.map((m, idx) => (
                <div
                  key={idx}
                  className="p-3.5 rounded-2xl bg-slate-900/80 border border-white/10 text-center"
                >
                  <div className="text-[10px] font-mono uppercase tracking-wider text-slate-400">
                    {m.label}
                  </div>
                  <div className="text-base sm:text-xl font-bold font-space text-amber-400 mt-0.5">
                    {m.value}
                  </div>
                </div>
              ))}
            </div>

            {/* Featured Video */}
            <div className="relative rounded-3xl overflow-hidden border border-indigo-500/30 bg-slate-950 shadow-2xl mb-10 aspect-video">
              <BorderBeam size={320} duration={12} />
              <video
                src={activePost.videoSrc}
                poster={activePost.poster}
                autoPlay
                loop
                muted
                playsInline
                preload="metadata"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Executive Summary Box */}
            <div className="p-6 rounded-2xl bg-indigo-950/30 border border-indigo-500/30 mb-10">
              <div className="text-xs font-mono uppercase tracking-wider text-indigo-300 mb-2 flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-indigo-400" />
                <span>Executive Playbook Summary</span>
              </div>
              <p className="text-slate-200 text-sm sm:text-base leading-relaxed mb-4">
                {activePost.summary}
              </p>
              <div className="space-y-2">
                {activePost.highlights.map((item, i) => (
                  <div key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-emerald-300">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Article Sections */}
            <div className="space-y-10">
              {activePost.sections.map((sec, idx) => (
                <section
                  key={idx}
                  className="p-6 sm:p-8 rounded-3xl bg-slate-900/60 border border-slate-800/90 space-y-4"
                >
                  <h2 className="text-xl sm:text-2xl font-bold font-space text-white">
                    {sec.heading}
                  </h2>
                  <p className="text-slate-300 text-sm sm:text-base leading-relaxed">{sec.body}</p>

                  {sec.bullets && (
                    <ul className="space-y-2.5 pt-2">
                      {sec.bullets.map((b, bIdx) => (
                        <li
                          key={bIdx}
                          className="flex items-start gap-3 text-xs sm:text-sm text-slate-200"
                        >
                          <CheckCircle2 className="w-4 h-4 text-indigo-400 shrink-0 mt-0.5" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {sec.code && (
                    <div className="mt-4 rounded-2xl bg-slate-950 border border-slate-800 overflow-hidden">
                      <div className="px-4 py-2.5 bg-slate-900/90 border-b border-slate-800 flex items-center justify-between text-xs font-mono text-slate-400">
                        <span className="flex items-center gap-2">
                          <Terminal className="w-3.5 h-3.5 text-amber-400" />
                          {sec.codeTitle || 'Blueprint Snippet'}
                        </span>
                        <button
                          onClick={() => handleCopyCode(sec.code)}
                          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 transition-colors cursor-pointer"
                        >
                          {copiedCode ? (
                            <>
                              <Check className="w-3.5 h-3.5 text-emerald-400" />
                              <span>Copied</span>
                            </>
                          ) : (
                            <>
                              <Copy className="w-3.5 h-3.5" />
                              <span>Copy</span>
                            </>
                          )}
                        </button>
                      </div>
                      <pre className="p-4 text-xs font-mono text-emerald-300 overflow-x-auto leading-relaxed">
                        {sec.code}
                      </pre>
                    </div>
                  )}
                </section>
              ))}
            </div>

            {/* Embedded Productized Agent Gig Callout (Single Source of Truth) */}
            {linkedGig && (
              <div className="mt-12 p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-slate-900 via-indigo-950/40 to-slate-900 border border-indigo-500/40 shadow-2xl relative overflow-hidden">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                  <div className="space-y-2 max-w-xl">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-mono">
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>Turnkey Deployment Blueprint • {linkedGig.shortName}</span>
                    </div>
                    <h3 className="text-2xl font-bold font-space text-white">
                      {linkedGig.outcomeHeadline}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                      {linkedGig.tagline}
                    </p>
                  </div>

                  <div className="flex flex-col gap-2.5 shrink-0">
                    <Link
                      to={`/agents/${linkedGig.id}`}
                      className="px-5 py-3 rounded-xl bg-gradient-to-r from-amber-500 to-indigo-600 hover:opacity-95 text-white font-space font-bold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-lg"
                    >
                      <span>{activePost.ctaLabel}</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                    <Link
                      to={`/intake?service=${linkedGig.id}`}
                      className="px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-emerald-500/40 text-emerald-300 font-mono text-xs flex items-center justify-center gap-2"
                    >
                      <FileText className="w-3.5 h-3.5" />
                      <span>Generate Instant SOW & Deposit</span>
                    </Link>
                  </div>
                </div>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    );
  }

  // =========================================================================
  // BLOG DIRECTORY VIEW (/blog)
  // =========================================================================
  return (
    <div className="min-h-screen bg-[#070a13] text-slate-100 pt-24 pb-24">
      {/* Header Banner */}
      <header className="pb-12 border-b border-slate-800/80 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="mb-5 inline-flex flex-wrap items-center justify-center gap-2 py-1.5 px-4 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-mono">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span>Need an on-premise local LLM / multi-agent mesh?</span>
            <Link
              to="/audit"
              className="text-white hover:text-amber-200 font-bold underline underline-offset-2 ml-1"
            >
              Book a 30-Minute Architecture Audit ($750 Credited) &rarr;
            </Link>
          </div>

          <div className="inline-flex items-center gap-2 py-1 px-4 rounded-full bg-pink-950/60 border border-pink-500/30 text-pink-300 text-xs font-semibold uppercase tracking-wider mb-4">
            <BookOpen className="w-3.5 h-3.5" />
            <span>TechStarz 101 Knowledge Hub</span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-bold font-space text-white leading-tight mb-4">
            AI Monetization &amp; <span className="gradient-text">Solo Business</span> Playbooks
          </h1>
          <p className="text-slate-400 max-w-2xl mx-auto text-sm sm:text-lg leading-relaxed mb-8">
            Strategic blueprints for building high-margin solo enterprises, deploying lean open-source AI stacks, and automating intake-to-delivery from one control plane.
          </p>

          {/* Search & Category Filter Bar */}
          <div className="max-w-4xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="relative w-full sm:w-72">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search playbooks & stacks..."
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-xs font-mono text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
              />
            </div>

            <div className="flex flex-wrap items-center justify-center gap-1.5">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-mono transition-all cursor-pointer ${
                    selectedCategory === cat
                      ? 'bg-indigo-600 text-white font-semibold shadow-lg shadow-indigo-600/30'
                      : 'bg-slate-900/80 text-slate-400 hover:text-white border border-slate-800'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>
      </header>

      {/* Articles Grid */}
      <main className="py-14 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-3 md:grid-cols-2 gap-8">
          {filteredPosts.map((post) => (
            <article
              key={post.slug}
              className="rounded-2xl bg-slate-900/60 border border-slate-800 overflow-hidden flex flex-col justify-between group hover:border-indigo-500/40 transition-all duration-300 shadow-xl"
            >
              <div>
                <Link to={`/blog/${post.slug}`} className="block relative overflow-hidden aspect-video border-b border-slate-800 bg-slate-950">
                  <video
                    src={post.videoSrc}
                    poster={post.poster}
                    autoPlay
                    loop
                    muted
                    playsInline
                    preload="none"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-transparent to-transparent" />
                  <div className="absolute top-3 left-3">
                    <span className={`px-2.5 py-1 text-xs rounded-full font-mono font-semibold border ${post.badgeColor}`}>
                      {post.category}
                    </span>
                  </div>
                  <div className="absolute top-3 right-3">
                    <span className="px-2.5 py-1 bg-slate-950/85 text-slate-300 text-xs rounded-full font-mono border border-white/10 flex items-center gap-1">
                      <Clock className="w-3 h-3 text-indigo-400" />
                      {post.readTime}
                    </span>
                  </div>
                </Link>

                <div className="p-6">
                  <Link to={`/blog/${post.slug}`}>
                    <h2 className="text-xl font-bold font-space text-white leading-snug mb-3 group-hover:text-indigo-300 transition-colors">
                      {post.title}
                    </h2>
                  </Link>
                  <p className="text-slate-300 text-xs sm:text-sm leading-relaxed mb-4">
                    {post.summary}
                  </p>
                  <div className="space-y-2 mb-6 text-xs text-slate-400">
                    {post.highlights.map((h, i) => (
                      <div key={i} className="flex items-start gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                        <span>{h}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="px-6 pb-6 pt-0 flex flex-col gap-2">
                <Link
                  to={`/blog/${post.slug}`}
                  className="w-full py-2.5 px-4 bg-indigo-600/20 hover:bg-indigo-600 border border-indigo-500/40 rounded-xl text-indigo-300 hover:text-white text-center font-semibold text-xs sm:text-sm transition-all flex items-center justify-center gap-2"
                >
                  <span>Read Full Playbook</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
                <Link
                  to={post.ctaPath}
                  className="w-full py-2 px-3 bg-slate-950/80 hover:bg-slate-800 border border-slate-800 rounded-xl text-slate-400 hover:text-amber-300 text-center font-mono text-[11px] transition-all flex items-center justify-center gap-1.5"
                >
                  <Award className="w-3 h-3 text-amber-400" />
                  <span>{post.ctaLabel}</span>
                </Link>
              </div>
            </article>
          ))}
        </div>
      </main>
    </div>
  );
};

export default BlogPage;
