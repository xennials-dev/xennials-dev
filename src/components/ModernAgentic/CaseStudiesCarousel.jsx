import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ChevronLeft, 
  ChevronRight, 
  ShieldCheck, 
  ArrowUpRight, 
  Truck, 
  HeartPulse, 
  Landmark, 
  Zap,
  Users
} from 'lucide-react';
import BorderBeam from './BorderBeam';
import { mediaUrl } from '../../config/media';

const caseStudies = [
  {
    id: 'cpa-fintech',
    industry: 'Financial Advisory & CPA Group',
    icon: Landmark,
    badgeColor: 'text-indigo-400 bg-indigo-500/10 border-indigo-500/20',
    title: 'Apex Financial Advisors',
    headline: 'High-Volume Financial Document Extraction & Tax Audit Ledgering',
    videoSrc: mediaUrl('/videos/project-veritas-financial.mp4'),
    metrics: [
      { label: 'Document Batch Parsing', before: '6 Hours', after: '49 ms/doc', change: '-99.5%' },
      { label: 'Manual Error Rate', before: '3.4%', after: '0.01%', change: '-99.7%' },
      { label: 'Client Turnaround', before: '5 Days', after: 'Same Day', change: '5x Speed' },
    ],
    summary: 'Deployed a dedicated multi-LLM failover router to extract complex 1099s, K-1s, and bank statements. Automatically posts clean journal lines into Odoo 18 and generates mathematical audit trails.',
    techStack: ['Multi-LLM Failover Router', 'Ollama Qwen 2.5', 'PaddleOCR Pipeline', 'Odoo General Ledger'],
    quote: 'The accuracy and sub-50ms speed of the Xennials pipeline allowed us to double our client portfolio without hiring additional back-office staff.',
    author: 'Managing Partner, CPA Group'
  },
  {
    id: 'xennials-dogfooding',
    industry: 'Autonomous AI Agency (Dogfooding)',
    icon: Users,
    badgeColor: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/30',
    title: 'Xennials Inbound Autonomous Mesh',
    headline: 'Live Dogfooding: 42s Lead Response Time & 100% Hands-Free Intake On This Site',
    videoSrc: mediaUrl('/videos/project-techstarz101-mesh.mp4'),
    metrics: [
      { label: 'Inbound Response Latency', before: '14 Hours', after: '42 Seconds', change: '-99.9%' },
      { label: 'Manual ICP Qualification', before: '2.5 hrs/day', after: '0 hrs/day', change: '100% Automated' },
      { label: 'Discovery Call Conversion', before: '8.4%', after: '31.8%', change: '3.8x Lift' },
    ],
    summary: 'We deploy Agent #3 (Hyper-Targeted Lead Generator) live on this exact website. Every discovery inquiry, chat question, Upwork match, and Fiverr lead is autonomously scraped, scored against our ICP criteria, and dispatched into Odoo 18 CRM with automated Cal.com/Google Meet scheduling in under 60 seconds.',
    techStack: ['Hermes Agent Core', 'Ollama Llama 3.3', 'Odoo 18 Lead API', 'Cal.com Scheduler', 'Composio Tooling Router'],
    quote: 'We refuse to sell any AI automation we do not run on our own infrastructure. This exact site converts leads 24/7 with our own sovereign agent fleet.',
    author: 'Terrance Fisher, Founder & Lead Architect @ Xennials'
  },
  {
    id: 'ltl-freight',
    industry: 'Logistics & Supply Chain',
    icon: Truck,
    badgeColor: 'text-amber-400 bg-amber-500/10 border-amber-500/20',
    title: 'National LTL Freight Carrier',
    headline: 'Automated Bill of Lading (BOL) Extraction & Dispatcher Routing',
    videoSrc: mediaUrl('/videos/project-apex-logistics.mp4'),
    metrics: [
      { label: 'Odoo 18 Entry Latency', before: '4.2 Hours', after: '38 ms', change: '-99.9%' },
      { label: 'BOL Extraction Accuracy', before: '84.2%', after: '99.8%', change: '+15.6%' },
      { label: 'Dispatcher Overtime', before: '$28,400/mo', after: '$0/mo', change: '-100%' },
    ],
    summary: 'Automated high-throughput Bill of Lading extraction and dynamic dock dispatcher routing. Replaced manual keyboard data entry into Odoo 18 ERP using an air-gapped Qwen 2.5 32B model running on an on-premise RTX 4090 node.',
    techStack: ['Ollama (Qwen 2.5 32B)', 'Odoo 18 Accounting & Stock', 'Activepieces Webhook Gateway', 'FastAPI Microservice'],
    quote: 'We eliminated 4 hours of daily data-entry backlog per terminal. Invoices and dock assignments now post to Odoo 18 in 38 milliseconds without leaving our internal VPC.',
    author: 'VP of Operations, Regional Logistics Fleet'
  },
  {
    id: 'healthcare-hipaa',
    industry: 'Healthcare & Clinical Diagnostics',
    icon: HeartPulse,
    badgeColor: 'text-cyan-400 bg-cyan-500/10 border-cyan-500/20',
    title: 'Regional Healthcare Network',
    headline: 'HIPAA Zero-Cloud Clinical Trial Record Indexing & Patient Intake',
    videoSrc: mediaUrl('/videos/project-solstice-health.mp4'),
    metrics: [
      { label: 'Intake Processing Time', before: '45 Mins', after: '42 ms', change: '-99.9%' },
      { label: 'Cloud Egress Leakage', before: 'High Risk', after: '0 Bytes', change: '100% On-Prem' },
      { label: 'Compliance Audit Time', before: '3 Weeks', after: 'Instant', change: 'Real-time' },
    ],
    summary: 'Implemented a strictly air-gapped Hermes Agent reasoning mesh inside their isolated hospital datacenter. Summarizes complex EHR transcripts, tags clinical trials, and matches specialist consults without transmitting a single byte to third-party cloud LLMs.',
    techStack: ['Hermes Agent Core', 'DeepSeek R1 Distill 14B', 'ChromaDB Local Vector Index', 'AES-256 KMS Vault'],
    quote: 'Antigravity and Xennials gave us true local sovereign intelligence. We passed our SOC 2 Type II and HIPAA audits on the first pass with zero cloud LLM exposure.',
    author: 'Chief Information Security Officer (CISO)'
  }
];

