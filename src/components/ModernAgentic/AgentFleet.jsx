import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Bot, 
  Share2, 
  TrendingUp, 
  Users, 
  Palette, 
  Briefcase, 
  CheckCircle2, 
  ArrowRight, 
  Sparkles, 
  MessageSquare, 
  Send, 
  Activity, 
  Zap, 
  Target, 
  Clock, 
  ShieldCheck, 
  ArrowUpRight,
  RefreshCw,
  Layers,
  Globe,
  Film,
  Terminal
} from 'lucide-react';
import BorderBeam from './BorderBeam';

export const AgentFleet = () => {
  const [activeFilter, setActiveFilter] = useState('all');
  const [viewModes, setViewModes] = useState({
    'social-media-manager': 'video',
    'marketing-campaign': 'video',
    'lead-generator': 'video',
    'branding-agent': 'video',
    'business-consulting-audit': 'video',
  });

  const getViewMode = (id) => viewModes[id] || 'video';

  const toggleViewMode = (id) => {
    setViewModes(prev => ({
      ...prev,
      [id]: (prev[id] || 'video') === 'video' ? 'simulation' : 'video'
    }));
  };

  const handleDeployAgent = (serviceId) => {
    window.dispatchEvent(new CustomEvent('select-service', { detail: { useCase: serviceId } }));
    const bookingEl = document.getElementById('booking');
    if (bookingEl) {
      bookingEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const filterTabs = [
    { id: 'all', label: 'All 5 Core Services' },
    { id: 'social-marketing', label: 'Social & Marketing' },
    { id: 'leads', label: 'Lead Generation' },
    { id: 'branding', label: 'Branding & Launch' },
    { id: 'consulting', label: 'AI Business Audit' },
  ];

  const services = [
    {
      id: 'social-media-manager',
      category: 'social-marketing',
      title: 'Autonomous Social Media Manager',
      subtitle: 'Hands-Free Post Scheduling & 24/7 Intelligent Comment Replies',
      badge: 'Social Media Automation',
      badgeColor: 'text-pink-400 bg-pink-500/10 border-pink-500/30',
      icon: Share2,
      borderColor: 'border-pink-500/30 hover:border-pink-500/60',
      accentColor: 'from-pink-500 to-rose-500',
      iconColor: 'text-pink-400',
      videoSrc: '/videos/service-social-media.mp4',
      videoTag: 'AUTONOMOUS SOCIAL MESH',
      description: 'Takes full command of your social channels. Autonomously drafts high-engagement posts, generates branded carousel graphics, schedules multi-platform drops, and deploys sentiment-aware AI agents to instantly reply to comments and DMs in your exact brand voice.',
      features: [
        'Multi-Network Automated Scheduling (X/Twitter, LinkedIn, Instagram, TikTok, Threads)',
        '24/7 Intelligent Contextual Comment & DM Auto-Responder (Sub-2s response time)',
        'Real-Time Sentiment Monitoring & Automatic Troll/Spam Moderation',
        'Viral Hook Generation & Trend-Aligned Content Calendar Synthesis'
      ],
      simulation: {
        type: 'social',
        network: 'X & LinkedIn Sync',
        postSnippet: '🚀 3 ways AI agent swarms cut B2B operational drag by 70%:\n1. 24/7 autonomous lead qualification\n2. Real-time Odoo ERP ledger posting\n3. Zero-human customer support triage\n\nFull architecture breakdown in comments 👇 #AI #Automation',
        stats: '2.4k Views • 84 Reposts • 19 Booked Calls',
        incomingUser: '@growth_founder',
        userComment: 'How does this handle brand tone when replying to technical questions?',
        agentReply: 'Great question! Our agent parses your brand guidelines & past replies, scoring each response against your knowledge base with 99.8% tone fidelity before dispatching.'
      },
      ctaText: 'Deploy Social Media Manager'
    },
    {
      id: 'marketing-campaign',
      category: 'social-marketing',
      title: 'Autonomous Marketing Campaign Agent',
      subtitle: 'Full-Funnel Campaign Strategy, Ad Copy & Dynamic A/B Optimization',
      badge: 'Campaign & Growth Ops',
      badgeColor: 'text-amber-400 bg-amber-500/10 border-amber-500/30',
      icon: TrendingUp,
      borderColor: 'border-amber-500/30 hover:border-amber-500/60',
      accentColor: 'from-amber-500 to-orange-500',
      iconColor: 'text-amber-400',
      videoSrc: '/videos/service-marketing-campaign.mp4',
      videoTag: 'HIGH-ROAS GROWTH ENGINE',
      description: 'Architects and scales high-performing promotional campaigns from inception to conversion. Formulates persuasive ad angles, writes targeted copy across search and paid social, runs continuous multivariate A/B testing, and dynamically reallocates budget to winning variants.',
      features: [
        'Autonomous Full-Funnel Campaign Ideation & Audience Segmentation',
        'Continuous Multivariate A/B Testing on Headlines, Creatives & Hooks',
        'Multi-Channel Directives (Meta, Google Ads, LinkedIn Ads & Email Drops)',
        'Real-Time ROAS Monitoring & Autonomous Budget Shift to High-Converting Creatives'
      ],
      simulation: {
        type: 'marketing',
        campaignName: 'Q4 Enterprise Inbound Acceleration Sprint',
        activeVariants: [
          { name: 'Variant A (Pain-point Angle)', ctr: '3.4% CTR', roas: '2.8x ROAS', status: 'Paused' },
          { name: 'Variant B (ROI Proof Angle)', ctr: '8.6% CTR', roas: '5.2x ROAS', status: 'Active (80% Budget)' }
        ],
        agentAction: 'Shifted $4,200 ad spend from Variant A to Variant B. Projected CAC reduced by 41%.'
      },
      ctaText: 'Deploy Marketing Agent'
    },
    {
      id: 'lead-generator',
      category: 'leads',
      title: 'Hyper-Targeted Lead Generator',
      subtitle: 'Autonomous ICP Prospecting, Deep Enrichment & Customer Acquisition',
      badge: 'Customer Acquisition Engine',
      badgeColor: 'text-indigo-400 bg-indigo-500/10 border-indigo-500/30',
      icon: Users,
      borderColor: 'border-indigo-500/30 hover:border-indigo-500/60',
      accentColor: 'from-indigo-500 to-blue-500',
      iconColor: 'text-indigo-400',
      videoSrc: '/videos/service-lead-generator.mp4',
      videoTag: 'ICP PROSPECT DISCOVERY',
      description: 'Transforms cold outbound prospecting into a predictable, hands-free revenue engine. Identifies verified decision-makers matching your Ideal Customer Profile, scrapes deep company intelligence, and executes hyper-personalized outreach sequences that convert cold prospects into booked discovery calls.',
      features: [
        'Autonomous B2B ICP Discovery across Verified Global Datasets',
        'Deep Data Enrichment: Verified Work Emails, Direct Dials & Tech Stack Signals',
        'Dynamic Multi-Touch Cold Sequences (Email + LinkedIn InMail + Value Assets)',
        'Direct CRM Opportunity Sync (Odoo, HubSpot) & Automated Calendar Booking'
      ],
      simulation: {
        type: 'leadgen',
        pipelineStats: {
          verifiedLeads: '348 Verified VP/C-Level Leads',
          openRate: '68.4% Open Rate',
          replyRate: '26.2% Qualified Reply Rate',
          scheduledMeetings: '23 Discovery Calls Booked'
        },
        recentLead: {
          name: 'Marcus Vance',
          role: 'VP Operations @ Apex Freight Logistics',
          intentScore: '98/100 Intent',
          status: 'Booked: Tomorrow at 2:00 PM EST'
        }
      },
      ctaText: 'Deploy Lead Generator'
    },
    {
      id: 'branding-agent',
      category: 'branding',
      title: 'End-to-End Small Business Branding Agent',
      subtitle: 'Takes Raw Ideas and Does Everything Until It Deploys to a Small Business',
      badge: 'Idea-to-Launch Studio',
      badgeColor: 'text-cyan-400 bg-cyan-500/10 border-cyan-500/30',
      icon: Palette,
      borderColor: 'border-cyan-500/30 hover:border-cyan-500/60',
      accentColor: 'from-cyan-500 to-teal-500',
      iconColor: 'text-cyan-400',
      videoSrc: '/videos/service-branding-agent.mp4',
      videoTag: 'TURNKEY BRAND ENGINE',
      description: 'Have an idea for a business? This agent takes your raw concept, napkin sketch, or problem statement and takes it all the way to deployment. It generates the business name, visual identity, vector logos, color palettes, copywriting, and directly codes and deploys a live storefront or landing page ready to transact.',
      features: [
        'From Raw Concept to Complete Brand Strategy & Storytelling',
        'Full Visual Identity: High-Res Vector Logos, Typography & Tailwind Palettes',
        'Production-Ready Marketing Collateral (Social Headers, Business Cards, Decks)',
        'Turnkey Web & Storefront Generation Deployed Live with Custom Domain & SSL'
      ],
      simulation: {
        type: 'branding',
        conceptInput: '“Eco-conscious mobile pet grooming service in Austin, TX”',
        pipelineSteps: [
          { step: '1. Brand Naming', result: 'Paws & Pure Mobile Grooming Co.' },
          { step: '2. Visual System', result: 'Sage Green (#2D5A47), Cream White & Earth Bronze' },
          { step: '3. Identity Assets', result: '3 Vector Logos, Favicons, Social Banner Kits' },
          { step: '4. Turnkey Web Launch', result: 'Live at https://pawsandpure.com (Deployed in 4m 12s)' }
        ]
      },
      ctaText: 'Launch with Branding Agent'
    },
    {
      id: 'business-consulting-audit',
      category: 'consulting',
      title: 'AI Business Consulting & Operational Audit',
      subtitle: '360° Process Audit, Bottleneck Diagnosis & Actionable AI Implementation Roadmap',
      badge: 'Executive Strategic Advisory',
      badgeColor: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/30',
      icon: Briefcase,
      borderColor: 'border-emerald-500/30 hover:border-emerald-500/60',
      accentColor: 'from-emerald-500 to-teal-500',
      iconColor: 'text-emerald-400',
      videoSrc: '/videos/service-business-audit.mp4',
      videoTag: 'OPERATIONAL AI BLUEPRINT',
      description: 'A comprehensive, strategic evaluation of your entire business operation. We analyze your workflows, communications, customer acquisition, and software stack to uncover costly manual friction points. We then formulate a crystal-clear, step-by-step implementation blueprint to integrate autonomous AI features and drive exponential ROI.',
      features: [
        'Full 360° Operational Audit across Sales, Marketing, Customer Care & Back-Office',
        'Quantified Friction Scorecard with Specific Hours & Capital Waste Breakdown',
        'Prioritized Implementation Roadmap: Quick-Wins (Day 1-14) to Full Autonomy',
        'Hands-on Architecture Advisory with Terrance Fisher & Guaranteed ROI Guarantee'
      ],
      simulation: {
        type: 'consulting',
        auditScorecard: {
          clientAudit: 'Mid-Market Logistics & Distribution Operator',
          efficiencyScore: '58/100 (High Manual Drag)',
          topBottlenecks: '34 hrs/wk lost in manual dispatch & invoice re-keying',
          projectedSavings: '$96,000/yr Net Capital • 1,750 Hours Reclaimed'
        },
        roadmapHighlights: [
          'Phase 1: Deploy Social Media Manager & Lead Gen Swarm (Days 1–7)',
          'Phase 2: Automated Invoicing & Odoo 18 Bi-Directional ERP Sync (Days 8–21)',
          'Phase 3: Autonomous Customer Care & Review Management Mesh (Days 22–30)'
        ]
      },
      ctaText: 'Request Business Audit'
    }
  ];

  const filteredServices = activeFilter === 'all' 
    ? services 
    : services.filter(s => s.category === activeFilter);

  return (
    <section id="agents" className="py-24 max-w-7xl mx-auto px-4 sm:px-6 relative">
      
      {/* Background Accent Gradients */}
      <div className="absolute top-1/4 -left-20 w-96 h-96 bg-indigo-600/10 rounded-full blur-[120px] pointer-events-none -z-10" />
      <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-pink-600/10 rounded-full blur-[120px] pointer-events-none -z-10" />

      {/* Section Header */}
      <div className="text-center max-w-3xl mx-auto mb-12">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-950/60 border border-indigo-800/50 text-indigo-300 text-xs font-semibold uppercase tracking-wider mb-4">
          <Bot className="w-3.5 h-3.5 text-indigo-400" />
          Autonomous Startup Solutions
        </div>
        <h2 className="text-3xl sm:text-5xl font-bold font-space text-white tracking-tight mb-4">
          Autonomous Agents <span className="gradient-text-gold">&amp; Consulting Built to Scale</span>.
        </h2>
        <p className="text-gray-400 text-sm sm:text-base leading-relaxed">
          From full-funnel customer acquisition and social media engagement to turnkey small business branding and strategic operational audits — explore what our autonomous AI agents execute for your business.
        </p>
      </div>

      {/* Filter Tabs */}
      <div className="flex flex-wrap items-center justify-center gap-2 mb-14">
        {filterTabs.map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveFilter(tab.id)}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-space font-medium transition-all duration-200 cursor-pointer ${
              activeFilter === tab.id
                ? 'bg-gradient-to-r from-indigo-600 to-indigo-700 text-white shadow-lg shadow-indigo-600/30 border border-indigo-400/40'
                : 'bg-slate-900/80 hover:bg-slate-800 text-slate-300 border border-white/10 hover:border-white/20'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Services Cards Grid */}
      <div className="space-y-10">
        {filteredServices.map((service, index) => {
          const Icon = service.icon;
          const currentMode = getViewMode(service.id);

          return (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.35, delay: index * 0.08 }}
              className={`glass-panel rounded-3xl p-6 sm:p-10 border ${service.borderColor} relative overflow-hidden group shadow-2xl transition-all duration-300`}
            >
              <BorderBeam size={280} duration={9} colorFrom="#6366f1" colorTo="#a855f7" />

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                
                {/* Left Column: Details & Features (Span 7) */}
                <div className="lg:col-span-7 flex flex-col justify-between h-full space-y-6">
                  <div>
                    {/* Badge & Category */}
                    <div className="flex flex-wrap items-center gap-3 mb-4">
                      <div className={`w-12 h-12 rounded-2xl bg-slate-900 border ${service.borderColor} flex items-center justify-center ${service.iconColor} shadow-lg`}>
                        <Icon className="w-6 h-6" />
                      </div>
                      <span className={`text-xs font-mono px-3 py-1 rounded-full border ${service.badgeColor}`}>
                        {service.badge}
                      </span>
                    </div>

                    {/* Title & Subtitle */}
                    <h3 className="text-2xl sm:text-3xl font-bold font-space text-white tracking-tight mb-2">
                      {service.title}
                    </h3>
                    <p className="text-xs sm:text-sm font-mono text-indigo-300 mb-4">
                      {service.subtitle}
                    </p>

                    {/* Description */}
                    <p className="text-gray-300 text-sm sm:text-base leading-relaxed mb-6">
                      {service.description}
                    </p>

                    {/* Key Features Checklist */}
                    <div className="space-y-2.5 pt-2 border-t border-slate-800/80">
                      {service.features.map((feat, i) => (
                        <div key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-300">
                          <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </div>
                      ))}
                    </div>

                    {/* Pricing Tiers Badge */}
                    <div className="pt-3">
                      {service.id === 'business-consulting-audit' ? (
                        <div className="inline-flex items-center gap-1.5 text-xs font-mono py-1.5 px-3 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-300">
                          <span className="text-emerald-400 font-bold">$750 Paid Entry Point</span>
                          <span className="text-slate-400">• 100% Credited Toward Implementation</span>
                        </div>
                      ) : (
                        <div className="inline-flex items-center gap-1.5 text-xs font-mono py-1.5 px-3 rounded-lg bg-indigo-500/10 border border-indigo-500/30 text-indigo-300">
                          <span className="text-amber-400 font-bold">$390</span>
                          <span className="text-slate-400">Sprint /</span>
                          <span className="text-indigo-300 font-bold">$1,480</span>
                          <span className="text-slate-400">Fleet /</span>
                          <span className="text-emerald-400 font-bold">$3,920</span>
                          <span className="text-slate-400">Retainer</span>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Actions Bar */}
                  <div className="pt-4 flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-2.5 sm:gap-3">
                    <Link
                      to={`/agents/${service.id === 'business-consulting-audit' ? 'operational-audit' : service.id}`}
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-indigo-600 via-indigo-500 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-space text-xs sm:text-sm font-bold shadow-lg shadow-indigo-600/30 transition-all hover:scale-102 cursor-pointer text-center"
                    >
                      <span>View Gig &amp; Matching Page</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>

                    <button
                      onClick={() => handleDeployAgent(service.id)}
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 border border-white/10 hover:border-emerald-500/40 text-emerald-300 font-mono text-xs transition-colors cursor-pointer text-center"
                    >
                      <span>{service.ctaText}</span>
                    </button>

                    <button
                      onClick={() => toggleViewMode(service.id)}
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 border border-white/10 hover:border-indigo-500/40 text-slate-300 font-mono text-xs transition-colors cursor-pointer text-center"
                    >
                      {currentMode === 'video' ? (
                        <>
                          <Zap className="w-3.5 h-3.5 text-amber-400" />
                          <span>Interactive Stream</span>
                        </>
                      ) : (
                        <>
                          <Film className="w-3.5 h-3.5 text-indigo-400" />
                          <span>Live MP4 Feed</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

                {/* Right Column: Live MP4 Feed & Agent Simulation Window (Span 5) */}
                <div className="lg:col-span-5 w-full">
                  <div className="rounded-2xl bg-[#060913] border border-white/10 overflow-hidden shadow-2xl">
                    
                    {/* Simulated App Window Header with Live MP4 / Simulation Switcher */}
                    <div className="flex items-center justify-between px-4 py-3 bg-slate-950 border-b border-white/10">
                      <div className="flex items-center gap-2">
                        <div className="w-2.5 h-2.5 rounded-full bg-rose-500" />
                        <div className="w-2.5 h-2.5 rounded-full bg-amber-500" />
                        <div className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                        <span className="text-slate-400 ml-2 text-[11px] font-mono hidden sm:inline">
                          agent-stream://{service.id}
                        </span>
                      </div>

                      {/* View Mode Switcher */}
                      <div className="flex items-center gap-2">
                        <div className="flex items-center bg-slate-900 p-0.5 rounded-lg border border-white/10">
                          <button
                            type="button"
                            onClick={() => setViewModes(prev => ({ ...prev, [service.id]: 'video' }))}
                            className={`flex items-center gap-1 px-2.5 py-1 rounded-md text-[10px] font-mono transition-all cursor-pointer ${
                              currentMode === 'video'
                                ? 'bg-gradient-to-r from-amber-500 to-indigo-600 text-white font-bold shadow-sm'
                                : 'text-slate-400 hover:text-white'
                            }`}
                          >
                            <Film className="w-3 h-3" />
                            <span>Live MP4</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => setViewModes(prev => ({ ...prev, [service.id]: 'simulation' }))}
                            className={`flex items-center gap-1 px-2.5 py-1 rounded-md text-[10px] font-mono transition-all cursor-pointer ${
                              currentMode === 'simulation'
                                ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-bold shadow-sm'
                                : 'text-slate-400 hover:text-white'
                            }`}
                          >
                            <Terminal className="w-3 h-3" />
                            <span>Simulation</span>
                          </button>
                        </div>

                        <span className="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-300 border border-emerald-500/30 text-[10px] font-mono flex items-center gap-1">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" /> LIVE
                        </span>
                      </div>
                    </div>

                    {/* Window Content: Live MP4 Video vs Interactive Simulation */}
                    {currentMode === 'video' ? (
                      <div className="relative aspect-video w-full bg-black overflow-hidden flex items-center justify-center group/vid">
                        <video
                          key={service.id}
                          src={service.videoSrc}
                          autoPlay
                          muted
                          loop
                          playsInline
                          preload="metadata"
                          className="hero-bg w-full h-full object-cover transition-transform duration-500 group-hover/vid:scale-102"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-transparent to-transparent pointer-events-none" />
                        
                        {/* Live Overlay Badges */}
                        <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-[10px] font-mono text-slate-300 pointer-events-none">
                          <span className="px-2.5 py-1 rounded-full bg-slate-950/85 backdrop-blur-md border border-white/10 text-cyan-300 flex items-center gap-1.5 shadow">
                            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
                            {service.videoTag}
                          </span>
                          <span className="px-2 py-0.5 rounded bg-slate-950/85 backdrop-blur-md border border-white/10 text-amber-300 shadow">
                            1080p Autonomous Stream
                          </span>
                        </div>
                      </div>
                    ) : (
                      /* Window Content by Type */
                      <div className="p-5 font-mono text-xs space-y-4">
                        
                        {/* Social Media Manager Simulation */}
                        {service.simulation.type === 'social' && (
                          <div className="space-y-3">
                            <div className="p-3.5 rounded-xl bg-slate-900/90 border border-pink-500/20 space-y-2">
                              <div className="flex items-center justify-between text-[11px] text-pink-400 font-semibold">
                                <span>AUTONOMOUS POST DISPATCHED</span>
                                <span className="text-slate-400">{service.simulation.network}</span>
                              </div>
                              <p className="text-slate-200 text-xs whitespace-pre-line leading-relaxed">
                                {service.simulation.postSnippet}
                              </p>
                              <div className="text-[10px] text-slate-400 pt-1 border-t border-slate-800">
                                {service.simulation.stats}
                              </div>
                            </div>

                            <div className="p-3.5 rounded-xl bg-slate-900/70 border border-indigo-500/20 space-y-2">
                              <div className="flex items-center justify-between text-[11px] text-indigo-300">
                                <span className="font-bold flex items-center gap-1">
                                  <MessageSquare className="w-3 h-3 text-indigo-400" />
                                  Inbound Comment ({service.simulation.incomingUser})
                                </span>
                                <span className="text-[10px] text-slate-500">2s ago</span>
                              </div>
                              <p className="text-slate-300 italic text-[11px]">
                                "{service.simulation.userComment}"
                              </p>
                              
                              <div className="pt-2 border-t border-slate-800/80">
                                <div className="flex items-center gap-1.5 text-emerald-400 text-[10px] font-bold mb-1">
                                  <Bot className="w-3 h-3" />
                                  AI Manager Auto-Reply (Tone Scored: 99.8% match):
                                </div>
                                <p className="text-slate-200 text-[11px] leading-relaxed">
                                  {service.simulation.agentReply}
                                </p>
                              </div>
                            </div>
                          </div>
                        )}

                        {/* Marketing Campaign Agent Simulation */}
                        {service.simulation.type === 'marketing' && (
                          <div className="space-y-3">
                            <div className="flex justify-between items-center text-[11px] text-amber-300 border-b border-slate-800 pb-2">
                              <span>CAMPAIGN: {service.simulation.campaignName}</span>
                              <span className="text-emerald-400 font-bold">OPTIMIZING</span>
                            </div>

                            <div className="space-y-2">
                              {service.simulation.activeVariants.map((v, i) => (
                                <div key={i} className="p-3 rounded-xl bg-slate-900/80 border border-slate-800 flex items-center justify-between">
                                  <div>
                                    <span className="text-white font-bold block text-xs">{v.name}</span>
                                    <span className="text-[10px] text-slate-400">{v.ctr} • {v.roas}</span>
                                  </div>
                                  <span className={`text-[10px] px-2 py-0.5 rounded ${v.status.includes('Active') ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30' : 'bg-slate-800 text-slate-400'}`}>
                                    {v.status}
                                  </span>
                                </div>
                              ))}
                            </div>

                            <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/30 text-[11px] text-amber-200 leading-relaxed">
                              <span className="font-bold text-amber-400 block mb-0.5">Autonomous Budget Rebalancing:</span>
                              {service.simulation.agentAction}
                            </div>
                          </div>
                        )}

                        {/* Lead Generator Simulation */}
                        {service.simulation.type === 'leadgen' && (
                          <div className="space-y-3">
                            <div className="grid grid-cols-2 gap-2 text-center">
                              <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-800">
                                <span className="text-xs font-bold text-indigo-300 block">{service.simulation.pipelineStats.verifiedLeads}</span>
                                <span className="text-[10px] text-slate-400">Prospect Pool</span>
                              </div>
                              <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-800">
                                <span className="text-xs font-bold text-emerald-400 block">{service.simulation.pipelineStats.scheduledMeetings}</span>
                                <span className="text-[10px] text-slate-400">Calls Booked</span>
                              </div>
                            </div>

                            <div className="p-3.5 rounded-xl bg-slate-900/90 border border-indigo-500/30 space-y-1.5">
                              <div className="flex items-center justify-between">
                                <span className="text-white font-bold text-xs">{service.simulation.recentLead.name}</span>
                                <span className="text-[10px] text-emerald-400 font-bold bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                                  {service.simulation.recentLead.intentScore}
                                </span>
                              </div>
                              <div className="text-[11px] text-slate-400">{service.simulation.recentLead.role}</div>
                              <div className="text-[11px] text-indigo-300 pt-1 border-t border-slate-800 flex items-center gap-1.5">
                                <Clock className="w-3 h-3 text-indigo-400" />
                                {service.simulation.recentLead.status}
                              </div>
                            </div>

                            <div className="text-[10px] text-slate-400 text-center">
                              Autonomous Email &amp; LinkedIn Sequences: 68.4% Open • 26.2% Qualified Reply
                            </div>
                          </div>
                        )}

                        {/* Branding Agent Simulation */}
                        {service.simulation.type === 'branding' && (
                          <div className="space-y-3">
                            <div className="p-3 rounded-xl bg-slate-900/80 border border-cyan-500/20 text-[11px]">
                              <span className="text-slate-400 block text-[10px] uppercase font-bold">Input Raw Idea:</span>
                              <span className="text-cyan-200">{service.simulation.conceptInput}</span>
                            </div>

                            <div className="space-y-1.5">
                              {service.simulation.pipelineSteps.map((step, i) => (
                                <div key={i} className="p-2.5 rounded-lg bg-slate-900/60 border border-slate-800 flex items-center justify-between text-[11px]">
                                  <span className="text-slate-400 font-semibold">{step.step}:</span>
                                  <span className="text-slate-200 font-medium text-right max-w-[200px] truncate">{step.result}</span>
                                </div>
                              ))}
                            </div>

                            <div className="p-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-[10px] flex items-center gap-1.5">
                              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0" />
                              Turnkey Storefront Generated &amp; Deployed with Zero Human Coding.
                            </div>
                          </div>
                        )}

                        {/* Consulting & Business Audit Simulation */}
                        {service.simulation.type === 'consulting' && (
                          <div className="space-y-3">
                            <div className="p-3 rounded-xl bg-slate-900 border border-emerald-500/30 space-y-1">
                              <div className="flex justify-between items-center text-[11px]">
                                <span className="text-slate-400">Audit Diagnosis:</span>
                                <span className="text-emerald-400 font-bold">{service.simulation.auditScorecard.efficiencyScore}</span>
                              </div>
                              <div className="text-white text-xs font-bold">{service.simulation.auditScorecard.clientAudit}</div>
                              <div className="text-emerald-300 text-[11px] font-semibold pt-1">
                                {service.simulation.auditScorecard.projectedSavings}
                              </div>
                            </div>

                            <div className="space-y-1">
                              <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">
                                AI Implementation Roadmap:
                              </span>
                              {service.simulation.roadmapHighlights.map((r, i) => (
                                <div key={i} className="p-2 rounded-lg bg-slate-900/60 border border-slate-800 text-[10px] text-slate-300 flex items-center gap-2">
                                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 flex-shrink-0" />
                                  <span>{r}</span>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}

                      </div>
                    )}
                  </div>
                </div>

              </div>
            </motion.div>
          );
        })}
      </div>

    </section>
  );
};

export default AgentFleet;
