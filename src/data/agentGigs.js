import { mediaUrl } from '../config/media';
// Centralized Agent Gigs & Marketplace Data Model
// Mirroring Fiverr Gigs, Upwork Project Catalog, and Direct Xennials Retainer Funnels

export const AGENT_GIGS = [
  {
    id: 'lead-generator',
    slug: 'lead-generator',
    shortName: 'Lead Generator',
    roleTitle: 'Hyper-Targeted Lead Generator',
    outcomeHeadline: 'AI Agent That Follows Up Every Inbound Lead in Under 60 Seconds',
    tagline: 'Autonomous ICP prospecting, deep company enrichment, and 24/7 calendar booking without human lag.',
    badge: 'Customer Acquisition Engine',
    badgeColor: 'text-indigo-400 bg-indigo-500/10 border-indigo-500/30',
    category: 'Customer Acquisition & Sales Ops',
    accentColor: 'from-indigo-500 via-blue-500 to-cyan-500',
    borderColor: 'border-indigo-500/30 hover:border-indigo-500/60',
    iconColor: 'text-indigo-400',
    iconName: 'Users',
    
    // Marketplace Mirroring
    fiverr: {
      gigTitle: 'I will build an autonomous AI agent to follow up inbound leads in under 60 seconds',
      category: 'AI Services > AI Applications & Agents',
      searchTags: ['AI Lead Gen', 'n8n Automation', 'AI Agent', 'Odoo CRM', 'Cold Outreach'],
      videoThumbnailHook: '“Watch our AI agent qualify a live lead & book a meeting in 42 seconds”',
      url: 'https://www.fiverr.com/terrancefisher',
    },
    upwork: {
      projectTitle: 'Autonomous 60-Second Lead Response, ICP Enrichment & CRM Booking Agent',
      catalogCategory: 'AI & Machine Learning > AI Agent Development',
      badge: 'Upwork Project Catalog Ready',
      url: 'https://www.upwork.com/freelancers/~0120e0f42c1adb16f6',
    },

    // The Problem & Outcome
    problem: '67% of inbound leads go cold if not contacted within 5 minutes. Founders and SDRs lose 15+ hours a week manually copy-pasting contacts into CRMs, researching company tech stacks, and sending generic follow-ups.',
    outcome: 'An autonomous agent that intercepts inbound forms, scrapes company intelligence, scores intent, generates a hyper-personalized video/email pitch, and schedules a meeting on your calendar in under 60 seconds.',

    // 3-Tier Pricing Mirror ($390 / $1,480 / $3,920)
    pricing: {
      starter: {
        price: 390,
        name: 'Sprint / Basic Agent',
        deliveryDays: '3 Days',
        revisions: 2,
        description: 'Single-channel inbound intake (form or webhook) with sub-60s AI response, email dispatch, and instant Telegram/Slack alert.',
        deliverables: [
          'Sub-60s Inbound Form/Webhook Webhook Listener',
          'Gemini 1.5 / Ollama Llama 3 Personalized Email Drafting',
          'Instant Telegram / Slack Executive Lead Notification',
          'Single CRM Lead Push (Odoo, HubSpot, or Activepieces)',
          'Complete Source Code & Deployment Guide'
        ]
      },
      growth: {
        price: 1480,
        name: 'Growth / Production Fleet',
        popular: true,
        deliveryDays: '7 Days',
        revisions: 'Unlimited',
        description: 'Multi-touch outbound & inbound workflow, deep Apollo/LinkedIn company data enrichment, 2-way calendar booking with Cal.com.',
        deliverables: [
          'Everything in Basic + Multi-Touch Lead Routing',
          'Deep ICP Enrichment (Company Size, Tech Stack, Key Signals)',
          'Cal.com / Google Meet 2-Way Calendar Booking Automation',
          'Self-Hosted n8n Self-Healing Workflow Architecture',
          'Odoo 18 Bi-Directional Opportunity & Pipeline Sync',
          '14 Days of Hypercare & Live Testing'
        ]
      },
      enterprise: {
        price: 3920,
        name: 'Enterprise Sovereign Retainer',
        deliveryDays: '14 Days + Monthly Support',
        revisions: 'Dedicated Architect',
        description: 'Private on-premises Ollama / Hermes cluster, air-gapped zero cloud egress, custom human-in-the-loop approval, and ongoing monthly retainer optimization.',
        deliverables: [
          'Everything in Growth + Private Air-Gapped LLM Execution',
          'On-Premise Ollama / Hermes Sub-Agent Mesh Deployment',
          'Zero-Cloud Egress Guarantee (100% Local Data Privacy)',
          'Human-in-the-Loop Slack/Discord Approval Station',
          'Full-Time Managed Agent Retainer & Continuous Prompt Tuning',
          'Direct Hotline to Lead Architect Terrance Fisher'
        ]
      }
    },

    // Interactive Simulation Data
    simulation: {
      type: 'leadgen',
      headline: 'Live Simulation: Sub-60s Inbound Pipeline',
      steps: [
        { time: '00:00:02', event: 'Inbound Webhook Received', detail: 'Marcus Vance submitted Discovery Intake' },
        { time: '00:00:08', event: 'Autonomous ICP Enrichment', detail: 'Identified: VP Operations @ Apex Freight Logistics ($18M Rev, 140 Trucks)' },
        { time: '00:00:19', event: 'Dynamic Value Deck Synthesized', detail: 'Generated 3-bullet ROI calculation on dispatch overhead' },
        { time: '00:00:34', event: 'Email Dispatched & Calendar Held', detail: 'Sent personalized Cal.com link via custom domain' },
        { time: '00:00:42', event: 'Odoo 18 Opportunity Logged', detail: 'Opportunity #1084 created with $7,500 expected value' }
      ],
      metrics: {
        avgResponseTime: '42 Seconds',
        conversionLift: '3.8x Meetings',
        manualLaborSaved: '14 hrs/week'
      }
    },

    // Tech Stack
    openSourceStack: [
      { name: 'n8n (Self-Hosted)', role: 'Core Orchestration Workflow Engine' },
      { name: 'Ollama + Llama 3.3', role: 'Local Sovereign Lead Enrichment LLM' },
      { name: 'Hermes Agent', role: 'Autonomous Multi-Step Reasoning Engine' },
      { name: 'Odoo 18 CRM', role: 'Bi-Directional Opportunity & Pipeline Ledger' },
      { name: 'Cal.com', role: 'Self-Hosted Calendar & Discovery Scheduler' }
    ]
  },

  {
    id: 'social-media-manager',
    slug: 'social-media-manager',
    shortName: 'Social Media Manager',
    roleTitle: 'Autonomous Social Media Manager',
    outcomeHeadline: '24/7 DM Closer, Viral Post Scheduler & Intelligent Comment Replier',
    tagline: 'Autonomously drafts high-converting content, schedules multi-platform drops, and deploys sentiment-aware agents to close sales in DMs.',
    badge: 'Social Media Automation',
    badgeColor: 'text-pink-400 bg-pink-500/10 border-pink-500/30',
    category: 'Social Media & Brand Authority',
    accentColor: 'from-pink-500 via-rose-500 to-amber-500',
    borderColor: 'border-pink-500/30 hover:border-pink-500/60',
    iconColor: 'text-pink-400',
    iconName: 'Share2',

    fiverr: {
      gigTitle: 'I will build an autonomous AI social media manager and 24/7 DM closing agent',
      category: 'AI Services > AI Social Media Agents',
      searchTags: ['Social Media Bot', 'DM Closer', 'AI Content Creator', 'Auto Scheduler', 'Instagram Bot'],
      videoThumbnailHook: '“How this AI agent responds to every Instagram & X DM in your voice within 2 seconds”',
      url: 'https://www.fiverr.com/terrancefisher',
    },
    upwork: {
      projectTitle: 'Autonomous Social Media Manager: Multi-Platform Post Generation, Sentiment Replies & DM Closer',
      catalogCategory: 'Social Media Marketing > Social Media Management AI',
      badge: 'Upwork Project Catalog Ready',
      url: 'https://www.upwork.com/freelancers/~0120e0f42c1adb16f6',
    },

    problem: 'Staying relevant on X, LinkedIn, and Instagram requires 3-5 daily posts and instant replies to every comment and DM. When leads ask questions in your DMs at 11 PM, human delay means lost revenue.',
    outcome: 'An always-on AI social operator trained on your tone and business guidelines. It drafts branded posts, schedules them across platforms, and carries natural sales conversations in your DMs that guide prospects directly to your booking link.',

    pricing: {
      starter: {
        price: 390,
        name: 'Sprint / Basic Manager',
        deliveryDays: '3 Days',
        revisions: 2,
        description: 'Single-platform automated post publisher + AI comment responder for X/Twitter or LinkedIn.',
        deliverables: [
          'Single Platform Integration (X/Twitter or LinkedIn)',
          'AI Content Generator with 30 Day Hook Calendar',
          'Context-Aware Comment Auto-Responder (<5s response)',
          'Troll & Spam Filter with Negative Sentiment Shield',
          'Setup & Handover Documentation'
        ]
      },
      growth: {
        price: 1480,
        name: 'Growth / Multi-Platform Closer',
        popular: true,
        deliveryDays: '7 Days',
        revisions: 'Unlimited',
        description: 'Omni-channel scheduling (X, LinkedIn, Instagram) + 24/7 autonomous DM conversational sales closer.',
        deliverables: [
          '3 Platforms Configured (LinkedIn, X/Twitter, Instagram)',
          '24/7 DM Closer: Handles objections & sends booking links',
          'Image Generation & Branded Carousel Synthesis',
          'Chatwoot / Slack Unified Inbox for Human Escalation',
          'Weekly Analytics Digest via Telegram / Email',
          '30 Days of Prompt & Tone Calibration'
        ]
      },
      enterprise: {
        price: 3920,
        name: 'Enterprise Sovereign Voice Retainer',
        deliveryDays: '14 Days + Monthly Support',
        revisions: 'Dedicated Architect',
        description: 'Full video short auto-clipping integration, fine-tuned private brand SLM, and complete managed monthly retainer.',
        deliverables: [
          'Everything in Growth + Video Short Pipeline (Remotion)',
          'Local Fine-Tuned Llama Model Dedicated to Brand Voice',
          'Automated Competitor Intelligence & Trend Hijacking',
          'Bi-Weekly Content Strategy & Funnel Optimization Call',
          'Continuous Retainer Management & Guaranteed Zero-Downtime'
        ]
      }
    },

    simulation: {
      type: 'social',
      headline: 'Live Simulation: 24/7 Social DM & Post Engine',
      steps: [
        { time: '08:00 AM', event: 'Content Synthesis', detail: 'Analyzed top 10 trending AI papers; generated 1 long-form breakdown + 3 X threads' },
        { time: '11:15 AM', event: 'Engagement Spike', detail: 'Received 84 replies on LinkedIn; agent answered 82 technical questions in 1.4s' },
        { time: '02:45 PM', event: 'Inbound DM Closer', detail: 'Prospect @growth_founder asked about pricing in Instagram DM' },
        { time: '02:46 PM', event: 'Conversational Qualification', detail: 'Agent qualified budget, answered security questions, and sent Cal.com link' },
        { time: '02:48 PM', event: 'Meeting Confirmed', detail: 'Prospect booked 30-min architecture consultation' }
      ],
      metrics: {
        avgResponseTime: '1.8 Seconds',
        weeklyHoursReclaimed: '18 Hours',
        dmToMeetingRate: '27.4%'
      }
    },

    openSourceStack: [
      { name: 'n8n', role: 'Social API Webhook Orchestrator' },
      { name: 'Chatwoot', role: 'Self-Hosted Omni-Channel Inbox & Human Triage' },
      { name: 'Ollama (Llama 3.3)', role: 'Sentiment Scoring & On-Brand Copywriting' },
      { name: 'ComfyUI', role: 'Automated Image & Thumbnail Generation' }
    ]
  },

  {
    id: 'marketing-campaign',
    slug: 'marketing-campaign',
    shortName: 'Marketing Campaign Agent',
    roleTitle: 'Autonomous Marketing Campaign Agent',
    outcomeHeadline: 'Autonomous Full-Funnel Marketing: Multi-Angle Ad Copy & Dynamic A/B Budget Shifting',
    tagline: 'Architects and scales high-performing promotional campaigns from inception to conversion with zero ad fatigue.',
    badge: 'Campaign & Growth Ops',
    badgeColor: 'text-amber-400 bg-amber-500/10 border-amber-500/30',
    category: 'Growth & Paid Media Ops',
    accentColor: 'from-amber-500 via-orange-500 to-red-500',
    borderColor: 'border-amber-500/30 hover:border-amber-500/60',
    iconColor: 'text-amber-400',
    iconName: 'TrendingUp',

    fiverr: {
      gigTitle: 'I will create an autonomous AI marketing agent for multi-channel ad copy and A/B testing',
      category: 'AI Services > AI Advertising & Marketing',
      searchTags: ['AI Copywriting', 'Meta Ads', 'Ad Copy Generator', 'Growth Agent', 'A/B Testing'],
      videoThumbnailHook: '“Watch an AI marketing agent write 20 high-converting ad angles and cut CPA by 41%”',
      url: 'https://www.fiverr.com/terrancefisher',
    },
    upwork: {
      projectTitle: 'AI Growth Marketing Agent: Automated Ad Copy Synthesis, Audience Segmentation & ROAS Optimization',
      catalogCategory: 'Digital Marketing > Marketing Automation AI',
      badge: 'Upwork Project Catalog Ready',
      url: 'https://www.upwork.com/freelancers/~0120e0f42c1adb16f6',
    },

    problem: 'Ad creative fatigue kills campaign profitability within 7 days. Marketers spend days writing copy, setting up UTM parameters, and manually adjusting budgets across ad sets while CAC creeps up.',
    outcome: 'An autonomous growth agent that analyzes winning competitor angles, synthesizes 20+ multivariate copy variants, deploys them to Meta/Google/LinkedIn, and automatically shifts budget to winning variants.',

    pricing: {
      starter: {
        price: 390,
        name: 'Sprint / Angle Generator',
        deliveryDays: '3 Days',
        revisions: 2,
        description: 'Autonomous ad angle research & 30-day multi-variant copy matrix with audience hooks.',
        deliverables: [
          'Competitor Angle Deconstruction & Swarm Research',
          '30 Multi-Angle Ad Copy Sets (Headlines, Hooks, CTAs)',
          'Audience Persona Segmentation Matrix',
          'UTM Parameter & Tracking Sheet Setup',
          'Deployment Guide for Meta & Google Ads'
        ]
      },
      growth: {
        price: 1480,
        name: 'Growth / Full-Funnel Machine',
        popular: true,
        deliveryDays: '7 Days',
        revisions: 'Unlimited',
        description: 'Multi-platform live campaign management agent with dynamic A/B multivariate testing and automated budget alerts.',
        deliverables: [
          'Everything in Basic + Multi-Channel Ad API Webhooks',
          'Continuous Multivariate A/B Testing Engine',
          'Dynamic Email Nurture Sequence Auto-Generation',
          'Real-Time ROAS & CPA Telemetry Dashboard',
          'Automated Underperforming Ad Pausing',
          '21 Days of Hands-On Growth Optimization'
        ]
      },
      enterprise: {
        price: 3920,
        name: 'Enterprise Sovereign Growth Retainer',
        deliveryDays: '14 Days + Monthly Support',
        revisions: 'Dedicated Architect',
        description: 'End-to-end autonomous media buying & creative generation mesh with dedicated sovereign GPU compute.',
        deliverables: [
          'Everything in Growth + Automated ComfyUI Ad Creative Rendering',
          'Custom Multi-Agent Crew (Researcher, Copywriter, Media Buyer)',
          'Direct ERP Revenue Attribution (Odoo 18 Invoicing Sync)',
          'Weekly Executive Strategy & Unit Economics Audit',
          'Full Retainer Management & Revenue Growth SLA'
        ]
      }
    },

    simulation: {
      type: 'marketing',
      headline: 'Live Simulation: Autonomous A/B Growth Loop',
      steps: [
        { time: 'Day 1', event: 'Angle Formulation', detail: 'Generated 5 distinct angles: "Anti-SaaS Freedom", "Sub-60s Inbound", "Zero Cloud Leakage"' },
        { time: 'Day 2', event: 'Multivariate Drop', detail: 'Deployed 15 ad creatives across Meta & LinkedIn' },
        { time: 'Day 4', event: 'Autonomous Telemetry', detail: 'Variant B achieved 8.6% CTR vs 3.4% baseline; ROAS hit 5.2x' },
        { time: 'Day 5', event: 'Budget Optimization', detail: 'Autonomously shifted $4,200 ad spend to Variant B; paused failing angles' },
        { time: 'Day 7', event: 'Revenue Attribution', detail: 'Generated 34 qualified discovery calls at $41 CPA (down from $130)' }
      ],
      metrics: {
        cpaReduction: '-41%',
        roasAverage: '5.2x ROAS',
        timeToLaunch: 'Under 24h'
      }
    },

    openSourceStack: [
      { name: 'n8n', role: 'Ad Platform Webhooks & Telemetry Sync' },
      { name: 'Mautic', role: 'Self-Hosted Automated Email Nurture Funnels' },
      { name: 'CrewAI / LangGraph', role: 'Multi-Agent Copywriting & Optimization Swarm' },
      { name: 'Odoo 18', role: 'Closed-Loop Sales Revenue & Customer Attribution' }
    ]
  },

  {
    id: 'branding-agent',
    slug: 'branding-agent',
    shortName: 'Small Business Branding Agent',
    roleTitle: 'End-to-End Small Business Branding Agent',
    outcomeHeadline: 'From Napkin Sketch to Live Deployed Storefront & Brand Identity in Minutes',
    tagline: 'Have an idea for a business? This agent takes your raw concept and does everything until it deploys to a small business ready to transact.',
    badge: 'Idea-to-Launch Studio',
    badgeColor: 'text-cyan-400 bg-cyan-500/10 border-cyan-500/30',
    category: 'Brand Launch & Web Studio',
    accentColor: 'from-cyan-500 via-teal-500 to-emerald-500',
    borderColor: 'border-cyan-500/30 hover:border-cyan-500/60',
    iconColor: 'text-cyan-400',
    iconName: 'Palette',

    fiverr: {
      gigTitle: 'I will build an AI brand launcher agent that takes ideas from sketch to live deployed site',
      category: 'AI Services > AI Website & Brand Studio',
      searchTags: ['AI Branding', 'Logo Generator', 'Website Builder', 'Turnkey Launch', 'Brand Identity'],
      videoThumbnailHook: '“Watch an AI turn a 1-sentence business idea into a full brand & live website in 4 minutes”',
      url: 'https://www.fiverr.com/terrancefisher',
    },
    upwork: {
      projectTitle: 'Autonomous Business Brand & Launch Agent: Naming, Logos, Copywriting & Production Web Deployment',
      catalogCategory: 'Brand Identity > Complete AI Brand & Web Launch',
      badge: 'Upwork Project Catalog Ready',
      url: 'https://www.upwork.com/freelancers/~0120e0f42c1adb16f6',
    },

    problem: 'Launching a new venture or offer takes 4 to 8 weeks. Founders get stuck juggling 3 different freelancers for naming, graphic design, and web development before making their first dollar.',
    outcome: 'An autonomous branding studio agent. Feed it a 1-sentence concept: it generates the name, brand story, vector logos, typography palettes, writes conversion-focused copy, and builds a production web app deployed to custom domain with SSL.',

    pricing: {
      starter: {
        price: 390,
        name: 'Sprint / Brand Kit',
        deliveryDays: '3 Days',
        revisions: 2,
        description: 'Complete brand identity kit: Naming, 3 high-res vector logos, color palette, and brand guidelines.',
        deliverables: [
          'Brand Naming & Available Domain Research',
          '3 Vector Logos (SVG, PNG, Light/Dark Modes)',
          'Complete Color Palette (Tailwind Tokens & Hex)',
          'Font Pairing System & Typography Guide',
          'Social Media Avatar & Header Kit'
        ]
      },
      growth: {
        price: 1480,
        name: 'Growth / Turnkey Live Launch',
        popular: true,
        deliveryDays: '7 Days',
        revisions: 'Unlimited',
        description: 'Full brand kit + custom responsive landing page built and deployed live on Hostinger VPS or Vercel with SSL.',
        deliverables: [
          'Everything in Brand Kit + Production Web App',
          'Modern Responsive Landing Page with Interactive Elements',
          'Integrated Contact & Stripe / PayPal Checkout Flow',
          'Hostinger VPS or Vercel Live Deployment with SSL',
          'SEO Meta Tags, OpenGraph Cards & Schema.org JSON-LD',
          '14 Days of Post-Launch Maintenance'
        ]
      },
      enterprise: {
        price: 3920,
        name: 'Enterprise Sovereign Brand Studio',
        deliveryDays: '14 Days + Monthly Support',
        revisions: 'Dedicated Architect',
        description: 'Full multi-page web application, interactive client portal, Odoo 18 ERP integration, and ongoing design agent access.',
        deliverables: [
          'Everything in Growth + Full Multi-Page Web App',
          'Odoo 18 Customer Portal & Invoice Management',
          'Self-Hosted Ghost Blog & Newsletter Pipeline',
          'Custom ComfyUI Branded Graphic Asset Engine',
          'Monthly Managed Web & Marketing Infrastructure'
        ]
      }
    },

    simulation: {
      type: 'branding',
      headline: 'Live Simulation: Idea to Live Deployment',
      steps: [
        { time: '00:00:15', event: 'Input Processed', detail: 'Concept: "Eco-friendly mobile pet grooming in Austin, TX"' },
        { time: '00:01:05', event: 'Brand Strategy', detail: 'Selected: "Paws & Pure Mobile Grooming Co."' },
        { time: '00:02:18', event: 'Visual Identity Synthesized', detail: 'Created 3 vector logos, Sage Green (#2D5A47) and Earth Bronze palette' },
        { time: '00:03:45', event: 'Web Code Generated', detail: 'Built responsive React + Tailwind application with online booking' },
        { time: '00:04:12', event: 'Production Deployed', detail: 'Live at https://pawsandpure.com with SSL certificate' }
      ],
      metrics: {
        deploymentTime: '4m 12s',
        assetCount: '18 Ready Files',
        launchCostReduction: '-85%'
      }
    },

    openSourceStack: [
      { name: 'Vite / React', role: 'Modern High-Performance Web Frontend' },
      { name: 'ComfyUI', role: 'Autonomous Vector Logo & Graphic Asset Synthesis' },
      { name: 'Tailscale + Nginx', role: 'Zero-Downtime Sovereign VPS Deployment' },
      { name: 'Odoo 18', role: 'Turnkey E-Commerce & Invoicing Backend' }
    ]
  },

  {
    id: 'operational-audit',
    slug: 'operational-audit',
    shortName: 'AI Operational Audit',
    roleTitle: 'Productized Entry Point: AI Opportunity Audit & ROI Roadmap',
    outcomeHeadline: 'Fixed-Price 360° AI Opportunity Audit & Actionable ROI Roadmap ($750 Credited 100%)',
    tagline: 'The easiest yes for a skeptical buyer. A comprehensive operational diagnosis that identifies your highest-ROI automation quick-wins and credits 100% toward implementation.',
    badge: 'Productized Entry Point',
    badgeColor: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/30',
    category: 'Executive Strategy & Architecture Advisory',
    accentColor: 'from-emerald-500 via-teal-500 to-indigo-500',
    borderColor: 'border-emerald-500/30 hover:border-emerald-500/60',
    iconColor: 'text-emerald-400',
    iconName: 'Briefcase',

    fiverr: {
      gigTitle: 'I will perform a comprehensive operational audit and deliver an AI automation ROI roadmap',
      category: 'AI Services > AI Consultation & Strategy',
      searchTags: ['AI Audit', 'Process Automation', 'AI Strategy', 'ROI Roadmap', 'Business Consulting'],
      videoThumbnailHook: '“Why smart CEOs buy our $750 AI Opportunity Audit before spending $10k on the wrong software”',
      url: 'https://www.fiverr.com/terrancefisher',
    },
    upwork: {
      projectTitle: 'Fixed-Price AI Opportunity Audit: Friction Scorecard, Process Map & Guaranteed ROI Implementation Roadmap',
      catalogCategory: 'Business Consulting > AI Strategy & Implementation',
      badge: 'Upwork Project Catalog Ready',
      url: 'https://www.upwork.com/freelancers/~0120e0f42c1adb16f6',
    },

    problem: 'Skeptical business owners know they need AI, but they fear wasting $10,000+ on messy custom development or bloated SaaS tools that their team abandons within 30 days.',
    outcome: 'A clear, low-risk diagnostic roadmap. For a flat $750, we inspect your sales, marketing, customer care, and back-office operations, uncover exactly where hours and money are leaking, and formulate a step-by-step ROI blueprint. **100% of the $750 is credited toward your subsequent build.**',

    // Productized Entry Pricing ($750 with 100% credit)
    pricing: {
      starter: {
        price: 750,
        name: 'The AI Opportunity Audit (Entry Point)',
        popular: true,
        deliveryDays: '5 Days',
        revisions: 'Guaranteed ROI',
        description: 'Complete 360° operational inspection, friction scorecard, and actionable 30-day implementation blueprint. 100% credited toward implementation.',
        deliverables: [
          'Full 360° Workflow & Software Stack Inspection',
          'Quantified Friction Scorecard (Hours lost, capital burned, error rate)',
          'Top 3 High-ROI AI Automation Opportunities Ranked',
          'Custom Architecture & Tool Recommendations (n8n, Ollama, Odoo)',
          '45-Minute 1-on-1 Strategy Call with Terrance Fisher',
          '100% of $750 Credited Directly Toward Your Agent Implementation'
        ]
      },
      growth: {
        price: 1480,
        name: 'Audit + Working Prototype Sprint',
        deliveryDays: '8 Days',
        revisions: 'Sprint Guarantee',
        description: 'The full operational audit PLUS a working proof-of-concept AI agent deployed in our sandbox within 72 hours.',
        deliverables: [
          'Everything in The AI Opportunity Audit',
          'Working Proof-of-Concept Agent Deployed in Sandbox',
          'Screen-Recorded Interactive Walkthrough of Your Exact Workflow',
          'ROI Feasibility Report for Executive Stakeholders',
          'Full $1,480 Credited Toward Full Production Fleet'
        ]
      },
      enterprise: {
        price: 3920,
        name: 'Full Enterprise Sovereignty Assessment',
        deliveryDays: '14 Days',
        revisions: 'Executive Briefing',
        description: 'Multi-department operational audit, air-gapped security compliance review, on-prem hardware sizing, and full board deck.',
        deliverables: [
          'Everything in Prototype Sprint + Multi-Department Review',
          'Air-Gapped & HIPAA / SOC 2 Security & Compliance Posture',
          'Hardware Sizing (RTX 4090 / Mac Studio vs Cloud API Latency)',
          'Executive Board-Ready Investment Presentation',
          'Full $3,920 Credited Toward Enterprise Sovereign Retainer'
        ]
      }
    },

    simulation: {
      type: 'consulting',
      headline: 'Live Audit Findings: Real Mid-Market Logistics Operator',
      steps: [
        { time: 'Day 1', event: 'Intake & Systems Mapping', detail: 'Audited 12 internal tools across dispatch, invoicing, and customer support' },
        { time: 'Day 2', event: 'Friction Analysis', detail: 'Identified 34 hours/week lost in manual re-keying between email and accounting' },
        { time: 'Day 3', event: 'ROI Modeling', detail: 'Projected $96,000/year net savings with autonomous n8n + Odoo 18 mesh' },
        { time: 'Day 4', event: 'Blueprint Synthesis', detail: 'Delivered 24-page roadmap with Day 1–14 quick wins and Day 15–30 autonomy' },
        { time: 'Day 5', event: 'Strategy Call & Credit', detail: 'Client credited $750 audit fee directly to deploy Growth Mesh ($1,480)' }
      ],
      metrics: {
        projectedSavings: '$96,000/yr',
        frictionReclaimed: '1,750 Hours/yr',
        auditCreditApplied: '100% Credit'
      }
    },

    openSourceStack: [
      { name: 'n8n', role: 'Workflow Process Automation Architecture' },
      { name: 'Odoo 18', role: 'Unified Open-Source ERP & CRM Backbone' },
      { name: 'Ollama', role: 'Private On-Prem Model Benchmarking' },
      { name: 'Cal.com', role: 'Executive Consultation Scheduler' }
    ]
  },
  {
    id: 'autonomous-ai-employee',
    slug: 'autonomous-ai-employee',
    shortName: 'AI Employee Fleet',
    roleTitle: 'Autonomous AI Employee & Custom Agent Fleet',
    outcomeHeadline: 'Unlimited Autonomous AI Employees Deployed in Isolated Cloud VMs',
    tagline: 'Productized B2B subscription deploying unlimited autonomous AI employees on isolated Orgo cloud VMs with GPT 5.5, Composio MCP integrations, and Obsidian memory.',
    badge: 'Flat $3,000/mo Operational Retainer',
    badgeColor: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/30',
    category: 'Autonomous AI Employees & Custom Fleets',
    accentColor: 'from-emerald-500 via-teal-500 to-cyan-500',
    borderColor: 'border-emerald-500/30 hover:border-emerald-500/60',
    iconColor: 'text-emerald-400',
    iconName: 'Cpu',
    
    // Marketplace Mirroring
    fiverr: {
      gigTitle: 'I will deploy and maintain autonomous AI employees for your executive team',
      category: 'AI Services > AI Applications & Agents',
      searchTags: ['AI Employee', 'Hermes Agent', 'Composio MCP', 'GPT 5.5', 'Autonomous Agents'],
      videoThumbnailHook: '“Watch an AI employee triage executive inboxes & sync meeting notes to Trello in real-time”',
      url: 'https://www.fiverr.com/terrancefisher',
    },
    upwork: {
      projectTitle: 'Autonomous AI Employee Fleet Deployment: Orgo Cloud VMs, Composio MCP & Dedicated Support',
      catalogCategory: 'AI & Machine Learning > Autonomous AI Agents & Workflows',
      badge: 'Productized Monthly Retainer',
      url: 'https://www.upwork.com/freelancers/~0120e0f42c1adb16f6',
    },

    // The Problem & Outcome
    problem: 'C-suite executives and firm partners in legacy industries (Law, Insurance, Manufacturing, Wholesale, Real Estate, Agencies) drown in 200+ daily emails, unlogged calls, scattered meeting notes, and unresolved client follow-ups. Standard AI chatbots fail because they lack continuous business context, dedicated compute environments, and proactive monitoring.',
    outcome: 'An operational outcome: Dedicated AI employees deployed on isolated Orgo Linux VMs running 24/7. Equipped with Hermes Agent harness, GPT 5.5 tool calling, Composio MCP connecting Gmail/Slack/Notion, dedicated Agent Mail addresses, and an Obsidian second brain that compounds knowledge every week.',

    // Retainer Pricing ($3,000/mo Flat-Rate Operational Retainer)
    pricing: {
      starter: {
        price: 3000,
        name: 'Autonomous AI Employee Retainer ($3,000/mo)',
        popular: true,
        deliveryDays: '48hr Initial Deployment',
        revisions: 'Unlimited Ongoing Upgrades',
        description: 'Flat-rate $3,000/mo subscription deploying up to 3 dedicated autonomous AI employees (Executive Assistant, Ops Coordinator, Follow-up Specialist) hosted on isolated Orgo cloud VMs.',
        deliverables: [
          'Up to 3 Custom Autonomous AI Agents (Executive Assistant, Ops Coordinator, Follow-up Specialist)',
          'Dedicated Sandboxed Orgo Cloud Linux VM with <60s Snapshot Disaster Recovery',
          'Composio Centralized MCP OAuth Brokering (Zero Manual Credential Exposure)',
          'Dedicated Agent Mail Identities for Independent Two-Way Communication',
          'Obsidian Structured Markdown Second-Brain Knowledge Management',
          '24/7 Automated Gateway Watchdogs & Autonomous Error Reporting',
          'Trello Kanban Scope-Controlled Delivery Queue + Async Loom Updates',
          'Unlimited Model Invocations, Monitoring, Security & Weekly Iteration'
        ]
      },
      growth: {
        price: 9500,
        name: 'Multi-Department Autonomous Fleet',
        deliveryDays: '48hr Initial Deployment',
        revisions: 'Unlimited Upgrades',
        description: 'Expanded $9,500/mo fleet across Executive, Sales Ops, Customer Support, and Dispatch with custom tool engineering.',
        deliverables: [
          'Everything in AI Employee Retainer (Unlimited Dedicated Autonomous Agents)',
          'Multi-Department Workflow Mesh (Cross-Agent Context Sharing & Routing)',
          'Custom Composio Private MCP Tool Server Development & Hosting',
          'Bi-Directional ERP/CRM Sync (Odoo 18, Salesforce, HubSpot)',
          'Custom LLM Fine-Tuning & Prompt Distillation Pipeline',
          'Dedicated Slack / Discord Operator Command Channel',
          'Weekly 30-Minute Executive Strategy & Alignment Session'
        ]
      },
      enterprise: {
        price: 'Custom / Air-Gapped',
        name: 'Sovereign On-Prem Air-Gapped Fleet',
        deliveryDays: '7 Days + Dedicated Support',
        revisions: 'Dedicated Architect',
        description: 'Complete private enterprise deployment with local Ollama/Hermes clusters, zero cloud egress, and SOC 2 / HIPAA compliance posture.',
        deliverables: [
          'Everything in Growth Fleet + 100% Sovereign On-Prem Execution',
          'Private Hardware Cluster Orchestration (NVIDIA RTX / Mac Studio)',
          'Air-Gapped Zero Cloud Egress Guarantee (Total Enterprise Privacy)',
          'Strict SOC 2 Type II & Zero-Knowledge Architecture Hardening',
          'Human-in-the-Loop Multi-Stage Approval Stations',
          'Direct 24/7 Emergency Hotline to Principal Architect Terrance Fisher'
        ]
      }
    },

    // Interactive Simulation Data
    simulation: {
      type: 'ai-employee',
      headline: 'Live Simulation: Executive AI Employee Dispatch & Context Loop',
      steps: [
        { time: '08:00:02', event: 'Orgo Cloud VM Boot & Healthcheck', detail: 'Isolated Linux VM healthy. Hermes Agent initialized with GPT 5.5.' },
        { time: '08:00:15', event: 'Inbox Triage & Action Extraction', detail: 'Triaged 38 unread emails via Composio Gmail MCP. Extracted 4 high-priority client items.' },
        { time: '08:01:04', event: 'Granola Meeting Notes Synthesized', detail: 'Extracted 6 action items from yesterday’s partner review; updated Trello Kanban.' },
        { time: '08:01:30', event: 'Obsidian Second Brain Updated', detail: 'Updated client SOP vault: appended negotiated contract revisions for Q4.' },
        { time: '08:02:10', event: 'Autonomous Follow-Up Sent', detail: 'Drafted & sent personalized project update from agent@clientfirm.com with calendar holds.' }
      ],
      metrics: {
        slaDelivery: '< 48 Hours',
        vmIsolation: '100% Sandboxed',
        monthlyRetainer: 'Get a Quote'
      }
    },

    openSourceStack: [
      { name: 'Hermes Agent', role: 'Self-Evolving Autonomous Agent Harness' },
      { name: 'GPT 5.5 / Opus 4.7', role: 'Primary Intelligence & Long-Horizon Execution' },
      { name: 'Orgo Cloud VMs', role: 'Isolated Linux Sandbox with 60s Restoration' },
      { name: 'Composio MCP', role: 'Unified Multi-App Authentication & Tool Brokering' },
      { name: 'Obsidian', role: 'Structured Markdown Second-Brain Memory Layer' },
      { name: 'Agent Mail', role: 'Dedicated Identity for Autonomous Two-Way Email' }
    ]
  },

  // ─────────────────────────────────────────────────────────────
  // B2B SOLUTION PRODUCT 1: LISTMONK (knadh/listmonk)
  // ─────────────────────────────────────────────────────────────
  {
    id: 'listmonk-email',
    slug: 'listmonk-email',
    shortName: 'Listmonk Email Engine',
    roleTitle: 'Self-Hosted Email Marketing & Automation System',
    outcomeHeadline: 'Cut Your Email Marketing Bill by 80% with Zero Per-Subscriber Fees',
    tagline: 'Escape Mailchimp’s contact tax. Send unlimited campaigns and automated sequences from your own high-deliverability server for $10–15/month.',
    badge: 'Zero-Contact-Tax Email Engine',
    badgeColor: 'text-blue-400 bg-blue-500/10 border-blue-500/30',
    category: 'Email Infrastructure & Growth Ops',
    accentColor: 'from-blue-500 via-indigo-500 to-cyan-500',
    borderColor: 'border-blue-500/30 hover:border-blue-500/60',
    iconColor: 'text-blue-400',
    iconName: 'Mail',
    videoSrc: mediaUrl('/videos/007_Solutions-Architecture-System-Integration_a.mp4'),

    fiverr: {
      gigTitle: 'I will deploy a self-hosted newsletter and email automation platform with zero per-subscriber fees',
      category: 'Digital Marketing > Email Marketing',
      searchTags: ['Listmonk', 'Self-Hosted Email', 'Amazon SES', 'Mailchimp Alternative', 'Email Automation'],
      videoThumbnailHook: '“How this business cut their $350/mo Mailchimp bill to $12/mo on Listmonk”',
      url: 'https://www.fiverr.com/terrancefisher',
    },
    upwork: {
      projectTitle: 'I will set up a self-hosted email marketing system on Listmonk to cut your Mailchimp bill by 80%',
      catalogCategory: 'Email Marketing > Platform Migration & Automation',
      badge: 'Upwork Project Catalog Ready',
      url: 'https://www.upwork.com/freelancers/~0120e0f42c1adb16f6',
    },

    problem: 'Mailchimp and Constant Contact charge punitive "head taxes" as your list grows—charging $350+/month for 25k contacts even if you only email once. You don’t own your data, subscriber records, or IP reputation.',
    outcome: 'A turnkey, self-hosted Listmonk single-binary deployment on your VPS + Amazon SES/Postmark SMTP relay. Send 50,000+ emails/month for ~$10–15 total infrastructure cost with 100% data ownership and zero per-subscriber markups.',

    pricing: {
      starter: {
        price: 395,
        name: 'Basic / Single-Instance Launch',
        deliveryDays: '3 Days',
        revisions: 2,
        description: 'Single-instance deployment + SMTP configuration + 1 branded email template + basic analytics dashboard ($49–79/mo retainer option).',
        deliverables: [
          'Single-instance Listmonk VPS deployment + PostgreSQL database',
          'Amazon SES / Postmark SMTP relay integration & IP warm-up guidelines',
          '1 Responsive HTML email template with Go-template dynamic tags',
          'Domain authentication records (SPF, DKIM, DMARC 10/10 score)',
          'Real-time opens, clicks, and bounce analytics dashboard',
          'Client handover guide & backup cron script'
        ]
      },
      growth: {
        price: 895,
        name: 'Standard / Automation Suite',
        popular: true,
        deliveryDays: '5 Days',
        revisions: 'Unlimited',
        description: 'Full deployment + 3 automation sequences (welcome/abandoned cart/repeat purchase) + SQL subscriber segmentation + 30-min training ($99–149/mo retainer).',
        deliverables: [
          'Everything in Basic + 3 automated event-driven sequences',
          'Welcome sequence, abandoned cart recovery & repeat purchase flows',
          'Deep SQL subscriber segmentation & custom tagging logic',
          'REST API & Webhook integration to n8n / CRM / Zapier',
          'Full domain authentication with 10/10 deliverability audit',
          '30-minute recorded client training & operational walkthrough'
        ]
      },
      enterprise: {
        price: 1795,
        name: 'Premium / Multi-Tenant Fleet',
        deliveryDays: '7 Days + Monthly Retainer',
        revisions: 'Dedicated Engineer',
        description: 'Multi-tenant or brand-matrix deployment + custom API integration + AI-driven send-time optimization + monthly campaign management ($199–399/mo).',
        deliverables: [
          'Multi-tenant or multi-domain brand matrix configuration',
          'Custom bi-directional CRM integration (Odoo 18 / HubSpot / PostgreSQL)',
          'AI-driven send-time optimization & predictive subject line testing',
          'Dedicated IP setup & automated reputation monitoring',
          'Monthly campaign management (2–4 scheduled broadcast sends included)',
          '24/7 deliverability alert monitoring and bounce mitigation'
        ]
      }
    },

    simulation: {
      type: 'email-mesh',
      headline: 'Live Telemetry: Listmonk Campaign Dispatch & SES Relay Throughput',
      steps: [
        { time: '10:00:01', event: 'Campaign Dispatched', detail: 'Triggered "Q4 Partner Brief" across 48,200 active segmented subscribers.' },
        { time: '10:00:04', event: 'SES SMTP Pipeline Engaged', detail: 'Throughput stabilized at 1,400 msgs/sec via Amazon SES relay.' },
        { time: '10:00:15', event: 'Domain Authentication Check', detail: 'SPF, DKIM, and DMARC 100% aligned. Zero spam inbox flags.' },
        { time: '10:01:20', event: 'Real-Time Engagement Ingest', detail: '28.4% open rate, 4.2% CTR recorded; webhooks forwarded to CRM.' }
      ],
      metrics: {
        slaDelivery: '1,400 msgs/sec',
        vmIsolation: '100% Private VPS',
        monthlyRetainer: '$49–399/mo'
      }
    },

    openSourceStack: [
      { name: 'Listmonk', role: 'Go Single-Binary High-Performance Newsletter Core' },
      { name: 'PostgreSQL', role: 'ACID-Compliant Subscriber & Segmentation Database' },
      { name: 'Amazon SES / Postmark', role: 'Enterprise Cloud SMTP Relay ($0.10 / 1k sends)' },
      { name: 'n8n / Make', role: 'Event-Driven Webhook & CRM Sync Automation' }
    ]
  },

  // ─────────────────────────────────────────────────────────────
  // B2B SOLUTION PRODUCT 2: POSTIZ (gitroomhq/postiz-app)
  // ─────────────────────────────────────────────────────────────
  {
    id: 'postiz-social',
    slug: 'postiz-social',
    shortName: 'Postiz Social Engine',
    roleTitle: 'Self-Hosted AI Social Scheduler & 30+ Platform Calendar',
    outcomeHeadline: 'Post to 30+ Social Networks with AI Generation & Zero Per-Channel Fees',
    tagline: 'The self-hosted Buffer alternative. Batch-generate brand-voice content with Claude/ChatGPT and schedule across X, LinkedIn, Instagram, TikTok, Threads, and Bluesky.',
    badge: 'Self-Hosted Buffer Alternative',
    badgeColor: 'text-pink-400 bg-pink-500/10 border-pink-500/30',
    category: 'Social Media & Omnichannel Distribution',
    accentColor: 'from-pink-500 via-rose-500 to-amber-500',
    borderColor: 'border-pink-500/30 hover:border-pink-500/60',
    iconColor: 'text-pink-400',
    iconName: 'Share2',
    videoSrc: mediaUrl('/videos/social-media-manager.mp4'),

    fiverr: {
      gigTitle: 'I will deploy a Buffer alternative that posts to all your social accounts from one AI-powered calendar',
      category: 'AI Services > AI Social Media Scheduling',
      searchTags: ['Postiz', 'Social Media Scheduler', 'Buffer Alternative', 'AI Content Creator', 'Auto Post'],
      videoThumbnailHook: '“Manage 30+ social channels from one self-hosted dashboard with AI drafting”',
      url: 'https://www.fiverr.com/terrancefisher',
    },
    upwork: {
      projectTitle: 'I will set up a self-hosted social media scheduler for 30+ platforms with AI content generation',
      catalogCategory: 'Social Media Marketing > Social Management Systems',
      badge: 'Upwork Project Catalog Ready',
      url: 'https://www.upwork.com/freelancers/~0120e0f42c1adb16f6',
    },

    problem: 'Tools like Hootsuite and Sprout Social charge $249–$499/mo with strict limits on team seats and connected channels. Missing posts for weeks damages client trust and suppresses local Google Maps ranking.',
    outcome: 'A private Postiz deployment connecting all your social channels. Maintain a consistent 3–5 post/week cadence with AI drafting, custom image generation, and automated multi-platform queueing for roughly $15–40/mo infrastructure.',

    pricing: {
      starter: {
        price: 500,
        name: 'Basic / Core Scheduler',
        deliveryDays: '3 Days',
        revisions: 2,
        description: 'Single-instance Docker deployment + connect 3 primary social platforms + 1 content calendar template + AI key setup ($79–99/mo retainer option).',
        deliverables: [
          'Postiz containerized VPS deployment (Next.js + NestJS + Redis)',
          'Connect 3 social platforms (e.g. X, LinkedIn, Instagram)',
          'OpenAI / Anthropic Claude API key integration for AI drafting',
          '1 Monthly content calendar template with posting time slots',
          'Basic publishing analytics & failure notification webhooks'
        ]
      },
      growth: {
        price: 1100,
        name: 'Standard / Growth Suite',
        popular: true,
        deliveryDays: '5 Days',
        revisions: 'Unlimited',
        description: 'Connect 6–8 platforms + AI content-generation workflow + team collaboration setup + 2 weeks of pre-populated content ($149–249/mo retainer).',
        deliverables: [
          'Connect 6–8 social platforms (LinkedIn, X, IG, Threads, Bluesky, FB)',
          'Custom AI brand-voice prompt calibration for platform-adapted copy',
          'Image generation & media upload asset pipeline integration',
          'Team collaboration roles & approval workflow configuration',
          '2 Weeks of launch content pre-populated and scheduled',
          '30-day posting frequency & analytics report template'
        ]
      },
      enterprise: {
        price: 2400,
        name: 'Premium / Full Omnichannel',
        deliveryDays: '7 Days + Monthly Retainer',
        revisions: 'Dedicated Strategist',
        description: 'All-platform connection + custom autonomous AI agent + monthly analytics & continuous content strategy adjustment ($299–499/mo).',
        deliverables: [
          'Unlimited platform connections (30+ supported networks)',
          'Autonomous MCP / n8n agent integration that generates weekly queues',
          'Slack / Discord alert integrations for publish success and engagement',
          'Monthly deep analytics report & content strategy re-calibration',
          'Ongoing Docker container maintenance, security updates, and OAuth renewal',
          'Priority SLA support for broken platform tokens and API upgrades'
        ]
      }
    },

    simulation: {
      type: 'social-calendar',
      headline: 'Live Telemetry: Postiz Multi-Platform Queue & AI Drafting Daemon',
      steps: [
        { time: '09:00:00', event: 'AI Content Generation', detail: 'Claude 3.7 drafted 5 platform variants from core engineering changelog.' },
        { time: '09:00:12', event: 'Multi-Channel Push', detail: 'Simultaneous scheduled push queued to LinkedIn, X, Threads, and Bluesky.' },
        { time: '09:00:14', event: 'OAuth Status Verified', detail: 'All 8 platform access tokens active. Zero API rate-limit errors.' },
        { time: '09:05:00', event: 'Publishing Executed', detail: '4 posts live. Real-time impressions and click telemetry streaming to Redis.' }
      ],
      metrics: {
        slaDelivery: 'Sub-second Dispatch',
        vmIsolation: 'Dedicated Redis Queue',
        monthlyRetainer: '$79–499/mo'
      }
    },

    openSourceStack: [
      { name: 'Postiz', role: 'NextJS + NestJS + Prisma Full-Stack Social Hub' },
      { name: 'Redis / BullMQ', role: 'Durable Distributed Post Queue & Job Scheduler' },
      { name: 'Claude / OpenAI', role: 'Brand-Aligned Copy Generation & Hook Rewriter' },
      { name: 'PostgreSQL', role: 'Relational Post Storage & Media Ledger' }
    ]
  },

  // ─────────────────────────────────────────────────────────────
  // B2B SOLUTION PRODUCT 3: WHISPERX (m-bain/whisperX)
  // ─────────────────────────────────────────────────────────────
  {
    id: 'whisperx-transcription',
    slug: 'whisperx-transcription',
    shortName: 'WhisperX Diarization',
    roleTitle: 'High-Speed Transcription & Speaker Diarization Pipeline',
    outcomeHeadline: 'Convert Multi-Speaker Audio into Word-Level Timestamped Data at 70x Real-Time Speed',
    tagline: 'Speaker-separated transcripts for depositions, clinical interviews, and podcasts. Runs on private GPUs so confidential recordings never leave your infrastructure.',
    badge: '70x Real-Time Audio Intelligence',
    badgeColor: 'text-purple-400 bg-purple-500/10 border-purple-500/30',
    category: 'Audio AI & Transcription Intelligence',
    accentColor: 'from-purple-500 via-indigo-500 to-blue-500',
    borderColor: 'border-purple-500/30 hover:border-purple-500/60',
    iconColor: 'text-purple-400',
    iconName: 'Mic',
    videoSrc: mediaUrl('/videos/xennials-neural-memory-graph.mp4'),

    fiverr: {
      gigTitle: 'I will convert your interviews or meetings into speaker-separated transcripts with precise timestamps',
      category: 'AI Services > Audio & Speech Processing',
      searchTags: ['WhisperX', 'Speaker Diarization', 'Transcription', 'Word Timestamps', 'Subtitle SRT'],
      videoThumbnailHook: '“Accurately separate Doctor vs Patient and Lawyer vs Deponent with WhisperX”',
      url: 'https://www.fiverr.com/terrancefisher',
    },
    upwork: {
      projectTitle: 'I will transcribe audio with speaker labels and word-level timestamps using WhisperX',
      catalogCategory: 'AI & Machine Learning > Audio Speech Recognition',
      badge: 'Upwork Project Catalog Ready',
      url: 'https://www.upwork.com/freelancers/~0120e0f42c1adb16f6',
    },

    problem: 'Standard transcription tools output walls of text without knowing who spoke when, or charge $1.50–$3.00/minute while sending sensitive legal, medical, or corporate data to public clouds.',
    outcome: 'WhisperX batched inference with pyannote speaker diarization and word-level phoneme alignment. Transcribe 1 hour of audio in ~50 seconds on an RTX 4090 with exact speaker labels (Speaker 1, Speaker 2) and timestamped SRT/Word/JSON.',

    pricing: {
      starter: {
        price: 250,
        name: 'Basic / Batch Project',
        deliveryDays: '2 Days',
        revisions: 2,
        description: 'One-time batch processing of up to 5 hours of audio + speaker diarization + word-level timestamps + SRT/Word output.',
        deliverables: [
          'Batch processing of up to 5 hours of multi-speaker audio',
          'Pyannote-powered speaker diarization (Doctor/Patient, Host/Guest)',
          'Word-level timestamps aligned to exact milliseconds',
          'Clean export to SRT, VTT, Microsoft Word (.docx), and JSON',
          'Custom vocabulary injection (medical/legal technical terms)'
        ]
      },
      growth: {
        price: 800,
        name: 'Standard / Private Endpoint',
        popular: true,
        deliveryDays: '5 Days',
        revisions: 'Unlimited',
        description: 'Private transcription endpoint deployment + client upload/process/download workflow + ≤20 hours/month ($199–349/mo retainer).',
        deliverables: [
          'Dedicated containerized WhisperX server on private GPU or cloud instance',
          'Automated file-drop pipeline (Google Drive / Nextcloud / local folder)',
          'Speaker-labeled templated outputs matching legal/corporate formats',
          'Up to 20 hours of processed audio included per month',
          'REST API endpoint for direct software/CRM integration'
        ]
      },
      enterprise: {
        price: 2000,
        name: 'Premium / Air-Gapped GPU Mesh',
        deliveryDays: '7 Days + Monthly Retainer',
        revisions: 'Dedicated Engineer',
        description: 'Dedicated on-prem GPU deployment + full system integration (CRM/DMS) + unlimited processing + custom formatting rules ($399–699/mo).',
        deliverables: [
          '100% on-premise air-gapped GPU workstation setup (NVIDIA RTX)',
          'Zero cloud egress guarantee (HIPAA, GDPR, Attorney-Client privilege safe)',
          'Direct integration with legal practice management or electronic health records',
          'Custom punctuation, redaction, and multi-speaker alignment rules',
          'Ongoing model updates, CUDA driver tuning, and fair-use unlimited processing'
        ]
      }
    },

    simulation: {
      type: 'speech-diarization',
      headline: 'Live Telemetry: WhisperX Phoneme Alignment & Pyannote Diarization',
      steps: [
        { time: '11:15:02', event: 'Audio Ingest', detail: 'Received 64-minute court deposition WAV (24-bit, 48kHz).' },
        { time: '11:15:35', event: 'Batched ASR Completed', detail: 'Whisper large-v2 batched inference finished in 33 seconds (116x real-time).' },
        { time: '11:15:48', event: 'Diarization Clustered', detail: 'Identified 3 distinct vocal profiles: [Deponent, Attorney, Judge].' },
        { time: '11:15:52', event: 'Timestamped Delivery', detail: 'Exported speaker-separated .docx and .srt with 100% word-level accuracy.' }
      ],
      metrics: {
        slaDelivery: '70x–110x Real-Time',
        vmIsolation: 'Air-Gapped GPU',
        monthlyRetainer: '$199–699/mo'
      }
    },

    openSourceStack: [
      { name: 'WhisperX', role: 'Batched Automatic Speech Recognition & Phoneme Alignment' },
      { name: 'Pyannote Audio', role: 'Neural Speaker Diarization & Voiceprint Clustering' },
      { name: 'Faster-Whisper / CTranslate2', role: 'Quantized High-Throughput GPU Inference Engine' },
      { name: 'NVIDIA CUDA', role: 'Hardware-Accelerated Tensor Core Compute' }
    ]
  },

  // ─────────────────────────────────────────────────────────────
  // B2B SOLUTION PRODUCT 4: PIPECAT (pipecat-ai/pipecat)
  // ─────────────────────────────────────────────────────────────
  {
    id: 'pipecat-voice',
    slug: 'pipecat-voice',
    shortName: 'Pipecat Voice Agent',
    roleTitle: 'Ultra-Low Latency 24/7 Voice AI Phone & Browser Agent',
    outcomeHeadline: '24/7 AI Phone Receptionist That Answers Calls, Qualifies Leads & Books in 600ms',
    tagline: 'Never lose another customer to an unanswered phone call. Conversational voice AI that sounds human, checks availability, and transfers calls in real time.',
    badge: 'Sub-800ms Voice Orchestration',
    badgeColor: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/30',
    category: 'Voice AI & Telephony Automation',
    accentColor: 'from-emerald-500 via-teal-500 to-indigo-500',
    borderColor: 'border-emerald-500/30 hover:border-emerald-500/60',
    iconColor: 'text-emerald-400',
    iconName: 'PhoneCall',
    videoSrc: mediaUrl('/videos/008_Prompt-Isometric-3D-dark-mode-network-diagram-inte_a.mp4'),

    fiverr: {
      gigTitle: 'I will create a real-time AI phone agent for your business using Pipecat—never miss another call',
      category: 'AI Services > AI Voice Agents',
      searchTags: ['Pipecat', 'AI Phone Agent', 'Twilio Voice', 'Voicebot', 'AI Receptionist'],
      videoThumbnailHook: '“Call this live AI agent: 600ms latency, books appointments, transfers to human”',
      url: 'https://www.fiverr.com/terrancefisher',
    },
    upwork: {
      projectTitle: 'I will build a 24/7 AI voice agent that answers calls, books appointments, and captures leads',
      catalogCategory: 'AI & Machine Learning > Conversational Voice AI',
      badge: 'Upwork Project Catalog Ready',
      url: 'https://www.upwork.com/freelancers/~0120e0f42c1adb16f6',
    },

    problem: 'Local service businesses (dentists, med spas, HVAC, legal) miss 25–40% of inbound calls after hours or during peak rushes. Missed callers contact the next Google Maps competitor within 90 seconds.',
    outcome: 'A dedicated Pipecat voice pipeline orchestrating Deepgram (STT) + Claude/OpenAI (LLM) + Cartesia/ElevenLabs (TTS) over Twilio or WebRTC. Answers on ring 1, speaks with 500–800ms latency, books appointments to your calendar, and transfers VIPs.',

    pricing: {
      starter: {
        price: 950,
        name: 'Basic / Web Voice Assistant',
        deliveryDays: '4 Days',
        revisions: 2,
        description: 'Browser-based real-time voice assistant: FAQ answering + lead capture widget + 1 conversational scenario ($149–249/mo retainer option).',
        deliverables: [
          'Pipecat WebRTC browser voice assistant widget for client website',
          'Deepgram Nova-2 speech-to-text + Cartesia low-latency voice synthesis',
          'Custom knowledge-base prompt answering business FAQs and pricing',
          'Lead capture form with instant email / Telegram dispatch',
          'Self-hosted Python backend deployment on Linux VPS'
        ]
      },
      growth: {
        price: 2500,
        name: 'Standard / 24/7 Phone Agent',
        popular: true,
        deliveryDays: '7 Days',
        revisions: 'Unlimited',
        description: 'Full phone AI agent: Twilio integration + calendar appointment booking + CRM webhook sync + human warm transfer ($299–499/mo retainer).',
        deliverables: [
          'Direct Twilio SIP / AudioStream phone integration on client phone number',
          'Automated live calendar slot lookup & 2-way booking (Cal.com / Google Calendar)',
          'Context-aware lead qualification questions & instant CRM sync',
          'Emergency live human call transfer protocol when requested',
          '1,000 monthly interaction minutes configured (~$90–140 underlying API cost)',
          'Full test recording suite and prompt refinement'
        ]
      },
      enterprise: {
        price: 5500,
        name: 'Premium / Multi-Scenario Telephony Fleet',
        deliveryDays: '14 Days + Monthly Retainer',
        revisions: 'Dedicated Architect',
        description: 'Multi-scenario voice fleet + custom CRM knowledge base + call analytics dashboard + monthly conversation optimization ($599–999/mo).',
        deliverables: [
          'Multi-scenario routing (New Leads, Existing Clients, Billing, Emergencies)',
          'Deep bi-directional CRM integration (Odoo 18 / Salesforce / PostgreSQL)',
          'Live transcription & call recording storage with searchable audit trail',
          'Executive analytics dashboard: call duration, resolution rate, booking conversions',
          'Monthly conversation latency & objection-handling prompt tuning',
          '24/7 telephony watchdog monitoring with automatic fallback forwarding'
        ]
      }
    },

    simulation: {
      type: 'voice-pipeline',
      headline: 'Live Telemetry: Pipecat Voice Pipeline & Twilio AudioStream',
      steps: [
        { time: '18:42:01', event: 'Inbound Phone Call', detail: 'Caller: +1 (512) ***-8921 on primary line. Twilio stream connected.' },
        { time: '18:42:02', event: 'Voice Greeting Dispatched', detail: 'Cartesia TTS streamed greeting with 480ms round-trip latency.' },
        { time: '18:42:15', event: 'Intent Extracted', detail: 'Caller requested emergency dental checkup for tomorrow morning.' },
        { time: '18:42:24', event: 'Calendar Hold Booked', detail: 'Reserved slot 09:30 AM in Google Calendar; SMS confirmation sent.' }
      ],
      metrics: {
        slaDelivery: '500–800ms Round-Trip',
        vmIsolation: 'Dedicated WebRTC/SIP Worker',
        monthlyRetainer: '$149–999/mo'
      }
    },

    openSourceStack: [
      { name: 'Pipecat', role: 'Real-Time Asynchronous Voice Pipeline Framework' },
      { name: 'Twilio Media Streams', role: 'Bi-Directional Telephony Audio Ingestion' },
      { name: 'Deepgram Nova-2', role: 'Sub-300ms Streaming Speech-to-Text' },
      { name: 'Cartesia / ElevenLabs', role: 'Hyper-Realistic Low-Latency Neural Text-to-Speech' }
    ]
  },

  // ─────────────────────────────────────────────────────────────
  // B2B SOLUTION PRODUCT 5: DOCLING (docling-project/docling)
  // ─────────────────────────────────────────────────────────────
  {
    id: 'docling-document-rag',
    slug: 'docling-document-rag',
    shortName: 'Docling Document RAG',
    roleTitle: 'Layout-Aware Structured Document Parser & RAG Data Engine',
    outcomeHeadline: 'Convert Unstructured PDFs, Contracts & Financial Reports into 93.6% Accurate AI Data',
    tagline: 'Stop feeding garbage into your RAG systems. Docling preserves table hierarchy, multi-column reading order, and mathematical formulas locally with zero cloud leakage.',
    badge: 'IBM Research Layout-Aware Parsing',
    badgeColor: 'text-amber-400 bg-amber-500/10 border-amber-500/30',
    category: 'Document AI & Enterprise RAG',
    accentColor: 'from-amber-500 via-orange-500 to-red-500',
    borderColor: 'border-amber-500/30 hover:border-amber-500/60',
    iconColor: 'text-amber-400',
    iconName: 'FileText',
    videoSrc: mediaUrl('/videos/003_DeepTutor-Platform-Feature-Graphic_a.mp4'),

    fiverr: {
      gigTitle: 'I will turn your unstructured documents into AI-ready structured data with layout-aware parsing',
      category: 'AI Services > Data Processing & RAG',
      searchTags: ['Docling', 'PDF to Markdown', 'RAG Pipeline', 'TableFormer', 'Document OCR'],
      videoThumbnailHook: '“Why standard PDF extractors fail on tables and how Docling extracts them cleanly”',
      url: 'https://www.fiverr.com/terrancefisher',
    },
    upwork: {
      projectTitle: 'I will convert your PDFs, contracts, and financial reports into structured Markdown/JSON for RAG',
      catalogCategory: 'AI & Machine Learning > Data Extraction & RAG',
      badge: 'Upwork Project Catalog Ready',
      url: 'https://www.upwork.com/freelancers/~0120e0f42c1adb16f6',
    },

    problem: 'Generic PDF text extractors scramble multi-column layouts, shred complex tables into unreadable text strings, and lose headers. Feeding this into LLMs produces hallucinations and failed audits.',
    outcome: 'Docling with TableFormer layout intelligence. Converts complex PDFs, DOCX, XLSX, and scanned contracts into clean Markdown and structured JSON, preserving 93.6% table accuracy. 100% on-premise execution for strict compliance.',

    pricing: {
      starter: {
        price: 400,
        name: 'Basic / Batch Structuring',
        deliveryDays: '3 Days',
        revisions: 2,
        description: 'One-time batch conversion of up to 500 pages + structured Markdown/JSON output + quality extraction report.',
        deliverables: [
          'Batch parsing of up to 500 pages of complex PDFs or scanned forms',
          'TableFormer table preservation with cell-level Markdown formatting',
          'Multi-column reading order reconstruction & heading hierarchy',
          'Structured JSON schema export for vector databases or databases',
          'Quality audit report highlighting extracted key-value pairs'
        ]
      },
      growth: {
        price: 1400,
        name: 'Standard / RAG Ingestion Endpoint',
        popular: true,
        deliveryDays: '5 Days',
        revisions: 'Unlimited',
        description: 'Deploy docling-serve endpoint + automated upload/convert workflow + ≤5,000 pages/month + chunking optimization ($199–349/mo retainer).',
        deliverables: [
          'docling-serve FastAPI container deployment with local model weights',
          'Automated document ingestion watcher (Nextcloud / Google Drive / S3)',
          'Smart chunking tuned specifically for Qdrant / Pinecone / Chroma vector stores',
          'Up to 5,000 pages/month processed at zero software license fees',
          'MCP endpoint integration for direct access from Claude Code & Cursor'
        ]
      },
      enterprise: {
        price: 3200,
        name: 'Premium / Air-Gapped Knowledge Pipeline',
        deliveryDays: '7 Days + Monthly Retainer',
        revisions: 'Dedicated Architect',
        description: 'Custom parsing pipeline + integration with client RAG/knowledge base + fair-use unlimited pages + monthly sampling ($399–699/mo).',
        deliverables: [
          'Full enterprise RAG pipeline: Docling parser + Embedding model + Hybrid search',
          'Air-gapped on-premise GPU acceleration (sub-second per complex page)',
          'Custom regex & schema validators for proprietary financial/legal document types',
          'Direct sync into client ERP (Odoo 18), DMS, or legal research portal',
          'Continuous accuracy calibration & model checkpoint maintenance'
        ]
      }
    },

    simulation: {
      type: 'document-parsing',
      headline: 'Live Telemetry: Docling TableFormer Engine & Layout Reconstructor',
      steps: [
        { time: '14:02:10', event: 'PDF Ingestion', detail: 'Received 84-page 10-K filing with complex financial tables.' },
        { time: '14:02:18', event: 'Layout Decomposed', detail: 'TableFormer recognized 16 balance sheet tables; cell boundaries mapped.' },
        { time: '14:02:24', event: 'Markdown Generated', detail: 'Heading levels h1-h4 verified; footnotes bound to parent line items.' },
        { time: '14:02:26', event: 'RAG Chunks Emitted', detail: 'Synthesized 210 semantically complete chunks; indexed into Qdrant vector DB.' }
      ],
      metrics: {
        slaDelivery: '93.6% Table Accuracy',
        vmIsolation: '100% Local OCR & VLM',
        monthlyRetainer: '$199–699/mo'
      }
    },

    openSourceStack: [
      { name: 'Docling', role: 'Layout-Aware Document Processing Framework (IBM Research)' },
      { name: 'TableFormer', role: 'State-of-the-Art Neural Table Extraction Model' },
      { name: 'FastAPI / docling-serve', role: 'Containerized High-Concurrency Parsing Microservice' },
      { name: 'Qdrant / Chroma', role: 'Downstream Vector Database for Semantic RAG Search' }
    ]
  },

  // ─────────────────────────────────────────────────────────────
  // B2B SOLUTION PRODUCT 6: COMFYUI (comfyanonymous/ComfyUI)
  // ─────────────────────────────────────────────────────────────
  {
    id: 'comfyui-visual',
    slug: 'comfyui-visual',
    shortName: 'ComfyUI Creative Engine',
    roleTitle: 'Node-Based Generative Visual & Video Content Pipeline',
    outcomeHeadline: 'Automate Product Photography, Ad Creatives & Video Content with Custom ComfyUI Workflows',
    tagline: 'Stop paying for endless photoshoots and generic stock photos. Build a repeatable, brand-locked visual generation pipeline with SDXL, FLUX, and open video models.',
    badge: 'Node-Based Diffusion Pipeline',
    badgeColor: 'text-cyan-400 bg-cyan-500/10 border-cyan-500/30',
    category: 'Generative Media & Ad Asset Automation',
    accentColor: 'from-cyan-500 via-teal-500 to-indigo-500',
    borderColor: 'border-cyan-500/30 hover:border-cyan-500/60',
    iconColor: 'text-cyan-400',
    iconName: 'Palette',
    videoSrc: mediaUrl('/videos/004_Prompt-3D-isometric-illustration-of-a-futuristic-A_a.mp4'),

    fiverr: {
      gigTitle: 'I will create a repeatable AI image generation pipeline for your ecommerce or social media visuals',
      category: 'AI Services > AI Image & Video Generation',
      searchTags: ['ComfyUI', 'FLUX LoRA', 'AI Product Photography', 'Stable Diffusion', 'AI Ad Creative'],
      videoThumbnailHook: '“How this e-commerce brand generated 200 product scene photos without a camera”',
      url: 'https://www.fiverr.com/terrancefisher',
    },
    upwork: {
      projectTitle: 'I will build a custom ComfyUI workflow for automated product photography and ad creatives',
      catalogCategory: 'AI & Machine Learning > Generative Media Pipelines',
      badge: 'Upwork Project Catalog Ready',
      url: 'https://www.upwork.com/freelancers/~0120e0f42c1adb16f6',
    },

    problem: 'Commercial product photography costs $1,500–$5,000 per shoot with 3-week lead times. Ad creative fatigue forces brands to test 20+ visual variants weekly, burning creative budgets.',
    outcome: 'A modular ComfyUI visual pipeline with ControlNet, IP-Adapter, and FLUX/SDXL models. Generate photorealistic lifestyle scenes, model outfit changes, and short video clips for your exact product catalog for pennies per asset.',

    pricing: {
      starter: {
        price: 550,
        name: 'Basic / Single Workflow',
        deliveryDays: '3 Days',
        revisions: 2,
        description: '1 Custom workflow (product scene or ad creative) + 20 delivered test images + parameter tuning guide ($49–79/mo retainer option).',
        deliverables: [
          '1 Tailored ComfyUI JSON workflow (Product Scene or Lifestyle Background)',
          'Product mask / ControlNet setup to preserve exact product packaging',
          '20 Initial high-resolution generated visual assets for client review',
          'Installation script for RunPod cloud GPU or local RTX workstation',
          'Quick-start operator guide for client team'
        ]
      },
      growth: {
        price: 1600,
        name: 'Standard / Multi-Workflow Studio',
        popular: true,
        deliveryDays: '6 Days',
        revisions: 'Unlimited',
        description: '2–3 Production workflows (variants + ad angles + style LoRA) + ≤100 assets/mo + brand style lock ($199–349/mo retainer).',
        deliverables: [
          '3 Production workflows: Product Staging, Seasonal Ads, and Social Banners',
          'Custom style LoRA trained on client brand aesthetic and lighting guidelines',
          'Batch processing script generating 50+ variants from a single CSV or catalog',
          'Up to 100 final polished visual assets included per month',
          'High-speed cloud GPU setup (RunPod RTX 4090 at ~$0.34/hr)'
        ]
      },
      enterprise: {
        price: 3800,
        name: 'Premium / Autonomous Video & Ad Engine',
        deliveryDays: '10 Days + Monthly Retainer',
        revisions: 'Dedicated Creative Technologist',
        description: 'Custom video-generation pipeline (Wan/Hunyuan) + API endpoint + monthly asset package (≤300 images / 20 videos) ($499–899/mo).',
        deliverables: [
          'Advanced diffusion video pipeline (Wan2.1 / LTX-Video / Hunyuan Video)',
          'REST API endpoint for headless generation triggered by CRM or webhooks',
          'Monthly delivery package: up to 300 ad images + 20 short-form video hooks',
          'Continuous model and checkpoint upgrades (FLUX.1 Schnell, ControlNet v1.1)',
          'Dedicated cloud GPU orchestration with automated sleep/wake cost control'
        ]
      }
    },

    simulation: {
      type: 'generative-pipeline',
      headline: 'Live Telemetry: ComfyUI Node Execution & FLUX Diffusion Graph',
      steps: [
        { time: '16:20:00', event: 'Catalog SKU Ingest', detail: 'Loaded product PNG: Organic Coffee Tumbler with transparent alpha.' },
        { time: '16:20:04', event: 'ControlNet Depth Extracted', detail: 'Canny + Depth map generated to lock tumbler geometry & logo integrity.' },
        { time: '16:20:18', event: 'FLUX.1 Diffusion Batch', detail: 'Synthesized 4 scenes: Nordic kitchen, modern office, mountain summit, cafe.' },
        { time: '16:20:25', event: 'Upscale & Color Grade', detail: 'Ultimate SD Upscale to 4K resolution; contrast calibrated to brand palette.' }
      ],
      metrics: {
        slaDelivery: '7.2s / Generation',
        vmIsolation: 'Dedicated RTX 4090',
        monthlyRetainer: '$49–899/mo'
      }
    },

    openSourceStack: [
      { name: 'ComfyUI', role: 'Node-Based Graph Execution Engine for Diffusion Models' },
      { name: 'FLUX.1 / SDXL', role: 'State-of-the-Art Open Weight Image Generation Models' },
      { name: 'ControlNet & IP-Adapter', role: 'Pixel-Level Geometry & Identity Preservation Controls' },
      { name: 'Wan2.1 / Hunyuan Video', role: 'Open Diffusion Video Generation Architectures' }
    ]
  },

  // ─────────────────────────────────────────────────────────────
  // B2B SOLUTION PRODUCT 7: BROWSER-USE (browser-use/browser-use)
  // ─────────────────────────────────────────────────────────────
  {
    id: 'browser-use-agent',
    slug: 'browser-use-agent',
    shortName: 'Browser-Use Agent',
    roleTitle: 'Autonomous AI Browser Operator for Zero-API Web Workflows',
    outcomeHeadline: 'Automate Repetitive Web Portal Tasks, Form Filling & Scraping Without Writing APIs',
    tagline: 'An AI agent that drives Chrome just like a human: logs into partner portals, fills complex forms, navigates CAPTCHAs, and synchronizes data with zero fragile CSS selectors.',
    badge: 'Zero-API Web Orchestration',
    badgeColor: 'text-indigo-400 bg-indigo-500/10 border-indigo-500/30',
    category: 'Web Automation & Portal Operations',
    accentColor: 'from-indigo-500 via-blue-500 to-cyan-500',
    borderColor: 'border-indigo-500/30 hover:border-indigo-500/60',
    iconColor: 'text-indigo-400',
    iconName: 'Users',
    videoSrc: mediaUrl('/videos/006_Prompt-Modern-3D-infographic-concept-showing-autom_a.mp4'),

    fiverr: {
      gigTitle: 'I will automate your data entry, form filling, and web scraping with an AI browser agent',
      category: 'AI Services > AI Agents & Web Automation',
      searchTags: ['Browser-Use', 'Web Automation', 'AI Agent', 'No-API Scraping', 'RPA'],
      videoThumbnailHook: '“Watch an AI log into a supplier portal and download 50 invoices in 3 minutes”',
      url: 'https://www.fiverr.com/terrancefisher',
    },
    upwork: {
      projectTitle: 'I will build an AI browser agent that automates repetitive web workflows without APIs',
      catalogCategory: 'AI & Machine Learning > Browser Agents & RPA',
      badge: 'Upwork Project Catalog Ready',
      url: 'https://www.upwork.com/freelancers/~0120e0f42c1adb16f6',
    },

    problem: 'Millions of business processes live in legacy portals (supplier extranets, insurance claims, government filings, directories) with no public API. Staff spend 20+ hours a week manually copy-pasting.',
    outcome: 'Browser-Use driven by Claude 3.7 or GPT-4o. The AI sees the DOM, reasons through clicks, solves CAPTCHAs via residential proxies, and pipes data directly into your Google Sheets, CRM, or PostgreSQL database.',

    pricing: {
      starter: {
        price: 650,
        name: 'Basic / Single Portal Flow',
        deliveryDays: '3 Days',
        revisions: 2,
        description: '1 Core web workflow (e.g. data extraction or form submission) + local/cloud browser setup + 10 test runs ($99–149/mo retainer option).',
        deliverables: [
          '1 Automated browser agent script (Python / TypeScript Browser-Use)',
          'Local Chrome CDP or cloud browser integration ($0.02/hr execution)',
          'Form filling or table scraping logic with structured CSV/JSON output',
          'Error detection and automatic retry logic',
          '10 Supervised trial runs with verified output validation'
        ]
      },
      growth: {
        price: 1600,
        name: 'Standard / Multi-Flow Fleet',
        popular: true,
        deliveryDays: '6 Days',
        revisions: 'Unlimited',
        description: '2–3 Workflows + error handling/retry logic + 2-way sync to Google Sheets/CRM + ≤200 runs/month ($199–349/mo retainer).',
        deliverables: [
          '3 Cross-portal workflows (e.g., Prospecting, Portal Invoicing, Claims Filing)',
          'Residential proxy integration & anti-detection stealth configuration',
          'Bi-directional sync to Google Sheets, Airtable, or Odoo 18 CRM',
          'Scheduled cron automation running headlessly on VPS',
          'Telegram / Slack failure notification webhook integration',
          'Up to 200 automated runs/month managed & monitored'
        ]
      },
      enterprise: {
        price: 3500,
        name: 'Premium / Autonomous Enterprise RPA',
        deliveryDays: '10 Days + Monthly Retainer',
        revisions: 'Dedicated RPA Architect',
        description: 'Custom multi-step cross-system agent + monitoring & self-healing + ≤1,000 runs/month + maintenance ($399–699/mo).',
        deliverables: [
          'Multi-agent browser mesh with automated vision inspection',
          'Self-healing navigation that adapts when target website layouts change',
          'Enterprise credential vault integration (Bitwarden / AWS Secrets Manager)',
          'Up to 1,000 automated runs/month with detailed execution logs and video replays',
          'Continuous maintenance: fast updates when external portals update their UI',
          '24/7 priority SLA support for business-critical operations'
        ]
      }
    },

    simulation: {
      type: 'browser-agent',
      headline: 'Live Telemetry: Browser-Use Headless CDP Agent & DOM Traversal',
      steps: [
        { time: '13:00:01', event: 'Task Triggered', detail: 'Agent instructed: "Download Q3 vendor invoices from SupplierHub portal".' },
        { time: '13:00:05', event: 'Stealth Login Completed', detail: 'Authenticated via 2FA token; residential proxy routed through US East.' },
        { time: '13:00:22', event: 'DOM Navigation & Paging', detail: 'Identified 18 invoice PDF links across 3 pages; extracted amounts & invoice IDs.' },
        { time: '13:00:41', event: 'Data Sync & Dispatched', detail: 'Downloaded 18 PDFs to secure S3 bucket; pushed summary table to Odoo 18.' }
      ],
      metrics: {
        slaDelivery: '4.5 hrs saved / run',
        vmIsolation: 'Headless Sandboxed Chrome',
        monthlyRetainer: '$99–699/mo'
      }
    },

    openSourceStack: [
      { name: 'Browser-Use', role: 'LLM-Powered Autonomous Browser Automation Framework' },
      { name: 'Chrome DevTools Protocol (CDP)', role: 'Low-Level Headless Browser Telemetry & Control' },
      { name: 'Claude 3.7 / GPT-4o', role: 'Visual Vision & Action Space Reasoning Engine' },
      { name: 'Residential Proxies', role: 'Zero-Block Rotating IP & Anti-Bot Infrastructure' }
    ]
  },

  // ─────────────────────────────────────────────────────────────
  // B2B SOLUTION PRODUCT 8: CLAUDE FINANCE (anthropics/financial-services)
  // ─────────────────────────────────────────────────────────────
  {
    id: 'claude-finance-agents',
    slug: 'claude-finance-agents',
    shortName: 'Claude Finance Agents',
    roleTitle: 'Anthropic Official Financial Services Agent Suite & Integration',
    outcomeHeadline: 'Compress Pitchbook Creation, Earnings Analysis & KYC from Days to Hours',
    tagline: 'Anthropic’s official open-source package of 10 ready-to-use financial agent templates. Connected directly to your firm’s models, pitchbooks, and compliance workflows.',
    badge: 'Anthropic Official Architecture',
    badgeColor: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/30',
    category: 'FinTech & Quantitative AI Advisory',
    accentColor: 'from-emerald-500 via-teal-500 to-indigo-500',
    borderColor: 'border-emerald-500/30 hover:border-emerald-500/60',
    iconColor: 'text-emerald-400',
    iconName: 'Briefcase',
    videoSrc: mediaUrl('/videos/005_AI-Automation-ROI-Analytics-Concept_a.mp4'),

    fiverr: {
      gigTitle: 'I will set up Claude finance agents to automate pitchbook drafting, earnings review, and KYC screening',
      category: 'AI Services > Financial AI Systems',
      searchTags: ['Claude Finance', 'Pitchbook Automation', 'Earnings Review', 'KYC Screening', 'Financial Modeling'],
      videoThumbnailHook: '“How boutique PE firms use Anthropic’s financial agents to build pitchbooks in 2 hours”',
      url: 'https://www.fiverr.com/terrancefisher',
    },
    upwork: {
      projectTitle: 'I will configure Anthropic’s financial-services AI agents for your investment banking, equity research, or wealth management workflow',
      catalogCategory: 'Financial Consulting > AI Automation & Modeling',
      badge: 'Upwork Project Catalog Ready',
      url: 'https://www.upwork.com/freelancers/~0120e0f42c1adb16f6',
    },

    problem: 'Junior investment banking and equity research analysts work 80-hour weeks manually copy-pasting numbers between 10-Ks, Excel models, and PowerPoint pitchbooks. High burnout, high error risk.',
    outcome: 'Anthropic’s 10 official financial agent templates customized for your firm. Agents read filings, pull comps, update DCF models, draft earnings summaries, and execute KYC compliance checks directly inside Claude Code/Cowork.',

    pricing: {
      starter: {
        price: 1950,
        name: 'Basic / Single Agent Setup',
        deliveryDays: '5 Days',
        revisions: 2,
        description: 'Installation and configuration of 1 agent (e.g. Earnings Review or KYC Screening) + client data connection + walkthrough ($199–399/mo retainer option).',
        deliverables: [
          'Anthropic Financial Services plugin installation in Claude Code / Cowork environment',
          'Configuration of 1 specific agent (Earnings Analysis or KYC Screening)',
          'Local directory connector setup for client financial models and filings',
          'Custom prompt tuning matching your firm’s research-note formatting',
          '1-hour live workflow walkthrough and analyst onboarding session'
        ]
      },
      growth: {
        price: 5500,
        name: 'Standard / Multi-Agent Banking Fleet',
        popular: true,
        deliveryDays: '10 Days',
        revisions: 'Unlimited',
        description: '2–3 Agents + firm-specific templates + Excel/PowerPoint output format alignment + team training ($499–899/mo retainer).',
        deliverables: [
          'Configuration of 3 core agents (Pitchbook Creator, Earnings Review, GL Reconciliation)',
          'Custom template alignment for Comps analysis & transaction overviews',
          'Excel model update protocols with automated formula integrity validation',
          'Full team training (up to 10 analysts/associates) with hands-on practice prompts',
          'Security & compliance data boundary audit (air-gapped local directories)'
        ]
      },
      enterprise: {
        price: 12500,
        name: 'Premium / Full Firm Financial Mesh',
        deliveryDays: '21 Days + Monthly Retainer',
        revisions: 'Senior Financial Technologist',
        description: 'Custom agent development + multi-role workflows + enterprise integration (CRM / data warehouse) + monthly review ($999–2,000/mo).',
        deliverables: [
          'Enterprise deployment across all 10 financial roles (IB, PE, Equity Research, Wealth Mgmt)',
          'Integration with Bloomberg, FactSet, or proprietary SQL data warehouses via MCP',
          'Multi-stage compliance and human-in-the-loop sign-off verification gates',
          'Monthly agent performance review, token usage optimization, and prompt refactoring',
          'Dedicated senior financial engineer available for quarterly earnings season surge support'
        ]
      }
    },

    simulation: {
      type: 'financial-analysis',
      headline: 'Live Telemetry: Claude Finance Agent & Pitchbook Modeling Synthesizer',
      steps: [
        { time: '07:30:11', event: 'Earnings Release Ingest', detail: 'Parsed Q3 10-Q filing & press release for Target Logistics Corp.' },
        { time: '07:30:42', event: 'Guidance Diff Calculated', detail: 'Identified revised FY26 EBITDA guidance: +$14.2M (+4.6% vs consensus).' },
        { time: '07:31:15', event: 'Financial Model Updated', detail: 'Updated cell F42 in valuation workbook; recalculated 5-year DCF target price.' },
        { time: '07:32:00', event: 'Research Note Drafted', detail: 'Generated 2-page first draft research note formatted to firm publication style.' }
      ],
      metrics: {
        slaDelivery: '1.8 mins to Draft',
        vmIsolation: 'Air-Gapped Vault',
        monthlyRetainer: '$199–2,000/mo'
      }
    },

    openSourceStack: [
      { name: 'Anthropic Financial Services', role: 'Official Financial Agent Reference Architecture' },
      { name: 'Claude Code / Cowork', role: 'Agentic Execution Environment with File & Terminal Access' },
      { name: 'Claude 3.7 Sonnet', role: 'Advanced Financial Reasoning & Quantitative Precision' },
      { name: 'Model Context Protocol (MCP)', role: 'Secure Local File & Database Boundary Brokering' }
    ]
  },

  // =========================================================================
  // TECHSTARZ 101 SUITE: HERMES AGENT
  // =========================================================================
  {
    id: 'hermes-agent',
    slug: 'hermes-agent',
    shortName: 'Hermes Agent',
    roleTitle: 'Self-Evolving Autonomous Agent Core',
    outcomeHeadline: 'Autonomous Agent with Built-In Learning Loop, DSPy Evolution & Multi-Platform Gateway',
    tagline: 'Runs on VPS, clusters, or local terminals. Learns skills from experience and connects Telegram, Discord, Slack, and CLI.',
    badge: 'Self-Improving Autonomous Agent',
    badgeColor: 'text-amber-400 bg-amber-500/10 border-amber-500/30',
    category: 'Autonomous Multi-Agent Systems',
    accentColor: 'from-amber-500 via-orange-500 to-red-500',
    borderColor: 'border-amber-500/30 hover:border-amber-500/60',
    iconColor: 'text-amber-400',
    iconName: 'Cpu',
    problem: 'Traditional AI agents suffer from context rot, lack self-improvement loops, and cannot persist learnings across sessions without human reprogramming.',
    outcome: 'Hermes Agent features a closed learning loop, autonomous skill generation via DSPy & GEPA, SQLite FTS5 cross-session recall, and multi-channel messaging gateway.',
    pricing: {
      starter: {
        price: 490,
        name: 'Single Node / VPS Instance',
        deliveryDays: '2 Days',
        revisions: 2,
        description: 'Single-instance Hermes Agent deployed on Hostinger VPS with Telegram/Discord gateway and OpenRouter/Gemini routing.',
        deliverables: [
          'Turnkey VPS Installation on Hostinger KVM',
          'Telegram / Discord Gateway Integration',
          'FTS5 SQLite Long-Term Memory Setup',
          'Custom Skill Scaffolding'
        ]
      },
      growth: {
        price: 1850,
        name: 'Enterprise Fleet & DSPy Tuning',
        popular: true,
        deliveryDays: '7 Days',
        revisions: 'Unlimited',
        description: 'Full multi-platform cluster with DSPy prompt optimization, custom toolsets via MCP, and automated cron scheduling.',
        deliverables: [
          'Multi-Platform Deployment (Telegram + Slack + CLI)',
          'DSPy & Genetic-Pareto Prompt Optimization (GEPA)',
          'Custom Enterprise MCP Tool Registration',
          'Natural Language Scheduled Tasks & Delivery'
        ]
      },
      enterprise: {
        price: 4900,
        name: 'Sovereign Infrastructure Mesh',
        deliveryDays: '14 Days',
        revisions: 'Dedicated Architect',
        description: 'Air-gapped on-premise deployment, model distillation pipeline, and full zero-cloud-rent configuration.',
        deliverables: [
          'Air-gapped Local Server Deployment',
          'Trajectory Recording & Model Distillation Pipeline',
          'Custom Local LLM Backend (Ollama / vLLM)',
          'SLA 99.9% Uptime Support & Quarterly Audits'
        ]
      }
    },
    openSourceStack: [
      { name: 'Hermes Agent Core', role: 'Autonomous Multi-Turn Agent Loop' },
      { name: 'Nous Research DSPy/GEPA', role: 'Prompt & Skill Evolution Engine' },
      { name: 'SQLite FTS5', role: 'Sub-Millisecond Semantic & Keyword Memory' },
      { name: 'Model Context Protocol (MCP)', role: 'Standardized Tool Integration Bus' }
    ]
  },

  // =========================================================================
  // TECHSTARZ 101 SUITE: OPENMAUSBOT
  // =========================================================================
  {
    id: 'openmausbot',
    slug: 'openmausbot',
    shortName: 'OpenMausBot',
    roleTitle: 'Local-First Multi-Agent Team Workspace',
    outcomeHeadline: 'Desktop & Web Agent Workspace with Computer-Use Automation & Sandbox VMs',
    tagline: 'Run a team of specialized AI bots in a chat interface with native desktop control, secure sandboxing, and routine automation.',
    badge: 'Desktop & Web Team Workspace',
    badgeColor: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/30',
    category: 'Autonomous Multi-Agent Systems',
    accentColor: 'from-emerald-500 via-teal-500 to-cyan-500',
    borderColor: 'border-emerald-500/30 hover:border-emerald-500/60',
    iconColor: 'text-emerald-400',
    iconName: 'Users',
    problem: 'Coordinating multiple AI agents across scattered browser tabs and terminal windows creates fragmentation and lacks unified audit logs.',
    outcome: 'OpenMausBot provides a desktop and web app where each bot has its own model, memory, cloud computer, and computer-use automation.',
    pricing: {
      starter: {
        price: 390,
        name: 'Local Desktop Setup',
        deliveryDays: '2 Days',
        revisions: 2,
        description: 'OpenMausBot desktop workspace configured on Windows/macOS with local engine pairing.',
        deliverables: [
          'Electron Desktop Shell & Web Server Provisioning',
          'Claude Code & Codex Local Engine Pairing',
          'Basic Computer-Use Automation (CUA) Profiles',
          'Routine Scheduling Configuration'
        ]
      },
      growth: {
        price: 1550,
        name: 'Multi-Agent Team Fleet',
        popular: true,
        deliveryDays: '5 Days',
        revisions: 'Unlimited',
        description: 'Multi-bot fleet setup with sandboxed microVMs, browser execution lanes, and Tailscale remote access.',
        deliverables: [
          'Full Agent Team Roster Setup (Researcher, Coder, Chief of Staff)',
          'E2B / Daytona Isolated MicroVM Sandboxing',
          'Browser-Live Automated Web Interaction Lane',
          'Tailscale HTTPS Remote Access Proxy'
        ]
      },
      enterprise: {
        price: 4200,
        name: 'Private Enterprise Workspace',
        deliveryDays: '10 Days',
        revisions: 'Full Team Training',
        description: 'Custom team policies, audit logs, credential management, and role-based permissions.',
        deliverables: [
          'Enterprise Organization Library & Preset Sharing',
          'Strict Command Allowlist & Safety Floor Gates',
          'Multi-Seat Local VM Resource Pool',
          'Complete Team Onboarding & Playbook Documentation'
        ]
      }
    },
    openSourceStack: [
      { name: 'OpenMausBot', role: 'Local-First Chat & Swarm UI' },
      { name: 'Electron & Vite', role: 'Cross-Platform Native Desktop & Web Core' },
      { name: 'Computer-Use Automation (CUA)', role: 'Screen Inspection & Pointer Control' },
      { name: 'pnpm Workspaces', role: 'Modular High-Performance Monorepo Architecture' }
    ]
  },

  // =========================================================================
  // TECHSTARZ 101 SUITE: SYNTHESIA STUDIO CLONE
  // =========================================================================
  {
    id: 'synthesia-studio',
    slug: 'synthesia-studio',
    shortName: 'Synthesia Studio',
    roleTitle: 'Autonomous AI Video Studio & Neural Dubbing Hub',
    outcomeHeadline: '4K Photorealistic Avatars, AI Storyboarding & 130+ Language Voice Timbre Cloning',
    tagline: 'Enterprise video production platform with zero-latency browser rendering, smart BGM auto-ducking, and 30fps viseme lip sync.',
    badge: 'AI Video & Localization Hub',
    badgeColor: 'text-purple-400 bg-purple-500/10 border-purple-500/30',
    category: 'Synthetic Media & Video Ops',
    accentColor: 'from-purple-500 via-pink-500 to-rose-500',
    borderColor: 'border-purple-500/30 hover:border-purple-500/60',
    iconColor: 'text-purple-400',
    iconName: 'Palette',
    problem: 'Corporate video production takes weeks and costs thousands per video, while multi-lingual dubbing results in robotic voices and desynced lips.',
    outcome: 'Synthesia Studio 2.0 generates complete 4K multi-scene avatar videos in minutes and localizes existing footage into 130+ languages with synchronized lip movement.',
    pricing: {
      starter: {
        price: 590,
        name: 'Studio Pro Instance',
        deliveryDays: '3 Days',
        revisions: 2,
        description: 'Turnkey local Synthesia Studio installation with 5 photorealistic 4K avatars and Web Audio auto-ducking.',
        deliverables: [
          'Standalone Node.js Studio Server Setup (:3001)',
          '5 Photorealistic Human Avatars with 4K Plates',
          'Google Gemini 1.5 Storyboard LLM Integration',
          'Instant 1080p MP4 Video Compositing'
        ]
      },
      growth: {
        price: 2200,
        name: 'Neural Dubbing Hub',
        popular: true,
        deliveryDays: '7 Days',
        revisions: 'Unlimited',
        description: 'Full Neural Dubbing pipeline integration with MuseTalk/LatentSync viseme sync and 130+ language voice cloning.',
        deliverables: [
          'Multi-File Batch Video Ingestion (up to 10 videos)',
          'YouTube URL Direct Streaming & Buffering',
          'Zero-Shot Voice Timbre Preservation & F0 Pitch Tracking',
          'Real-Time A/B Audio Switcher & Bilingual Transcript Editor'
        ]
      },
      enterprise: {
        price: 5800,
        name: 'Custom Brand & Avatar Studio',
        deliveryDays: '14 Days',
        revisions: 'Executive Retainer',
        description: 'Custom corporate executive avatar capture, brand asset styling, and dedicated GPU inference cluster setup.',
        deliverables: [
          'Custom Executive Personal Avatar Training & Plate Capture',
          'Corporate Brand Kit Customization (Fonts, Colors, Lower Thirds)',
          'Dedicated GPU Viseme Inference Server Deployment',
          'Automated Subtitle Generation (.SRT) & Dual-Track Audio Master'
        ]
      }
    },
    openSourceStack: [
      { name: 'Synthesia Studio 2.0 Core', role: 'Zero-Build Native Web Video Editor' },
      { name: 'Web Audio API', role: 'Real-Time Audio Ducking & Waveform Rendering' },
      { name: 'Google Gemini 1.5/2.0', role: 'Prompt-to-Storyboard Scriptwriting Engine' },
      { name: 'Avatar Inference Gateway', role: 'Audio-Driven Viseme Lip-Sync Interface' }
    ]
  },

  // =========================================================================
  // TECHSTARZ 101 SUITE: OMNISWARM
  // =========================================================================
  {
    id: 'omniswarm',
    slug: 'omniswarm',
    shortName: 'OmniSwarm',
    roleTitle: 'Unified Dynamic Engine Broker & Swarm Mesh',
    outcomeHeadline: 'Multi-Framework Agent Orchestration with Live Observability & Cross-Engine MCP Bus',
    tagline: 'Orchestrate LangGraph, CrewAI, AutoGen, and n8n swarms from a single unified Flutter dashboard.',
    badge: 'Unified Swarm Orchestration',
    badgeColor: 'text-cyan-400 bg-cyan-500/10 border-cyan-500/30',
    category: 'Autonomous Multi-Agent Systems',
    accentColor: 'from-cyan-500 via-blue-500 to-indigo-500',
    borderColor: 'border-cyan-500/30 hover:border-cyan-500/60',
    iconColor: 'text-cyan-400',
    iconName: 'Cpu',
    problem: 'Enterprises struggle with fragmented agent frameworks, conflicting dependencies, and lack of central telemetry across multi-agent pipelines.',
    outcome: 'OmniSwarm decouples agent frameworks into containerized sidecars and unifies them with a Dynamic Engine Broker and cross-engine MCP tool bus.',
    pricing: {
      starter: {
        price: 650,
        name: 'Broker & Sidecar Stack',
        deliveryDays: '3 Days',
        revisions: 2,
        description: 'Docker Compose OmniSwarm stack with FastAPI Engine Broker and CrewAI/LangGraph sidecars.',
        deliverables: [
          'Docker Compose Deployment (Postgres, Redis, Broker)',
          'Dynamic Engine Broker FastAPI REST/gRPC Setup (:8088)',
          'LangGraph & CrewAI Decoupled Sidecar Containers',
          'Live Stream Telemetry & Task Execution Monitoring'
        ]
      },
      growth: {
        price: 2400,
        name: 'Enterprise Mesh & MCP Registry',
        popular: true,
        deliveryDays: '7 Days',
        revisions: 'Unlimited',
        description: 'Full cross-platform Flutter dashboard with LiteLLM proxy, 20+ registered MCP tools, and sandboxed microVMs.',
        deliverables: [
          'Cross-Platform Flutter Client (Desktop & Web)',
          'LiteLLM Multi-Model Load Balancer (:4000)',
          'Model Context Protocol (MCP) Cross-Framework Tool Bus',
          'E2B / Daytona Sandboxed Code Execution'
        ]
      },
      enterprise: {
        price: 6800,
        name: 'Kubernetes GitOps Swarm Cluster',
        deliveryDays: '14 Days',
        revisions: 'Cloud Solutions Architect',
        description: 'Kubernetes Helm & GitOps manifests, Envoy API Gateway, and synthetic media dogfooding swarms.',
        deliverables: [
          'Kubernetes Helm Charts & Envoy Gateway Configuration',
          'Autonomous Quality Testing Swarms (Dogfooding)',
          'Activepieces & n8n Enterprise Workflow Connectors',
          'Zero-Trust Secret Vault & Role-Based Access Control'
        ]
      }
    },
    openSourceStack: [
      { name: 'Dynamic Engine Broker (DEB)', role: 'Canonical Task Translation & Dispatcher' },
      { name: 'Model Context Protocol (MCP)', role: 'Cross-Engine Tool Discovery & Execution' },
      { name: 'Flutter Multiplatform', role: 'Unified Real-Time Control Plane Interface' },
      { name: 'Docker & Kubernetes', role: 'Scalable Decoupled Sidecar Container Architecture' }
    ]
  },

  // =========================================================================
  // TECHSTARZ 101 SUITE: AVATAR INFERENCE SERVICE
  // =========================================================================
  {
    id: 'avatar-inference',
    slug: 'avatar-inference',
    shortName: 'Avatar Inference Gateway',
    roleTitle: 'Real-Time Neural Lip-Sync & Viseme Microservice',
    outcomeHeadline: 'High-Fidelity Audio-Driven Facial Viseme Generation via MuseTalk & LatentSync Diffusion',
    tagline: 'FastAPI neural inference gateway supporting local GPU diffusion models and cloud failovers for HeyGen & D-ID.',
    badge: 'Neural Viseme & Lip-Sync Core',
    badgeColor: 'text-rose-400 bg-rose-500/10 border-rose-500/30',
    category: 'Synthetic Media & Video Ops',
    accentColor: 'from-rose-500 via-red-500 to-amber-500',
    borderColor: 'border-rose-500/30 hover:border-rose-500/60',
    iconColor: 'text-rose-400',
    iconName: 'Cpu',
    problem: 'Generating natural lip movement matching audio requires complex ML orchestration that is too heavy to run directly in web browsers.',
    outcome: 'Avatar Inference Service provides a lightweight FastAPI gateway on port 8000 that coordinates phoneme extraction, latent diffusion, and alpha video blending.',
    pricing: {
      starter: {
        price: 450,
        name: 'Microservice Deployment',
        deliveryDays: '2 Days',
        revisions: 2,
        description: 'FastAPI neural gateway deployed locally or on cloud VM with hybrid WebGL instant synthesis.',
        deliverables: [
          'FastAPI High-Performance Gateway Setup (:8000)',
          '5 Photorealistic Avatar Profiles with 4K Plates',
          'Asynchronous Task Queue & Progress Polling API',
          'Open CORS Configuration for Web Video Studios'
        ]
      },
      growth: {
        price: 1950,
        name: 'Local GPU Diffusion Pipeline',
        popular: true,
        deliveryDays: '6 Days',
        revisions: 'Unlimited',
        description: 'Full MuseTalk and LatentSync PyTorch diffusion pipeline setup with CUDA acceleration.',
        deliverables: [
          'PyTorch CUDA Acceleration Tuning (30 fps Visemes)',
          'Whisper Phoneme Feature & Pitch Contour Extraction',
          'MuseTalk / LatentSync UNet Latent Face Blending',
          'Alpha Video Chroma Key Compositing'
        ]
      },
      enterprise: {
        price: 5200,
        name: 'Enterprise Cloud & Edge Cluster',
        deliveryDays: '12 Days',
        revisions: 'ML Systems Engineer',
        description: 'High-availability cluster with automatic cloud failover (HeyGen/D-ID API proxies) and custom avatar fine-tuning.',
        deliverables: [
          'Dual-Failover Architecture (Local GPU + HeyGen / D-ID Cloud APIs)',
          'Custom Avatar Video Plate Fine-Tuning & Ingestion',
          'Batch Video Synthesis Pipeline with Redis Job Queue',
          'Comprehensive Python & TypeScript SDK Client Libraries'
        ]
      }
    },
    openSourceStack: [
      { name: 'FastAPI & Uvicorn', role: 'High-Throughput Asynchronous REST Gateway' },
      { name: 'PyTorch & CUDA', role: 'Deep Learning Acceleration & Tensor Processing' },
      { name: 'MuseTalk & LatentSync', role: 'Viseme-Phoneme Latent Diffusion Models' },
      { name: 'OpenCV & FFmpeg', role: 'Frame Extraction & Chroma Key Alpha Compositing' }
    ]
  },

  // =========================================================================
  // AUTONOMOUS AI EMPLOYEE (UNLIMITED MULTI-AGENT FLEET)
  // =========================================================================
  {
    id: 'autonomous-ai-employee',
    slug: 'autonomous-ai-employee',
    shortName: 'Autonomous AI Employee',
    roleTitle: 'Dedicated Full-Stack Multi-Agent Teammate & Executive Orchestrator',
    outcomeHeadline: 'Deploy an Unlimited Autonomous AI Employee Fleet with Zero Contact Tax & 99.8% Uptime SLA',
    tagline: 'Replace fragmented SaaS seats and manual handoffs with a sovereign, self-improving AI workforce engineered for 24/7 execution.',
    badge: 'Dedicated Sovereign AI Workforce',
    badgeColor: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/30',
    category: 'AI Employees & Fleet',
    accentColor: 'from-emerald-500 via-teal-500 to-indigo-500',
    borderColor: 'border-emerald-500/30 hover:border-emerald-500/60',
    iconColor: 'text-emerald-400',
    iconName: 'Bot',
    videoSrc: mediaUrl('/videos/service-ai-employee.mp4'),
    problem: 'Scaling human operations requires expensive headcount, training overhead, and fragmented SaaS tools that leak proprietary data and stall outside business hours.',
    outcome: 'Your dedicated Autonomous AI Employee operates 24/7 across CRM, outreach, support, analytics, and code execution—backed by a 14-day go-live guarantee and month-to-month flexibility.',
    fiverrGig: {
      title: 'I will deploy a dedicated autonomous AI employee and multi-agent fleet for your business',
      category: 'AI Services > AI Agents > Autonomous Workforce',
      searchTags: ['AI Employee', 'Autonomous Agent', 'n8n Automation', 'Private LLM', 'Multi-Agent System'],
      url: 'https://www.fiverr.com/terrancefisher',
      rating: '5.0 ★ (Verified Enterprise Fleet)'
    },
    upworkGig: {
      title: 'Dedicated Autonomous AI Employee & Multi-Agent Operations Architect',
      specialization: 'AI Agent Development & Enterprise Workflow Automation',
      hourlyRate: '$125/hr or Fixed Retainer',
      url: 'https://www.upwork.com/freelancers/~0120e0f42c1adb16f6?mp_source=share',
      badge: 'Top Rated Plus • 100% Job Success'
    },
    pricing: {
      starter: {
        price: 1480,
        name: 'Single Role AI Teammate',
        deliveryDays: '7 Days',
        revisions: 'Unlimited',
        description: 'One dedicated autonomous AI employee role (SDR, Support Specialist, Social Manager, or Ops Analyst) deployed on your stack.',
        deliverables: [
          'Dedicated Role-Specific Autonomous Agent',
          'CRM, Slack/Telegram & Email Loop Integration',
          'Persistent Vector Memory & SOP Ingestion',
          '30 Days Post-Launch Tuning & Telemetry'
        ]
      },
      growth: {
        price: 2950,
        name: 'Multi-Agent Department Fleet',
        popular: true,
        deliveryDays: '14 Days',
        revisions: 'Unlimited',
        description: 'Coordinated 5-agent department swarm with supervisor routing, self-healing workflows, and real-time KPI dashboards.',
        deliverables: [
          '5 Coordinated Autonomous Agents + Supervisor Node',
          'Full Twenty CRM & n8n Event-Driven Orchestration',
          'Local / Private LLM Routing (Ollama / vLLM / Claude)',
          '99.8% Uptime SLA & Weekly Optimization Sprints'
        ]
      },
      enterprise: {
        price: 5800,
        name: 'Unlimited Sovereign AI Workforce',
        deliveryDays: '14 Days',
        revisions: 'Dedicated Principal Architect',
        description: 'Unlimited custom agents, air-gapped VPC or on-premise GPU deployment, and executive SLA governance.',
        deliverables: [
          'Unlimited Custom AI Employee Roles & Workflows',
          'Zero-Cloud-Egress Private GPU / VPC Architecture',
          'Custom Voice, Browser RPA & Document RAG Pipelines',
          'Dedicated Slack/Telegram War Room & 24/7 Monitoring'
        ]
      }
    },
    openSourceStack: [
      { name: 'Hermes & LangGraph', role: 'Multi-Agent Supervisor & State Machine' },
      { name: 'n8n & Activepieces', role: 'Deterministic Webhook & API Execution Bus' },
      { name: 'Ollama & LiteLLM', role: 'Sovereign Local & Hybrid Model Router' },
      { name: 'Twenty CRM & Qdrant', role: 'Persistent Customer Ledger & Vector Memory' }
    ],
    simulation: {
      title: 'LIVE AI EMPLOYEE SUPERVISOR STREAM',
      metrics: [
        { label: 'Active Roles', value: '5 Agents' },
        { label: 'Task Completion', value: '99.8% SLA' },
        { label: 'Avg Cost vs Hire', value: '-84% OpEx' }
      ],
      logs: [
        { time: '09:00:01', agent: 'Exec-Supervisor', action: 'Decomposed daily revenue & ops queue into 42 autonomous sub-tasks.', status: 'ROUTED' },
        { time: '09:00:04', agent: 'SDR-Teammate', action: 'Enriched 28 inbound accounts, scored ICP fit, and dispatched personalized sequences.', status: 'SENT' },
        { time: '09:00:09', agent: 'Ops-Reconciler', action: 'Verified 14 signed SOWs, provisioned client portals, and updated Twenty CRM ledger.', status: 'SYNCED' },
        { time: '09:00:15', agent: 'Sentinel-QA', action: 'Audited all outbound artifacts against zero-hallucination guardrails.', status: 'VERIFIED' }
      ]
    },
    faqs: [
      {
        q: 'How is an Autonomous AI Employee different from a standard chatbot?',
        a: 'A chatbot waits for prompts inside a chat window. An Autonomous AI Employee wakes up on schedules and webhook events, reads your SOPs, executes actions across your CRM, email, browser portals, and databases, and reports completed outcomes to your team.'
      },
      {
        q: 'Do we own the underlying workflows and prompts?',
        a: 'Yes. 100% of the agent configurations, n8n workflows, Docker containers, and vector databases run on infrastructure you control with zero vendor lock-in.'
      }
    ]
  },

  // =========================================================================
  // CYBER SECURITY & OSINT PACKAGE
  // =========================================================================
  {
    id: 'cyber-security-package',
    slug: 'cyber-security-package',
    shortName: 'Cyber Security & OSINT Armor',
    roleTitle: 'Autonomous Defensive Reconnaissance, Attack Surface Mapping & Leak Sentinel',
    outcomeHeadline: '“Every Offense Needs a Good Defense” — Eliminate Shadow Assets & Credential Leaks Across 1,000+ Networks',
    tagline: 'Full-spectrum defensive OSINT swarm combining 7 reconnaissance engines, dark web .onion crawlers, perimeter fuzzing, and binary forensics.',
    badge: 'Defensive Cyber & OSINT Suite',
    badgeColor: 'text-red-400 bg-red-500/10 border-red-500/30',
    category: 'Cyber Security & OSINT',
    accentColor: 'from-red-500 via-rose-500 to-amber-500',
    borderColor: 'border-red-500/30 hover:border-red-500/60',
    iconColor: 'text-red-400',
    iconName: 'ShieldCheck',
    videoSrc: mediaUrl('/videos/enterprise-zero-knowledge-encryption.mp4'),
    problem: 'Modern enterprises leak API tokens, employee credentials, document metadata, and unpatched subdomains faster than manual security audits can track.',
    outcome: 'Deploys an air-gapped, continuous defensive reconnaissance swarm that audits your external attack surface, dark web exposure, and code repositories 24/7.',
    fiverrGig: {
      title: 'I will deploy an autonomous cyber security OSINT and attack surface monitoring swarm',
      category: 'Programming & Tech > Cybersecurity & Data Protection',
      searchTags: ['Cyber Security', 'OSINT', 'Attack Surface', 'Threat Intelligence', 'SecOps Automation'],
      url: 'https://www.fiverr.com/terrancefisher',
      rating: '5.0 ★ (Enterprise SecOps Verified)'
    },
    upworkGig: {
      title: 'Defensive OSINT, Attack Surface Mapping & Automated SecOps Architect',
      specialization: 'Network Security, OSINT Reconnaissance & DevSecOps',
      hourlyRate: '$135/hr or Fixed Sprint',
      url: 'https://www.upwork.com/freelancers/~0120e0f42c1adb16f6?mp_source=share',
      badge: 'Top Rated Plus • 100% Air-Gapped'
    },
    pricing: {
      starter: {
        price: 750,
        name: 'External Exposure & OSINT Audit',
        deliveryDays: '4 Days',
        revisions: 2,
        description: 'Comprehensive 360-degree external OSINT footprint, credential leak check, and subdomain attack surface report.',
        deliverables: [
          '7-Engine OSINT Footprint Audit (Blackbird, Holehe, SpiderFoot)',
          'Subdomain, Port & Tech Stack Enumeration (Nmap, Amass, WhatWeb)',
          'Document Metadata & Git Secret Leak Scan (Metagoofil, TruffleHog)',
          'Prioritized Executive Remediation Dossier'
        ]
      },
      growth: {
        price: 2450,
        name: 'Continuous Sentinel Daemon',
        popular: true,
        deliveryDays: '7 Days',
        revisions: 'Unlimited',
        description: 'Automated 24/7 defensive reconnaissance daemon with dark web monitoring, pre-commit secret guards, and real-time Telegram/Slack alerts.',
        deliverables: [
          'Self-Hosted Continuous OSINT & Perimeter Recon Daemon',
          'Prying Deep Tor (.onion) Dark Web Credential Watch',
          'Automated CI/CD Secret Prevention (GitLeaks + Pre-Commit Hooks)',
          'Instant Threat Dispatch to Slack, Telegram, or PagerDuty'
        ]
      },
      enterprise: {
        price: 5900,
        name: 'Air-Gapped SecOps & Forensics Mesh',
        deliveryDays: '14 Days',
        revisions: 'Dedicated SecOps Engineer',
        description: 'Full enterprise cyber defense suite with REA binary/packet forensics, zero-trust perimeter hardening, and SOC2 compliance automation.',
        deliverables: [
          'Full 7-Suite Air-Gapped OSINT & Network Recon Cluster',
          'REA Packet Capture, Web Bundle & Binary Forensics Pipeline',
          'Zero-Knowledge Encryption & Envoy Gateway Hardening',
          'Quarterly Red/Blue Team Autonomous Penetration Drills'
        ]
      }
    },
    openSourceStack: [
      { name: 'SpiderFoot, Blackbird & Holehe', role: 'Multi-Platform Identity & Credential OSINT' },
      { name: 'Nmap, Masscan, Amass & Ffuf', role: 'Perimeter Surface Mapping & Fuzzing' },
      { name: 'Prying Deep & Metagoofil', role: 'Dark Web .Onion Crawling & Metadata Extraction' },
      { name: 'GitLeaks, TruffleHog & REA', role: 'Secret Prevention & Deep Packet/Binary Forensics' }
    ],
    simulation: {
      title: 'LIVE DEFENSIVE THREAT INTEL RADAR',
      metrics: [
        { label: 'OSINT Engines', value: '7 Active Suites' },
        { label: 'Exposed Secrets', value: '0 Detected' },
        { label: 'Perimeter Status', value: 'SOC2 Hardened' }
      ],
      logs: [
        { time: '14:22:01', agent: 'Sentinel-OSINT', action: 'Checked 120+ platforms for corporate credential recovery leaks via Holehe.', status: 'CLEAN' },
        { time: '14:22:04', agent: 'Sentinel-Surface', action: 'Nmap & Amass perimeter audit completed across 12 subdomains.', status: 'HARDENED' },
        { time: '14:22:09', agent: 'DarkWeb-Crawler', action: 'Prying Deep Tor daemon verified zero leaked database records.', status: 'ZERO EXPOSURE' },
        { time: '14:22:15', agent: 'REA-Forensics', action: 'Web bundle and packet analysis verified zero plain-text API secrets.', status: 'COMPLIANT' }
      ]
    },
    faqs: [
      {
        q: 'Is all reconnaissance performed defensively and legally?',
        a: 'Yes. All scans are strictly authorized defensive audits targeting your organization’s own domains, repositories, and public footprint to identify exposures before threat actors do.'
      },
      {
        q: 'Does any scan telemetry leave our environment?',
        a: 'No. The entire OSINT and perimeter scanning suite runs inside air-gapped Docker containers on your infrastructure with zero external telemetry.'
      }
    ]
  }
];

