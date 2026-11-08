import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  getAgentById, 
  AGENT_GIGS 
} from '../../data/agentGigs';
import { 
  Users, 
  Share2, 
  TrendingUp, 
  Palette, 
  Briefcase, 
  CheckCircle2, 
  ArrowRight, 
  Sparkles, 
  ShieldCheck, 
  Clock, 
  DollarSign, 
  Zap, 
  ExternalLink,
  ChevronRight,
  Play,
  Terminal,
  Activity,
  Award,
  RefreshCw,
  HelpCircle,
  Layers,
  Lock,
  Mail,
  Mic,
  PhoneCall,
  FileText,
  Globe,
  Coins,
  Cpu,
  Film,
  Bot,
  Image as ImageIcon
} from 'lucide-react';
import BorderBeam from '../../components/ModernAgentic/BorderBeam';
import SupportedNetworks from '../../components/ModernAgentic/SupportedNetworks';

const ICON_MAP = {
  Users,
  Share2,
  TrendingUp,
  Palette,
  Briefcase,
  Mail,
  Mic,
  PhoneCall,
  FileText,
  Globe,
  Coins,
  Cpu,
  Bot,
  ShieldCheck,
  ImageIcon
};

const AgentGig = () => {
  const { agentId } = useParams();
  const navigate = useNavigate();
  const agent = getAgentById(agentId) || AGENT_GIGS[0];
  const [selectedTier, setSelectedTier] = useState('growth');
  const [simActive, setSimActive] = useState(true);
  const [viewMode, setViewMode] = useState(agent.videoSrc ? 'video' : 'simulation');

  const IconComponent = ICON_MAP[agent.iconName] || Users;

  const handleBookTier = (tierKey) => {
    navigate(`/book?agent=${agent.id}&tier=${tierKey}`);
  };

  return (
    <div className="min-h-screen bg-[#070a13] text-slate-100 font-sans selection:bg-indigo-500 selection:text-white pt-24 pb-20">
      {/* Top Ambient Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-96 bg-gradient-to-b from-indigo-500/10 via-purple-500/5 to-transparent blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* ── Breadcrumb & Category ── */}
        <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-slate-400 mb-6">
          <Link to="/" className="hover:text-indigo-400 transition-colors">Home</Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <Link to="/services" className="hover:text-indigo-400 transition-colors">Agents & Gigs</Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-amber-400 font-semibold">{agent.shortName}</span>
        </div>

        {/* ── Dual Marketplace Mirroring Banner ── */}
        <motion.div 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8 p-3 rounded-2xl bg-gradient-to-r from-emerald-500/10 via-indigo-500/10 to-amber-500/10 border border-white/10 flex flex-wrap items-center justify-between gap-4"
        >
          <div className="flex items-center gap-3">
            <span className="flex h-2.5 w-2.5 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
            </span>
            <span className="text-xs font-mono text-slate-300">
              <strong className="text-white font-semibold">Marketplace Mirror:</strong> This agent is available directly here, as an <span className="text-emerald-400 font-semibold">Upwork Project</span>, or on <span className="text-green-400 font-semibold">Fiverr</span>.
            </span>
          </div>

          <div className="flex items-center gap-2 text-xs font-mono">
            <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
              Save 10-20% Direct on Xennials
            </span>
            <a 
              href="https://www.upwork.com/freelancers/~0120e0f42c1adb16f6" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-slate-400 hover:text-white inline-flex items-center gap-1 underline underline-offset-4"
            >
              Upwork Profile <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </motion.div>

        {/* ── Hero Section: Outcome-Driven Headline ── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-16">
          <div className="lg:col-span-7">
            <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono uppercase tracking-wider mb-4 border ${agent.badgeColor}`}>
              <IconComponent className="w-3.5 h-3.5" />
              <span>{agent.badge}</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-space text-white tracking-tight leading-[1.15] mb-6">
              {agent.outcomeHeadline}
            </h1>

            <p className="text-base sm:text-lg text-slate-300 leading-relaxed mb-8">
              {agent.tagline}
            </p>

            {/* Quick Metrics Bar */}
            <div className="grid grid-cols-3 gap-3 p-4 rounded-2xl bg-slate-900/80 border border-white/10 mb-8 backdrop-blur-xl">
              <div>
                <span className="text-[11px] font-mono text-slate-400 block uppercase">Deployment</span>
                <span className="text-lg sm:text-xl font-bold text-emerald-400 font-space">3–7 Days</span>
              </div>
              <div className="border-x border-white/10 px-2">
                <span className="text-[11px] font-mono text-slate-400 block uppercase">Entry Price</span>
                <span className="text-lg sm:text-xl font-bold text-amber-400 font-space">
                  ${agent.id === 'operational-audit' ? '750' : '390'}
                </span>
              </div>
              <div>
                <span className="text-[11px] font-mono text-slate-400 block uppercase">Guarantee</span>
                <span className="text-lg sm:text-xl font-bold text-indigo-400 font-space">100% ROI</span>
              </div>
            </div>

            {/* Primary Action Buttons */}
            <div className="flex flex-wrap items-center gap-4">
              <button
                onClick={() => {
                  const pricingEl = document.getElementById('pricing-tiers');
                  if (pricingEl) pricingEl.scrollIntoView({ behavior: 'smooth' });
                }}
                className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-indigo-500 to-indigo-600 hover:from-indigo-600 hover:to-indigo-700 text-white font-medium text-sm transition-all duration-200 shadow-lg shadow-indigo-500/25 flex items-center gap-2 group"
              >
                <span>View Packages & Pricing</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>

              <Link
                to="/roi-calculator"
                className="px-6 py-3.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-white/10 hover:border-amber-400/40 text-slate-200 hover:text-white font-medium text-sm transition-all duration-200 flex items-center gap-2"
              >
                <span>Calculate My ROI</span>
                <ChevronRight className="w-4 h-4 text-amber-400" />
              </Link>

              <Link
                to="/book"
                className="px-6 py-3.5 rounded-xl bg-emerald-500/10 hover:bg-emerald-500/20 border border-emerald-500/30 text-emerald-300 font-medium text-sm transition-all duration-200 flex items-center gap-2"
              >
                <span>Book 30-Min Discovery</span>
              </Link>
            </div>
          </div>

          {/* ── Interactive Live Simulation Card ── */}
          <div className="lg:col-span-5">
            <div className="relative rounded-3xl bg-slate-950/90 border border-slate-800 p-6 shadow-2xl backdrop-blur-2xl overflow-hidden">
              <BorderBeam size={250} duration={12} delay={4} />

              <div className="flex items-center justify-between pb-4 border-b border-white/10 mb-4">
                <div className="flex items-center gap-1.5 bg-slate-900/90 p-1 rounded-xl border border-white/10">
                  {agent.videoSrc && (
                    <button
                      type="button"
                      onClick={() => setViewMode('video')}
                      className={`px-2.5 py-1 rounded-lg text-[10px] font-mono font-semibold flex items-center gap-1.5 transition-all cursor-pointer ${
                        viewMode === 'video'
                          ? 'bg-gradient-to-r from-amber-500 to-indigo-600 text-white shadow-md'
                          : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      <Film className="w-3 h-3" />
                      <span>Cinematic MP4</span>
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => setViewMode('simulation')}
                    className={`px-2.5 py-1 rounded-lg text-[10px] font-mono font-semibold flex items-center gap-1.5 transition-all cursor-pointer ${
                      viewMode === 'simulation'
                        ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-md'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    <Terminal className="w-3 h-3" />
                    <span>Live Telemetry</span>
                  </button>
                </div>

                <div className="flex items-center gap-2">
                  <span className="text-[10px] text-emerald-400 flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    LIVE
                  </span>
                  <button
                    onClick={() => setSimActive(!simActive)}
                    className="p-1 rounded hover:bg-white/10 text-slate-400 hover:text-white transition-colors"
                    title="Toggle Simulation"
                  >
                    <RefreshCw className={`w-3.5 h-3.5 ${simActive ? 'animate-spin' : ''}`} />
                  </button>
                </div>
              </div>

              {viewMode === 'video' && agent.videoSrc ? (
                <div className="relative w-full aspect-video rounded-2xl overflow-hidden border border-white/10 bg-black group/vid shadow-inner flex flex-col mb-4">
                  <video
                    src={agent.videoSrc}
                    autoPlay
                    loop
                    muted
                    playsInline
                    preload="metadata"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover/vid:scale-102"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-transparent to-transparent pointer-events-none" />
                  <div className="absolute bottom-2.5 left-2.5 right-2.5 flex items-center justify-between text-[10px] font-mono text-slate-300 pointer-events-none">
                    <span className="px-2 py-0.5 rounded bg-black/75 backdrop-blur-md border border-white/10 text-cyan-300 shadow">
                      42ms Latency • Production Fleet
                    </span>
                    <span className="text-amber-300 font-semibold drop-shadow">
                      {agent.badge}
                    </span>
                  </div>
                </div>
              ) : null}

              <div className="mb-4">
                <span className="text-xs font-mono text-emerald-400 uppercase tracking-widest block mb-1">
                  ● Autonomous Pipeline Active
                </span>
                <h3 className="text-sm font-bold text-white font-space">
                  {agent.simulation.headline}
                </h3>
              </div>

              {/* Event Stream */}
              <div className="space-y-3 font-mono text-xs max-h-64 overflow-y-auto pr-1">
                {agent.simulation.steps.map((step, idx) => (
                  <div 
                    key={idx} 
                    className="p-2.5 rounded-xl bg-slate-900/90 border border-white/5 flex items-start gap-2.5"
                  >
                    <span className="text-[10px] text-indigo-400 bg-indigo-500/10 px-1.5 py-0.5 rounded flex-shrink-0 mt-0.5">
                      {step.time}
                    </span>
                    <div className="flex-1">
                      <div className="text-slate-200 font-semibold text-[11px]">{step.event}</div>
                      <div className="text-slate-400 text-[10px] leading-relaxed mt-0.5">{step.detail}</div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Live Metric Pills */}
              <div className="mt-4 pt-4 border-t border-white/10 grid grid-cols-3 gap-2 text-center">
                {Object.entries(agent.simulation.metrics).map(([key, val], idx) => (
                  <div key={idx} className="p-2 rounded-xl bg-white/[0.03]">
                    <span className="text-[9px] font-mono text-slate-400 block uppercase capitalize">
                      {key.replace(/([A-Z])/g, ' $1')}
                    </span>
                    <span className="text-xs font-bold text-amber-400 font-space">
                      {val}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* ── Supported Networks Strip (13 Social Platforms) ── */}
        <div className="mb-14">
          <SupportedNetworks title="SUPPORTED NETWORKS & MULTI-PLATFORM SYNC" />
        </div>

        {/* ── Problem vs Outcome Section ── */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-20">
          <div className="p-6 sm:p-8 rounded-3xl bg-red-500/5 border border-red-500/20">
            <span className="text-xs font-mono text-red-400 uppercase tracking-wider block mb-2">
              The Pain & Friction Point
            </span>
            <h3 className="text-xl font-bold text-white font-space mb-3">
              Why Manual Work Is Costing You Thousands
            </h3>
            <p className="text-sm text-slate-300 leading-relaxed">
              {agent.problem}
            </p>
          </div>

          <div className="p-6 sm:p-8 rounded-3xl bg-emerald-500/5 border border-emerald-500/20">
            <span className="text-xs font-mono text-emerald-400 uppercase tracking-wider block mb-2">
              The Sovereign Outcome
            </span>
            <h3 className="text-xl font-bold text-white font-space mb-3">
              What This Autonomous Agent Delivers
            </h3>
            <p className="text-sm text-slate-300 leading-relaxed">
              {agent.outcome}
            </p>
          </div>
        </div>

        {/* ── 3-Tier Transparent Pricing Table ── */}
        <div id="pricing-tiers" className="mb-20 scroll-mt-28">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-xs font-mono uppercase tracking-wider mb-4">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Transparent Packages</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold font-space text-white tracking-tight mb-4">
              Choose Your Implementation Tier
            </h2>
            <p className="text-slate-400 text-sm sm:text-base">
              Same exact pricing whether hired here, on Upwork, or on Fiverr. Zero hidden fees.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Starter Tier */}
            <div className="relative rounded-3xl bg-slate-950/70 border border-slate-800 p-6 flex flex-col justify-between hover:border-slate-700 transition-colors">
              <div>
                <span className="text-xs font-mono text-indigo-400 uppercase tracking-wider block mb-1">
                  Tier 1 — Rapid Sprint
                </span>
                <h3 className="text-xl font-bold text-white font-space mb-2">
                  {agent.pricing.starter.name}
                </h3>
                <p className="text-xs text-slate-400 mb-6 min-h-[36px]">
                  {agent.pricing.starter.description}
                </p>

                <div className="flex items-baseline gap-1 mb-6">
                  <span className="text-3xl sm:text-4xl font-bold text-white font-space">
                    {typeof agent.pricing.starter.price === 'number' ? `$${agent.pricing.starter.price}` : agent.pricing.starter.price}
                  </span>
                  <span className="text-xs font-mono text-slate-400">
                    {agent.id === 'autonomous-ai-employee' ? 'tailored retainer' : agent.id === 'operational-audit' ? 'flat (100% credited)' : 'one-time'}
                  </span>
                </div>

                <div className="text-xs font-mono text-slate-400 mb-6 pb-6 border-b border-white/10 flex items-center justify-between">
                  <span>Delivery: <strong className="text-white">{agent.pricing.starter.deliveryDays}</strong></span>
                  <span>Revisions: <strong className="text-white">{agent.pricing.starter.revisions}</strong></span>
                </div>

                <div className="space-y-3 mb-8">
                  <span className="text-[11px] font-mono text-slate-400 uppercase tracking-wider block">Deliverables Included:</span>
                  {agent.pricing.starter.deliverables.map((item, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-xs text-slate-300">
                      <CheckCircle2 className="w-4 h-4 text-indigo-400 flex-shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              <button
                onClick={() => handleBookTier('starter')}
                className="w-full py-3 rounded-xl bg-slate-900 hover:bg-slate-800 border border-white/10 hover:border-indigo-500/40 text-white font-medium text-xs font-mono uppercase tracking-wider transition-all"
              >
                {typeof agent.pricing.starter.price === 'number' ? `Select Starter ($${agent.pricing.starter.price})` : 'Get a Quote for Retainer'}
              </button>
            </div>

            {/* Growth Tier (Featured) */}
            <div className="relative rounded-3xl bg-slate-950 border-2 border-indigo-500/80 p-6 flex flex-col justify-between shadow-2xl shadow-indigo-500/20 scale-100 md:-translate-y-2">
              <BorderBeam size={200} duration={8} />
              
              <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-gradient-to-r from-indigo-500 to-amber-500 text-white text-[10px] font-mono font-bold uppercase tracking-wider shadow-md">
                Most Popular for Production
              </div>

              <div>
                <span className="text-xs font-mono text-amber-400 uppercase tracking-wider block mb-1">
                  Tier 2 — Growth Fleet
                </span>
                <h3 className="text-xl font-bold text-white font-space mb-2">
                  {agent.pricing.growth.name}
                </h3>
                <p className="text-xs text-slate-400 mb-6 min-h-[36px]">
                  {agent.pricing.growth.description}
                </p>

                <div className="flex items-baseline gap-1 mb-6">
                  <span className="text-3xl sm:text-4xl font-bold text-white font-space">
                    {typeof agent.pricing.growth.price === 'number' ? `$${agent.pricing.growth.price}` : agent.pricing.growth.price}
                  </span>
                  <span className="text-xs font-mono text-slate-400">
                    {agent.id === 'autonomous-ai-employee' ? 'multi-department retainer' : 'one-time build'}
                  </span>
                </div>

                <div className="text-xs font-mono text-slate-400 mb-6 pb-6 border-b border-white/10 flex items-center justify-between">
                  <span>Delivery: <strong className="text-white">{agent.pricing.growth.deliveryDays}</strong></span>
                  <span>Revisions: <strong className="text-white">{agent.pricing.growth.revisions}</strong></span>
                </div>

                <div className="space-y-3 mb-8">
                  <span className="text-[11px] font-mono text-slate-400 uppercase tracking-wider block">Deliverables Included:</span>
                  {agent.pricing.growth.deliverables.map((item, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-xs text-slate-200">
                      <CheckCircle2 className="w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              <button
                onClick={() => handleBookTier('growth')}
                className="w-full py-3.5 rounded-xl bg-gradient-to-r from-indigo-500 to-amber-500 hover:from-indigo-600 hover:to-amber-600 text-white font-semibold text-xs font-mono uppercase tracking-wider transition-all shadow-lg shadow-indigo-500/30"
              >
                {typeof agent.pricing.growth.price === 'number' ? `Deploy Growth Fleet ($${agent.pricing.growth.price})` : 'Get a Quote for Fleet'}
              </button>
            </div>

            {/* Enterprise Sovereign Tier */}
            <div className="relative rounded-3xl bg-slate-950/70 border border-slate-800 p-6 flex flex-col justify-between hover:border-slate-700 transition-colors">
              <div>
                <span className="text-xs font-mono text-emerald-400 uppercase tracking-wider block mb-1">
                  Tier 3 — Sovereign Retainer
                </span>
                <h3 className="text-xl font-bold text-white font-space mb-2">
                  {agent.pricing.enterprise.name}
                </h3>
                <p className="text-xs text-slate-400 mb-6 min-h-[36px]">
                  {agent.pricing.enterprise.description}
                </p>

                <div className="flex items-baseline gap-1 mb-6">
                  <span className="text-3xl sm:text-4xl font-bold text-white font-space">
                    {typeof agent.pricing.enterprise.price === 'number' ? `$${agent.pricing.enterprise.price}` : agent.pricing.enterprise.price}
                  </span>
                  <span className="text-xs font-mono text-slate-400">
                    {agent.id === 'autonomous-ai-employee' ? 'sovereign retainer' : '/ month retainer'}
                  </span>
                </div>

                <div className="text-xs font-mono text-slate-400 mb-6 pb-6 border-b border-white/10 flex items-center justify-between">
                  <span>Deployment: <strong className="text-white">{agent.pricing.enterprise.deliveryDays}</strong></span>
                  <span>Support: <strong className="text-white">{agent.pricing.enterprise.revisions}</strong></span>
                </div>

                <div className="space-y-3 mb-8">
                  <span className="text-[11px] font-mono text-slate-400 uppercase tracking-wider block">Deliverables Included:</span>
                  {agent.pricing.enterprise.deliverables.map((item, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-xs text-slate-300">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              <button
                onClick={() => handleBookTier('enterprise')}
                className="w-full py-3 rounded-xl bg-slate-900 hover:bg-slate-800 border border-white/10 hover:border-emerald-500/40 text-white font-medium text-xs font-mono uppercase tracking-wider transition-all"
              >
                {typeof agent.pricing.enterprise.price === 'number' ? `Consult on Retainer ($${agent.pricing.enterprise.price})` : 'Get a Quote for Sovereign Retainer'}
              </button>
            </div>
          </div>
        </div>

        {/* ── Open-Source Sovereign Stack ── */}
        <div className="mb-20 p-8 rounded-3xl bg-slate-950/80 border border-slate-800">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
            <div>
              <span className="text-xs font-mono text-indigo-400 uppercase tracking-wider block mb-1">
                Zero Cloud Vendor Lock-In
              </span>
              <h3 className="text-2xl font-bold text-white font-space">
                Open-Source Stack Behind This Agent
              </h3>
            </div>
            <div className="text-xs font-mono text-slate-400">
              Host on your own hardware or our private VPS
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {agent.openSourceStack.map((stack, idx) => (
              <div key={idx} className="p-4 rounded-2xl bg-slate-900/90 border border-white/5">
                <span className="text-sm font-bold text-white font-space block mb-1">
                  {stack.name}
                </span>
                <span className="text-xs text-slate-400 leading-snug block">
                  {stack.role}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* ── Money Page Anchor Banner ── */}
        <div className="rounded-3xl bg-gradient-to-br from-indigo-900/40 via-purple-900/30 to-slate-950 border border-indigo-500/30 p-8 sm:p-12 relative overflow-hidden">
          <div className="absolute right-0 top-0 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />
          
          <div className="max-w-2xl relative z-10">
            <span className="text-xs font-mono text-amber-400 uppercase tracking-wider block mb-2">
              Next Step: Quantify & Deploy
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold font-space text-white tracking-tight mb-4">
              Need to see the exact numbers before deciding?
            </h2>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed mb-8">
              Plug your team size and hours into our interactive ROI Calculator, or book a 30-minute architecture discovery call with Terrance Fisher.
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <Link
                to="/roi-calculator"
                className="px-6 py-3.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-sm transition-all shadow-lg shadow-amber-400/20 flex items-center gap-2"
              >
                <span>Open ROI Calculator</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <Link
                to="/book"
                className="px-6 py-3.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-white/20 text-white font-medium text-sm transition-all"
              >
                Book Discovery Call
              </Link>

              {agent.id !== 'operational-audit' && (
                <Link
                  to="/audit"
                  className="px-6 py-3.5 rounded-xl bg-emerald-500/10 hover:bg-emerald-500/20 border border-emerald-500/30 text-emerald-300 text-sm transition-all"
                >
                  Or Start with $750 Audit (Credited 100%)
                </Link>
              )}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default AgentGig;
