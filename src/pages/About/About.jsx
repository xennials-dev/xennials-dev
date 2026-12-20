import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  ShieldCheck, 
  Cpu, 
  Server, 
  Lock, 
  DollarSign, 
  CheckCircle2, 
  ArrowRight, 
  Sparkles, 
  Zap, 
  Bot, 
  UserCheck, 
  Terminal,
  Layers,
  Code2
} from 'lucide-react';
import BorderBeam from '../../components/ModernAgentic/BorderBeam';
import { mediaUrl } from '../../config/media';

const About = () => {
  const team = [
    {
      name: 'Clone Agent Alpha',
      role: 'Autonomous AI Strategy Clone',
      discipline: 'Neural Persona of Terrance Fisher • Enterprise Modernization',
      badge: 'STRATEGY CLONE',
      badgeColor: 'border-pink-500/40 text-pink-300 bg-pink-500/10',
      image: mediaUrl('/assets/images/leader_strategy.png'),
      video: mediaUrl('/videos/leader-clone-agent-alpha-v2.mp4'),
      bio: 'Autonomous strategic clone of Terrance Fisher specialized in enterprise systems decomposition, legacy ERP migration to open-source pipelines, and boardroom capital efficiency.',
      quote: '"I am cloned from Terrance\'s strategic blueprints to evaluate enterprise leverage and execute institutional transformation on private local servers."',
      abilities: [
        'Local Swarm Topology & Systemic Workflow Decomposition',
        'Legacy ERP & Database Migration to Open-Source Pipelines',
        'Continuous Policy Compliance & Air-Gapped Governance',
        'Cost Reduction Modeling: Eliminating Big Tech SaaS Fees'
      ],
      stack: ['Open-Source LLMs', 'Hermes Swarm Core', 'Local Linux Servers', 'Zero Cloud Egress']
    },
    {
      name: 'Terrance Fisher',
      role: 'Founder, Lead Architect & Human-in-the-Loop',
      discipline: 'Human-in-the-Loop (HITL) • Master Systems Engineer',
      badge: 'HUMAN-IN-THE-LOOP ANCHOR',
      badgeColor: 'border-amber-500/40 text-amber-300 bg-amber-500/10',
      image: mediaUrl('/assets/images/leader_engineering.png'),
      video: mediaUrl('/videos/leader-terrance-fisher-v2.mp4'),
      bio: 'The human mastermind in the loop. Directs architectural topology, supervises his autonomous clone swarm, and ensures mathematical precision, data privacy, and zero vendor lock-in.',
      quote: '"Big Tech wants your data public in their cloud to charge you forever. We give you open-source autonomous agents running on your own server—total privacy, zero recurring fees."',
      abilities: [
        'Master Human-in-the-Loop Supervision & Agent Calibration',
        'Open-Source Model Quantization & Local Cluster Optimization (vLLM)',
        'Private Bare-Metal Server & Linux Environment Hardening',
        'Autonomous Workflow Design with Zero Third-Party Data Leakage'
      ],
      stack: ['Human-in-the-Loop Core', 'vLLM Local Server', 'PyTorch & Open-Source LLMs', 'Linux Bare-Metal']
    },
    {
      name: 'Clone Agent Beta',
      role: 'Autonomous AI Execution Clone',
      discipline: 'Neural Persona of Terrance Fisher • Document & SLA Automation',
      badge: 'EXECUTION CLONE',
      badgeColor: 'border-cyan-500/40 text-cyan-300 bg-cyan-500/10',
      image: mediaUrl('/assets/images/leader_solutions.png'),
      video: mediaUrl('/videos/leader-clone-agent-beta-v2.mp4'),
      bio: 'High-speed execution clone of Terrance Fisher dedicated to sub-second financial OCR, automated ledger reconciliation, and strict HIPAA/SOC2 compliance directly on local hardware.',
      quote: '"I execute Terrance\'s deterministic workflows on your private servers, processing millions of confidential records with zero cloud exposure and zero recurring fees."',
      abilities: [
        'High-Volume Local Financial OCR & Document Workflows',
        'Airtight On-Premise SOC2 Type II & HIPAA Compliance',
        'Deterministic Reconciliation & Self-Healing Pipelines',
        'Zero-Latency Batch Processing on Local Hardware'
      ],
      stack: ['Local OCR Engines', 'Air-Gapped Data Pipelines', 'Deterministic Auditing', 'Local PostgreSQL']
    },
  ];

  const pillars = [
    {
      icon: Server,
      title: 'Local Server Sovereignty',
      desc: 'Run 100% on your own local server or private infrastructure. Your data never touches public cloud models or leaves your premises. Complete air-gapped privacy.',
      color: 'text-indigo-400',
      border: 'border-indigo-500/30'
    },
    {
      icon: DollarSign,
      title: 'Zero Recurring Fees',
      desc: 'Unlike Big Tech who charges endless per-seat subscriptions, we use open-source enterprise tools so you own your automation outright with no recurring fees.',
      color: 'text-amber-400',
      border: 'border-amber-500/30'
    },
    {
      icon: UserCheck,
      title: 'Human-in-the-Loop (HITL)',
      desc: 'Terrance Fisher anchors every deployment with rigorous human oversight, ensuring autonomous clone agents execute with deterministic accuracy and safety.',
      color: 'text-emerald-400',
      border: 'border-emerald-500/30'
    },
    {
      icon: Code2,
      title: 'Open Source Foundation',
      desc: 'We build enterprise software using elite open-source runtimes and frameworks, guaranteeing zero vendor lock-in and radically lower total cost of ownership.',
      color: 'text-cyan-400',
      border: 'border-cyan-500/30'
    }
  ];

  const timeline = [
    { year: '2021', title: 'Local-First Inception', desc: 'Architected initial open-source multi-agent prototype running strictly on air-gapped local Linux servers.' },
    { year: '2022', title: 'HITL Swarm Protocol', desc: 'Established the Human-in-the-Loop governance protocol, cloning domain expertise into specialized autonomous agents.' },
    { year: '2023', title: 'Zero Cloud Token Leakage', desc: 'Proved complete enterprise OCR and ledger automation with 0 bytes of confidential data leaving on-premise hardware.' },
    { year: '2024', title: 'Autonomous Swarm Matrix', desc: 'Deployed multi-clone autonomous swarms across private corporate VPCs, eliminating tens of thousands in monthly SaaS bills.' },
    { year: '2025', title: 'Open-Source Local Parity', desc: 'Achieved sub-100ms local inference matching proprietary public cloud APIs at a fraction of the operating cost.' },
    { year: '2026', title: 'Sovereign Enterprise Scale', desc: 'Empowering organizations globally with self-contained, open-source AI software owned outright with zero recurring fees.' }
  ];

  return (
    <div className="min-h-screen bg-[#070a13] text-slate-100 overflow-x-hidden selection:bg-indigo-500 selection:text-white pb-24">
      
      {/* Ambient Radial Background Glows */}
      <div className="absolute top-24 left-1/2 -translate-x-1/2 w-[850px] h-[500px] bg-gradient-to-tr from-indigo-600/20 via-purple-600/10 to-amber-500/10 rounded-full blur-[140px] pointer-events-none -z-10" />

      {/* ── Page Hero ── */}
      <section className="relative pt-12 sm:pt-16 pb-12 sm:pb-16 text-center px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col items-center"
        >
          {/* Eyebrow Pill */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900/90 border border-amber-500/40 text-amber-300 text-xs font-semibold shadow-lg backdrop-blur-md mb-5 font-mono">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-500"></span>
            </span>
            <span>SOVEREIGN COGNITIVE ARCHITECTURE</span>
            <span className="text-gray-500">&bull;</span>
            <span className="text-gray-300">EST. 2021</span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-bold font-space text-white tracking-tight mb-6 leading-tight">
            Private Intelligence on Your <br className="hidden sm:inline" />
            <span className="gradient-text-gold">Local Server.</span>
          </h1>

          <p className="text-slate-300 text-sm sm:text-base lg:text-lg max-w-3xl mx-auto leading-relaxed mb-8">
            Xennials delivers enterprise-grade software built exclusively with open-source tools running on your own local server. Led by Terrance Fisher with Human-in-the-Loop governance and autonomous AI clone agents, we guarantee absolute data privacy, zero recurring fees, and radically lower costs than Big Tech.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <Link
              to="/contact"
              className="px-6 py-3 rounded-xl bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 text-white font-semibold text-xs sm:text-sm shadow-xl shadow-indigo-600/30 flex items-center gap-2 hover:scale-102 transition-transform"
            >
              <span>Schedule Architecture Audit</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/services"
              className="px-6 py-3 rounded-xl bg-slate-900/90 border border-slate-700/80 text-gray-200 hover:text-white font-semibold text-xs sm:text-sm flex items-center gap-2 transition-colors"
            >
              <span>Explore 5 Core Agents</span>
            </Link>
          </div>
        </motion.div>
      </section>

      {/* ── Photo Showcase: Terrance & Autonomous AI Clone Swarm (Vertical Portrait Showcase) ── */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mb-24">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="relative rounded-3xl border border-slate-800/90 bg-slate-950/80 backdrop-blur-2xl shadow-2xl overflow-hidden group p-6 sm:p-10"
        >
          <BorderBeam size={450} duration={8} colorFrom="#6366f1" colorTo="#eab308" />
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Vertical Image Container - Full Portrait Aspect Ratio so whole image and heads are visible */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="relative rounded-2xl overflow-hidden border border-slate-800/80 shadow-2xl bg-[#070a13] w-full max-w-[420px] aspect-[2/3] group-hover:border-indigo-500/40 transition-colors">
                <video 
                  src={mediaUrl('/videos/xennials-leadership-trio.mp4')} 
                  poster={mediaUrl('/assets/images/xennials_leadership_trio_poster.jpg')}
                  autoPlay 
                  loop 
                  muted 
                  playsInline 
                  preload="metadata"
                  className="w-full h-full object-cover object-top group-hover:scale-102 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#070a13] via-transparent to-transparent opacity-60 pointer-events-none" />
                
                <div className="absolute top-3.5 right-3.5 bg-slate-900/90 backdrop-blur-md border border-white/10 px-3 py-1.5 rounded-xl text-[11px] font-mono text-emerald-400 flex items-center gap-1.5 shadow-lg">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  <span>Zero Cloud Egress</span>
                </div>

                <div className="absolute bottom-3 left-3 right-3 p-3 rounded-xl bg-slate-950/80 backdrop-blur-md border border-slate-800/80 text-center">
                  <span className="text-[11px] font-mono text-amber-300 font-semibold uppercase tracking-wider block">
                    Terrance Fisher &amp; Clone Swarm
                  </span>
                  <span className="text-[10px] text-gray-400 font-mono">
                    Full Vertical Neural Architecture
                  </span>
                </div>
              </div>
            </div>

            {/* Cognitive Synergy Matrix Information */}
            <div className="lg:col-span-7 space-y-6">
              <div>
                <span className="px-3 py-1 rounded-full bg-amber-500/10 text-amber-300 border border-amber-500/30 text-xs font-mono font-semibold uppercase tracking-wider inline-block mb-3">
                  Cognitive Synergy Matrix
                </span>
                <h3 className="text-2xl sm:text-4xl font-bold font-['Space_Grotesk'] text-white tracking-tight leading-tight">
                  Terrance Fisher &amp; Autonomous AI Clone Swarm
                </h3>
                <p className="text-xs sm:text-sm font-mono text-indigo-400 mt-1">
                  1 Human Mastermind in the Loop &bull; 2 Autonomous Clone Agents &bull; 100% Local Execution
                </p>
              </div>

              <p className="text-sm sm:text-base text-gray-300 leading-relaxed font-sans">
                A unified cognitive architecture combining Terrance Fisher's human architectural mastery with specialized, air-gapped neural clone agents running 100% on private local infrastructure.
              </p>

              <div className="space-y-3.5 pt-2">
                <div className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800 flex items-start gap-3.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-amber-400 mt-1.5 shrink-0 shadow-lg shadow-amber-400/50" />
                  <div>
                    <span className="text-xs font-mono font-bold text-white uppercase block tracking-wider">
                      Terrance Fisher (Center) &bull; Human-in-the-Loop Mastermind
                    </span>
                    <span className="text-xs sm:text-sm text-gray-400 leading-normal block mt-0.5">
                      Directs architectural topology, client alignment, and absolute data privacy governance with zero vendor lock-in.
                    </span>
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800 flex items-start gap-3.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-pink-400 mt-1.5 shrink-0 shadow-lg shadow-pink-400/50" />
                  <div>
                    <span className="text-xs font-mono font-bold text-white uppercase block tracking-wider">
                      Clone Agent Alpha (Left) &bull; Strategic Modernization
                    </span>
                    <span className="text-xs sm:text-sm text-gray-400 leading-normal block mt-0.5">
                      Decomposes complex enterprise systems and eliminates costly Big Tech recurring SaaS fees through open-source pipelines.
                    </span>
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800 flex items-start gap-3.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-cyan-400 mt-1.5 shrink-0 shadow-lg shadow-cyan-400/50" />
                  <div>
                    <span className="text-xs font-mono font-bold text-white uppercase block tracking-wider">
                      Clone Agent Beta (Right) &bull; Deterministic Execution
                    </span>
                    <span className="text-xs sm:text-sm text-gray-400 leading-normal block mt-0.5">
                      Executes sub-second financial OCR, ledger reconciliation, and HIPAA/SOC2 audits locally with mathematical precision.
                    </span>
                  </div>
                </div>
              </div>

              <div className="pt-2 text-xs font-mono text-slate-400 flex flex-wrap items-center gap-3">
                <span className="px-2.5 py-1 rounded-lg bg-emerald-950/40 border border-emerald-500/30 text-emerald-300">
                  &bull; 100% Local Execution
                </span>
                <span className="px-2.5 py-1 rounded-lg bg-indigo-950/40 border border-indigo-500/30 text-indigo-300">
                  &bull; Zero Cloud Egress
                </span>
                <span className="px-2.5 py-1 rounded-lg bg-amber-950/40 border border-amber-500/30 text-amber-300">
                  &bull; Zero Recurring Fees
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* ── Team Persona Cards ── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-24">
        <div className="text-center mb-12">
          <span className="text-xs font-mono text-indigo-400 uppercase tracking-widest block mb-2">
            The Trinity of Autonomy
          </span>
          <h2 className="text-2xl sm:text-4xl font-bold font-space text-white tracking-tight">
            Human Ingenuity Multiplied by <span className="gradient-text-gold">Autonomous Agents</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {team.map((member, index) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="glass-panel rounded-3xl p-6 sm:p-8 border border-white/10 backdrop-blur-2xl shadow-2xl flex flex-col justify-between hover:border-indigo-500/40 transition-all group"
            >
              <div>
                {/* Avatar & Header */}
                <div className="flex items-center gap-4 mb-6">
                  <div className="relative w-16 h-16 rounded-2xl overflow-hidden border border-white/10 p-0.5 group-hover:scale-105 transition-transform flex-shrink-0 bg-slate-950 shadow-inner">
                    {member.video ? (
                      <video
                        src={member.video}
                        poster={member.image}
                        autoPlay
                        loop
                        muted
                        playsInline
                        preload="metadata"
                        className="w-full h-full object-cover rounded-xl"
                      />
                    ) : (
                      <img 
                        src={member.image} 
                        alt={member.name} 
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover rounded-xl"
                      />
                    )}
                  </div>
                  <div>
                    <span className={`text-[10px] font-mono px-2 py-0.5 rounded-full border ${member.badgeColor} block mb-1 w-max`}>
                      {member.badge}
                    </span>
                    <h3 className="text-lg font-bold font-space text-white group-hover:text-amber-300 transition-colors">
                      {member.name}
                    </h3>
                    <p className="text-xs text-slate-400 font-sans">
                      {member.role}
                    </p>
                  </div>
                </div>

                {/* Bio & Quote */}
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-4">
                  {member.bio}
                </p>

                <div className="p-3 rounded-xl bg-slate-900/80 border border-white/5 text-xs italic text-indigo-200 font-sans mb-6">
                  {member.quote}
                </div>

                {/* Abilities */}
                <div className="space-y-2 mb-6 pt-4 border-t border-white/5">
                  <span className="text-[11px] font-mono text-slate-400 uppercase tracking-wider block mb-2">
                    Core Capabilities
                  </span>
                  {member.abilities.map((ability, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-xs text-slate-300">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0 mt-0.5" />
                      <span>{ability}</span>
                    </div>
                  ))}
                </div>

                {member.name === 'Terrance Fisher' && (
                  <div className="mb-4">
                    <Link
                      to="/resume"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-500/10 border border-amber-500/30 text-xs font-mono text-amber-300 hover:bg-amber-500/20 transition-all"
                    >
                      <span>View Full Dossier & Resume</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                )}
              </div>

              {/* Tech Stack Tags */}
              <div className="pt-4 border-t border-white/10 flex flex-wrap gap-1.5">
                {member.stack.map((tech, idx) => (
                  <span key={idx} className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-slate-900 border border-white/10 text-indigo-300">
                    {tech}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── 4 Pillars of Sovereignty ── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-24">
        <div className="glass-panel rounded-3xl p-8 sm:p-12 border border-slate-800 shadow-2xl">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-xs font-mono text-amber-400 uppercase tracking-widest block mb-2">
              Architectural Values
            </span>
            <h2 className="text-2xl sm:text-4xl font-bold font-space text-white tracking-tight">
              Why Sovereign Multi-Agent Mesh Wins
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {pillars.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <div 
                  key={idx} 
                  className={`p-6 rounded-2xl bg-slate-900/70 border ${pillar.border} hover:bg-slate-900 transition-colors`}
                >
                  <div className={`w-10 h-10 rounded-xl bg-slate-950 border border-white/10 flex items-center justify-center ${pillar.color} mb-4 shadow-lg`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-base font-bold font-space text-white mb-2">
                    {pillar.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                    {pillar.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── Historical Timeline ── */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="text-xs font-mono text-indigo-400 uppercase tracking-widest block mb-2">
            Evolutionary Milestones
          </span>
          <h2 className="text-2xl sm:text-4xl font-bold font-space text-white tracking-tight">
            From Local Prototype to Enterprise Sovereign Mesh
          </h2>
        </div>

        <div className="space-y-4">
          {timeline.map((item, idx) => (
            <div 
              key={idx}
              className="glass-panel rounded-2xl p-5 sm:p-6 border border-white/10 flex flex-col sm:flex-row items-start sm:items-center gap-4 hover:border-indigo-500/40 transition-colors"
            >
              <div className="px-3 py-1 rounded-xl bg-indigo-600/20 border border-indigo-500/40 text-amber-300 font-mono font-bold text-sm">
                {item.year}
              </div>
              <div className="flex-1">
                <h4 className="text-base font-bold font-space text-white">
                  {item.title}
                </h4>
                <p className="text-xs sm:text-sm text-slate-400 mt-0.5">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
};

export default About;