const AGENT_SLUG_ALIASES = {
  'business-consulting-audit': 'operational-audit',
  'docling-rag': 'docling-document-rag',
  'comfyui-visuals': 'comfyui-visual',
  'claude-finance': 'claude-finance-agents'
};

// Helper to look up an agent by slug or id
export function getAgentById(id) {
  if (!id) return null;
  const resolvedId = AGENT_SLUG_ALIASES[id] || id;
  return AGENT_GIGS.find(g => g.id === resolvedId || g.slug === resolvedId) || null;
}

// Centralized selectors so forms, menus, and SOW generators derive from one source of truth
export const CONTACT_CAPABILITY_LABELS = AGENT_GIGS.map(
  (g) => `${g.shortName} — ${g.roleTitle}`
);

export function getCapabilityLabelById(id) {
  const gig = getAgentById(id);
  return gig ? `${gig.shortName} — ${gig.roleTitle}` : CONTACT_CAPABILITY_LABELS[0];
}

export const BOOKING_USE_CASE_OPTIONS = [
  ...AGENT_GIGS.map((g) => ({
    value: g.id,
    label: `${g.shortName} (${g.category})`
  })),
  { value: 'workflow-automation', label: 'Custom Autonomous Multi-Agent Mesh' },
  { value: 'erp-odoo', label: 'Odoo 18 / ERP & Accounting Automation' },
  { value: 'sovereign-vpc', label: 'Air-Gapped Sovereign On-Prem Deployment' }
];
