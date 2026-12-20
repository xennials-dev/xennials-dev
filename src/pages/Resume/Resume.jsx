import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  Terminal, 
  Cpu, 
  ShieldCheck, 
  Download, 
  Copy, 
  Check, 
  ArrowRight, 
  Mail, 
  MapPin, 
  ExternalLink,
  Award,
  Layers,
  Sparkles,
  Server,
  Workflow,
  GraduationCap
} from 'lucide-react';
import BorderBeam from '../../components/ModernAgentic/BorderBeam';
import { mediaUrl } from '../../config/media';

const Resume = () => {
  const [copied, setCopied] = useState(false);

  const proposalText = `Subject: Cut your AI costs by switching to a Privacy-First, Local Open-Source Architecture
Hi [Client Name],

If you are currently running AI workloads on proprietary cloud APIs, you are likely facing two massive issues: skyrocketing monthly bills and serious risks of user data leakage.

I can help you migrate to a cost-effective, high-performance Privacy-First AI architecture with a custom Local LLM Deployment that runs entirely on private hardware—giving you 100% data privacy and zero recurring API fees.

As an AI Automation Specialist and founder of Xennials (https://techstarz101.com), I specialize in building Custom AI Agent Frameworks and deploying Open Source AI models like Llama and NVIDIA Nemotron locally.

Here is what I bring to your project:
- Custom AI Agent Frameworks: I have engineered custom frameworks like Hermes Agent to automate complete software lifecycles and complex research loops.
- Security & Privacy: By keeping your data local, we completely eliminate the threat of external security breaches on cloud endpoints.
- Advanced Pipeline Automation: I design robust continuous integration (CI/CD) pipelines using GitHub Actions to handle automated testing, security scans, and clean formatting.
- Systems Integration: I bridge digital tracking systems with physical workflow databases, vastly improving data entry efficiency and accuracy.

I would love to learn more about your current setup. Are you looking to run a specific open-source model, or do you need a full consultation on how to set up local hardware to eliminate your cloud bills?

Best regards,
Terrance Fisher
https://techstarz101.com`;

  const copyToClipboard = () => {
    navigator.clipboard.writeText(proposalText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const experience = [
    {
      role: 'Founder & Lead Developer',
      company: 'Xennials Dev',
      link: 'https://techstarz101.com',
      period: 'October 2024 – Present',
      location: 'Hazelwood, MO / Remote',
      badge: 'FOUNDER & ARCHITECT',
      badgeColor: 'border-amber-500/40 text-amber-300 bg-amber-500/10',
      bullets: [
        'Hermes Agent & Xennials Agent: Engineered sovereign multi-agent orchestration frameworks designed to automate software development lifecycles (SDLC) and automate repetitive workflows.',
        'CI/CD Pipeline Automation: Architected continuous integration workflows utilizing GitHub Actions, handling automated testing, OSV security scans, and code-quality formatting.',
        'Multi-Platform API Integration: Configured secure endpoints and adapters for leading neural/AI models, including NVIDIA Nemotron, Modelscope, Civitai, and custom Telegram bots (@Xennials_tech_bot).'
      ],
      stack: ['Hermes Swarm', 'vLLM', 'Ollama', 'NVIDIA NIM', 'GitHub Actions', 'React', 'FastAPI']
    },
    {
      role: 'Logistics Systems & Operations Automation Specialist',
      company: 'Saia LTL Freight / Pandjiris, Inc.',
      period: 'April 2023 – Present',
      location: 'Saint Peters, MO',
      badge: 'OPERATIONS & SYSTEMS',
      badgeColor: 'border-cyan-500/40 text-cyan-300 bg-cyan-500/10',
      bullets: [
        'Physical-Digital Workflow Optimization: Bridged physical warehouse processes with digital tracking software and automated terminal computer databases.',
        'Performance Engineering: Consistently processed 5 to 6 shipping bills per hour, outperforming standard performance quotas by 40% through procedural automation and physical-digital interface optimizations.',
        'Manifest Data Auditing: Cross-referenced electronic shipping manifests against real-time physical moving databases to guarantee high-accuracy tracking and load balancing.'
      ],
      stack: ['Terminal DBs', 'EDI / Manifest Systems', 'Process Optimization', 'Real-time Tracking']
    },
    {
      role: 'Quality Assurance & Systems Inspector',
      company: 'Stroco Manufacturing',
      period: 'April 2021 – April 2023',
      location: 'Hazelwood, MO',
      badge: 'PRECISION & QA',
      badgeColor: 'border-indigo-500/40 text-indigo-300 bg-indigo-500/10',
      bullets: [
        'Engineering Quality Compliance: Performed rigorous quality audits on high-precision aerospace components to ensure alignment with blueprint data, digital test reports, and engineering standards.',
        'Material Lifecycle Accountability: Engineered detailed digital material component logs using specialized inspection frameworks to flag non-conforming items and ensure 100% data traceability.'
      ],
      stack: ['Aerospace Quality Standards', 'Blueprint Verification', 'Digital Material Logs', 'Compliance']
    }
  ];

  const services = [
    {
      title: 'Custom AI Agent Frameworks',
      desc: 'Designing and deploying autonomous agent systems to run complex research loops, automate SDLC workflows, and handle digital operations.',
      icon: Workflow,
      color: 'text-amber-400'
    },
    {
      title: 'Cost-Efficient Local LLM Deployment',
      desc: 'Transitioning companies away from expensive cloud endpoints to Open Source AI models (Llama, NVIDIA Nemotron, Qwen) running locally on private hardware.',
      icon: Server,
      color: 'text-indigo-400'
    },
    {
      title: 'Privacy-First AI Consultation',
      desc: 'Designing air-gapped architectures guaranteeing complete local data sovereignty, protecting sensitive corporate and user information from cloud leakage.',
      icon: ShieldCheck,
      color: 'text-emerald-400'
    },
    {
      title: 'Automation & Custom Software Engineering',
      desc: 'Building specialized software pipelines, CLI automation tools, and continuous integration environments with strict security scanning.',
      icon: Terminal,
      color: 'text-cyan-400'
    },
    {
      title: 'Education & Mentorship',
      desc: 'Conducting practical training on deploying local models, prompt engineering, and mastering the modern open-source AI stack.',
      icon: GraduationCap,
      color: 'text-pink-400'
    }
  ];

  return (
    <div className="relative min-h-screen bg-[#070a13] text-slate-100 py-16 sm:py-24 px-4 sm:px-6 lg:px-8 overflow-hidden font-sans">
      {/* Background Glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-gradient-to-tr from-amber-500/10 via-indigo-600/10 to-transparent blur-[140px] pointer-events-none" />

      <div className="max-w-5xl mx-auto relative z-10">
        {/* Breadcrumb / Top Tag */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-amber-500/30 bg-amber-500/10 text-amber-300 text-xs font-mono">
            <Sparkles className="w-3.5 h-3.5" />
            OFFICIAL FOUNDER DOSSIER & RESUME
          </div>
          <a
            href="/assets/docs/Terrance_Fisher_Resume.md"
            download="Terrance_Fisher_Resume.md"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-white/15 bg-white/5 hover:bg-white/10 text-xs font-mono text-slate-200 hover:text-white transition-all shadow-sm"
          >
            <Download className="w-3.5 h-3.5 text-amber-400" />
            Download Markdown (.md)
          </a>
        </div>

        {/* Hero Card */}
        <div className="glass-panel relative rounded-3xl p-8 sm:p-10 border border-white/10 backdrop-blur-2xl shadow-2xl mb-12 overflow-hidden">
          <BorderBeam size={250} duration={12} delay={0} colorFrom="#f59e0b" colorTo="#6366f1" />
          
          <div className="flex flex-col md:flex-row gap-8 items-start md:items-center justify-between">
            <div className="flex items-center gap-6">
              <div className="relative w-24 h-24 rounded-2xl overflow-hidden border-2 border-amber-500/40 p-1 bg-slate-950 flex-shrink-0 shadow-lg shadow-amber-500/10">
                <video
                  src={mediaUrl('/videos/leader-terrance-fisher-v2.mp4')}
                  poster={mediaUrl('/assets/images/leader_engineering.png')}
                  autoPlay
                  loop
                  muted
                  playsInline
                  preload="metadata"
                  className="w-full h-full object-cover rounded-xl"
                />
              </div>
              <div>
                <h1 className="text-3xl sm:text-4xl font-extrabold text-white font-space tracking-tight">
                  Terrance Fisher
                </h1>
                <p className="text-sm sm:text-base text-amber-300 font-mono mt-1">
                  AI Automation Specialist | Local LLM Deployment & Privacy-First AI Developer | "Vibe Coder"
                </p>
                <div className="flex flex-wrap items-center gap-4 mt-3 text-xs text-slate-400 font-sans">
                  <span className="flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-indigo-400" />
                    Hazelwood, MO 63042
                  </span>
                  <a href="mailto:tfisher314@techstarz101.com" className="flex items-center gap-1.5 hover:text-white transition-colors">
                    <Mail className="w-3.5 h-3.5 text-indigo-400" />
                    tfisher314@techstarz101.com
                  </a>
                  <a href="https://techstarz101.com" className="flex items-center gap-1.5 hover:text-white transition-colors">
                    <ExternalLink className="w-3.5 h-3.5 text-indigo-400" />
                    techstarz101.com
                  </a>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
              <Link
                to="/audit"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-amber-500 to-indigo-600 text-slate-950 font-bold text-xs font-space tracking-wider uppercase hover:opacity-95 transition-all shadow-lg shadow-amber-500/25 hover:scale-[1.02]"
              >
                Book 30-Min Architecture Audit
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/book"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl border border-amber-500/40 bg-slate-900/90 hover:bg-slate-800 text-amber-300 font-semibold text-xs font-sans transition-all hover:border-amber-400"
              >
                Schedule Retainer SOW
              </Link>
            </div>
          </div>

          {/* Quick Availability / Guarantee Callout */}
          <div className="mt-6 px-4 py-3 rounded-2xl bg-amber-500/10 border border-amber-500/25 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs">
            <div className="flex items-center gap-2 text-amber-200">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
              <span className="font-mono font-semibold">ENTERPRISE DEPLOYMENT SLOTS OPEN:</span>
              <span className="text-slate-300">Accepting on-premise local LLM & multi-agent mesh retainers.</span>
            </div>
            <a 
              href="mailto:tfisher314@techstarz101.com?subject=Local%20AI%20Architecture%20Audit%20Inquiry"
              className="text-amber-400 hover:text-white font-mono underline decoration-amber-500/50 underline-offset-2 flex-shrink-0"
            >
              Direct Inquiry →
            </a>
          </div>

          <div className="mt-8 pt-8 border-t border-white/10">
            <h2 className="text-xs font-mono uppercase tracking-widest text-slate-400 mb-3">
              Executive Summary
            </h2>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed font-sans">
              Innovative, results-driven AI Automation Specialist, Software Engineer, and "Vibe Coder" specializing in Open Source AI integration, Local LLM Deployment, and Custom AI Agent Frameworks. As a Xennial—combining analog childhood foundations with digitally literate adulthood—I offer a unique engineering philosophy that bridges physical operational efficiency with bleeding-edge Privacy-First AI software architectures.
            </p>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed font-sans mt-3">
              My focus is on providing cost-effective alternatives to expensive cloud lock-in by designing and deploying enterprise Open Source AI tools. Unlike cloud-centric models that run up massive API bills and introduce data leakage risks, my custom architectures run locally on private hardware. This ensures absolute data privacy via Privacy-First AI principles, eliminates remote security breach concerns, and dramatically slashes ongoing operational expenses.
            </p>
          </div>
        </div>

        {/* Experience Timeline */}
        <div className="mb-16">
          <div className="flex items-center gap-3 mb-8">
            <Award className="w-6 h-6 text-amber-400" />
            <h2 className="text-2xl font-bold font-space text-white">
              Professional Experience & Track Record
            </h2>
          </div>

          <div className="space-y-6">
            {experience.map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                className="glass-panel rounded-2xl p-6 sm:p-8 border border-white/10 backdrop-blur-xl hover:border-amber-500/30 transition-all group"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
                  <div>
                    <div className="flex items-center gap-3">
                      <span className={`text-[10px] font-mono px-2.5 py-0.5 rounded-full border ${item.badgeColor}`}>
                        {item.badge}
                      </span>
                      <span className="text-xs font-mono text-slate-400">
                        {item.period}
                      </span>
                    </div>
                    <h3 className="text-xl font-bold text-white font-space mt-2 group-hover:text-amber-300 transition-colors">
                      {item.role}
                    </h3>
                    <p className="text-sm text-indigo-300 font-sans">
                      {item.company} • <span className="text-slate-400">{item.location}</span>
                    </p>
                  </div>
                </div>

                <ul className="space-y-2.5 text-sm text-slate-300 font-sans mb-6">
                  {item.bullets.map((bullet, bIdx) => (
                    <li key={bIdx} className="flex items-start gap-2.5">
                      <span className="text-amber-400 mt-1 font-bold">›</span>
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap items-center gap-2 pt-4 border-t border-white/5">
                  {item.stack.map((tech, tIdx) => (
                    <span key={tIdx} className="text-[11px] font-mono px-2.5 py-1 rounded-lg bg-slate-900 border border-white/5 text-slate-300">
                      {tech}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Core Services Grid */}
        <div className="mb-16">
          <div className="flex items-center gap-3 mb-8">
            <Cpu className="w-6 h-6 text-indigo-400" />
            <h2 className="text-2xl font-bold font-space text-white">
              Core Capabilities & Offerings
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((svc, idx) => {
              const Icon = svc.icon;
              return (
                <div key={idx} className="glass-panel rounded-2xl p-6 border border-white/10 backdrop-blur-xl flex flex-col justify-between hover:border-indigo-500/40 transition-all">
                  <div>
                    <div className="w-10 h-10 rounded-xl bg-slate-900 border border-white/10 flex items-center justify-center mb-4">
                      <Icon className={`w-5 h-5 ${svc.color}`} />
                    </div>
                    <h3 className="text-base font-bold text-white font-space mb-2">
                      {svc.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-400 leading-relaxed font-sans">
                      {svc.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Client Proposal Template Section */}
        <div className="glass-panel rounded-3xl p-8 sm:p-10 border border-white/10 backdrop-blur-2xl relative overflow-hidden mb-16">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
            <div>
              <span className="text-[10px] font-mono px-2.5 py-0.5 rounded-full border border-emerald-500/40 text-emerald-300 bg-emerald-500/10 mb-2 inline-block">
                CLIENT CONVERSION PROTOCOL
              </span>
              <h2 className="text-xl sm:text-2xl font-bold text-white font-space">
                Client Proposal Blueprint
              </h2>
              <p className="text-xs text-slate-400 font-sans mt-1">
                The exact proposal template used to migrate organizations to private local AI architectures.
              </p>
            </div>
            <button
              onClick={copyToClipboard}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-mono transition-all shadow-md"
            >
              {copied ? <Check className="w-4 h-4 text-emerald-300" /> : <Copy className="w-4 h-4" />}
              {copied ? 'Copied to Clipboard!' : 'Copy Proposal Template'}
            </button>
          </div>

          <div className="p-4 rounded-xl bg-slate-950/90 border border-white/5 font-mono text-xs text-slate-300 leading-relaxed overflow-x-auto whitespace-pre-wrap">
            {proposalText}
          </div>
        </div>

        {/* Bottom CTA Card */}
        <div className="rounded-3xl p-8 sm:p-12 bg-gradient-to-r from-amber-500/15 via-indigo-600/15 to-purple-600/15 border border-white/15 backdrop-blur-2xl text-center relative overflow-hidden">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-space tracking-tight">
            Ready to Cut Recurring Cloud API Costs?
          </h2>
          <p className="text-sm text-slate-300 max-w-xl mx-auto mt-3 font-sans leading-relaxed">
            Stop renting intelligence from Big Tech. Schedule a $750 Opportunity Audit to benchmark your workloads and discover how much you save with sovereign local models.
          </p>
          <div className="flex flex-wrap justify-center gap-4 mt-8">
            <Link
              to="/audit"
              className="px-6 py-3 rounded-xl bg-gradient-to-r from-amber-500 to-indigo-600 text-slate-950 font-bold text-xs font-space uppercase tracking-wider hover:opacity-95 transition-all shadow-xl shadow-amber-500/20"
            >
              Start $750 Architecture Audit
            </Link>
            <Link
              to="/contact"
              className="px-6 py-3 rounded-xl border border-white/10 bg-slate-900/80 hover:bg-slate-800 text-white font-medium text-xs font-sans transition-all"
            >
              Get In Touch Directly
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Resume;
