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
  Terminal,
  FileText,
  X,
  Copy,
  Check,
  Server,
  ExternalLink,
  Lock,
  Mail,
  BookOpen,
  Mic,
  PhoneCall,
  Coins
} from 'lucide-react';
import BorderBeam from './BorderBeam';
import { mediaUrl } from '../../config/media';

export const AgentFleet = () => {
  const [activeFilter, setActiveFilter] = useState('all');
  const [isPlaybookModalOpen, setIsPlaybookModalOpen] = useState(false);
  const [activePlaybookTab, setActivePlaybookTab] = useState('overview');
  const [copiedDoc, setCopiedDoc] = useState(null);

  const [viewModes, setViewModes] = useState({
    'autonomous-ai-employee': 'video',
    'social-media-manager': 'video',
    'marketing-campaign': 'video',
    'lead-generator': 'video',
    'branding-agent': 'video',
    'business-consulting-audit': 'video',
    'listmonk-email': 'video',
    'postiz-social': 'video',
    'whisperx-transcription': 'video',
    'pipecat-voice': 'video',
    'docling-document-rag': 'video',
    'comfyui-visual': 'video',
    'browser-use-agent': 'video',
    'claude-finance-agents': 'video',
    'cyber-security-package': 'video',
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
    { id: 'all', label: 'All 15 Core Capabilities' },
    { id: 'cyber-security', label: 'Cyber Security & OSINT' },
    { id: 'ai-employees', label: 'AI Employees' },
    { id: 'email-marketing', label: 'Email Infrastructure' },
    { id: 'social-marketing', label: 'Social & Content' },
    { id: 'voice-speech', label: 'Voice & Speech AI' },
    { id: 'document-rag', label: 'Document & RAG' },
    { id: 'creative-media', label: 'Diffusion & Media' },
    { id: 'browser-automation', label: 'Browser Automation' },
    { id: 'fintech-ops', label: 'Financial Workflows' },
    { id: 'leads', label: 'Lead Generation' },
    { id: 'branding', label: 'Branding & Launch' },
    { id: 'consulting', label: 'AI Business Audit' },
  ];

  const services = [
    {
      id: 'autonomous-ai-employee',
      category: 'ai-employees',
      title: 'Autonomous AI Employee Fleet & Custom Agent Creation',
      subtitle: 'Turnkey Dedicated "AI Employees" on Isolated Cloud VMs for Legacy Executive Teams',
      badge: 'UNLIMITED AI EMPLOYEES • GET A QUOTE',
      badgeColor: 'text-amber-300 bg-amber-500/10 border-amber-500/40',
      icon: Bot,
      borderColor: 'border-amber-500/40 hover:border-amber-500/70',
      accentColor: 'from-amber-500 via-orange-500 to-indigo-500',
      iconColor: 'text-amber-400',
      videoSrc: mediaUrl('/videos/002_Prompt-Abstract-high-tech-visual-of-an-autonomous-_a.mp4'),
      videoTag: 'AUTONOMOUS AI EMPLOYEE SUITE',
      description: 'Deploys dedicated autonomous AI employees directly into executive teams. Powered by Hermes Agent and GPT 5.5 in sandboxed Orgo cloud VMs, integrated with Gmail, Slack, and CRM via Composio MCP, equipped with dedicated Agent Mail addresses, and grounded in a continuous Obsidian markdown second-brain vault.',
      features: [
        'Dedicated AI Employee Setup: Unlimited custom autonomous agents (Executive Assistant, Ops Coordinator, Follow-Up Specialist, and custom workflows) on isolated Orgo cloud VMs',
        'Unlimited Operational Support: Continuous workflow upgrades, prompt tuning, skill creation & 24/7 gateway watchdogs',
        'Enterprise App Mesh via Composio MCP: Zero-credential tool calling across Gmail, Slack, Calendar, Notion, and CRMs',
        'Agent Mail & Identity: Dedicated email addresses for AI agents to send, receive, and route emails autonomously',
        'Obsidian Second-Brain Memory Vault: Persistent business context that deepens and self-evolves every single week'
      ],
      simulation: {
        type: 'ai-employee',
        vmInstance: 'orgo-cloud-vm-exec-01',
        restoreSpeed: '< 60s snapshot recovery',
        agents: [
          { name: 'Executive Assistant Agent', mail: 'ea@company.agentmail.ai', role: 'Email Triage & Calendar Dispatch' },
          { name: 'Operations Coordinator', mail: 'ops@company.agentmail.ai', role: 'Invoice OCR & CRM Lead Sync' },
          { name: 'Client Follow-Up Specialist', mail: 'followup@company.agentmail.ai', role: 'Sub-60s Inbound Qualification' }
        ],
        stack: 'Hermes Agent + GPT 5.5 + Composio MCP + Obsidian Vault',
        watchdog: '100% Gateway Uptime • Auto-Restart Active'
      },
      ctaText: 'Get a Quote (Unlimited Agents)'
    },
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
      videoSrc: mediaUrl('/videos/service-social-media.mp4'),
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
      videoSrc: mediaUrl('/videos/service-marketing-campaign.mp4'),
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
      videoSrc: mediaUrl('/videos/service-lead-generator.mp4'),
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
      videoSrc: mediaUrl('/videos/service-branding-agent.mp4'),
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
      videoSrc: mediaUrl('/videos/service-business-audit.mp4'),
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
    },
    {
      id: 'listmonk-email',
      category: 'email-marketing',
      title: 'Self-Hosted Email Infrastructure & Campaign Automation',
      subtitle: 'Self-Hosted Listmonk + Amazon SES: Zero Per-Subscriber Pricing Tax',
      badge: 'LISTMONK • $350–$500 SETUP • $49–$79/MO',
      badgeColor: 'text-indigo-400 bg-indigo-500/10 border-indigo-500/30',
      pricingBadge: { setup: '$350–$500', retainer: '$49–$79/mo' },
      icon: Mail,
      borderColor: 'border-indigo-500/30 hover:border-indigo-500/60',
      accentColor: 'from-indigo-500 via-blue-500 to-cyan-500',
      iconColor: 'text-indigo-400',
      videoSrc: mediaUrl('/videos/007_Solutions-Architecture-System-Integration_a.mp4'),
      videoTag: 'ZERO-TAX EMAIL INFRASTRUCTURE',
      description: 'Single-binary email marketing on dedicated VPS infrastructure with PostgreSQL. Replaces Mailchimp and Klaviyo per-contact head taxes with fixed $10-15/mo infrastructure and Amazon SES ($0.10 per 1,000 sends). Own 100% of your subscriber data.',
      features: [
        'Turnkey Binary + PostgreSQL Setup on Dedicated Cloud VPS',
        'Amazon SES / Postmark Production Relay Integration (SPF, DKIM, DMARC)',
        'SQL-Level Subscriber Segmentation & Dynamic Go-Template Customization',
        'Automated Welcome, Abandoned Cart & Re-Engagement Triggers via REST API'
      ],
      simulation: {
        type: 'telemetry',
        status: 'Active Relay • 99.98% Deliverability',
        metrics: [
          { label: 'Subscribers Managed', val: '48,200 contacts' },
          { label: 'Monthly SMTP Bill', val: '$4.82 (Amazon SES)' },
          { label: 'Platform Savings', val: '$335.18 / mo vs Mailchimp' }
        ],
        steps: [
          'PostgreSQL segmentation query: active in last 30 days',
          'Dynamic Go-template render with custom product recommendations',
          'SES transactional batch dispatched (1,250 emails/sec)',
          'Webhook callback pushed to CRM & Slack notification channel'
        ]
      },
      ctaText: 'Deploy Listmonk Engine'
    },
    {
      id: 'postiz-social',
      category: 'social-marketing',
      title: 'AI Social Media Scheduling & Content Calendar',
      subtitle: 'Autonomous Multi-Platform Scheduler Across 30+ Networks',
      badge: 'POSTIZ • $400–$600 SETUP • $79–$99/MO',
      badgeColor: 'text-pink-400 bg-pink-500/10 border-pink-500/30',
      pricingBadge: { setup: '$400–$600', retainer: '$79–$99/mo' },
      icon: Share2,
      borderColor: 'border-pink-500/30 hover:border-pink-500/60',
      accentColor: 'from-pink-500 via-rose-500 to-amber-500',
      iconColor: 'text-pink-400',
      videoSrc: mediaUrl('/videos/social-media-manager.mp4'),
      videoTag: '30+ PLATFORM CALENDAR MESH',
      description: 'Self-hosted open-source social media management powerhouse. Manage publishing across X, LinkedIn, Instagram, Facebook, Threads, Bluesky, and TikTok without per-channel subscription fees. Integrates Claude and GPT for brand-voice generation.',
      features: [
        'Single Unified Calendar Dashboard Managing 30+ Social Networks',
        'Direct OAuth App Setup for LinkedIn, Meta, X, TikTok, Bluesky & Threads',
        'AI Copy & Media Batch Generator Built into the Queue Pipeline',
        'MCP Endpoint & REST API for Automated Publishing from Cursor/n8n'
      ],
      simulation: {
        type: 'telemetry',
        status: 'Sync Active • 6 Networks Connected',
        metrics: [
          { label: 'Posts Scheduled', val: '42 posts across 5 channels' },
          { label: 'Monthly Software Bill', val: '$18/mo VPS (Zero SaaS Fees)' },
          { label: 'Buffer / Hootsuite Savings', val: '$180/mo Reclaimed' }
        ],
        steps: [
          'AI Agent synthesizes weekly product updates from GitHub changelog',
          'Platform-specific format variants rendered (X thread + LinkedIn PDF carousels)',
          'BullMQ queue schedules dispatches at optimal engagement hours',
          'Engagement webhooks monitor inbound questions & ping Slack'
        ]
      },
      ctaText: 'Deploy Postiz Suite'
    },
    {
      id: 'whisperx-transcription',
      category: 'voice-speech',
      title: 'High-Accuracy Transcription & Speaker Diarization',
      subtitle: 'Word-Level Timestamps & Multi-Speaker Separation (70x Real-Time)',
      badge: 'WHISPERX • $150–$300 PROJECT • $199–$349/MO',
      badgeColor: 'text-cyan-400 bg-cyan-500/10 border-cyan-500/30',
      pricingBadge: { setup: '$150–$300', retainer: '$199–$349/mo' },
      icon: Mic,
      borderColor: 'border-cyan-500/30 hover:border-cyan-500/60',
      accentColor: 'from-cyan-500 via-sky-500 to-blue-500',
      iconColor: 'text-cyan-400',
      videoSrc: mediaUrl('/videos/xennials-neural-memory-graph.mp4'),
      videoTag: 'WHISPERX DIARIZATION STREAM',
      description: 'Enterprise automatic speech recognition built on OpenAI Whisper with phoneme alignment and pyannote speaker diarization. Runs at 70x real-time speed on NVIDIA GPUs, outputting structured transcripts with exact timestamps and speaker labels.',
      features: [
        'Batched GPU Inference Delivering 70x Faster-Than-Real-Time Transcription',
        'pyannote.audio Neural Speaker Diarization (Doctor/Patient, Host/Guest)',
        'Phoneme-Aligned Word-Level Timestamps for Legal, Medical & Media Subtitles',
        'On-Premise / Private Cloud GPU Deployment for Sensitive Audio'
      ],
      simulation: {
        type: 'telemetry',
        status: 'GPU Node Online • RTX 4090 (24GB)',
        metrics: [
          { label: 'Inference Velocity', val: '72.4x real-time' },
          { label: 'Diarization Accuracy', val: '98.9% speaker split' },
          { label: 'Audio Processed', val: '184 hours this billing cycle' }
        ],
        steps: [
          'Inbound WAV audio ingest: 62-minute deposition recording',
          'VAD filtering & batched Whisper large-v2 forward pass (48s total)',
          'Pyannote diarization applied: Speaker 0 (Attorney) vs Speaker 1 (Witness)',
          'Export formatted Word doc + timestamped SRT subtitle file'
        ]
      },
      ctaText: 'Deploy WhisperX Engine'
    },
    {
      id: 'pipecat-voice',
      category: 'voice-speech',
      title: 'Real-Time Voice AI Agent Framework',
      subtitle: 'Sub-800ms Human-Paced Inbound & Outbound Telephony Mesh',
      badge: 'PIPECAT • $800–$1,500 SETUP • $149–$249/MO',
      badgeColor: 'text-amber-400 bg-amber-500/10 border-amber-500/30',
      pricingBadge: { setup: '$800–$1,500', retainer: '$149–$249/mo' },
      icon: PhoneCall,
      borderColor: 'border-amber-500/30 hover:border-amber-500/60',
      accentColor: 'from-amber-500 via-orange-500 to-rose-500',
      iconColor: 'text-amber-400',
      videoSrc: mediaUrl('/videos/008_Prompt-Isometric-3D-dark-mode-network-diagram-inte_a.mp4'),
      videoTag: '24/7 ULTRA-LOW LATENCY TELEPHONY',
      description: 'Production-grade conversational voice agent architecture. Orchestrates Deepgram STT, Claude/GPT reasoning, and Cartesia/ElevenLabs TTS over WebRTC and Twilio telephony with sub-800ms end-to-end latency to eliminate awkward robot pauses.',
      features: [
        'Sub-800ms End-to-End Latency for Truly Natural Conversational Pacing',
        'Twilio SIP Trunking & Inbound Phone Number Provisioning',
        '24/7 Inbound Answering, FAQ Handling, Lead Qualification & Live Transfer',
        'Autonomous Calendar Booking & Real-Time CRM Webhook Synchronization'
      ],
      simulation: {
        type: 'telemetry',
        status: 'WebRTC / Twilio Trunk Live',
        metrics: [
          { label: 'Round-Trip Latency', val: '540ms end-to-end' },
          { label: 'After-Hours Recovery', val: '38 calls booked / wk' },
          { label: 'Per-Minute Rate', val: '$0.09/min (No SaaS markup)' }
        ],
        steps: [
          'Incoming telephony call received via Twilio SIP trunk',
          'Deepgram Nova-2 audio stream converted to text in 110ms',
          'LLM generates context-aware appointment slot response in 220ms',
          'Cartesia sonic voice audio streamed back with zero delay'
        ]
      },
      ctaText: 'Deploy Voice AI Agent'
    },
    {
      id: 'docling-document-rag',
      category: 'document-rag',
      title: 'Structured Document Parsing & RAG Ingestion Pipeline',
      subtitle: 'Layout-Aware Table & Hierarchy Extraction for Local LLMs',
      badge: 'DOCLING • $300–$500 BATCH • $199–$349/MO',
      badgeColor: 'text-teal-400 bg-teal-500/10 border-teal-500/30',
      pricingBadge: { setup: '$300–$500', retainer: '$199–$349/mo' },
      icon: FileText,
      borderColor: 'border-teal-500/30 hover:border-teal-500/60',
      accentColor: 'from-teal-500 via-emerald-500 to-indigo-500',
      iconColor: 'text-teal-400',
      videoSrc: mediaUrl('/videos/003_DeepTutor-Platform-Feature-Graphic_a.mp4'),
      videoTag: 'TABLEFORMER 93.6% ACCURACY',
      description: 'IBM Research open-source document parser. Converts complex PDFs, DOCX, and scans into pristine structured Markdown and JSON while preserving multi-column reading order, hierarchical headers, and tables with 93.6% TableFormer accuracy.',
      features: [
        'TableFormer Deep Learning Architecture (93.6% Table Accuracy)',
        'Full Preservation of Heading Hierarchy, Code Blocks & Reading Order',
        'OCR Support Across 84+ Languages for Scanned Workpapers & Receipts',
        'Fully Local & Air-Gapped Operation with Zero Third-Party API Egress'
      ],
      simulation: {
        type: 'telemetry',
        status: 'Docling-Serve Ready • FastMCP Port 8000',
        metrics: [
          { label: 'Parsing Throughput', val: '4,200 pages / hour' },
          { label: 'Table Accuracy', val: '94.2% cell reconstruction' },
          { label: 'RAG Chunk Precision', val: '100% hierarchy preserved' }
        ],
        steps: [
          'PDF ingest: 84-page SEC 10-K financial report with dense tables',
          'Layout segmentation identifies reading order & table boundaries',
          'TableFormer extracts consolidated balance sheet directly to clean JSON',
          'Structured Markdown emitted to vector database for RAG retrieval'
        ]
      },
      ctaText: 'Deploy Docling Pipeline'
    },
    {
      id: 'comfyui-visual',
      category: 'creative-media',
      title: 'Programmable Diffusion & Video Generation Workflows',
      subtitle: 'Node-Based Batch Product Photography & LoRA Ad Creatives',
      badge: 'COMFYUI • $400–$700 SETUP • $49–$79/MO',
      badgeColor: 'text-purple-400 bg-purple-500/10 border-purple-500/30',
      pricingBadge: { setup: '$400–$700', retainer: '$49–$79/mo' },
      icon: Palette,
      borderColor: 'border-purple-500/30 hover:border-purple-500/60',
      accentColor: 'from-purple-500 via-fuchsia-500 to-pink-500',
      iconColor: 'text-purple-400',
      videoSrc: mediaUrl('/videos/004_Prompt-3D-isometric-illustration-of-a-futuristic-A_a.mp4'),
      videoTag: 'NODE-BASED DIFFUSION ENGINE',
      description: 'Professional visual asset creation engine. Design modular node-based workflows for automated product photography, background swaps, LoRA brand style consistency, and generative short-form video without photographer overhead.',
      features: [
        'Modular Node-Graph Workflows (Text-to-Image, Inpainting, ControlNet, LoRA)',
        'Automated E-Commerce Product Staging & Background Replacements',
        'Video Generation Integration with Wan, LTX-Video, and Hunyuan',
        'REST API & Headless Execution for Programmatic Batch Rendering'
      ],
      simulation: {
        type: 'telemetry',
        status: 'ComfyUI Headless Cluster • SDXL + FLUX.1',
        metrics: [
          { label: 'Cost Per Product Scene', val: '$0.02 / image (Cloud GPU)' },
          { label: 'Batch Generation Speed', val: '120 assets / hour' },
          { label: 'Brand Style Consistency', val: 'LoRA Tuned (99.4% lock)' }
        ],
        steps: [
          'Raw product cutout fed via automated folder watcher',
          'ControlNet Depth & Normal maps extract 3D silhouette',
          'Custom brand lifestyle environment rendered with FLUX.1 dev',
          'High-resolution upscale & color grade exported for Shopify store'
        ]
      },
      ctaText: 'Deploy ComfyUI Engine'
    },
    {
      id: 'browser-use-agent',
      category: 'browser-automation',
      title: 'Autonomous Browser Agent & Web Workflow Pipeline',
      subtitle: 'Vision-Driven Form Automation & Portal Data Extraction Without APIs',
      badge: 'BROWSER-USE • $500–$800 SETUP • $99–$149/MO',
      badgeColor: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/30',
      pricingBadge: { setup: '$500–$800', retainer: '$99–$149/mo' },
      icon: Globe,
      borderColor: 'border-emerald-500/30 hover:border-emerald-500/60',
      accentColor: 'from-emerald-500 via-teal-500 to-cyan-500',
      iconColor: 'text-emerald-400',
      videoSrc: mediaUrl('/videos/006_Prompt-Modern-3D-infographic-concept-showing-autom_a.mp4'),
      videoTag: 'VISION BROWSER RPA',
      description: 'AI browser automation that operates real Chrome instances like a human. Navigates partner portals, government filing forms, supplier back-offices, and competitor catalogs without relying on fragile CSS selectors or custom APIs.',
      features: [
        'Vision-Guided DOM Navigation: Clicks, Types, and Uploads Files Naturally',
        'Zero-API Workflow Automation for Legacy Supplier & Partner Portals',
        'Cloud Browser Execution ($0.02/hr) with CAPTCHA & Proxy Handling',
        'Structured Output Directly Emitted to CSV, Google Sheets, or CRM'
      ],
      simulation: {
        type: 'telemetry',
        status: 'Headless Chrome Agent Active',
        metrics: [
          { label: 'Tasks Executed', val: '450 runs / month' },
          { label: 'Browser Run Cost', val: '$0.02 / hr execution' },
          { label: 'Human Hours Saved', val: '32 hours / week' }
        ],
        steps: [
          'Agent launches session: navigates to vendor logistics portal',
          'Vision model identifies 2FA prompt and requests token dispatch',
          'Downloads weekly invoice PDFs and executes line-item extraction',
          'Reconciles total against ERP database and flags variance'
        ]
      },
      ctaText: 'Deploy Browser Agent'
    },
    {
      id: 'claude-finance-agents',
      category: 'fintech-ops',
      title: 'Financial Workflow AI Agents & Analysis Engine',
      subtitle: 'Anthropic Official Architecture for Pitchbooks, KYC & 10-K Guidance',
      badge: 'CLAUDE FINANCE • $1,500–$2,500 SETUP • $199–$399/MO',
      badgeColor: 'text-amber-400 bg-amber-500/10 border-amber-500/30',
      pricingBadge: { setup: '$1,500–$2,500', retainer: '$199–$399/mo' },
      icon: Coins,
      borderColor: 'border-amber-500/30 hover:border-amber-500/60',
      accentColor: 'from-amber-500 via-yellow-500 to-indigo-500',
      iconColor: 'text-amber-400',
      videoSrc: mediaUrl('/videos/005_AI-Automation-ROI-Analytics-Concept_a.mp4'),
      videoTag: 'ANTHROPIC FINANCIAL AGENT MESH',
      description: 'Anthropic official financial-services reference architecture. Deploys 10 specialized agent templates across investment banking, equity research, private equity, and wealth management to compress first-draft pitchbooks and audits from days to hours.',
      features: [
        'Anthropic Official Agent Fleet: Pitchbooks, Earnings Review, KYC, GL Recon',
        'Automated Comparable-Company & Valuation Table Modeling',
        'Earnings-Call Transcript Parsing with Dynamic Guidance Delta Highlights',
        'Full Data-Sovereignty: Agents Execute Against Controlled Local Folders'
      ],
      simulation: {
        type: 'telemetry',
        status: 'Financial Agent Engine • Claude 3.5 Sonnet',
        metrics: [
          { label: 'Pitchbook Draft Speed', val: '3 hours vs 2.5 days' },
          { label: 'Guidance Extraction', val: '100% audited citations' },
          { label: 'KYC Document Review', val: 'Sub-90s per packet' }
        ],
        steps: [
          'Inbound ingest: Q3 Earnings 10-Q filing + earnings call audio transcript',
          'Agent reconciles reported EPS against consensus model in Excel',
          'Drafts structured equity research note highlighting guidance revision',
          'Exports final presentation deck with verified footnote citations'
        ]
      },
      ctaText: 'Deploy Claude Finance'
    },
    {
      id: 'cyber-security-package',
      category: 'cyber-security',
      title: 'Cyber Security & Defensive OSINT Armor',
      subtitle: '“Every Offense Needs a Good Defense” — 7 OSINT Suites & Perimeter Recon',
      badge: 'DEFENSIVE CYBER & OSINT • $750–$2,450 SETUP • $199–$499/MO',
      badgeColor: 'text-red-400 bg-red-500/10 border-red-500/30',
      pricingBadge: { setup: '$750–$2,450', retainer: '$199–$499/mo' },
      icon: ShieldCheck,
      borderColor: 'border-red-500/30 hover:border-red-500/60',
      accentColor: 'from-red-500 via-rose-500 to-amber-500',
      iconColor: 'text-red-400',
      videoSrc: mediaUrl('/videos/enterprise-zero-knowledge-encryption.mp4'),
      videoTag: 'AIR-GAPPED SECOPS & OSINT RADAR',
      description: 'Full-spectrum defensive reconnaissance and threat exposure auditing. Harnesses 7 dedicated OSINT engines, automated dark web .onion crawler daemons, network surface mapping, and reverse engineering tools to discover credential leaks and eliminate shadow assets.',
      features: [
        '7 Dedicated OSINT Suites: Blackbird, Holehe, CrossLinked, Social Analyzer, SpiderFoot, Metagoofil & Prying Deep',
        'Perimeter Surface Mapping & Fuzzing via Nmap, Masscan, Amass, DNSRecon, WhatWeb & Ffuf',
        'Deep Packet & Web Bundle Forensics via REA MCP Tools with Zero Cloud Egress',
        'Automated Secret Prevention (GitLeaks / TruffleHog) & Real-Time Threat Alerts'
      ],
      simulation: {
        type: 'telemetry',
        status: 'Defensive Threat Intel Radar • 100% Air-Gapped',
        metrics: [
          { label: 'OSINT Engines Active', val: '7 Dedicated Suites' },
          { label: 'Credential Leaks Found', val: '0 Breaches (Clean)' },
          { label: 'Perimeter Compliance', val: 'SOC2 Hardened' }
        ],
        steps: [
          'Checked 120+ platforms for corporate credential recovery leaks via Holehe',
          'Nmap & Amass perimeter audit completed across 12 subdomains',
          'Prying Deep Tor daemon verified zero leaked database records',
          'REA web bundle analysis verified zero plain-text API secrets'
        ]
      },
      ctaText: 'Deploy Cyber Security Armor'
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
          From full-funnel customer acquisition and dedicated unlimited AI employee fleets to turnkey small business branding and strategic operational audits — explore what our autonomous AI agents execute for your business.
        </p>

        {/* Playbook / SLA Inspection Banner */}
        <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
          <button
            onClick={() => setIsPlaybookModalOpen(true)}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-amber-500/10 hover:bg-amber-500/20 border border-amber-500/30 text-xs font-mono text-amber-300 transition-all cursor-pointer shadow-lg shadow-amber-500/10 hover:scale-102"
          >
            <Sparkles className="w-4 h-4 text-amber-400" />
            <span><strong>Explore AI Employee Playbook:</strong> Read Complete SLA, Roadmap &amp; Architecture (Get a Quote) &rarr;</span>
          </button>
        </div>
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
                      {service.id === 'autonomous-ai-employee' ? (
                        <div className="inline-flex items-center gap-1.5 text-xs font-mono py-1.5 px-3 rounded-lg bg-amber-500/10 border border-amber-500/30 text-amber-300">
                          <span className="text-amber-400 font-bold">Get a Quote</span>
                          <span className="text-slate-400">• Unlimited Agents, Usage &amp; Support • Month-to-Month</span>
                        </div>
                      ) : service.id === 'business-consulting-audit' ? (
                        <div className="inline-flex items-center gap-1.5 text-xs font-mono py-1.5 px-3 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-300">
                          <span className="text-emerald-400 font-bold">$750 Paid Entry Point</span>
                          <span className="text-slate-400">• 100% Credited Toward Implementation</span>
                        </div>
                      ) : service.pricingBadge ? (
                        <div className="inline-flex items-center gap-1.5 text-xs font-mono py-1.5 px-3 rounded-lg bg-indigo-500/10 border border-indigo-500/30 text-indigo-300">
                          <span className="text-amber-400 font-bold">{service.pricingBadge.setup}</span>
                          <span className="text-slate-400">Setup /</span>
                          <span className="text-emerald-400 font-bold">{service.pricingBadge.retainer}</span>
                          <span className="text-slate-400">Monthly</span>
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
                    {service.id === 'autonomous-ai-employee' ? (
                      <button
                        onClick={() => setIsPlaybookModalOpen(true)}
                        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-amber-500 via-orange-500 to-indigo-600 hover:from-amber-400 hover:to-indigo-500 text-white font-space text-xs sm:text-sm font-bold shadow-lg shadow-amber-600/30 transition-all hover:scale-102 cursor-pointer text-center"
                      >
                        <FileText className="w-4 h-4" />
                        <span>Inspect Business Plan &amp; SLA</span>
                      </button>
                    ) : (
                      <Link
                        to={`/agents/${service.id === 'business-consulting-audit' ? 'operational-audit' : service.id}`}
                        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-indigo-600 via-indigo-500 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-space text-xs sm:text-sm font-bold shadow-lg shadow-indigo-600/30 transition-all hover:scale-102 cursor-pointer text-center"
                      >
                        <span>View Gig &amp; Matching Page</span>
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                    )}

                    <button
                      onClick={() => handleDeployAgent(service.id)}
                      className={`w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 border ${
                        service.id === 'autonomous-ai-employee' 
                          ? 'border-amber-500/40 text-amber-300 hover:border-amber-400' 
                          : 'border-white/10 hover:border-emerald-500/40 text-emerald-300'
                      } font-mono text-xs transition-colors cursor-pointer text-center`}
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
                        
                        {/* Autonomous AI Employee Simulation */}
                        {service.simulation.type === 'ai-employee' && (
                          <div className="space-y-3">
                            <div className="p-3 rounded-xl bg-slate-900 border border-amber-500/30 space-y-1.5">
                              <div className="flex justify-between items-center text-[11px]">
                                <span className="text-amber-400 font-bold flex items-center gap-1.5">
                                  <Server className="w-3.5 h-3.5 text-amber-400" />
                                  Orgo Cloud VM: {service.simulation.vmInstance}
                                </span>
                                <span className="text-[10px] text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/30">
                                  {service.simulation.restoreSpeed}
                                </span>
                              </div>
                              <div className="text-[10px] text-slate-400">
                                Sandboxed isolated environment with zero cross-tenant memory egress.
                              </div>
                            </div>

                            <div className="space-y-1.5">
                              {service.simulation.agents.map((ag, i) => (
                                <div key={i} className="p-2.5 rounded-lg bg-slate-900/80 border border-slate-800 flex items-center justify-between text-[11px]">
                                  <div className="flex items-center gap-2">
                                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                                    <div>
                                      <span className="text-white font-semibold block">{ag.name}</span>
                                      <span className="text-[10px] text-slate-400">{ag.role}</span>
                                    </div>
                                  </div>
                                  <span className="text-amber-300 font-mono text-[10px] bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/20">{ag.mail}</span>
                                </div>
                              ))}
                            </div>

                            <div className="p-2.5 rounded-xl bg-indigo-950/40 border border-indigo-500/30 text-[10px] text-indigo-200 space-y-1">
                              <div className="flex items-center justify-between">
                                <span className="text-indigo-300 font-bold">Composio MCP + Obsidian Vault:</span>
                                <span className="text-emerald-400 font-bold">Sync Active</span>
                              </div>
                              <div className="text-slate-400">
                                Connectors: Gmail • Slack • Calendar • Notion • CRM | Watchdog: {service.simulation.watchdog}
                              </div>
                            </div>
                          </div>
                        )}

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

                        {/* Open-Source B2B Engine Telemetry Simulation */}
                        {service.simulation.type === 'telemetry' && (
                          <div className="space-y-3">
                            <div className="p-3 rounded-xl bg-slate-900 border border-indigo-500/30 space-y-2">
                              <div className="flex justify-between items-center text-[11px]">
                                <span className="text-slate-400 font-mono">Live Engine Status:</span>
                                <span className="text-emerald-400 font-bold bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                                  {service.simulation.status}
                                </span>
                              </div>
                              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 pt-1">
                                {service.simulation.metrics?.map((m, mi) => (
                                  <div key={mi} className="p-2 rounded-lg bg-slate-950/80 border border-slate-800">
                                    <div className="text-[10px] text-slate-400 truncate">{m.label}</div>
                                    <div className="text-[11px] font-bold text-amber-300 truncate">{m.val}</div>
                                  </div>
                                ))}
                              </div>
                            </div>

                            <div className="space-y-1.5">
                              <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">
                                Autonomous Execution Pipeline:
                              </span>
                              {service.simulation.steps?.map((step, si) => (
                                <div key={si} className="p-2 rounded-lg bg-slate-900/60 border border-slate-800 text-[10px] text-slate-300 flex items-center gap-2">
                                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 flex-shrink-0" />
                                  <span className="truncate">{step}</span>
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

      {/* ── Solo AI Agent Business Plan & Operational Playbook Modal ── */}
      <AnimatePresence>
        {isPlaybookModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-md overflow-y-auto">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.25 }}
              className="relative w-full max-w-5xl my-auto rounded-3xl bg-[#070a14] border border-amber-500/40 shadow-2xl overflow-hidden text-slate-200 font-sans max-h-[90vh] flex flex-col"
            >
              <BorderBeam color="from-amber-400 via-orange-500 to-indigo-500" duration={10} />

              {/* Modal Top Header Bar */}
              <div className="flex items-center justify-between px-6 py-4 bg-slate-950/90 border-b border-white/10 flex-shrink-0">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400">
                    <BookOpen className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-base sm:text-lg font-bold font-space text-white flex items-center gap-2">
                      Solo AI Agent Business Plan &amp; Operational Playbook
                      <span className="hidden sm:inline-block px-2.5 py-0.5 rounded-full text-[10px] font-mono bg-amber-500/10 text-amber-300 border border-amber-500/30">
                        Get a Quote • Unlimited Agents
                      </span>
                    </h3>
                    <p className="text-xs text-slate-400 font-mono">
                      Techstarz 101 • Terrance Fisher, Sole Proprietor (EIN on file)
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => setIsPlaybookModalOpen(false)}
                  className="p-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-white transition-colors cursor-pointer border border-white/10"
                  aria-label="Close Playbook Modal"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Navigation Tabs */}
              <div className="flex items-center border-b border-white/10 bg-slate-950/60 px-4 sm:px-6 gap-2 overflow-x-auto scrollbar-none flex-shrink-0">
                {[
                  { id: 'overview', label: '1. Value Proposition', icon: Sparkles },
                  { id: 'verticals', label: '2. Target Verticals', icon: Target },
                  { id: 'stack', label: '3. Technical Stack', icon: Layers },
                  { id: 'proposal', label: 'Doc 1: Proposal & SLA', icon: FileText },
                  { id: 'onboarding', label: 'Doc 2: 30-Day Roadmap', icon: Clock },
                  { id: 'security', label: 'Doc 3: Architecture & Security', icon: ShieldCheck },
                  { id: 'checklist', label: '5. Execution Checklist', icon: CheckCircle2 },
                ].map((tab) => {
                  const Icon = tab.icon;
                  const isActive = activePlaybookTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => setActivePlaybookTab(tab.id)}
                      className={`relative py-3 px-3 sm:px-4 text-xs font-mono font-medium whitespace-nowrap transition-colors flex items-center gap-1.5 cursor-pointer ${
                        isActive ? 'text-amber-300 font-semibold' : 'text-slate-400 hover:text-slate-200'
                      }`}
                    >
                      <Icon className="w-3.5 h-3.5" />
                      <span>{tab.label}</span>
                      {isActive && (
                        <motion.div
                          layoutId="playbookTabUnderline"
                          className="absolute bottom-0 left-0 right-0 h-[2px] bg-amber-400 shadow-[0_0_8px_rgba(245,158,11,0.8)]"
                          transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                        />
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Scrollable Tab Content Body */}
              <div className="p-6 overflow-y-auto space-y-6 text-sm leading-relaxed font-sans flex-1">
                
                {/* 1. Value Proposition & Packaging */}
                {activePlaybookTab === 'overview' && (
                  <div className="space-y-5">
                    <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-amber-200 space-y-2">
                      <div className="text-xs font-mono font-bold uppercase tracking-wider text-amber-400">
                        Operational Outcome Guarantee
                      </div>
                      <p className="text-base sm:text-lg font-space font-bold text-white">
                        “The client purchases an AI employee that knows your business and gets better every week — rather than raw tokens or infrastructure credits.”
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <div className="p-4 rounded-xl bg-slate-900/80 border border-white/10 space-y-1">
                        <span className="text-[11px] font-mono text-slate-400 uppercase">Monthly Retainer</span>
                        <div className="text-2xl font-bold font-space text-white">Get a Quote</div>
                        <span className="text-xs text-slate-400">Tailored monthly retainer per client</span>
                      </div>
                      <div className="p-4 rounded-xl bg-slate-900/80 border border-white/10 space-y-1">
                        <span className="text-[11px] font-mono text-slate-400 uppercase">Offer Structure</span>
                        <div className="text-2xl font-bold font-space text-amber-300">Unlimited Agents</div>
                        <span className="text-xs text-slate-400">Agents, usage, support &amp; security</span>
                      </div>
                      <div className="p-4 rounded-xl bg-slate-900/80 border border-white/10 space-y-1">
                        <span className="text-[11px] font-mono text-slate-400 uppercase">Commitment Term</span>
                        <div className="text-2xl font-bold font-space text-emerald-400">Month-to-Month</div>
                        <span className="text-xs text-slate-400">30-day written cancellation notice</span>
                      </div>
                    </div>

                    <div className="p-5 rounded-2xl bg-slate-900/60 border border-white/10 space-y-3 font-mono text-xs">
                      <div className="text-amber-300 font-bold text-sm">What Is Included In Every AI Employee Engagement:</div>
                      <ul className="space-y-2 text-slate-300">
                        <li className="flex items-start gap-2">
                          <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                          <span><strong>Dedicated Sandbox VMs:</strong> Unlimited custom autonomous agents running in isolated Orgo cloud virtual machines.</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                          <span><strong>Zero-Credential App Mesh:</strong> 1,000+ app integrations (Gmail, Slack, Calendar, Notion, CRM) secured via Composio MCP.</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                          <span><strong>Agent Mail Identity:</strong> Unique corporate email addresses assigned directly to autonomous agents.</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                          <span><strong>Obsidian Second Brain:</strong> Continuous markdown vault maintaining up-to-date SOPs, contacts, and operational loops.</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                          <span><strong>Autonomous Watchdogs:</strong> 24/7 background monitors with instant auto-recovery and email error alerts.</span>
                        </li>
                      </ul>
                    </div>
                  </div>
                )}

                {/* 2. Target Market & Vertical Strategy */}
                {activePlaybookTab === 'verticals' && (
                  <div className="space-y-5">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="p-5 rounded-2xl bg-slate-900/80 border border-emerald-500/30 space-y-3">
                        <div className="text-emerald-400 font-bold font-space text-base flex items-center gap-2">
                          <CheckCircle2 className="w-4 h-4" />
                          Target Verticals (High Operational Friction)
                        </div>
                        <ul className="space-y-2 text-xs font-mono text-slate-300">
                          <li>• <strong>Marketing Agencies:</strong> Inbound social drops, content calendars &amp; client analytics.</li>
                          <li>• <strong>Law Firms:</strong> Intake screening, case follow-ups &amp; calendaring.</li>
                          <li>• <strong>Insurance Agencies:</strong> Policy renewals, quote follow-ups &amp; certificates.</li>
                          <li>• <strong>Manufacturers &amp; Wholesalers:</strong> Invoice reconciliation, vendor bills &amp; ERP sync.</li>
                          <li>• <strong>Real Estate Agencies:</strong> 24/7 MLS inquiries, showing bookings &amp; seller drips.</li>
                        </ul>
                      </div>

                      <div className="p-5 rounded-2xl bg-slate-900/80 border border-rose-500/30 space-y-3">
                        <div className="text-rose-400 font-bold font-space text-base flex items-center gap-2">
                          <X className="w-4 h-4" />
                          Excluded Verticals (Red Tape &amp; Heavy Compliance)
                        </div>
                        <ul className="space-y-2 text-xs font-mono text-slate-300">
                          <li>• <strong>Healthcare:</strong> Excluded due to HIPAA, FDA, and PHI regulatory burdens.</li>
                          <li>• <strong>Finance &amp; Banking:</strong> Excluded due to strict SEC, FINRA, and banking oversight.</li>
                        </ul>
                        <div className="p-2.5 rounded-lg bg-rose-500/10 text-[11px] text-rose-300 border border-rose-500/20">
                          Focusing strictly on unregulated commercial verticals ensures rapid 48-hour deployment without legal roadblocks.
                        </div>
                      </div>
                    </div>

                    <div className="p-4 rounded-xl bg-slate-900 border border-white/10 text-xs font-mono space-y-1.5">
                      <div className="text-amber-400 font-bold">Target Buyer Persona:</div>
                      <div className="text-slate-300">
                        C-suite executives (CEOs, COOs, Managing Partners) overwhelmed by 200+ daily emails, lost meeting notes, dropped lead follow-ups, and repetitive manual administrative loops.
                      </div>
                    </div>
                  </div>
                )}

                {/* 3. Technical & Operational Stack */}
                {activePlaybookTab === 'stack' && (
                  <div className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 text-xs font-mono">
                      {[
                        { title: 'Agent Harness', val: 'Hermes Agent', desc: 'Model-agnostic, resilient autonomous execution core with self-evolving memory and dynamic tool calling.' },
                        { title: 'Primary AI Model', val: 'GPT 5.5 (Opus 4.7 Coding)', desc: 'Superior tool-calling efficiency and generous rate limits; Claude Opus 4.7 for deep coding.' },
                        { title: 'Cloud Infrastructure', val: 'Orgo Isolated Linux VMs', desc: 'Fully sandboxed virtual machines per client with sub-60-second snapshot restoration.' },
                        { title: 'App Connectivity', val: 'Composio MCP Architecture', desc: 'Unified connector managing secure OAuth auth across Gmail, Slack, Notion, GitHub, and CRM.' },
                        { title: 'Agent Identity', val: 'Agent Mail', desc: 'Dedicated corporate email addresses for each agent to independently correspond and triage.' },
                        { title: 'Context & Memory', val: 'Obsidian Markdown Vault', desc: 'Structured second-brain repository holding client SOPs, contacts, and operational knowledge.' },
                        { title: 'Fulfillment & Scope', val: 'Granola + Trello Kanban', desc: 'Granola transcribes executive intakes; action items sync to Trello with strict WIP limits.' },
                        { title: 'Async Demos', val: 'Loom Video Updates', desc: '3-minute async screen walkthroughs showing agents executing inside the Orgo virtual desktop.' },
                      ].map((item, i) => (
                        <div key={i} className="p-3.5 rounded-xl bg-slate-900/80 border border-white/10 space-y-1">
                          <span className="text-[10px] text-amber-400 font-bold uppercase tracking-wider">{item.title}</span>
                          <div className="text-sm font-bold text-white font-space">{item.val}</div>
                          <div className="text-[11px] text-slate-400 leading-relaxed">{item.desc}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* 4. Document 1: Proposal & SLA */}
                {activePlaybookTab === 'proposal' && (
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-mono text-amber-400 font-bold uppercase">
                        Legal Document Template • Month-to-Month SLA Agreement
                      </span>
                      <button
                        onClick={() => {
                          const docText = `# Service Agreement: Autonomous AI Employee Deployment\n\nClient Retainer: Custom Quote (Billed Monthly, Auto-Renewing)\nContract Term: Month-to-Month (30-Day Cancellation Notice)\n\nScope of Services:\n1. Dedicated AI Employee Setup (Unlimited custom autonomous agents on isolated Orgo cloud VMs)\n2. Unlimited Operational Support & Workflow Upgrades\n3. App Integration & Tool Calling via Composio MCP\n4. Obsidian Second-Brain Context Management\n5. Proactive Monitoring & Gateway Watchdogs`;
                          navigator.clipboard.writeText(docText);
                          setCopiedDoc('proposal');
                          setTimeout(() => setCopiedDoc(null), 2000);
                        }}
                        className="px-3 py-1.5 rounded-lg bg-slate-900 border border-white/10 hover:border-amber-400 text-xs font-mono text-slate-300 flex items-center gap-1.5 cursor-pointer"
                      >
                        {copiedDoc === 'proposal' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5 text-amber-400" />}
                        <span>{copiedDoc === 'proposal' ? 'Copied' : 'Copy Document'}</span>
                      </button>
                    </div>

                    <div className="p-5 rounded-2xl bg-slate-950 border border-slate-800 font-mono text-xs text-slate-300 space-y-3 leading-relaxed max-h-[360px] overflow-y-auto">
                      <div className="text-white font-bold text-sm border-b border-slate-800 pb-2">
                        # Service Agreement: Autonomous AI Employee Deployment
                      </div>
                      <div className="text-amber-300 font-semibold">• Retainer: Custom Quote (Billed Monthly, Auto-Renewing)</div>
                      <div className="text-slate-400">• Term: Month-to-Month (30-Day Written Cancellation Notice)</div>
                      
                      <div className="pt-2 font-bold text-white">Scope of Services:</div>
                      <ol className="list-decimal pl-5 space-y-1.5 text-slate-300">
                        <li><strong>Dedicated AI Employee Setup:</strong> Provisioning, configuration, and sandboxing of unlimited custom autonomous AI agents (Executive Assistant, Operations Coordinator, Client Follow-Up Specialist, Sales, and custom roles) hosted on isolated Orgo cloud virtual machines.</li>
                        <li><strong>Unlimited Operational Support:</strong> Ongoing workflow enhancements, skill additions, prompt optimizations, and infrastructure maintenance.</li>
                        <li><strong>App Integration &amp; Tool Calling:</strong> Full integration with client email, calendar, project management, and CRM stacks via secure Composio MCP connectors.</li>
                        <li><strong>Context Management:</strong> Continuous maintenance of an Obsidian-based structured markdown knowledge base ensuring absolute alignment with company workflows.</li>
                        <li><strong>Proactive Monitoring &amp; Watchdogs:</strong> Automated gateway recovery watchdogs and direct email alerting protocols to catch and resolve errors before executive impact.</li>
                      </ol>

                      <div className="pt-2 font-bold text-white">Service Level Guarantees (SLA):</div>
                      <ul className="list-disc pl-5 space-y-1 text-slate-300">
                        <li><strong>Initial Deployment:</strong> First fully operational AI agent delivered and stress-tested within 48 hours of onboarding.</li>
                        <li><strong>Request Processing:</strong> Client feature requests managed via Trello Kanban board with a strict limit of active items to eliminate scope creep.</li>
                        <li><strong>Uptime &amp; Monitoring:</strong> 24/7 automated watchdog monitoring with active error reporting via Agent Mail.</li>
                      </ul>
                    </div>
                  </div>
                )}

                {/* 5. Document 2: 30-Day Roadmap */}
                {activePlaybookTab === 'onboarding' && (
                  <div className="space-y-4">
                    <div className="text-xs font-mono text-amber-400 font-bold uppercase">
                      30-Day Client Onboarding &amp; Deployment Schedule
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {[
                        {
                          phase: 'Phase 1: Intake & Context Capture',
                          days: 'Days 1–5',
                          color: 'border-indigo-500/30 text-indigo-300',
                          items: [
                            'Day 1: Execute agreement and process initial retainer payment.',
                            'Day 2: Conduct intake interview recorded via Granola to capture key workflows and high-value bottlenecks.',
                            'Days 3–5: Initialize client workspace in Obsidian with company SOPs and key contacts.'
                          ]
                        },
                        {
                          phase: 'Phase 2: Infrastructure & Provisioning',
                          days: 'Days 6–15',
                          color: 'border-cyan-500/30 text-cyan-300',
                          items: [
                            'Days 6–8: Spin up dedicated cloud virtual machines in Orgo for the client workspace.',
                            'Days 9–12: Install Hermes Agent framework within Orgo VM using automated CLI scripts.',
                            'Days 13–15: Configure Composio MCP connectors for Gmail/Slack/Calendar and assign Agent Mail address.'
                          ]
                        },
                        {
                          phase: 'Phase 3: Testing & Security Hardening',
                          days: 'Days 16–25',
                          color: 'border-amber-500/30 text-amber-300',
                          items: [
                            'Days 16–19: Deploy GPT 5.5 model pipelines; execute dry-runs for email triage and calendar management.',
                            'Days 20–22: Implement automated watchdog scripts for gateway uptime and observability alerts.',
                            'Days 23–25: Record 3-minute Loom walkthrough showing live agent operating inside Orgo virtual desktop.'
                          ]
                        },
                        {
                          phase: 'Phase 4: Handoff & Optimization',
                          days: 'Days 26–30',
                          color: 'border-emerald-500/30 text-emerald-300',
                          items: [
                            'Days 26–28: Establish client Trello Kanban board for ongoing feature requests.',
                            'Days 29–30: Launch live production deployment. Begin weekly iteration cycles driven by Obsidian memory updates.'
                          ]
                        },
                      ].map((p, idx) => (
                        <div key={idx} className={`p-4 rounded-2xl bg-slate-900/80 border ${p.color} space-y-2`}>
                          <div className="flex items-center justify-between text-xs font-mono">
                            <span className="font-bold text-white">{p.phase}</span>
                            <span className="px-2 py-0.5 rounded bg-white/5 border border-white/10 text-[10px]">{p.days}</span>
                          </div>
                          <ul className="space-y-1 text-xs text-slate-300">
                            {p.items.map((it, i) => (
                              <li key={i} className="flex items-start gap-1.5">
                                <span className="text-amber-400 font-bold">•</span>
                                <span>{it}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* 6. Document 3: Architecture & Security */}
                {activePlaybookTab === 'security' && (
                  <div className="space-y-4">
                    <div className="text-xs font-mono text-amber-400 font-bold uppercase">
                      Technical Architecture &amp; Security Specification
                    </div>

                    <div className="space-y-3">
                      <div className="p-4 rounded-xl bg-slate-900/90 border border-white/10 space-y-2 font-mono text-xs">
                        <div className="text-sm font-bold text-white flex items-center gap-2">
                          <Lock className="w-4 h-4 text-emerald-400" />
                          1. Compute &amp; Isolation Architecture
                        </div>
                        <p className="text-slate-300 leading-relaxed">
                          All agents execute inside isolated Linux virtual machines hosted on <strong>Orgo</strong>. In the event of an anomaly or security breach, individual VM instances can be instantly destroyed and restored from clean snapshots in under 60 seconds without affecting host infrastructure. Zero cross-tenant data egress.
                        </p>
                      </div>

                      <div className="p-4 rounded-xl bg-slate-900/90 border border-white/10 space-y-2 font-mono text-xs">
                        <div className="text-sm font-bold text-white flex items-center gap-2">
                          <ShieldCheck className="w-4 h-4 text-cyan-400" />
                          2. Authentication &amp; Credential Management
                        </div>
                        <p className="text-slate-300 leading-relaxed">
                          Zero manual credential storage. All third-party application connections (Gmail, Slack, CRM, GitHub) are brokered entirely through <strong>Composio's centralized MCP architecture</strong>. OAuth tokens and API keys are managed within secure vaults, eliminating plaintext password transmission over email or chat.
                        </p>
                      </div>

                      <div className="p-4 rounded-xl bg-slate-900/90 border border-white/10 space-y-2 font-mono text-xs">
                        <div className="text-sm font-bold text-white flex items-center gap-2">
                          <Activity className="w-4 h-4 text-amber-400" />
                          3. Reliability &amp; Observability Protocol
                        </div>
                        <p className="text-slate-300 leading-relaxed">
                          <strong>Gateway Watchdogs:</strong> Automated background scripts actively monitor messaging gateways. If a gateway drops, the watchdog script executes an autonomous restart sequence instantly. <strong>Autonomous Error Reporting:</strong> Each agent utilizes its dedicated Agent Mail address to transmit automated alert emails to the agency operator immediately upon encountering any failure.
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                {/* 7. Checklist */}
                {activePlaybookTab === 'checklist' && (
                  <div className="space-y-4">
                    <div className="text-xs font-mono text-amber-400 font-bold uppercase">
                      Immediate Execution Checklist
                    </div>

                    <div className="space-y-2.5 font-mono text-xs">
                      {[
                        'Initialize Orgo account and spin up development workspace template.',
                        'Configure local Hermes Agent harness connected to GPT 5.5 and Composio MCP.',
                        'Set up standardized Obsidian markdown vault template for client context ingestion.',
                        'Record a 60-second Loom demonstration of an agent operating a cloud computer to use as initial content collateral.',
                        'Publish initial educational/case-study short-form content piece targeting executive workflow friction in local market verticals (Law, Real Estate, or Agencies).'
                      ].map((item, idx) => (
                        <div key={idx} className="p-3 rounded-xl bg-slate-900/80 border border-slate-800 flex items-center gap-3">
                          <div className="w-5 h-5 rounded-md border border-amber-500/50 bg-amber-500/10 flex items-center justify-center text-amber-400 font-bold text-xs flex-shrink-0">
                            {idx + 1}
                          </div>
                          <span className="text-slate-200">{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

              </div>

              {/* Modal Footer Controls */}
              <div className="p-4 sm:p-6 bg-slate-950 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 flex-shrink-0">
                <div className="text-xs font-mono text-slate-400 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-400" />
                  <span>Document verified against Techstarz 101 Sovereign Standards</span>
                </div>

                <div className="flex items-center gap-3 w-full sm:w-auto">
                  <button
                    onClick={() => {
                      setIsPlaybookModalOpen(false);
                      handleDeployAgent('autonomous-ai-employee');
                    }}
                    className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 via-orange-500 to-indigo-600 hover:from-amber-400 hover:to-indigo-500 text-white font-space text-xs font-bold shadow-lg shadow-amber-600/30 transition-all cursor-pointer text-center"
                  >
                    Get a Quote &amp; Deploy AI Employee Fleet &rarr;
                  </button>
                  <button
                    onClick={() => setIsPlaybookModalOpen(false)}
                    className="px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-white/10 text-slate-300 text-xs font-mono transition-colors cursor-pointer"
                  >
                    Close
                  </button>
                </div>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </section>
  );
};

export default AgentFleet;
