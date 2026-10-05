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
      url: 'https://www.fiverr.com',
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
      url: 'https://www.fiverr.com',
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
      url: 'https://www.fiverr.com',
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
      url: 'https://www.fiverr.com',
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
      url: 'https://www.fiverr.com',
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
    badge: 'Enterprise Retainer Fleet (Get a Quote)',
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
      url: 'https://www.fiverr.com',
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

    // Retainer Pricing (Unlimited Agents - Get a Quote)
    pricing: {
      starter: {
        price: 'Get a Quote',
        name: 'Autonomous AI Employee Retainer',
        popular: true,
        deliveryDays: '48hr Initial Deployment',
        revisions: 'Unlimited Ongoing Upgrades',
        description: 'Unlimited dedicated autonomous AI employees (Executive Assistant, Ops Coordinator, Follow-up Specialist, and custom workflows) hosted on isolated Orgo cloud VMs.',
        deliverables: [
          'Unlimited Custom Autonomous AI Agents (Executive Assistant, Ops Coordinator, Follow-up Specialist, Sales, and custom roles)',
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
        price: 'Get a Quote',
        name: 'Multi-Department Autonomous Fleet',
        deliveryDays: '48hr Initial Deployment',
        revisions: 'Unlimited Upgrades',
        description: 'Unlimited autonomous AI employees across Executive, Sales Ops, Customer Support, and Dispatch with custom tool engineering.',
        deliverables: [
          'Everything in AI Employee Retainer (Unlimited Dedicated Autonomous Agents)',
          'Multi-Department Workflow Mesh (Cross-Agent Context Sharing & Routing)',
          'Custom Composio Private MCP Tool Server Development & Hosting',
          'Bi-Directional ERP/CRM Sync (Odoo, Twenty, Salesforce, HubSpot)',
          'Custom LLM Fine-Tuning & Prompt Distillation Pipeline',
          'Dedicated Slack / Discord Operator Command Channel',
          'Weekly 30-Minute Executive Strategy & Alignment Session'
        ]
      },
      enterprise: {
        price: 'Get a Quote',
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
  }
];

// Helper to look up an agent by slug or id
export function getAgentById(id) {
  return AGENT_GIGS.find(g => g.id === id || g.slug === id) || null;
}
