import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { AGENT_GIGS } from '../../data/agentGigs';
import { 
  Users, 
  Share2, 
  TrendingUp, 
  Palette, 
  Briefcase, 
  ArrowRight, 
  Sparkles, 
  CheckCircle2, 
  ExternalLink,
  ShieldCheck,
  Zap,
  Award,
  Cpu,
  Bot,
  Mail,
  Mic,
  PhoneCall,
  FileText,
  Globe,
  Coins,
  Image as ImageIcon
} from 'lucide-react';
import BorderBeam from '../../components/ModernAgentic/BorderBeam';
import { mediaUrl } from '../../config/media';

const ICON_MAP = {
  Users,
  Share2,
  TrendingUp,
  Palette,
  Briefcase,
  Cpu,
  Bot,
  ShieldCheck,
  Mail,
  Mic,
  PhoneCall,
  FileText,
  Globe,
  Coins,
  ImageIcon
};

const AgentsDirectory = () => {
  const [filter, setFilter] = useState('all');

  const filteredGigs = filter === 'all' 
    ? AGENT_GIGS 
    : filter === 'ai-employee'
      ? AGENT_GIGS.filter(g => g.id === 'autonomous-ai-employee')
      : filter === 'audit'
        ? AGENT_GIGS.filter(g => g.id === 'operational-audit')
        : AGENT_GIGS.filter(g => g.id !== 'operational-audit' && g.id !== 'autonomous-ai-employee');

  return (
    <div className="min-h-screen bg-[#070a13] text-slate-100 font-sans selection:bg-indigo-500 selection:text-white pt-24 pb-20">
      {/* Ambient background glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-96 bg-gradient-to-b from-indigo-500/10 via-purple-500/5 to-transparent blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-xs font-mono uppercase tracking-wider mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Productized Agent Gigs & Fleets</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-bold font-space text-white tracking-tight mb-4">
            Turnkey Autonomous <br className="hidden sm:inline" />
            <span className="gradient-text-indigo">AI Agents & Fleets</span>
          </h1>

          <p className="text-base sm:text-lg text-slate-300 leading-relaxed mb-6">
            Each agent is an outcome-driven solution mirrored across Fiverr, Upwork, and direct Xennials deployment. Transparent fixed-price tiers ($390 / $1,480 / $3,920) and tailored retainer quotes for dedicated AI employee fleets.
          </p>

          {/* Paid Entry Point Callout */}
          <Link
            to="/audit"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-2xl bg-emerald-500/10 hover:bg-emerald-500/20 border border-emerald-500/30 text-xs font-mono text-emerald-300 transition-colors"
          >
            <Award className="w-4 h-4 text-emerald-400" />
            <span>
              <strong>Not sure where to start?</strong> Start with the <strong>$750 AI Opportunity Audit</strong> (100% Credited Toward Implementation) &rarr;
            </span>
          </Link>
        </div>

        {/* ── Filter Tabs ── */}
        <div className="flex justify-center mb-12">
          <div className="inline-flex flex-wrap p-1 rounded-2xl bg-slate-900 border border-slate-800 gap-1">
            <button
              onClick={() => setFilter('all')}
              className={`px-4 py-2 rounded-xl text-xs font-mono transition-colors ${
                filter === 'all' ? 'bg-indigo-600 text-white font-bold' : 'text-slate-400 hover:text-white'
              }`}
            >
              All {AGENT_GIGS.length} Agents & Fleets
            </button>
            <button
              onClick={() => setFilter('ai-employee')}
              className={`px-4 py-2 rounded-xl text-xs font-mono transition-colors ${
                filter === 'ai-employee' ? 'bg-emerald-600 text-white font-bold' : 'text-slate-400 hover:text-white'
              }`}
            >
              AI Employees (Get a Quote)
            </button>
            <button
              onClick={() => setFilter('agents')}
              className={`px-4 py-2 rounded-xl text-xs font-mono transition-colors ${
                filter === 'agents' ? 'bg-indigo-600 text-white font-bold' : 'text-slate-400 hover:text-white'
              }`}
            >
              Autonomous Agents ($390+)
            </button>
            <button
              onClick={() => setFilter('audit')}
              className={`px-4 py-2 rounded-xl text-xs font-mono transition-colors ${
                filter === 'audit' ? 'bg-emerald-600 text-white font-bold' : 'text-slate-400 hover:text-white'
              }`}
            >
              Paid Entry Audit ($750)
            </button>
          </div>
        </div>

        {/* ── Cognitive Brain & Neural Memory Showcase ── */}
        <div className="mb-14 rounded-3xl bg-slate-950/80 border border-slate-800 p-6 sm:p-8 shadow-2xl overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-300 text-xs font-mono uppercase tracking-wider">
                <span className="w-2 h-2 rounded-full bg-purple-400 animate-pulse" />
                <span>Autonomous Agent Architecture</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-white font-space">
                Neural Memory Curation &amp; Dynamic Skill Building
              </h2>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                Unlike simple prompt wrappers, every Xennials agent runs on a cognitive architecture with persistent memory curation, semantic knowledge graphs, and active self-improvement loops. Your agents compound in intelligence with every task they complete.
              </p>
              <div className="grid grid-cols-3 gap-3 pt-2">
                <div className="p-3 rounded-xl bg-slate-900/80 border border-white/5">
                  <span className="text-[10px] font-mono text-purple-400 uppercase block">Memory Retention</span>
                  <span className="text-sm font-bold text-white font-space">Long-Term Graph</span>
                </div>
                <div className="p-3 rounded-xl bg-slate-900/80 border border-white/5">
                  <span className="text-[10px] font-mono text-indigo-400 uppercase block">Skill Learning</span>
                  <span className="text-sm font-bold text-white font-space">Self-Optimizing</span>
                </div>
                <div className="p-3 rounded-xl bg-slate-900/80 border border-white/5">
                  <span className="text-[10px] font-mono text-emerald-400 uppercase block">Security Gate</span>
                  <span className="text-sm font-bold text-white font-space">Air-Gapped LLMs</span>
                </div>
              </div>
            </div>
            <div className="lg:col-span-5">
              <div className="relative rounded-2xl overflow-hidden border border-purple-500/30 shadow-2xl bg-black aspect-video group">
                <video
                  src={mediaUrl('/videos/xennials-neural-memory-graph.mp4')}
                  poster={mediaUrl('/assets/images/poster_xennials_neural_memory_graph.jpg')}
                  autoPlay
                  loop
                  muted
                  playsInline
                  preload="metadata"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none" />
                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-[11px] font-mono text-purple-300 bg-slate-950/80 backdrop-blur px-3 py-1.5 rounded-lg border border-white/10">
                  <span>Live Autonomous Brain Visualizer</span>
                  <span className="text-emerald-400 font-bold">Active Loop</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ── Gigs Cards Grid ── */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 mb-20">
          {filteredGigs.map((agent) => {
            const IconComponent = ICON_MAP[agent.iconName] || Users;
            const isAudit = agent.id === 'operational-audit';

            return (
              <div
                key={agent.id}
                className={`relative rounded-2xl sm:rounded-3xl bg-slate-950/80 border p-5 sm:p-6 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 ${
                  isAudit 
                    ? 'border-emerald-500/40 shadow-xl shadow-emerald-500/10' 
                    : 'border-slate-800 hover:border-slate-700 shadow-xl shadow-black/40'
                }`}
              >
                {isAudit && <BorderBeam size={180} duration={9} />}

                <div>
                  {/* Category & Badge */}
                  <div className="flex items-center justify-between mb-4">
                    <span className={`px-2.5 py-1 rounded-full text-[10px] font-mono uppercase tracking-wider border ${agent.badgeColor}`}>
                      {agent.badge}
                    </span>
                    <span className="text-[11px] font-mono text-slate-400">
                      {agent.id === 'autonomous-ai-employee' ? 'Unlimited Agents' : isAudit ? '100% Credited' : '3 Tiers ($390–$3.9k)'}
                    </span>
                  </div>

                  {/* Title & Icon */}
                  <div className="flex items-start gap-3 mb-3">
                    <div className={`p-2.5 rounded-xl bg-slate-900 border border-white/10 ${agent.iconColor} flex-shrink-0`}>
                      <IconComponent className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold font-space text-white leading-snug">
                        {agent.outcomeHeadline}
                      </h3>
                    </div>
                  </div>

                  {/* Tagline */}
                  <p className="text-xs text-slate-300 leading-relaxed mb-6 min-h-[48px]">
                    {agent.tagline}
                  </p>

                  {/* Price Preview */}
                  <div className="p-3 rounded-xl bg-slate-900/60 border border-white/5 mb-6 flex items-center justify-between text-xs font-mono">
                    <span className="text-slate-400">Starting At:</span>
                    <span className="text-base font-bold text-amber-400 font-space">
                      {typeof agent.pricing.starter.price === 'number'
                        ? `$${agent.pricing.starter.price.toLocaleString()} ${isAudit ? '(100% Credited)' : ''}`
                        : agent.pricing.starter.price}
                    </span>
                  </div>

                  {/* Quick Feature Bullets */}
                  <div className="space-y-2 mb-6">
                    {agent.pricing.starter.deliverables.slice(0, 3).map((item, idx) => (
                      <div key={idx} className="flex items-start gap-2 text-[11px] text-slate-400">
                        <CheckCircle2 className="w-3.5 h-3.5 text-indigo-400 flex-shrink-0 mt-0.5" />
                        <span className="line-clamp-1">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Footer Action Links */}
                <div className="pt-4 border-t border-white/10 flex items-center gap-2">
                  <Link
                    to={`/agents/${agent.slug}`}
                    className={`flex-1 py-2.5 rounded-xl font-medium text-xs font-mono text-center transition-all ${
                      isAudit 
                        ? 'bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-bold' 
                        : 'bg-indigo-600 hover:bg-indigo-700 text-white'
                    }`}
                  >
                    View Gig & Landing Page &rarr;
                  </Link>

                  <Link
                    to="/roi-calculator"
                    className="p-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-amber-400 border border-white/10 text-xs font-mono transition-colors"
                    title="Calculate ROI"
                  >
                    ROI
                  </Link>
                </div>
              </div>
            );
          })}
        </div>

        {/* Persistent Bottom Money Anchor */}
        <div className="rounded-3xl bg-slate-950 border border-slate-800 p-8 sm:p-12 text-center max-w-4xl mx-auto">
          <span className="text-xs font-mono text-amber-400 uppercase tracking-widest block mb-2">
            ● The Two Money Pages
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold font-space text-white tracking-tight mb-4">
            Start with Hard Numbers or Direct Architecture Planning
          </h2>
          <p className="text-slate-400 text-sm max-w-xl mx-auto mb-8">
            Every proposal, gig description, and build links straight to our ROI Calculator or Discovery Call booking.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/roi-calculator"
              className="px-6 py-3.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-sm transition-all"
            >
              Open ROI Calculator
            </Link>
            <Link
              to="/book"
              className="px-6 py-3.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-medium text-sm transition-all"
            >
              Book 30-Min Discovery Call
            </Link>
          </div>
        </div>

      </div>
    </div>
  );
};

export default AgentsDirectory;
