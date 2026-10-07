import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  X, 
  Search, 
  Layers, 
  GitBranch, 
  Bot, 
  ShieldCheck, 
  Briefcase, 
  Server, 
  ArrowRight, 
  CheckCircle2, 
  ExternalLink, 
  Zap, 
  RefreshCw, 
  Terminal, 
  Compass,
  Database,
  Globe,
  Lock,
  Clock,
  Sparkles,
  TrendingUp,
  Cpu
} from 'lucide-react';
import { Link } from 'react-router-dom';
import BorderBeam from './BorderBeam';

export const BLUEPRINT_INFOGRAPHICS = [
  {
    id: 'triangular-mesh',
    title: 'Triangular Synchronization Mesh',
    subtitle: 'Website ⟷ Odoo 18 CRM ⟷ Hermes Autonomous Agent',
    badge: 'Real-Time Sync',
    badgeColor: 'text-amber-400 bg-amber-500/10 border-amber-500/30',
    category: 'Architecture',
    icon: RefreshCw,
    actionLabel: 'Check Live Mesh Status',
    actionHref: '/api/mesh/status',
    isExternal: true,
    summary: 'A zero-lockin triangular pipeline ensuring inbound leads, executive tasks, and research reports synchronize seamlessly across your public website, enterprise CRM, and autonomous local agent.',
    steps: [
      {
        num: '01',
        title: 'Inbound Action on Website',
        actor: 'Client / Visitor',
        desc: 'Visitor books an audit, submits an inquiry, or exports an ROI blueprint on techstarz101.com.',
        badge: 'Frontend Event'
      },
      {
        num: '02',
        title: 'Simultaneous Dual-Fork Dispatch',
        actor: 'API Gateway (/api/bookings)',
        desc: 'Payload creates an Opportunity in Odoo 18 CRM with projected revenue AND queues an autonomous task for Hermes Agent.',
        badge: 'Zero Manual Entry'
      },
      {
        num: '03',
        title: 'Hermes Autonomous Research Scan',
        actor: 'Hermes-Lead-Architect',
        desc: 'Scrapes target company tech stack, formulates custom multi-agent mesh spec, and saves findings back to CRM notes.',
        badge: 'Local Reasoning'
      },
      {
        num: '04',
        title: 'Executive Telegram Broadcast',
        actor: '@Xennials_tech_bot',
        desc: 'Terrance Fisher receives an instant executive briefing with Google Meet link, client revenue projection, and audit dossier.',
        badge: 'Instant Alert'
      }
    ],
    highlights: [
      'Bidirectional feedback: CRM stage changes auto-trigger Hermes follow-up actions',
      'Fault-tolerant: Local task queuing preserves leads even if a node temporarily disconnects',
      'Zero cloud data leakage: Client proprietary context stays strictly on private infrastructure'
    ]
  },
  {
    id: 'git-blog-engine',
    title: 'Git-Backed Continuous Blog Engine',
    subtitle: 'GitHub Repository ⟷ Webhooks ⟷ CRM ⟷ Live Blog',
    badge: 'Automated CI/CD',
    badgeColor: 'text-pink-400 bg-pink-500/10 border-pink-500/30',
    category: 'Content Ops',
    icon: GitBranch,
    actionLabel: 'Read Engineering Blog',
    actionHref: '/blog.html',
    isExternal: true,
    summary: 'A bi-directional content engineering engine allowing engineers to publish via Git pushes and marketing teams to author in CRM, with automatic live web deployment and Telegram dispatches.',
    steps: [
      {
        num: '01',
        title: 'Author in Git or CRM',
        actor: 'Engineer or Marketer',
        desc: 'Commit Markdown with frontmatter to github.com/xennials-dev/techstarz101.com-blog OR create article in Odoo 18.',
        badge: 'Bi-Directional'
      },
      {
        num: '02',
        title: 'Webhook Ingestion Pipeline',
        actor: '/api/blog/webhook/github',
        desc: 'GitHub push triggers automated webhook. Markdown frontmatter is parsed into structured schema in <120ms.',
        badge: 'Instant Hook'
      },
      {
        num: '03',
        title: 'Atomic Live Card Injection',
        actor: 'Blog Static Injector',
        desc: 'Card HTML with video preview, badges, and read-time is injected directly into public/blog.html and build/blog.html.',
        badge: 'Zero-Downtime'
      },
      {
        num: '04',
        title: 'Cross-Node Synchronization',
        actor: 'Odoo & Telegram',
        desc: 'Article record and lead magnets are synced to Odoo 18 CRM campaigns, with live release alerts dispatched to Telegram.',
        badge: 'Audience Sync'
      }
    ],
    highlights: [
      'Reverse sync: Articles authored in Odoo CRM automatically commit to GitHub via REST API',
      'Version controlled: Every blog revision is backed by Git commits and SHA fingerprints',
      'High performance: Clean HTML/CSS card rendering with zero heavy runtime database queries'
    ]
  },
  {
    id: 'agent-fleet',
    title: '5 Productized AI Agent Fleets & Marketplace Gigs',
    subtitle: 'Hyper-Targeted Autonomous Workers Deployed in 72h',
    badge: 'Productized Offerings',
    badgeColor: 'text-indigo-400 bg-indigo-500/10 border-indigo-500/30',
    category: 'Agent Fleet',
    icon: Bot,
    actionLabel: 'Explore Agent Fleets',
    actionHref: '/agents',
    isExternal: false,
    summary: 'Five specialized, outcome-focused autonomous AI employees engineered to eliminate human operational bottlenecks across inbound sales, marketing, branding, and operations.',
    steps: [
      {
        num: '01',
        title: 'Lead Generator (<60s Response)',
        actor: 'Customer Acquisition',
        desc: 'Intercepts forms, enriches prospects via Apollo/Perplexity, and books calendar slots in <60 seconds.',
        badge: 'From $390'
      },
      {
        num: '02',
        title: 'Social Media Closer',
        actor: 'Organic Conversion',
        desc: 'Monitors comments & DMs across X/LinkedIn/IG 24/7, scores buyer intent, and qualifies high-ticket leads.',
        badge: 'From $390'
      },
      {
        num: '03',
        title: 'Marketing Campaigns Agent',
        actor: 'Paid & Organic Growth',
        desc: 'Engineers multi-angle ad copy, generates visual creatives, and conducts automated split-testing.',
        badge: 'From $390'
      },
      {
        num: '04',
        title: 'Brand & Web Launch Agent',
        actor: 'Product Deployment',
        desc: 'Transforms raw executive vision into a live deployed web presence, high-converting landing pages, and branding.',
        badge: 'From $390'
      },
      {
        num: '05',
        title: 'Autonomous AI Employee',
        actor: 'Executive Second Brain',
        desc: 'Triages executive inboxes, schedules meetings, briefs partners, and manages Odoo CRM records autonomously.',
        badge: 'From $1,480'
      }
    ],
    highlights: [
      '3-Tier Delivery: Basic Sprint ($390, 3-day) | Growth Fleet ($1,480, 7-day) | Enterprise Retainer ($3,920+)',
      'Pre-integrated with Odoo 18, Google Workspace, Cal.com, Slack, and Telegram',
      'Full source code, deployment scripts, and architecture handoff included with every build'
    ]
  },
  {
    id: 'agency-playbook',
    title: 'Solo AI Operator Agency Playbook & Guardrails',
    subtitle: '$5,000/Mo Unlimited Agents Model with Protected Margins',
    badge: 'Operational Safety',
    badgeColor: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/30',
    category: 'Business Model',
    icon: ShieldCheck,
    actionLabel: 'View Pricing & Retainer',
    actionHref: '/pricing',
    isExternal: false,
    summary: 'The operational blueprints and non-negotiable guardrails allowing a solo founder to deliver high-ticket "Unlimited AI Agents" profitably without burnout or token cost spikes.',
    steps: [
      {
        num: '01',
        title: 'Single-Queue / 2-WIP Delivery Rule',
        actor: 'Core Operational Constraint',
        desc: 'Clients can queue unlimited agent requests, but only 2 agents are built concurrently. Keeps delivery cadence ultra-tight.',
        badge: 'Prevents Creep'
      },
      {
        num: '02',
        title: 'Sandboxed VM Isolation',
        actor: 'Orgo Linux Container',
        desc: 'Each client operates inside an isolated VM instance. Zero shared credentials, zero cross-tenant security risk.',
        badge: 'SOC2 / HIPAA'
      },
      {
        num: '03',
        title: 'API Cost & Token Throttling',
        actor: 'Multi-LLM Failover Router',
        desc: 'Local quantized SLMs & Groq LPUs handle repetitive tasks. Caps monthly API overhead per client below $250.',
        badge: '95% Net Margins'
      },
      {
        num: '04',
        title: '72-Hour Rapid Delivery Sprints',
        actor: 'Modular Architecture',
        desc: 'Pre-tested agent building blocks assemble into custom client solutions within 3 business days.',
        badge: 'High Velocity'
      }
    ],
    highlights: [
      'Flat $5,000/month subscription eliminates hourly billing friction and scope negotiations',
      'Target Verticals: Marketing agencies, law firms, insurance, manufacturers, wholesalers, real estate',
      'High-margin productized outcome: "An AI employee that gets smarter every week"'
    ]
  },
  {
    id: 'opportunity-audit',
    title: '$750 AI Opportunity Audit to Retainer Pipeline',
    subtitle: 'Low-Friction Paid Intake Credited 100% to Implementation',
    badge: 'High-Converting Gateway',
    badgeColor: 'text-cyan-400 bg-cyan-500/10 border-cyan-500/30',
    category: 'Sales Funnel',
    icon: Briefcase,
    actionLabel: 'Book 30-Min Audit ($750)',
    actionHref: '/audit',
    isExternal: false,
    summary: 'A paid discovery product that weeds out tire-kickers, delivers immediate strategic value via an AI bottleneck audit, and rolls 100% of the audit fee into the recurring monthly retainer.',
    steps: [
      {
        num: '01',
        title: 'Structured Intake & 30-Min Call',
        actor: 'Executive Discovery',
        desc: 'Client submits team size, primary friction point, and current software stack via the Audit intake page.',
        badge: '$750 Fixed Fee'
      },
      {
        num: '02',
        title: 'Hermes Diagnostic Bottleneck Scan',
        actor: 'Autonomous Audit Core',
        desc: 'Hermes Agent evaluates operational workflows, calculates reclaimable hours, and estimates dollar ROI savings.',
        badge: 'Data-Driven'
      },
      {
        num: '03',
        title: 'Customized Blueprint Delivery',
        actor: 'Executive One-Sheet',
        desc: 'Client receives a visual 3-Agent Mesh Architecture schematic, implementation roadmap, and ROI multiplier metrics.',
        badge: 'Within 48 Hours'
      },
      {
        num: '04',
        title: '100% Retainer Credit Conversion',
        actor: 'Client Onboarding',
        desc: 'The entire $750 fee is credited toward the first month of the $5,000/mo retainer upon execution.',
        badge: 'Zero-Risk Upsell'
      }
    ],
    highlights: [
      'Filters for serious buyers with immediate budget authority',
      'Turns skeptical legacy executives into high-conviction recurring retainer partners',
      'Provides a self-funding business development and lead generation mechanism'
    ]
  },
  {
    id: 'sovereign-infra',
    title: 'Sovereign VPS Infrastructure & Failover Router',
    subtitle: 'Hostinger KVM VPS ⟷ Nginx ⟷ Systemd ⟷ 38ms Local LLM',
    badge: 'Air-Gapped Sovereign',
    badgeColor: 'text-purple-400 bg-purple-500/10 border-purple-500/30',
    category: 'Infrastructure',
    icon: Server,
    actionLabel: 'Test Live Infrastructure',
    actionHref: '/api/health',
    isExternal: true,
    summary: 'Self-hosted, air-gapped production infrastructure deployed on private Hostinger KVM VPS with automated failover routing between frontier cloud models and local Ollama instances.',
    steps: [
      {
        num: '01',
        title: 'Hostinger KVM VPS (2.25.238.185)',
        actor: 'Bare-Metal VPS Host',
        desc: 'Dedicated Ubuntu server running systemd-supervised xennials.service on port 5000 with zero public port exposure.',
        badge: 'Dedicated VPS'
      },
      {
        num: '02',
        title: 'Hardened Nginx Reverse Proxy',
        actor: 'SSL & Header Gateway',
        desc: 'Enforces HSTS, Let’s Encrypt TLS certificates, immutable static asset caching, and SPA HTML fallbacks.',
        badge: 'A+ Security'
      },
      {
        num: '03',
        title: '38ms Multi-LLM Failover Router',
        actor: 'Zero-Downtime Router',
        desc: 'Intelligent routing monitors API health. If Gemini/Claude latency exceeds 800ms, workloads redirect to Groq LPUs or local Ollama.',
        badge: '99.99% Uptime'
      },
      {
        num: '04',
        title: 'Local Quantized SLM Inference',
        actor: 'Private Ollama Models',
        desc: 'Sensitive client data is processed strictly on local weights (Llama 3.3, Qwen 2.5) with zero third-party egress.',
        badge: '100% Sovereign'
      }
    ],
    highlights: [
      'Self-healing systemd daemon auto-restarts within 5 seconds if an exception occurs',
      'Automated 1-command deployer CLI (`deploy-app <repo>`) on VPS',
      'Certified compliance for privacy-heavy enterprise clients and defense contractors'
    ]
  }
];

