import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { 
  Compass, 
  Search, 
  Layers, 
  ArrowRight, 
  CheckCircle2, 
  ExternalLink, 
  RefreshCw, 
  GitBranch, 
  Bot, 
  ShieldCheck, 
  Briefcase, 
  Server,
  Zap,
  Globe,
  Database,
  Terminal,
  HelpCircle,
  Sparkles
} from 'lucide-react';
import { Link } from 'react-router-dom';
import BorderBeam from '../../components/ModernAgentic/BorderBeam';
import { BLUEPRINT_INFOGRAPHICS, CATEGORIES } from '../../components/ModernAgentic/SystemBlueprintModal';

const SystemGuidePage = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filtered = useMemo(() => {
    return BLUEPRINT_INFOGRAPHICS.filter(item => {
      const matchesCategory = activeCategory === 'All' || item.category === activeCategory;
      const q = searchQuery.toLowerCase().trim();
      const matchesSearch = !q || 
        item.title.toLowerCase().includes(q) || 
        item.subtitle.toLowerCase().includes(q) || 
        item.summary.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q);
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  return (
    <div className="min-h-screen bg-[#070a13] text-slate-100 font-sans selection:bg-indigo-500 selection:text-white pt-28 pb-24 relative overflow-hidden">
      {/* Background Ambient Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-96 bg-gradient-to-b from-amber-500/10 via-indigo-500/5 to-transparent blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-12">
        {/* Header Hero */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-mono font-medium">
            <Compass className="w-3.5 h-3.5 text-amber-400" />
            <span>Interactive System Blueprint &amp; Help Center</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold font-space tracking-tight text-white leading-tight">
            Platform Architecture &amp; <span className="gradient-text">Workflow Infographics</span>
          </h1>

          <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
            Comprehensive visual blueprints detailing the triangular CRM sync mesh, Git-backed blog CI/CD pipeline, productized AI agent fleet, and solo operator safety guardrails.
          </p>

          {/* Search & Filter Controls */}
          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
            <div className="relative w-full max-w-md">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input 
                type="text"
                placeholder="Search systems, APIs, or agent workflows..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-slate-900/90 border border-slate-800 rounded-2xl pl-10 pr-4 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500/60 shadow-inner"
              />
            </div>
          </div>

          {/* Category Chips */}
          <div className="flex flex-wrap items-center justify-center gap-2 pt-2">
            {CATEGORIES.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-medium transition-all ${
                  activeCategory === cat
                    ? 'bg-gradient-to-r from-amber-500 to-indigo-600 text-slate-950 font-bold shadow-md shadow-amber-500/20'
                    : 'bg-slate-900/80 text-slate-300 hover:text-white hover:bg-slate-800 border border-white/5'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Infographics Grid */}
        <div className="grid grid-cols-1 gap-8">
          {filtered.map((info) => {
            const IconComponent = info.icon;

            return (
              <div 
                key={info.id}
                id={info.id}
                className="relative rounded-3xl bg-[#0c1020]/90 border border-slate-800/80 shadow-2xl overflow-hidden p-6 sm:p-8 space-y-6 hover:border-slate-700 transition-colors"
              >
                <BorderBeam size={250} duration={14} delay={0} colorFrom="#f59e0b" colorTo="#6366f1" />

                {/* Card Header */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/5 pb-6">
                  <div className="flex items-start gap-4">
                    <div className="p-3.5 rounded-2xl bg-slate-900 border border-white/10 text-amber-400 mt-1">
                      <IconComponent className="w-7 h-7" />
                    </div>
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <h2 className="text-2xl sm:text-3xl font-bold font-space text-white">
                          {info.title}
                        </h2>
                        <span className={`px-3 py-1 rounded-full text-xs font-mono border font-medium ${info.badgeColor}`}>
                          {info.badge}
                        </span>
                      </div>
                      <p className="text-slate-400 text-sm">
                        {info.subtitle}
                      </p>
                    </div>
                  </div>

                  {/* Deep-link Action Button */}
                  <div>
                    {info.isExternal ? (
                      <a 
                        href={info.actionHref}
                        target={info.actionHref.startsWith('http') ? '_blank' : '_self'}
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold bg-gradient-to-r from-amber-500 to-indigo-600 hover:from-amber-400 hover:to-indigo-500 text-slate-950 shadow-lg shadow-amber-500/20 transition-all"
                      >
                        <span>{info.actionLabel}</span>
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    ) : (
                      <Link 
                        to={info.actionHref}
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold bg-gradient-to-r from-amber-500 to-indigo-600 hover:from-amber-400 hover:to-indigo-500 text-slate-950 shadow-lg shadow-amber-500/20 transition-all"
                      >
                        <span>{info.actionLabel}</span>
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                    )}
                  </div>
                </div>

                {/* Summary Box */}
                <div className="p-4 rounded-2xl bg-slate-900/60 border border-white/5 text-slate-300 text-sm leading-relaxed">
                  {info.summary}
                </div>

                {/* Flowchart Steps */}
                <div className="space-y-3">
                  <h3 className="text-xs font-mono text-indigo-300 uppercase tracking-wider flex items-center gap-2">
                    <Layers className="w-4 h-4 text-indigo-400" />
                    <span>System Workflow Sequence</span>
                  </h3>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    {info.steps.map((step, idx) => (
                      <div 
                        key={idx}
                        className="p-5 rounded-2xl bg-slate-950/80 border border-white/5 flex flex-col justify-between gap-3 group hover:border-amber-500/40 transition-colors"
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-mono font-bold text-amber-400">
                            {step.num}
                          </span>
                          <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-slate-800 text-slate-300 border border-white/5">
                            {step.badge}
                          </span>
                        </div>

                        <div className="space-y-1.5">
                          <h4 className="text-sm font-bold text-white font-space group-hover:text-amber-300 transition-colors">
                            {step.title}
                          </h4>
                          <span className="text-xs text-indigo-400 font-mono block">
                            {step.actor}
                          </span>
                          <p className="text-xs text-slate-400 leading-relaxed">
                            {step.desc}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Guarantees & Features */}
                <div className="p-5 rounded-2xl bg-gradient-to-r from-slate-900/40 via-slate-900/80 to-slate-900/40 border border-white/5 space-y-2.5">
                  <h4 className="text-xs font-mono text-amber-300 uppercase tracking-wider flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-amber-400" />
                    <span>Key Architecture Specifications &amp; Operational Guarantees</span>
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
                    {info.highlights.map((h, i) => (
                      <div key={i} className="flex items-start gap-2 text-xs text-slate-300">
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 mt-0.5 flex-shrink-0" />
                        <span>{h}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA Callout */}
        <div className="p-8 sm:p-10 rounded-3xl bg-gradient-to-r from-indigo-950/60 via-slate-900/80 to-amber-950/60 border border-indigo-500/30 text-center space-y-4 shadow-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/30 text-indigo-300 text-xs font-mono">
            <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
            <span>Ready to Deploy Your Autonomous Fleet?</span>
          </div>

          <h3 className="text-2xl sm:text-3xl font-bold font-space text-white">
            Schedule an Executive AI Architecture Audit
          </h3>

          <p className="text-slate-400 text-sm max-w-xl mx-auto">
            Get an air-gapped sovereign multi-agent mesh spec customized for your firm. 100% of the $750 audit is credited toward your first month retainer.
          </p>

          <div className="pt-2 flex flex-wrap items-center justify-center gap-4">
            <Link 
              to="/audit"
              className="px-6 py-3 rounded-xl text-xs font-bold bg-gradient-to-r from-amber-500 to-indigo-600 hover:from-amber-400 hover:to-indigo-500 text-slate-950 shadow-xl shadow-amber-500/20 transition-all flex items-center gap-2"
            >
              <span>Book $750 Opportunity Audit</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link 
              to="/pricing"
              className="px-6 py-3 rounded-xl text-xs font-medium bg-slate-900 hover:bg-slate-800 text-slate-300 border border-white/10 transition-colors"
            >
              View $5,000/Mo Unlimited Retainer
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SystemGuidePage;
