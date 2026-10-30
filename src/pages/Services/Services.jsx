import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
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
  Database,
  Terminal,
  Server,
  BookOpen,
  Boxes,
  LayoutGrid,
  FolderGit2,
  ExternalLink,
  Cpu,
  Mail,
  Volume2,
  VolumeX,
  Film,
  Mic,
  PhoneCall,
  FileText,
  Globe,
  Coins,
  DollarSign,
  Image as ImageIcon
} from 'lucide-react';
import BorderBeam from '../../components/ModernAgentic/BorderBeam';

const Services = () => {
  const navigate = useNavigate();
  const [activeFilter, setActiveFilter] = useState('all');
  const [isMuted, setIsMuted] = useState(true);
  const videoRef = useRef(null);

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !videoRef.current.muted;
      setIsMuted(videoRef.current.muted);
    }
  };

  const [serviceViewModes, setServiceViewModes] = useState({
    'social-media-manager': 'video',
    'marketing-campaign': 'video',
    'lead-generator': 'video',
    'branding-agent': 'video',
    'business-consulting-audit': 'video',
    'autonomous-ai-employee': 'video',
    'listmonk-email': 'video',
    'postiz-social': 'video',
    'whisperx-transcription': 'video',
    'pipecat-voice': 'video',
    'docling-document-rag': 'video',
    'comfyui-visual': 'video',
    'browser-use-agent': 'video',
    'claude-finance-agents': 'video',
    'cyber-security-package': 'video'
  });

  const toggleSimulation = (id) => {
    setServiceViewModes(prev => ({
      ...prev,
      [id]: prev[id] === 'terminal' ? 'video' : 'terminal'
    }));
  };

  const handleDeployAgent = (serviceId) => {
    navigate('/contact', { state: { selectedService: serviceId } });
  };

  const filterTabs = [
    { id: 'all', label: 'All 15 Core Services' },
    { id: 'cyber-security', label: 'Cyber Security & OSINT' },
    { id: 'email-marketing', label: 'Email Infrastructure' },
    { id: 'social-marketing', label: 'Social & Marketing' },
    { id: 'voice-speech', label: 'Voice & Speech AI' },
    { id: 'document-rag', label: 'Doc & RAG Processing' },
    { id: 'creative-media', label: 'Generative Media & Video' },
    { id: 'browser-automation', label: 'Browser RPA & Portals' },
    { id: 'fintech-ops', label: 'Financial Workflows' },
    { id: 'ai-employee', label: 'AI Employees & Fleet' },
    { id: 'leads', label: 'Lead Generation' },
    { id: 'branding', label: 'Branding & Launch' },
    { id: 'consulting', label: 'AI Business Audit' },
  ];

  const quickPlatformLinks = [
    { name: 'Agent Gigs', href: '/agents', icon: Bot, color: 'text-amber-400 hover:text-amber-300', badge: '14 Turnkey Gigs' },
    { name: 'Blog', href: '/blog.html', isExternal: true, icon: BookOpen, color: 'text-pink-400 hover:text-pink-300', badge: 'Articles', border: 'border-pink-500/40 bg-pink-500/10' },
    { name: 'App Playground', href: '/playground.html', isExternal: true, icon: Boxes, color: 'text-cyan-400 hover:text-cyan-300', badge: 'Interactive', border: 'border-cyan-500/40 bg-cyan-500/10' },
    { name: 'Tools', href: '/tools.html', isExternal: true, icon: LayoutGrid, color: 'text-indigo-400 hover:text-indigo-300', badge: '150+ Utilities', border: 'border-indigo-500/40 bg-indigo-500/10' },
    { name: 'Contact', href: '/contact', icon: Mail, color: 'text-emerald-400 hover:text-emerald-300', badge: 'Direct Dispatch' },
  ];

  const services = [
    {
      id: 'social-media-manager',
      category: 'social-marketing',
      icon: Share2,
      badge: 'AUTONOMOUS SOCIAL MESH',
      badgeColor: 'border-pink-500/40 text-pink-300 bg-pink-500/10',
      title: 'Autonomous Social Media Manager',
      subtitle: 'Continuous Multi-Platform Scheduling, Trend Monitoring & Contextual Comment Auto-Reply',
      description: 'End-to-end hands-free social ecosystem. Analyzes market trends, generates branded carousels and copy, schedules across LinkedIn, X, and Instagram, and runs real-time sentiment analysis to draft contextually accurate, brand-aligned replies within seconds.',
      features: [
        'Multi-platform scheduled auto-posting with verified tone-of-voice alignment',
        '24/7 intelligent comment response & sentiment-driven conversation routing',
        'Viral hook generation & competitor trend monitoring with zero human intervention',
        'Automated community engagement & executive ghostwriting pipelines'
      ],
      simulationTitle: 'LIVE SOCIAL SENTINEL FEED',
      simulationFeed: [
        { time: '14:22:01', user: '@dev_marcus', text: 'Does this deploy locally or depend on OpenAI endpoints?', status: 'Inbound Ingest' },
        { time: '14:22:02', user: 'SocialSentinelBot', text: 'Runs 100% on local hardware via Ollama & Hermes. Zero data egress, absolute privacy.', status: 'Auto-Replied', success: true },
        { time: '14:23:45', user: '@growth_lead', text: 'Can it auto-post scheduled LinkedIn carousels?', status: 'Inbound Ingest' },
        { time: '14:23:46', user: 'SocialSentinelBot', text: 'Yes, full multi-slide carousel rendering and native API dispatch scheduled weekly.', status: 'Auto-Replied', success: true }
      ],
      specs: [
        { label: 'Response Latency', value: '< 2.4 Seconds' },
        { label: 'Channels', value: 'X, LinkedIn, IG, Threads' },
        { label: 'Safety Layer', value: 'Llama-Guard-3 Filtering' }
      ],
      videoSrc: '/videos/service-social-media.mp4',
      ctaText: 'Deploy Social Media Swarm'
    },
    {
      id: 'marketing-campaign',
      category: 'social-marketing',
      icon: TrendingUp,
      badge: 'AUTONOMOUS GROWTH ENGINE',
      badgeColor: 'border-amber-500/40 text-amber-300 bg-amber-500/10',
      title: 'Autonomous Marketing Campaign Agent',
      subtitle: 'Multi-Channel Strategy, High-ROAS Copy Generation & Real-Time Ad Optimization',
      description: 'An AI marketing officer that continuously drafts, tests, and refines comprehensive marketing campaigns. Dynamically creates A/B headline variants, video ad scripts, landing page copy decks, and email nurture funnels tailored to specific buyer personas.',
      features: [
        'Multi-angle ad creative generation (Pain-Point, Social Proof, Urgency)',
        'Autonomous email nurture sequences with behavioral trigger branching',
        'Dynamic conversion rate optimization & real-time landing page copy audits',
        'Zero-dependency creative asset rendering and social banner generation'
      ],
      simulationTitle: 'ACTIVE CAMPAIGN GENERATOR MATRIX',
      simulationFeed: [
        { time: '14:24:10', user: 'StrategyAgent', text: 'Synthesized ICP: B2B Founders seeking 70% operational cost reduction.', status: 'Audience Model' },
        { time: '14:24:12', user: 'CopywriterAgent', text: 'Generated 5 ad headlines & 3 email nurture branches (Open-source focus).', status: 'Assets Ready', success: true },
        { time: '14:24:15', user: 'FunnelOptimizer', text: 'Calculated projected ROAS improvement: +38.4% across 3 variants.', status: 'Approved', success: true }
      ],
      specs: [
        { label: 'Campaign Matrix', value: '12 Variants / Hour' },
        { label: 'Integrations', value: 'Meta, Google, HubSpot' },
        { label: 'Model Core', value: 'DeepSeek R1 + Qdrant' }
      ],
      videoSrc: '/videos/service-marketing-campaign.mp4',
      ctaText: 'Launch Autonomous Marketing'
    },
    {
      id: 'lead-generator',
      category: 'leads',
      icon: Users,
      badge: 'PROACTIVE ACQUISITION PIPELINE',
      badgeColor: 'border-indigo-500/40 text-indigo-300 bg-indigo-500/10',
      title: 'Autonomous Inbound & Outbound Lead Generator',
      subtitle: 'Algorithmic Prospect Discovery, Real-Time Enrichment & Automated CRM Sync',
      description: 'Supercharge your pipeline with an autonomous agent swarm that continuously identifies high-intent accounts, validates contact records, enriches decision-maker telemetry, and dispatches hyper-personalized outreach sequences directly into your CRM.',
      features: [
        'Automated ICP identification & B2B directory scraping with email validation',
        'Deep LinkedIn, GitHub & company tech stack intelligence enrichment',
        'Automated bi-directional sync to Odoo 18 CRM, HubSpot, and PostgreSQL',
        'Contextual 1-to-1 cold outreach drafting based on target company recent hires'
      ],
      simulationTitle: 'LEAD SCRAPER & QUALIFICATION TELEMETRY',
      simulationFeed: [
        { time: '14:25:01', user: 'LeadHunter', text: 'Identified: VP of Engineering at Mid-Cap Logistics ($45M ARR).', status: 'Discovered' },
        { time: '14:25:03', user: 'EnrichmentNode', text: 'Extracted tech stack: Legacy SAP ERP, high manual invoice overhead.', status: 'Enriched', success: true },
        { time: '14:25:04', user: 'OdooSyncDaemon', text: 'Created crm.lead ID #8491 assigned to tfisher@techstarz101.com.', status: 'CRM Synced', success: true }
      ],
      specs: [
        { label: 'Sourcing Volume', value: '250+ Leads / Day' },
        { label: 'Validation Rate', value: '98.7% Verified SMTP' },
        { label: 'CRM Destination', value: 'Odoo 18, Salesforce, DB' }
      ],
      videoSrc: '/videos/service-lead-generator.mp4',
      ctaText: 'Activate Lead Generator Swarm'
    },
    {
      id: 'branding-agent',
      category: 'branding',
      icon: Palette,
      badge: 'END-TO-END CONCEPT TO PRODUCTION',
      badgeColor: 'border-cyan-500/40 text-cyan-300 bg-cyan-500/10',
      title: 'Turnkey Small Business Branding Agent',
      subtitle: 'From Raw Concept to Brand Identity, Digital Assets, and Live Web Application',
      description: 'Takes a rough business idea and executes every single stage of brand realization: naming, design tokens, color palette generation, logo vectorization, copy decks, and full-stack web application deployment directly to containerized production servers.',
      features: [
        'Generative identity design: Logos, color palettes, and typography tokens',
        'Turnkey high-converting website assembly with responsive glassmorphism',
        'Automated production Dockerization & Nginx reverse proxy deployment',
        'Complete brand style guide & social media asset kit generation'
      ],
      simulationTitle: 'BRAND COMPILER PIPELINE',
      simulationFeed: [
        { time: '14:26:00', user: 'BrandArchitect', text: 'Processed prompt: "Eco-friendly commercial sanitization agency".', status: 'Decomposed' },
        { time: '14:26:03', user: 'DesignSystemBot', text: 'Synthesized color palette: #0b1329 Obsidian, #10b981 Emerald, Inter typography.', status: 'Tokens Compiled', success: true },
        { time: '14:26:07', user: 'DeploySwarm', text: 'Generated Next.js landing page & deployed with automated SSL certificates.', status: 'Live Deployed', success: true }
      ],
      specs: [
        { label: 'Concept to Deploy', value: '< 48 Hours' },
        { label: 'Asset Outputs', value: 'Vectors, Fonts, Web App' },
        { label: 'Hosting Core', value: 'Air-Gapped / Docker' }
      ],
      videoSrc: '/videos/service-branding-agent.mp4',
      ctaText: 'Commission Branding Swarm'
    },
    {
      id: 'business-consulting-audit',
      category: 'consulting',
      icon: Briefcase,
      badge: 'EXECUTIVE OPERATIONAL ADVISORY',
      badgeColor: 'border-emerald-500/40 text-emerald-300 bg-emerald-500/10',
      title: 'AI Business Consulting & Operational Audit',
      subtitle: 'Comprehensive Friction Diagnostic, Waste Reduction Scorecard & Turnkey Implementation Roadmap',
      description: 'A hands-on executive business audit led by Terrance Fisher and autonomous diagnostic agents. We analyze your entire operational workflow, quantify wasted hours and SaaS licensing fees, and deliver an actionable implementation roadmap with guaranteed ROI.',
      features: [
        'Full 360° operational audit across sales, marketing, and internal operations',
        'Quantified Friction Scorecard with specific hours & capital waste breakdown',
        'Prioritized Implementation Roadmap: Quick-Wins (Day 1-14) to Full Autonomy',
        'Direct consultation with Terrance Fisher & local hardware configuration blueprint'
      ],
      simulationTitle: 'DIAGNOSTIC AUDIT LOG',
      simulationFeed: [
        { time: '14:27:12', user: 'AuditScanner', text: 'Ingested team metrics: 42 staff spending 14 hrs/week on manual data entry.', status: 'Analyzed' },
        { time: '14:27:14', user: 'ROIEngine', text: 'Calculated annual recurring SaaS waste: $148,000 / year.', status: 'Friction Scored', success: true },
        { time: '14:27:16', user: 'TerranceFisher', text: 'Formulated 3-phase open-source swarm migration blueprint.', status: 'Roadmap Generated', success: true }
      ],
      specs: [
        { label: 'Payback Horizon', value: '< 90 Days' },
        { label: 'Audit Deliverable', value: 'Full Executive Blueprint' },
        { label: 'Advisory Lead', value: 'Terrance Fisher' }
      ],
      videoSrc: '/videos/service-business-audit.mp4',
      ctaText: 'Book Business Audit'
    },
    {
      id: 'autonomous-ai-employee',
      category: 'ai-employee',
      icon: Cpu,
      badge: 'SOLO AI AGENT BUSINESS PLAYBOOK (GET A QUOTE)',
      badgeColor: 'border-emerald-500/40 text-emerald-300 bg-emerald-500/10',
      title: 'Autonomous AI Employee & Custom Agent Fleet',
      subtitle: 'Productized B2B Subscription: Unlimited Dedicated AI Employees Hosted in Isolated Orgo Cloud VMs',
      description: 'Deploy unlimited autonomous AI employees that know your business and get better every week. Unlimited agents, monitoring, security, and ongoing workflow upgrades. Powered by Hermes Agent, GPT 5.5, Composio MCP integrations across Gmail/Slack/Notion, dedicated Agent Mail addresses, and structured Obsidian markdown vaults.',
      features: [
        'Dedicated sandboxed Orgo cloud Linux VMs for unlimited custom autonomous agents with sub-60s snapshot disaster recovery',
        'Zero manual credential exposure via Composio centralized MCP OAuth brokering',
        'Autonomous gateway watchdogs & direct Agent Mail alert protocols',
        'Continuous business alignment managed via Obsidian markdown vaults & Trello Kanban'
      ],
      simulationTitle: 'LIVE ORGO VM AGENT FLEET TELEMETRY',
      simulationFeed: [
        { time: '08:00:02', user: 'OrgoDaemon', text: 'Isolated Linux VM healthy. Hermes Agent initialized with GPT 5.5.', status: 'Booted', success: true },
        { time: '08:00:15', user: 'ComposioMCP', text: 'Triaged 38 unread emails via Gmail MCP. Extracted 4 high-priority client items.', status: 'Inbox Triaged', success: true },
        { time: '08:01:04', user: 'GranolaSync', text: 'Extracted 6 action items from yesterday’s partner review; updated Trello Kanban.', status: 'Board Synced', success: true },
        { time: '08:01:30', user: 'ObsidianBrain', text: 'Appended Q4 contract revisions to client SOP markdown vault.', status: 'Context Saved', success: true },
        { time: '08:02:10', user: 'AgentMail', text: 'Sent project update from agent@clientfirm.com with calendar holds.', status: 'Email Dispatched', success: true }
      ],
      specs: [
        { label: 'Pricing Model', value: 'Get a Quote' },
        { label: 'Agents Included', value: 'Unlimited' },
        { label: 'Deployment SLA', value: '< 48 Hours Live' }
      ],
      videoSrc: '/videos/002_Prompt-Abstract-high-tech-visual-of-an-autonomous-_a.mp4',
      ctaText: 'Get a Quote & Deploy AI Fleet'
    },
    {
      id: 'listmonk-email',
      category: 'email-marketing',
      icon: Mail,
      badge: 'SELF-HOSTED EMAIL ENGINE',
      badgeColor: 'border-blue-500/40 text-blue-300 bg-blue-500/10',
      title: 'Listmonk Self-Hosted Email Marketing System',
      subtitle: 'Zero Per-Subscriber Head Tax • 50k+ Sends for ~$12/Mo • 100% Data Ownership',
      description: 'A single-binary high-performance email marketing and transactional delivery system. Escape Mailchimp’s contact taxes and manage 25,000 to 100,000 subscribers at roughly $10–15/month fixed infrastructure. Features drag-and-drop HTML templating, Go-template dynamic personalization, deep SQL segmentation, and real-time open/click telemetry.',
      features: [
        'Single-instance Listmonk VPS deployment with high-concurrency PostgreSQL store',
        'Amazon SES / Postmark SMTP relay routing with automated IP warm-up protocols',
        '3 Turnkey automation funnels: Welcome sequence, Abandoned cart, and Repeat purchase reminders',
        'Complete domain authentication hardening: SPF, DKIM, and DMARC 10/10 deliverability score'
      ],
      simulationTitle: 'LISTMONK SES DISPATCH & ENGAGEMENT TELEMETRY',
      simulationFeed: [
        { time: '10:00:01', user: 'CampaignEngine', text: 'Initiated broadcast: "Q4 Partner Brief" across 48,200 active segmented subscribers.', status: 'Dispatched' },
        { time: '10:00:04', user: 'SESRelayDaemon', text: 'Throughput stabilized at 1,400 msgs/sec via Amazon SES relay. Zero dropouts.', status: 'Relay Active', success: true },
        { time: '10:00:15', user: 'DeliverabilityShield', text: 'SPF, DKIM, DMARC 100% verified. Spam rate: 0.01%. Reputation score: 99.8.', status: 'Authenticated', success: true },
        { time: '10:01:20', user: 'WebhookRouter', text: 'Logged 28.4% open rate & 4.2% CTR; synchronized conversion leads into Odoo 18.', status: 'CRM Synced', success: true }
      ],
      specs: [
        { label: 'Throughput', value: '1,400+ Sends / Sec' },
        { label: 'Monthly Infra', value: '~$10–15 / Month' },
        { label: 'Pricing Model', value: '$395 Setup + $49/mo' }
      ],
      videoSrc: '/videos/007_Solutions-Architecture-System-Integration_a.mp4',
      ctaText: 'Deploy Listmonk Engine'
    },
    {
      id: 'postiz-social',
      category: 'social-marketing',
      icon: Share2,
      badge: 'OMNICHANNEL SOCIAL ENGINE',
      badgeColor: 'border-pink-500/40 text-pink-300 bg-pink-500/10',
      title: 'Postiz AI Social Scheduler & Content Hub',
      subtitle: 'Manage Publishing to 30+ Social Networks with AI Drafting & Zero Per-Channel Pricing',
      description: 'The self-hosted Buffer and Hootsuite alternative. Connects X, LinkedIn, Instagram, Facebook, Threads, TikTok, Bluesky, and 30+ networks to a single unified content calendar. Features AI drafting in your brand voice, multi-platform media asset processing, and team approval workflows.',
      features: [
        'Single dashboard managing scheduled posts across 30+ networks without seat licenses',
        'Brand-voice calibrated AI drafting utilizing Claude 3.7 and GPT-4o models',
        'Multi-platform asset adaptation with automated video and image formatting',
        'Real-time publishing telemetry with failure recovery and OAuth session alerts'
      ],
      simulationTitle: 'POSTIZ MULTI-CHANNEL QUEUE TELEMETRY',
      simulationFeed: [
        { time: '09:00:00', user: 'AIPromptDaemon', text: 'Claude 3.7 synthesized 5 platform variants from core release changelog.', status: 'Generated' },
        { time: '09:00:12', user: 'QueueWorker', text: 'Scheduled synchronized drop across LinkedIn, X, Threads, and Bluesky for peak engagement.', status: 'Queued', success: true },
        { time: '09:00:14', user: 'TokenValidator', text: 'Verified OAuth 2.0 handshake across all 8 connected networks. Zero rate limits.', status: 'Healthy', success: true },
        { time: '09:05:00', user: 'DispatchLogger', text: '4 posts live. Engagement streaming to Redis BullMQ worker queue.', status: 'Published', success: true }
      ],
      specs: [
        { label: 'Connected Networks', value: '30+ Supported' },
        { label: 'Infrastructure', value: 'Docker + Redis BullMQ' },
        { label: 'Pricing Model', value: '$500 Setup + $79/mo' }
      ],
      videoSrc: '/videos/social-media-manager.mp4',
      ctaText: 'Deploy Postiz Calendar'
    },
    {
      id: 'whisperx-transcription',
      category: 'voice-speech',
      icon: Mic,
      badge: '70X REAL-TIME SPEECH AI',
      badgeColor: 'border-purple-500/40 text-purple-300 bg-purple-500/10',
      title: 'WhisperX High-Accuracy Transcription & Speaker Diarization',
      subtitle: 'Word-Level Timestamps • Multi-Speaker Pyannote Clustering • 100% Air-Gapped Privacy',
      description: 'Converts multi-speaker legal depositions, clinical consultations, podcasts, and corporate meetings into structured, speaker-labeled text. Achieves 70x–110x real-time speed on NVIDIA GPUs with word-level phoneme alignment and pyannote speaker identification.',
      features: [
        'Batched Whisper large-v2 inference transcribing 1 hour of audio in ~50 seconds',
        'Neural speaker diarization accurately clustering Doctor vs. Patient, Attorney vs. Deponent',
        'Word-level timestamps aligned to exact milliseconds for citation cross-referencing',
        '100% on-premise local execution ensuring absolute attorney-client and HIPAA data confidentiality'
      ],
      simulationTitle: 'WHISPERX PHONEME ALIGNMENT & DIARIZATION INGEST',
      simulationFeed: [
        { time: '11:15:02', user: 'AudioIngestNode', text: 'Received 64-minute court deposition WAV (24-bit, 48kHz). Initiated batching.', status: 'Ingested' },
        { time: '11:15:35', user: 'WhisperXCore', text: 'Completed large-v2 ASR in 33 seconds on RTX 4090 (116x real-time speed).', status: 'Transcribed', success: true },
        { time: '11:15:48', user: 'PyannoteCluster', text: 'Diarization converged: 3 speaker voiceprints classified [Deponent, Attorney, Judge].', status: 'Diarized', success: true },
        { time: '11:15:52', user: 'ExportPipeline', text: 'Emitted timestamped .docx, .srt, and structured JSON with 0 bytes cloud egress.', status: 'Exported', success: true }
      ],
      specs: [
        { label: 'Inference Speed', value: '70x–110x Real-Time' },
        { label: 'Hardware Profile', value: 'NVIDIA RTX (Local/Cloud)' },
        { label: 'Pricing Model', value: '$250 / Project or Retainer' }
      ],
      videoSrc: '/videos/xennials-neural-memory-graph.mp4',
      ctaText: 'Activate WhisperX Engine'
    },
    {
      id: 'pipecat-voice',
      category: 'voice-speech',
      icon: PhoneCall,
      badge: 'SUB-800MS VOICE AGENT',
      badgeColor: 'border-emerald-500/40 text-emerald-300 bg-emerald-500/10',
      title: 'Pipecat Real-Time Voice AI Phone & Browser Agent',
      subtitle: '24/7 AI Receptionist • Twilio Phone Stream • Instant Calendar Booking & Warm Transfer',
      description: 'An ultra-low latency conversational voice pipeline assembling Deepgram STT, Claude/OpenAI reasoning, and Cartesia/ElevenLabs TTS. Delivers 500–800ms natural human pacing over standard telephone lines or WebRTC. Answers on ring 1, handles FAQs, qualifies leads, and books appointments.',
      features: [
        'Sub-800ms glass-to-glass response latency eliminating awkward robotic delays',
        'Direct Twilio SIP & AudioStream telephony routing on your existing business number',
        'Real-time appointment slot lookup and two-way calendar sync (Cal.com / Google Calendar)',
        'Context-aware lead qualification with instant warm human transfer on demand'
      ],
      simulationTitle: 'PIPECAT REAL-TIME TELEPHONY ORCHESTRATION',
      simulationFeed: [
        { time: '18:42:01', user: 'TwilioBridge', text: 'Inbound call connected: +1 (512) ***-8921. WebRTC audio stream established.', status: 'Call Inbound' },
        { time: '18:42:02', user: 'PipecatVoiceCore', text: 'Deepgram Nova-2 + Cartesia synthesized custom greeting in 480ms round-trip.', status: 'Streaming Audio', success: true },
        { time: '18:42:15', user: 'IntentRecognizer', text: 'Recognized caller intent: "Book emergency consultation for tomorrow morning".', status: 'Intent Classified', success: true },
        { time: '18:42:24', user: 'CalendarDaemon', text: 'Booked 09:30 AM slot; dispatched SMS verification and CRM lead alert.', status: 'Booked & Synced', success: true }
      ],
      specs: [
        { label: 'Round-Trip Latency', value: '500–800ms Average' },
        { label: 'Telephony Carrier', value: 'Twilio Media Streams' },
        { label: 'Pricing Model', value: '$950 Web / $2,500 Phone' }
      ],
      videoSrc: '/videos/008_Prompt-Isometric-3D-dark-mode-network-diagram-inte_a.mp4',
      ctaText: 'Deploy Pipecat Voice Agent'
    },
    {
      id: 'docling-document-rag',
      category: 'document-rag',
      icon: FileText,
      badge: 'LAYOUT-AWARE RAG PARSER',
      badgeColor: 'border-amber-500/40 text-amber-300 bg-amber-500/10',
      title: 'Docling Structured Document Parsing & RAG Engine',
      subtitle: 'IBM Research TableFormer • 93.6% Table Accuracy • Air-Gapped Local OCR & Extraction',
      description: 'Converts complex PDFs, DOCX, XLSX, and scanned documents into structured, layout-aware Markdown and JSON. Reconstructs multi-column reading order, preserves nested tables, and binds footnotes to parent items—preventing RAG hallucinations and failed enterprise audits.',
      features: [
        'TableFormer neural table extraction with 93.6% precision on complex financial tables',
        'Multi-column layout reconstruction preserving precise hierarchy and heading levels',
        'OCR support for 84+ languages with local VLM execution for total data privacy',
        'Smart semantic chunking optimized for Qdrant, Pinecone, and enterprise vector databases'
      ],
      simulationTitle: 'DOCLING TABLEFORMER EXTRACTION PIPELINE',
      simulationFeed: [
        { time: '14:02:10', user: 'DocumentIngest', text: 'Received 84-page 10-K filing with complex financial tables and footnotes.', status: 'File Ingest' },
        { time: '14:02:18', user: 'TableFormerModel', text: 'Detected 16 balance sheet tables; cell boundaries and column spans mapped.', status: 'Tables Mapped', success: true },
        { time: '14:02:24', user: 'MarkdownCompiler', text: 'Reconstructed headings h1-h4; footnotes bound to parent line items.', status: 'Markdown Ready', success: true },
        { time: '14:02:26', user: 'VectorStoreSync', text: 'Synthesized 210 semantically complete chunks; indexed into Qdrant vector database.', status: 'Vector Indexed', success: true }
      ],
      specs: [
        { label: 'Table Accuracy', value: '93.6% Verified' },
        { label: 'Language Scope', value: '84+ OCR Languages' },
        { label: 'Pricing Model', value: '$400 / Batch or $1,400 Setup' }
      ],
      videoSrc: '/videos/003_DeepTutor-Platform-Feature-Graphic_a.mp4',
      ctaText: 'Deploy Docling Pipeline'
    },
    {
      id: 'comfyui-visual',
      category: 'creative-media',
      icon: Palette,
      badge: 'NODE DIFFUSION PIPELINE',
      badgeColor: 'border-cyan-500/40 text-cyan-300 bg-cyan-500/10',
      title: 'ComfyUI Generative Visual & Video Content Pipeline',
      subtitle: 'Automated Product Photography • Brand-Locked LoRA • Open Video (Wan & Hunyuan)',
      description: 'A modular, node-based generative AI workflow engine. Replaces costly commercial photography with automated, brand-consistent product scene generation, model swaps, and ad video hooks using FLUX.1, SDXL, and open diffusion video architectures.',
      features: [
        'Custom node workflows generating photorealistic product lifestyle scenes on demand',
        'ControlNet and IP-Adapter geometry preservation locking product packaging and logos',
        'Custom LoRA training capturing your brand’s lighting, color palettes, and aesthetics',
        'Open diffusion video pipelines (Wan2.1 / Hunyuan Video) generating short ad hooks'
      ],
      simulationTitle: 'COMFYUI GRAPH EXECUTION & FLUX DIFFUSION MESH',
      simulationFeed: [
        { time: '16:20:00', user: 'CatalogLoader', text: 'Loaded product asset: Insulated Coffee Tumbler with transparent alpha mask.', status: 'Asset Ingest' },
        { time: '16:20:04', user: 'ControlNetNode', text: 'Extracted Canny edge and depth maps; locked product geometry and logo text.', status: 'Geometry Locked', success: true },
        { time: '16:20:18', user: 'FLUXDiffusion', text: 'Synthesized 4 lifestyle variants: Nordic kitchen, modern office, mountain trail, cafe.', status: 'Batch Generated', success: true },
        { time: '16:20:25', user: 'UpscaleNode', text: 'Ultimate SD Upscale to 4K resolution; contrast calibrated to brand palette tokens.', status: 'Polished 4K', success: true }
      ],
      specs: [
        { label: 'Asset Cost', value: '~$0.02 / Image' },
        { label: 'Generation Speed', value: '7.2s on RTX 4090' },
        { label: 'Pricing Model', value: '$550 Setup + $49/mo' }
      ],
      videoSrc: '/videos/004_Prompt-3D-isometric-illustration-of-a-futuristic-A_a.mp4',
      ctaText: 'Commission ComfyUI Studio'
    },
    {
      id: 'browser-use-agent',
      category: 'browser-automation',
      icon: Globe,
      badge: 'ZERO-API WEB OPERATOR',
      badgeColor: 'border-indigo-500/40 text-indigo-300 bg-indigo-500/10',
      title: 'Browser-Use AI Web Agent & Portal Automation',
      subtitle: 'Human-Like Chrome Navigation • Form Filling & Invoicing • Zero Fragile CSS Selectors',
      description: 'An AI agent that operates Chrome like a human: logs into partner portals, fills complex multi-page forms, solves CAPTCHAs via residential proxies, and downloads invoices. Operates reliably on websites that lack public APIs with zero fragile scraper code.',
      features: [
        'LLM-driven browser operator navigating complex enterprise portals without public APIs',
        'Visual DOM reasoning adapting automatically when target web layouts change',
        'Residential proxy integration & anti-detection stealth bypass for dependable execution',
        'Bi-directional sync writing extracted records directly into Google Sheets, CRM, or ERP'
      ],
      simulationTitle: 'BROWSER-USE HEADLESS CDP OPERATOR TELEMETRY',
      simulationFeed: [
        { time: '13:00:01', user: 'Orchestrator', text: 'Task triggered: "Download Q3 vendor invoices from SupplierHub partner portal".', status: 'Dispatched' },
        { time: '13:00:05', user: 'BrowserAgent', text: 'Authenticated via 2FA session token; residential proxy routed through US East.', status: 'Authenticated', success: true },
        { time: '13:00:22', user: 'DOMNavigator', text: 'Identified 18 invoice PDF links across 3 paginated tables; extracted line amounts.', status: 'DOM Parsed', success: true },
        { time: '13:00:41', user: 'DataSyncNode', text: 'Downloaded 18 PDFs to encrypted vault; synchronized summary ledger to Odoo 18.', status: 'Ledger Synced', success: true }
      ],
      specs: [
        { label: 'Execution Cost', value: '$0.02 / Browser-Hour' },
        { label: 'Operator Protocol', value: 'Headless Chrome CDP' },
        { label: 'Pricing Model', value: '$650 Setup + $99/mo' }
      ],
      videoSrc: '/videos/006_Prompt-Modern-3D-infographic-concept-showing-autom_a.mp4',
      ctaText: 'Deploy Browser Agent'
    },
    {
      id: 'claude-finance-agents',
      category: 'fintech-ops',
      icon: Coins,
      badge: 'ANTHROPIC OFFICIAL ARCHITECTURE',
      badgeColor: 'border-emerald-500/40 text-emerald-300 bg-emerald-500/10',
      title: 'Claude Finance: Financial Services AI Agent Suite',
      subtitle: 'Anthropic Official 10-Agent Reference Architecture • IB Pitchbooks, Earnings & KYC',
      description: 'Anthropic’s official open-source suite of 10 financial agent templates tailored to your firm’s proprietary models and compliance standards. Automates first-draft pitchbooks, extracts 10-K guidance changes, performs KYC document assembly, and executes general ledger reconciliation.',
      features: [
        '10 Official Anthropic agent templates tailored for IB, PE, Equity Research & Wealth Management',
        'Automated guidance change extraction from 10-K/10-Q filings with Excel model formula updates',
        'First-draft pitchbook assembly populating comparable companies and transaction summaries',
        'Strict air-gapped local directory connectors via Model Context Protocol (MCP) data boundary'
      ],
      simulationTitle: 'CLAUDE FINANCE VALUATION & MODELING ENGINE',
      simulationFeed: [
        { time: '07:30:11', user: 'FilingIngestDaemon', text: 'Parsed Q3 10-Q filing & press release for Target Logistics Corp.', status: 'Filing Ingested' },
        { time: '07:30:42', user: 'GuidanceAnalyzer', text: 'Identified revised FY26 EBITDA guidance: +$14.2M (+4.6% vs consensus).', status: 'Diff Calculated', success: true },
        { time: '07:31:15', user: 'ExcelModelUpdater', text: 'Updated valuation workbook cell F42; recalculated 5-year DCF target price.', status: 'DCF Recalculated', success: true },
        { time: '07:32:00', user: 'ResearchCompiler', text: 'Synthesized 2-page research note first draft formatted to firm publication standards.', status: 'Note Drafted', success: true }
      ],
      specs: [
        { label: 'Draft Acceleration', value: 'Days to < 2 Hours' },
        { label: 'Compliance Level', value: 'Air-Gapped Vault / MCP' },
        { label: 'Pricing Model', value: '$1,950 Setup + $199/mo' }
      ],
      videoSrc: '/videos/005_AI-Automation-ROI-Analytics-Concept_a.mp4',
      ctaText: 'Configure Claude Finance'
    },
    {
      id: 'cyber-security-package',
      category: 'cyber-security',
      icon: ShieldCheck,
      badge: 'DEFENSIVE CYBER & OSINT SUITE',
      badgeColor: 'border-red-500/40 text-red-300 bg-red-500/10',
      title: 'Cyber Security Package',
      subtitle: '“Every Offense Needs a Good Defense.”',
      description: 'Full-spectrum defensive reconnaissance and threat exposure auditing. Harnesses 7 dedicated OSINT engines, automated dark web .onion crawler daemons, network surface mapping, and reverse engineering tools to discover credential leaks, eliminate shadow assets, and harden your enterprise perimeter before malicious actors can exploit them.',
      features: [
        '7 Dedicated OSINT Suites: Blackbird (600+ platforms), Holehe (120+ recovery flows), CrossLinked (LinkedIn employee enumeration), Social Analyzer (1,000+ networks), SpiderFoot (200+ modules), Metagoofil (document metadata), and Prying Deep (Tor .onion crawler)',
        'Perimeter Surface Mapping & Fuzzing: Continuous port discovery, subdomain enumeration & tech stack auditing via Nmap, Masscan, Amass, theHarvester, DNSRecon, WhatWeb, and Ffuf',
        'Real-Time Intelligence & Deep Forensics: Social intelligence via last30days, network packet & bundle analysis via REA MCP tools, and 1,000+ API integrations via Composio',
        'Air-Gapped Privacy & Leak Prevention: Secret detection (GitLeaks / TruffleHog), pre-commit audit hooks, and forensic logging with zero external data leak'
      ],
      simulationTitle: 'LIVE DEFENSIVE THREAT INTEL RADAR',
      simulationFeed: [
        { time: '14:22:01', user: 'Sentinel-OSINT', text: 'Checked 120+ platforms for corporate credential recovery leaks via Holehe.', status: 'Clean • 0 Breaches', success: true },
        { time: '14:22:04', user: 'Sentinel-Surface', text: 'Nmap & Amass perimeter audit completed across 12 subdomains. All non-essential ports closed.', status: 'Hardened', success: true },
        { time: '14:22:09', user: 'DarkWeb-Crawler', text: 'Prying Deep Tor daemon verified zero leaked database records or employee hashes.', status: 'Zero Exposure', success: true },
        { time: '14:22:15', user: 'REA-Forensics', text: 'Web bundle and packet analysis verified zero plain-text API secrets or hardcoded tokens.', status: 'SOC2 Compliant', success: true }
      ],
      specs: [
        { label: 'OSINT Engines', value: '7 Dedicated Suites' },
        { label: 'Recon Scope', value: 'Perimeter, Dark Web & Social' },
        { label: 'Privacy Standard', value: '100% Air-Gapped' }
      ],
      videoSrc: '/videos/enterprise-zero-knowledge-encryption.mp4',
      ctaText: 'Deploy Cyber Security Armor'
    }
  ];

  const clientProjects = [
    {
      title: 'Apex Financial & Logistics',
      capability: 'Social Media & B2B Lead Generator',
      result: '+340% Qualified Inbound Pipeline',
      description: 'Deployed an autonomous lead extraction swarm and multi-channel social sentinel. Captured 420+ qualified enterprise accounts in 60 days with zero manual entry.',
      metrics: '340% Pipeline Growth • $92,000 Saved in SaaS Subscriptions',
      badge: 'Case Study #1 • Enterprise Lead Gen',
      videoSrc: '/videos/project-apex-logistics.mp4'
    },
    {
      title: 'TechStarz101 Sovereign Mesh',
      capability: 'Internal Dogfooding Lead Gen & Autonomous Mesh',
      result: '100% Inbound Capture on Production Site',
      description: 'Our flagship dogfooding deployment. Runs autonomous 24/7 lead capture, Discord community gatekeeping, and sovereign Ollama execution directly on techstarz101.com.',
      metrics: 'Zero Cloud Egress • Sub-Second Auto-Response • Live Production',
      badge: 'Case Study #2 • Official Dogfooding',
      videoSrc: '/videos/project-techstarz101-mesh.mp4'
    },
    {
      title: 'Veritas Financial Partners',
      capability: 'Air-Gapped Document & Financial Swarm',
      result: 'Sub-Second OCR & Zero Cloud Egress',
      description: 'Implemented on-premise Ollama & Hermes daemons processing 85,000 confidential financial disclosures with strict SOC2 Type II compliance.',
      metrics: '0.8s Average Ingest • 100% Private Local Execution',
      badge: 'Private Equity & Banking',
      videoSrc: '/videos/project-veritas-financial.mp4'
    },
    {
      title: 'Solstice Health Sciences',
      capability: 'Brand-to-Deploy & Marketing Matrix',
      result: 'Concept to Turnkey Web App in 3 Days',
      description: 'Created complete brand identity, visual style guide, medical-grade copy deck, and live patient booking platform running on private servers.',
      metrics: '72hr Turnaround • 4.2x ROAS on Initial Ad Matrix',
      badge: 'Biotech & HealthTech',
      videoSrc: '/videos/project-solstice-health.mp4'
    },
    {
      title: 'Sovereign Cyber Security & Threat Shield',
      capability: 'Offensive Intelligence & Defensive OSINT Armor',
      result: 'Zero Attack Surface Exposure & 100% Air-Gapped Defense',
      description: '“Every Offense Needs a Good Defense.” Deployed full-spectrum OSINT scanning, automated Tor dark web monitoring, network surface mapping, and binary/packet forensics across 12 enterprise domains.',
      metrics: '7 OSINT Suites • 120+ Platform Audit • Sub-Second Secret Leak Detection',
      badge: 'Enterprise Cyber Security & Recon',
      videoSrc: '/videos/enterprise-soc2-iso27001.mp4'
    }
  ];

  const filteredServices = activeFilter === 'all' 
    ? services 
    : services.filter(s => s.category === activeFilter);

  return (
    <div className="min-h-screen bg-[#070a13] text-slate-100 overflow-x-hidden selection:bg-indigo-500 selection:text-white pb-24">
      
      {/* Ambient Radial Background Glows */}
      <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[900px] h-[500px] bg-gradient-to-tr from-indigo-600/20 via-purple-600/10 to-amber-500/10 rounded-full blur-[160px] pointer-events-none -z-10" />

      {/* ── Page Hero ── */}
      <section className="relative pt-12 sm:pt-16 pb-8 text-center px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col items-center"
        >
          <div className="max-w-4xl mx-auto flex flex-col items-center">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900/90 border border-amber-500/40 text-amber-300 text-xs font-semibold shadow-lg backdrop-blur-md mb-5 font-mono">
              <span className="w-2 h-2 rounded-full bg-amber-400 animate-ping" />
              <span>6 CORE ENTERPRISE CAPABILITIES</span>
              <span className="text-gray-500">&bull;</span>
              <span className="text-gray-300">TURNKEY AUTONOMY</span>
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-bold font-space text-white tracking-tight mb-6 leading-tight">
              Autonomous AI Agents Engineered to <br className="hidden sm:inline" />
              <span className="gradient-text-gold">Scale Your Business.</span>
            </h1>

            <p className="text-slate-300 text-sm sm:text-base lg:text-lg leading-relaxed mb-8">
              Deploy specialized, autonomous multi-agent systems designed to eliminate repetitive operational overhead. From automated social media management and high-ROAS marketing to hyper-targeted lead generation, turnkey small business branding, and executive operational audits.
            </p>

            {/* ── Platform Navigation Bar ── */}
            <div className="w-full max-w-3xl p-2 rounded-2xl bg-slate-950/80 border border-slate-800 shadow-2xl backdrop-blur-xl mb-8 flex flex-wrap items-center justify-center gap-2 sm:gap-3">
              {quickPlatformLinks.map((item, idx) => {
                const Icon = item.icon;
                if (item.isExternal) {
                  return (
                    <a
                      key={idx}
                      href={item.href}
                      className={`px-3 py-1.5 rounded-xl text-xs font-medium flex items-center gap-1.5 transition-all hover:scale-105 border ${
                        item.border || 'border-slate-800/80 bg-slate-900/60'
                      } ${item.color}`}
                    >
                      <Icon className="w-3.5 h-3.5" />
                      <span>{item.name}</span>
                      {item.badge && (
                        <span className="text-[9px] font-mono opacity-80 bg-black/40 px-1.5 py-0.2 rounded">
                          {item.badge}
                        </span>
                      )}
                    </a>
                  );
                }
                return (
                  <a
                    key={idx}
                    href={item.href}
                    className={`px-3 py-1.5 rounded-xl text-xs font-medium flex items-center gap-1.5 transition-all hover:scale-105 border border-slate-800/80 bg-slate-900/60 ${item.color}`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    <span>{item.name}</span>
                    {item.badge && (
                      <span className="text-[9px] font-mono opacity-80 bg-black/40 px-1.5 py-0.2 rounded">
                        {item.badge}
                      </span>
                    )}
                  </a>
                );
              })}
            </div>
          </div>

          {/* ── Stretched Hero Video Showcase (Full Width Across Hero Section) ── */}
          <div className="w-full mt-4 mb-10 relative">
            <div className="relative w-full rounded-2xl sm:rounded-3xl overflow-hidden border border-indigo-500/30 shadow-[0_0_60px_rgba(99,102,241,0.25)] bg-slate-950 group">
              <BorderBeam size={450} duration={14} colorFrom="#6366f1" colorTo="#22d3ee" />
              <video
                ref={videoRef}
                src="/videos/projects-hero.mp4"
                autoPlay
                loop
                muted={isMuted}
                playsInline
                preload="metadata"
                className="w-full h-auto aspect-video max-h-[620px] object-cover sm:object-contain bg-black"
              />
              
              {/* Subtle top & bottom ambient gradient vignettes */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#070a13] via-transparent to-[#070a13]/30 pointer-events-none opacity-60 group-hover:opacity-30 transition-opacity" />

              {/* Status Badges Overlay */}
              <div className="absolute top-4 left-4 sm:top-6 sm:left-6 flex flex-wrap items-center gap-2 pointer-events-none">
                <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-950/85 backdrop-blur-md border border-cyan-500/40 text-cyan-300 text-[11px] font-mono shadow-xl">
                  <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
                  <span>TECHSTARZ101 SOVEREIGN MESH PLATFORM</span>
                </span>
                <span className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-950/85 backdrop-blur-md border border-amber-500/40 text-amber-300 text-[11px] font-mono shadow-xl">
                  <Sparkles className="w-3 h-3 text-amber-400" />
                  <span>DOGFOODING ARCHITECTURE • LIVE DEMO</span>
                </span>
              </div>

              {/* Interactive Audio Controls */}
              <div className="absolute bottom-4 right-4 sm:bottom-6 sm:right-6 flex items-center gap-2 z-10">
                <button
                  type="button"
                  onClick={toggleMute}
                  className="px-3.5 py-1.5 rounded-xl bg-slate-950/85 hover:bg-slate-900 border border-white/20 hover:border-indigo-400/60 text-slate-200 text-xs font-mono flex items-center gap-1.5 transition-all shadow-lg backdrop-blur-md cursor-pointer"
                  title={isMuted ? "Unmute Audio" : "Mute Audio"}
                >
                  {isMuted ? (
                    <>
                      <VolumeX className="w-3.5 h-3.5 text-slate-400" />
                      <span className="hidden sm:inline">Unmute Audio</span>
                    </>
                  ) : (
                    <>
                      <Volume2 className="w-3.5 h-3.5 text-emerald-400 animate-pulse" />
                      <span className="hidden sm:inline text-emerald-300">Audio Playing</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Interactive Filter Pills */}
          <div className="flex flex-wrap items-center justify-center gap-2 max-w-2xl mx-auto">
            {filterTabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveFilter(tab.id)}
                className={`px-4 py-2 rounded-xl text-xs font-mono font-medium transition-all cursor-pointer ${
                  activeFilter === tab.id
                    ? 'bg-indigo-600 text-white border border-indigo-400/40 shadow-lg shadow-indigo-600/30 font-bold'
                    : 'bg-slate-900/80 text-slate-300 hover:text-white hover:bg-slate-800 border border-white/10'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </motion.div>
      </section>

      {/* ── Services Cards Grid ── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="space-y-12">
          {filteredServices.map((service, index) => {
            const Icon = service.icon;

            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
                className="glass-panel rounded-3xl p-6 sm:p-10 border border-slate-800/90 shadow-2xl relative overflow-hidden group hover:border-indigo-500/40 transition-colors"
              >
                <BorderBeam size={350} duration={10} colorFrom="#6366f1" colorTo="#eab308" />

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
                  
                  {/* Left Column: Details & Checklist */}
                  <div className="lg:col-span-7 space-y-6 flex flex-col justify-between">
                    <div className="space-y-6">
                      <div>
                        <span className={`text-[11px] font-mono px-3 py-1 rounded-full border ${service.badgeColor} uppercase tracking-wider inline-block mb-3`}>
                          {service.badge}
                        </span>
                        <h2 className="text-2xl sm:text-3xl font-bold font-space text-white tracking-tight">
                          {service.title}
                        </h2>
                        <p className="text-xs sm:text-sm font-mono text-amber-300/90 mt-1">
                          {service.subtitle}
                        </p>
                      </div>

                      <p className="text-sm sm:text-base text-slate-300 leading-relaxed font-sans">
                        {service.description}
                      </p>

                      {/* Features Checklist */}
                      <div className="space-y-2.5 pt-2">
                        <span className="text-xs font-mono text-slate-400 uppercase tracking-widest block mb-1">
                          Operational Features:
                        </span>
                        {service.features.map((feat, fIdx) => (
                          <div key={fIdx} className="flex items-start gap-3 text-xs sm:text-sm text-slate-200">
                            <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                            <span>{feat}</span>
                          </div>
                        ))}
                      </div>

                      {/* Technical Specs Tags */}
                      <div className="grid grid-cols-3 gap-3 pt-4 border-t border-slate-800">
                        {service.specs.map((spec, sIdx) => (
                          <div key={sIdx} className="p-3 rounded-xl bg-slate-900/60 border border-white/5">
                            <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider block">
                              {spec.label}
                            </span>
                            <span className="text-xs font-semibold text-white font-space mt-0.5 block truncate">
                              {spec.value}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Action Controls */}
                    <div className="flex flex-wrap items-center gap-4 pt-4 border-t border-white/5">
                      <button
                        onClick={() => handleDeployAgent(service.id)}
                        className="py-3 px-6 rounded-xl bg-gradient-to-r from-amber-500 to-indigo-600 text-white font-space font-semibold text-xs sm:text-sm shadow-lg shadow-indigo-600/30 hover:opacity-95 transition-all flex items-center gap-2 cursor-pointer"
                      >
                        <span>{service.ctaText}</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>

                      <button
                        onClick={() => toggleSimulation(service.id)}
                        className="py-3 px-5 rounded-xl bg-slate-900/80 hover:bg-slate-800 text-slate-300 border border-slate-700/80 text-xs font-mono flex items-center gap-2 transition-colors cursor-pointer"
                      >
                        <Activity className="w-3.5 h-3.5 text-indigo-400" />
                        <span>{(serviceViewModes[service.id] || 'video') === 'video' ? 'Inspect Live Telemetry' : 'Show Cinematic Video'}</span>
                      </button>

                      <Link
                        to={`/agents/${service.id}`}
                        className="py-3 px-4 rounded-xl bg-slate-900/90 hover:bg-slate-800 text-amber-300 hover:text-amber-200 border border-amber-500/30 hover:border-amber-400/60 text-xs font-mono flex items-center gap-1.5 transition-colors cursor-pointer"
                      >
                        <ExternalLink className="w-3.5 h-3.5 text-amber-400" />
                        <span>Pricing & Gig Blueprint</span>
                      </Link>
                    </div>
                  </div>

                  {/* Right Column: Cinematic MP4 Video & Live Simulated Terminal Feed */}
                  <div className="lg:col-span-5 flex flex-col h-full self-stretch">
                    <div className="rounded-2xl border border-slate-800 bg-slate-950/90 shadow-2xl p-5 font-mono relative overflow-hidden h-full min-h-[380px] sm:min-h-[460px] lg:min-h-0 flex flex-col">
                      
                      {/* Terminal / Video Header */}
                      <div className="flex items-center justify-between border-b border-white/10 pb-3 mb-4 flex-shrink-0">
                        <div className="flex items-center gap-1.5 bg-slate-900/90 p-1 rounded-xl border border-white/10">
                          <button
                            type="button"
                            onClick={() => setServiceViewModes(prev => ({ ...prev, [service.id]: 'video' }))}
                            className={`px-2.5 py-1 rounded-lg text-[10px] font-mono font-semibold flex items-center gap-1.5 transition-all cursor-pointer ${
                              (serviceViewModes[service.id] || 'video') === 'video'
                                ? 'bg-gradient-to-r from-amber-500 to-indigo-600 text-white shadow-md'
                                : 'text-slate-400 hover:text-white'
                            }`}
                          >
                            <Film className="w-3 h-3" />
                            <span>Cinematic Feed</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => setServiceViewModes(prev => ({ ...prev, [service.id]: 'terminal' }))}
                            className={`px-2.5 py-1 rounded-lg text-[10px] font-mono font-semibold flex items-center gap-1.5 transition-all cursor-pointer ${
                              serviceViewModes[service.id] === 'terminal'
                                ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-md'
                                : 'text-slate-400 hover:text-white'
                            }`}
                          >
                            <Terminal className="w-3 h-3" />
                            <span>Live Telemetry</span>
                          </button>
                        </div>

                        <span className="text-[10px] text-emerald-400 flex items-center gap-1">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                          LIVE
                        </span>
                      </div>

                      {/* Content Switcher: Cinematic Video vs Live Telemetry */}
                      {(serviceViewModes[service.id] || 'video') === 'video' ? (
                        <div className="relative flex-1 w-full h-full min-h-[320px] sm:min-h-[400px] lg:min-h-0 rounded-xl overflow-hidden border border-white/10 bg-black group/vid shadow-inner flex flex-col">
                          <BorderBeam size={240} duration={10} colorFrom="#f59e0b" colorTo="#6366f1" />
                          <video
                            src={service.videoSrc}
                            autoPlay
                            loop
                            muted
                            playsInline
                            preload="metadata"
                            className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover/vid:scale-102"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-transparent to-transparent pointer-events-none" />
                          <div className="absolute bottom-2.5 left-2.5 right-2.5 flex items-center justify-between text-[10px] font-mono text-slate-300 pointer-events-none">
                            <span className="px-2 py-0.5 rounded bg-black/75 backdrop-blur-md border border-white/10 text-cyan-300 shadow">
                              42ms Latency • Air-Gapped
                            </span>
                            <span className="px-2 py-0.5 rounded bg-black/75 backdrop-blur-md border border-white/10 text-amber-300 shadow">
                              1080p Cinematic Feed
                            </span>
                          </div>
                        </div>
                      ) : (
                        /* Telemetry Stream & Terminal Footer */
                        <div className="flex-1 flex flex-col justify-between">
                          <div className="space-y-3 text-xs">
                            <div className="text-[11px] text-slate-400 font-semibold uppercase tracking-wider mb-2">
                              {service.simulationTitle}
                            </div>
                            {service.simulationFeed.map((item, itemIdx) => (
                              <div key={itemIdx} className="p-2.5 rounded-lg bg-slate-900/70 border border-white/5 space-y-1">
                                <div className="flex items-center justify-between text-[10px] text-slate-400">
                                  <span className="text-indigo-400">[{item.time}]</span>
                                  <span className="font-semibold text-gray-300">{item.user}</span>
                                  <span className={`px-1.5 py-0.2 rounded text-[9px] ${item.success ? 'bg-emerald-950/80 text-emerald-400 border border-emerald-500/30' : 'bg-slate-800 text-slate-400'}`}>
                                    {item.status}
                                  </span>
                                </div>
                                <p className="text-slate-200 text-xs font-mono leading-relaxed pl-1">
                                  {item.text}
                                </p>
                              </div>
                            ))}
                          </div>

                          {/* Terminal Footer */}
                          <div className="pt-4 border-t border-white/5 flex items-center justify-between text-[10px] text-slate-400 mt-4">
                            <span className="flex items-center gap-1.5 text-indigo-300">
                              <Terminal className="w-3.5 h-3.5" /> Hermes Daemon v2.5.0
                            </span>
                            <span>Zero Cloud Egress Guaranteed</span>
                          </div>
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

      {/* ── Interactive Ecosystem Suites Section (Playground, Tools, Blog, Contact) ── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-24">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/50 border border-cyan-500/30 text-cyan-300 text-xs font-mono uppercase tracking-wider mb-3">
            <Boxes className="w-3.5 h-3.5" />
            Live Application Ecosystem
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold font-space text-white tracking-tight mb-4">
            Interactive Testbeds &amp; <span className="gradient-text-gold">Engineering Tools</span>
          </h2>
          <p className="text-slate-300 text-sm sm:text-base">
            Explore our suite of live browser utilities, model routers, and comprehensive architecture deep dives.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Card 1: App Playground */}
          <div className="glass-panel rounded-3xl p-8 border border-cyan-500/30 relative overflow-hidden flex flex-col justify-between group hover:border-cyan-400/60 transition-all">
            <BorderBeam size={250} duration={8} colorFrom="#22d3ee" colorTo="#6366f1" />
            <div>
              <div className="w-12 h-12 rounded-2xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Boxes className="w-6 h-6" />
              </div>
              <span className="text-[10px] font-mono px-2.5 py-1 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 uppercase tracking-wider block w-max mb-3">
                Live Interactive Sandbox
              </span>
              <h3 className="text-2xl font-bold font-space text-white mb-3">
                App Playground
              </h3>
              <p className="text-slate-300 text-xs sm:text-sm leading-relaxed mb-6 font-sans">
                Direct browser access to test Odoo 18 ERP integration, Webiny CMS components, AgentQL extractors, and live agent sandbox environments.
              </p>
            </div>
            <a
              href="/playground.html"
              className="w-full py-3 px-4 rounded-xl bg-cyan-500/20 hover:bg-cyan-500/30 border border-cyan-500/40 text-cyan-200 font-semibold text-xs sm:text-sm flex items-center justify-center gap-2 transition-all"
            >
              <span>Launch App Playground</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* Card 2: Tools Directory */}
          <div className="glass-panel rounded-3xl p-8 border border-indigo-500/30 relative overflow-hidden flex flex-col justify-between group hover:border-indigo-400/60 transition-all">
            <BorderBeam size={250} duration={8} colorFrom="#6366f1" colorTo="#a855f7" />
            <div>
              <div className="w-12 h-12 rounded-2xl bg-indigo-500/10 border border-indigo-500/30 text-indigo-400 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <LayoutGrid className="w-6 h-6" />
              </div>
              <span className="text-[10px] font-mono px-2.5 py-1 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/40 uppercase tracking-wider block w-max mb-3">
                150+ Online Utilities
              </span>
              <h3 className="text-2xl font-bold font-space text-white mb-3">
                Tools Suite &amp; Router
              </h3>
              <p className="text-slate-300 text-xs sm:text-sm leading-relaxed mb-6 font-sans">
                Full-featured utilities including document OCR parsers, token calculation diagnostics, regex analyzers, and multi-model routing benchmarks.
              </p>
            </div>
            <a
              href="/tools.html"
              className="w-full py-3 px-4 rounded-xl bg-indigo-500/20 hover:bg-indigo-500/30 border border-indigo-500/40 text-indigo-200 font-semibold text-xs sm:text-sm flex items-center justify-center gap-2 transition-all"
            >
              <span>Open Tools Directory</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* Card 3: Engineering Blog */}
          <div className="glass-panel rounded-3xl p-8 border border-pink-500/30 relative overflow-hidden flex flex-col justify-between group hover:border-pink-400/60 transition-all">
            <BorderBeam size={250} duration={8} colorFrom="#f472b6" colorTo="#eab308" />
            <div>
              <div className="w-12 h-12 rounded-2xl bg-pink-500/10 border border-pink-500/30 text-pink-400 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <BookOpen className="w-6 h-6" />
              </div>
              <span className="text-[10px] font-mono px-2.5 py-1 rounded-full bg-pink-500/20 text-pink-300 border border-pink-500/40 uppercase tracking-wider block w-max mb-3">
                Engineering Intelligence
              </span>
              <h3 className="text-2xl font-bold font-space text-white mb-3">
                Engineering Blog
              </h3>
              <p className="text-slate-300 text-xs sm:text-sm leading-relaxed mb-6 font-sans">
                Read our in-depth research on sovereign AI swarms, local bare-metal Linux optimization, zero cloud egress guarantees, and ROI case studies.
              </p>
            </div>
            <a
              href="/blog.html"
              className="w-full py-3 px-4 rounded-xl bg-pink-500/20 hover:bg-pink-500/30 border border-pink-500/40 text-pink-200 font-semibold text-xs sm:text-sm flex items-center justify-center gap-2 transition-all"
            >
              <span>Read Architecture Articles</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

        </div>
      </section>

      {/* ── Section: Client Projects & Enterprise Deployments Showcase (#projects) ── */}
      <section id="projects" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-24">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-mono uppercase tracking-wider mb-3">
            <FolderGit2 className="w-3.5 h-3.5" />
            Enterprise Track Record
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold font-space text-white tracking-tight mb-4">
            Recent Client <span className="gradient-text-gold">Deployments &amp; Projects</span>
          </h2>
          <p className="text-slate-300 text-sm sm:text-base">
            Turnkey implementations delivered for forward-thinking enterprises seeking sovereign automation.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {clientProjects.map((proj, pIdx) => (
            <motion.div
              key={pIdx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: pIdx * 0.1 }}
              className="glass-panel rounded-3xl p-6 sm:p-8 border border-slate-800 shadow-2xl flex flex-col justify-between hover:border-amber-500/40 transition-all group"
            >
              <div>
                {/* Cinematic MP4 Showcase Player */}
                <div className="relative w-full aspect-video rounded-2xl overflow-hidden mb-6 border border-slate-700/60 bg-slate-950 group/video shadow-xl">
                  <BorderBeam size={260} duration={12} colorFrom="#f59e0b" colorTo="#6366f1" />
                  <video
                    src={proj.videoSrc}
                    autoPlay
                    loop
                    muted
                    playsInline
                    preload="metadata"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover/video:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/20 to-transparent pointer-events-none" />
                  
                  {/* Top Status Badge */}
                  <div className="absolute top-3 left-3 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-slate-950/85 backdrop-blur-md border border-white/10 text-[10px] font-mono text-cyan-300">
                    <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
                    <span>CINEMATIC ARCHITECTURE FEED</span>
                  </div>

                  {/* Bottom Guarantee Badge */}
                  <div className="absolute bottom-3 right-3 flex items-center gap-1 px-2.5 py-1 rounded-full bg-slate-950/85 backdrop-blur-md border border-white/10 text-[9px] font-mono text-emerald-400">
                    <span>100% Sovereign Local Execution</span>
                  </div>
                </div>

                <span className="text-[10px] font-mono px-2.5 py-0.5 rounded-full bg-slate-800 border border-slate-700 text-slate-300 block w-max mb-3">
                  {proj.badge}
                </span>
                <h3 className="text-xl sm:text-2xl font-bold font-space text-white mb-1">
                  {proj.title}
                </h3>
                <span className="text-xs sm:text-sm font-mono text-amber-400 block mb-3">
                  {proj.capability}
                </span>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-6 font-sans">
                  {proj.description}
                </p>
              </div>

              <div className="pt-4 border-t border-slate-800/80">
                <span className="text-xs font-mono text-emerald-400 font-semibold block mb-4">
                  {proj.metrics}
                </span>
                <Link
                  to="/contact"
                  className="w-full py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-xs font-mono text-gray-200 flex items-center justify-center gap-1.5 transition-colors"
                >
                  <span>Request Similar Architecture</span>
                  <ArrowRight className="w-3 h-3" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── Section: Enterprise Foundations ── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-24">
        <div className="glass-panel rounded-3xl p-8 sm:p-12 border border-slate-800 shadow-2xl">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-xs font-mono text-amber-400 uppercase tracking-widest block mb-2">
              Enterprise Foundations
            </span>
            <h2 className="text-2xl sm:text-4xl font-bold font-space text-white tracking-tight">
              Integrated Directly into Your Infrastructure
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 rounded-2xl bg-slate-900/60 border border-white/10">
              <Database className="w-8 h-8 text-indigo-400 mb-4" />
              <h3 className="text-lg font-bold font-space text-white mb-2">Odoo 18 General Ledger Sync</h3>
              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                Bi-directional automated JSON-RPC accounting sync. Posts invoices, reconciles ledgers, and manages inventory with zero human entry.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-slate-900/60 border border-white/10">
              <Cpu className="w-8 h-8 text-amber-400 mb-4" />
              <h3 className="text-lg font-bold font-space text-white mb-2">Local Ollama &amp; Hermes Daemons</h3>
              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                High-performance private execution running Qwen 2.5 32B on your local servers. Sub-50ms latency with zero cloud egress charges.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-slate-900/60 border border-white/10">
              <ShieldCheck className="w-8 h-8 text-emerald-400 mb-4" />
              <h3 className="text-lg font-bold font-space text-white mb-2">Air-Gapped SOC2 / HIPAA Security</h3>
              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                Complete compliance insulation. 100% on-premise execution behind your firewall ensures your intellectual property is never leaked.
              </p>
            </div>
          </div>

          <div className="mt-8 text-center">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 text-white font-space font-bold text-sm shadow-xl shadow-indigo-600/30 hover:scale-102 transition-transform"
            >
              <span>Schedule 30-Minute Architecture Discovery</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
};

export default Services;