const CaseStudiesCarousel = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);

  useEffect(() => {
    if (!autoPlay) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % caseStudies.length);
    }, 9000);
    return () => clearInterval(interval);
  }, [autoPlay]);

  const active = caseStudies[currentIndex];
  const IconComponent = active.icon;

  const next = () => {
    setAutoPlay(false);
    setCurrentIndex((prev) => (prev + 1) % caseStudies.length);
  };

  const prev = () => {
    setAutoPlay(false);
    setCurrentIndex((prev) => (prev - 1 + caseStudies.length) % caseStudies.length);
  };

  return (
    <section id="case-studies" className="relative py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-1/3 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
        <div>
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-mono uppercase tracking-wider mb-4">
            <Zap className="w-3.5 h-3.5" />
            Sub-50ms Enterprise Proof
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-space text-white tracking-tight">
            Validated Enterprise <br className="hidden sm:inline" />
            <span className="gradient-text-gold">Case Studies</span>
          </h2>
        </div>

        {/* Carousel Navigation Buttons & Indicators */}
        <div className="flex items-center gap-3 mt-6 md:mt-0">
          <div className="flex gap-1.5 mr-3">
            {caseStudies.map((_, idx) => (
              <button
                key={idx}
                onClick={() => {
                  setAutoPlay(false);
                  setCurrentIndex(idx);
                }}
                className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                  currentIndex === idx ? 'w-8 bg-indigo-500' : 'w-2 bg-slate-800 hover:bg-slate-700'
                }`}
                aria-label={`Go to slide ${idx + 1}`}
              />
            ))}
          </div>

          <button
            onClick={prev}
            className="w-10 h-10 rounded-xl bg-slate-900 border border-white/10 hover:border-white/20 text-slate-300 hover:text-white flex items-center justify-center transition-colors cursor-pointer"
            aria-label="Previous case study"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            onClick={next}
            className="w-10 h-10 rounded-xl bg-slate-900 border border-white/10 hover:border-white/20 text-slate-300 hover:text-white flex items-center justify-center transition-colors cursor-pointer"
            aria-label="Next case study"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Main Interactive Carousel Card */}
      <div className="relative rounded-3xl bg-slate-900/80 backdrop-blur-2xl border border-white/10 p-6 sm:p-10 lg:p-12 shadow-2xl overflow-hidden min-h-[480px]">
        <BorderBeam color="from-indigo-500 via-amber-400 to-emerald-400" duration={10} />

        <AnimatePresence mode="wait">
          <motion.div
            key={active.id}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.4 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
          >
            {/* Left Column: Context & Metrics */}
            <div className="lg:col-span-7 space-y-6">
              <div className="flex flex-wrap items-center gap-3">
                <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-medium border ${active.badgeColor}`}>
                  <IconComponent className="w-3.5 h-3.5" />
                  {active.industry}
                </span>
                <span className="text-xs font-mono text-slate-500">
                  Ref: {active.id.toUpperCase()}
                </span>
              </div>

              <div>
                <h3 className="text-2xl sm:text-3xl font-bold font-space text-white mb-2">
                  {active.title}
                </h3>
                <p className="text-indigo-300 text-sm sm:text-base font-medium">
                  {active.headline}
                </p>
              </div>

              <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
                {active.summary}
              </p>

              {/* 3 Metrics Callouts */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                {active.metrics.map((metric, i) => (
                  <div key={i} className="p-3.5 rounded-xl bg-slate-950/80 border border-white/5 space-y-1">
                    <div className="text-[11px] font-mono text-slate-400 truncate">{metric.label}</div>
                    <div className="flex items-baseline gap-2">
                      <span className="text-lg font-bold font-space text-white">{metric.after}</span>
                      <span className="text-[10px] font-mono line-through text-slate-500">{metric.before}</span>
                    </div>
                    <div className="text-[10px] font-mono text-emerald-400 font-bold">{metric.change}</div>
                  </div>
                ))}
              </div>

              {/* Tech Stack Chips */}
              <div className="pt-2">
                <div className="text-[11px] font-mono text-slate-500 uppercase mb-2">Deployed Architecture</div>
                <div className="flex flex-wrap gap-2">
                  {active.techStack.map((tech, i) => (
                    <span key={i} className="px-2.5 py-1 rounded-lg bg-slate-800 text-[11px] font-mono text-slate-300 border border-white/5">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Column: Case Study MP4 Video & Executive Testimonial */}
            <div className="lg:col-span-5 flex flex-col justify-between h-full bg-slate-950/70 rounded-2xl border border-white/10 p-5 sm:p-6 space-y-5">
              {/* Embedded Case Study MP4 Video */}
              <div className="relative aspect-video w-full rounded-xl overflow-hidden border border-white/10 bg-black shadow-xl group">
                <video
                  key={active.id}
                  src={active.videoSrc}
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="metadata"
                  className="hero-bg w-full h-full object-cover"
                />
                
                {/* Floating pill over video */}
                <div className="absolute top-2.5 left-2.5 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-slate-950/85 backdrop-blur-md border border-white/15 text-[10px] font-mono text-emerald-300 pointer-events-none">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  <span>{active.title} Replay</span>
                </div>
              </div>

              {/* Executive Testimonial */}
              <div className="space-y-3">
                <p className="text-slate-300 text-xs sm:text-sm italic leading-relaxed">
                  “{active.quote}”
                </p>
                <div className="flex items-center justify-between pt-3 border-t border-white/10">
                  <div>
                    <div className="text-xs font-bold text-white font-space">{active.author}</div>
                    <div className="text-[10px] font-mono text-slate-400">{active.title}</div>
                  </div>
                  <div className="w-8 h-8 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
                    <ShieldCheck className="w-4 h-4" />
                  </div>
                </div>
              </div>

              <a
                href="#booking"
                className="w-full py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-mono text-xs font-bold flex items-center justify-center gap-2 transition-colors shadow-lg shadow-indigo-600/20"
              >
                <span>Deploy This Architecture</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
};

export default CaseStudiesCarousel;