export const CATEGORIES = ['All', 'Architecture', 'Content Ops', 'Agent Fleet', 'Business Model', 'Sales Funnel', 'Infrastructure'];

const SystemBlueprintModal = ({ isOpen, onClose, initialInfographicId = null }) => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedId, setExpandedId] = useState(initialInfographicId || 'triangular-mesh');

  // Filter infographics based on search and category
  const filteredInfographics = useMemo(() => {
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

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
        {/* Backdrop */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-[#070a13]/85 backdrop-blur-xl transition-opacity"
        />

        {/* Modal Container */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.25, ease: 'easeOut' }}
          className="relative w-full max-w-5xl bg-[#0c1020] border border-slate-800 rounded-3xl shadow-2xl overflow-hidden my-auto max-h-[92vh] flex flex-col z-10"
        >
          <BorderBeam size={300} duration={12} delay={0} colorFrom="#f59e0b" colorTo="#6366f1" />

          {/* Modal Header */}
          <div className="p-6 sm:p-8 border-b border-white/5 bg-gradient-to-r from-slate-900/90 via-slate-950/90 to-slate-900/90 flex flex-col gap-4">
            <div className="flex items-start justify-between gap-4">
              <div className="space-y-1">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-mono font-medium">
                  <Compass className="w-3.5 h-3.5 animate-spin-slow text-amber-400" />
                  <span>Interactive System Blueprint &amp; Navigation Guide</span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-bold font-space text-white tracking-tight">
                  Platform Architecture &amp; Workflow Infographics
                </h2>
                <p className="text-slate-400 text-xs sm:text-sm max-w-2xl">
                  Visual schematics for every core engine in the platform: triangular CRM sync, Git-backed blog engine, agent fleets, and agency delivery guardrails.
                </p>
              </div>

              <button 
                onClick={onClose}
                aria-label="Close modal"
                className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-400 hover:text-white hover:bg-white/10 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Search & Category Filter Bar */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 pt-2">
              {/* Category Pills */}
              <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0 scrollbar-none">
                {CATEGORIES.map(cat => (
                  <button
                    key={cat}
                    onClick={() => setActiveCategory(cat)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-medium whitespace-nowrap transition-all ${
                      activeCategory === cat
                        ? 'bg-gradient-to-r from-amber-500 to-indigo-600 text-slate-950 font-bold shadow-md shadow-amber-500/20'
                        : 'bg-slate-900/80 text-slate-300 hover:text-white hover:bg-slate-800 border border-white/5'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              {/* Search Input */}
              <div className="relative min-w-[220px]">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input 
                  type="text"
                  placeholder="Search workflows & systems..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-slate-950/80 border border-slate-800 rounded-xl pl-9 pr-3 py-1.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500/60"
                />
              </div>
            </div>
          </div>

          {/* Modal Content Scroll Area */}
          <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6">
            {filteredInfographics.length === 0 ? (
              <div className="text-center py-16 text-slate-400 text-sm">
                No infographics match your search query "{searchQuery}".
              </div>
            ) : (
              filteredInfographics.map((info) => {
                const IconComponent = info.icon;
                const isExpanded = expandedId === info.id;

                return (
                  <div 
                    key={info.id}
                    className={`rounded-2xl border transition-all duration-300 bg-slate-950/60 overflow-hidden ${
                      isExpanded 
                        ? 'border-indigo-500/50 shadow-xl shadow-indigo-500/10' 
                        : 'border-slate-800/80 hover:border-slate-700'
                    }`}
                  >
                    {/* Accordion / Card Header */}
                    <div 
                      onClick={() => setExpandedId(isExpanded ? null : info.id)}
                      className="p-5 sm:p-6 cursor-pointer flex flex-col md:flex-row md:items-center justify-between gap-4 select-none hover:bg-white/[0.02] transition-colors"
                    >
                      <div className="flex items-start gap-4">
                        <div className="p-3 rounded-xl bg-slate-900 border border-white/10 text-amber-400 mt-0.5">
                          <IconComponent className="w-6 h-6" />
                        </div>
                        <div className="space-y-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <h3 className="text-lg sm:text-xl font-bold font-space text-white">
                              {info.title}
                            </h3>
                            <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-mono border font-medium ${info.badgeColor}`}>
                              {info.badge}
                            </span>
                          </div>
                          <p className="text-slate-400 text-xs sm:text-sm">
                            {info.subtitle}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-3 self-end md:self-auto">
                        <span className="text-xs font-mono text-slate-400 hidden sm:inline">
                          {isExpanded ? 'Collapse Schematic' : 'View Full Schematic'}
                        </span>
                        <div className={`w-8 h-8 rounded-lg bg-slate-900 border border-white/10 flex items-center justify-center text-slate-400 transition-transform ${isExpanded ? 'rotate-90 text-white' : ''}`}>
                          <ArrowRight className="w-4 h-4" />
                        </div>
                      </div>
                    </div>

                    {/* Expanded Infographic Visual Breakdown */}
                    <AnimatePresence>
                      {isExpanded && (
                        <motion.div 
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.3 }}
                          className="border-t border-white/5 bg-slate-950/90 p-5 sm:p-6 space-y-6"
                        >
                          {/* Summary Banner */}
                          <div className="p-4 rounded-xl bg-slate-900/60 border border-white/5 text-slate-300 text-xs sm:text-sm leading-relaxed">
                            {info.summary}
                          </div>

                          {/* Step-by-Step Flow Nodes */}
                          <div className="space-y-2">
                            <h4 className="text-xs font-mono text-indigo-300 uppercase tracking-wider flex items-center gap-2">
                              <Layers className="w-3.5 h-3.5 text-indigo-400" />
                              <span>Step-by-Step Operational Flow</span>
                            </h4>

                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3 pt-2">
                              {info.steps.map((step, idx) => (
                                <div 
                                  key={idx}
                                  className="relative p-4 rounded-xl bg-slate-900/70 border border-white/5 flex flex-col justify-between gap-3 group hover:border-amber-500/40 transition-colors"
                                >
                                  <div className="flex items-center justify-between">
                                    <span className="text-xs font-mono font-bold text-amber-400">
                                      {step.num}
                                    </span>
                                    <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-slate-800 text-slate-300 border border-white/5">
                                      {step.badge}
                                    </span>
                                  </div>

                                  <div className="space-y-1">
                                    <h5 className="text-xs font-bold text-white font-space group-hover:text-amber-300 transition-colors">
                                      {step.title}
                                    </h5>
                                    <span className="text-[10px] text-indigo-400 font-mono block">
                                      {step.actor}
                                    </span>
                                    <p className="text-[11px] text-slate-400 leading-normal">
                                      {step.desc}
                                    </p>
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>

                          {/* Key Highlights & Architecture Guarantees */}
                          <div className="p-4 rounded-xl bg-gradient-to-r from-slate-900/40 via-slate-900/80 to-slate-900/40 border border-white/5 space-y-2">
                            <h4 className="text-xs font-mono text-amber-300 uppercase tracking-wider flex items-center gap-2">
                              <ShieldCheck className="w-3.5 h-3.5 text-amber-400" />
                              <span>Architecture Specifications &amp; Guarantees</span>
                            </h4>
                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 pt-1">
                              {info.highlights.map((high, i) => (
                                <div key={i} className="flex items-start gap-2 text-[11px] text-slate-300">
                                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 mt-0.5 flex-shrink-0" />
                                  <span>{high}</span>
                                </div>
                              ))}
                            </div>
                          </div>

                          {/* Action Button & Deep-Link Navigator */}
                          <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-white/5">
                            <span className="text-xs text-slate-400 font-mono">
                              Need help with this component? Navigate directly to feature:
                            </span>

                            {info.isExternal ? (
                              <a 
                                href={info.actionHref} 
                                target={info.actionHref.startsWith('http') ? '_blank' : '_self'}
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold bg-gradient-to-r from-amber-500 to-indigo-600 hover:from-amber-400 hover:to-indigo-500 text-slate-950 shadow-lg shadow-amber-500/20 transition-all"
                              >
                                <span>{info.actionLabel}</span>
                                <ExternalLink className="w-3.5 h-3.5" />
                              </a>
                            ) : (
                              <Link 
                                to={info.actionHref}
                                onClick={onClose}
                                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold bg-gradient-to-r from-amber-500 to-indigo-600 hover:from-amber-400 hover:to-indigo-500 text-slate-950 shadow-lg shadow-amber-500/20 transition-all"
                              >
                                <span>{info.actionLabel}</span>
                                <ArrowRight className="w-3.5 h-3.5" />
                              </Link>
                            )}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })
            )}
          </div>

          {/* Modal Footer */}
          <div className="p-4 sm:p-5 border-t border-white/5 bg-slate-950 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-400 font-mono">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>Sovereign Agentic Mesh v2.5 • All Systems Operational</span>
            </div>

            <div className="flex items-center gap-4">
              <Link 
                to="/guide" 
                onClick={onClose}
                className="text-amber-400 hover:text-amber-300 underline underline-offset-4 font-sans font-medium"
              >
                Open Full Dedicated Blueprint Page →
              </Link>
              <button 
                onClick={onClose}
                className="px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-300 font-sans"
              >
                Close
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default SystemBlueprintModal;
