import React, { useState } from 'react';
import { 
  Calendar, 
  Clock, 
  CheckCircle2, 
  Cpu, 
  ShieldCheck, 
  ArrowRight, 
  Sparkles, 
  Zap, 
  Layers, 
  Terminal, 
  HelpCircle,
  Coins
} from 'lucide-react';
import BorderBeam from './BorderBeam';

const roadmapPhases = [
  {
    phase: 'Phase 1',
    days: 'Days 1–5',
    title: 'Context Ingestion & Second Brain Vault',
    badge: '48hr Velocity',
    badgeColor: 'text-amber-400 bg-amber-500/10 border-amber-500/30',
    summary: 'We capture your operational reality and turn messy executive habits into structured markdown guidelines.',
    milestones: [
      { day: 'Day 1', label: 'Retainer Execution & Charter Pass Activated ($2,500 setup fee waived)' },
      { day: 'Day 2', label: '45-Min Granola Intake Call: workflows, team roles, communication tone' },
      { day: 'Days 3–5', label: 'Obsidian Second Brain Setup: structured SOPs, contact rules, active deals' }
    ]
  },
  {
    phase: 'Phase 2',
    days: 'Days 6–15',
    title: 'Sovereign VM & Tool Brokering',
    badge: 'Sandboxed Isolation',
    badgeColor: 'text-cyan-400 bg-cyan-500/10 border-cyan-500/30',
    summary: 'Dedicated Linux virtual environment provisioned on Orgo with zero plaintext credential exposure.',
    milestones: [
      { day: 'Days 6–8', label: 'Dedicated Orgo Linux VM spun up with <60s snapshot disaster recovery' },
      { day: 'Days 9–12', label: 'Hermes Agent framework installed with local multi-model failover routing' },
      { day: 'Days 13–15', label: 'Composio OAuth MCP connected (Gmail, Slack, Cal) + Agent Mail minted' }
    ]
  },
  {
    phase: 'Phase 3',
    days: 'Days 16–25',
    title: 'Dry-Run Hardening & Watchdog Verification',
    badge: 'Zero-Risk Validation',
    badgeColor: 'text-indigo-400 bg-indigo-500/10 border-indigo-500/30',
    summary: 'We stress-test 50+ triage scenarios in staging before the agent ever sends an external message.',
    milestones: [
      { day: 'Days 16–19', label: 'Dry-run triage simulations in Draft-Only Mode with executive approval' },
      { day: 'Days 20–22', label: 'Self-healing watchdogs deployed with instant Telegram operator pings' },
      { day: 'Days 23–25', label: '3-minute async Loom video walkthrough dispatched to executive partner' }
    ]
  },
  {
    phase: 'Phase 4',
    days: 'Days 26–30+',
    title: 'Production Go-Live & Compounding Flywheel',
    badge: 'Continuous Autonomy',
    badgeColor: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/30',
    summary: 'Live production operations commence with strict Single-Queue WIP governance on Trello.',
    milestones: [
      { day: 'Days 26–28', label: 'Client Trello Kanban board activated with strict 2-ticket WIP limits' },
      { day: 'Days 29–30', label: 'Production Go-Live: agent begins processing live executive loops' },
      { day: 'Ongoing', label: 'Weekly Loom progress summaries & Obsidian memory auto-compounding' }
    ]
  }
];

const guardrails = [
  {
    num: '01',
    title: 'Single-Queue 2-WIP Protocol',
    rule: 'Unlimited agent requests are queued in your Backlog, but we engineer a strict maximum of 2 active in-progress agent workflows in parallel to guarantee flawless execution.'
  },
  {
    num: '02',
    title: 'Standardized 6-Agent Catalog',
    rule: 'Pre-templated archetypes (Inbox Gatekeeper, Meeting Transcriber, CRM Bot, Follow-Up Chaser, Lead Speed-to-Contact, Morning Dossier) deploy in 24–48 hours.'
  },
  {
    num: '03',
    title: 'Smart Tiered Model Routing',
    rule: 'Routine tasks execute via high-throughput free/open-source models (Groq Llama 3.3 70B / Ollama) at $0 cost; GPT 5.5 / Opus 4.7 are reserved strictly for deep reasoning.'
  },
  {
    num: '04',
    title: '90-Day Grand Opening Lock-In',
    rule: 'Waives the $2,500 onboarding fee 100% in exchange for an initial 90-day charter partnership, or opt for a 10% discount with quarterly upfront ACH at $8,100.'
  }
];

const DeliveryTimelineInfographic = () => {
  const [selectedPhase, setSelectedPhase] = useState(0);

  return (
    <section className="relative py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Background Lighting */}
      <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/3 left-1/4 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

      {/* Header */}
      <div className="text-center max-w-3xl mx-auto mb-16">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-300 text-xs font-mono uppercase tracking-wider mb-4">
          <Calendar className="w-4 h-4 text-amber-400" />
          Transparent Delivery Roadmap & Unit Economics
        </div>
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-space text-white tracking-tight mb-4">
          From Signed Contract to <br className="hidden sm:inline" />
          <span className="bg-gradient-to-r from-amber-400 via-orange-300 to-indigo-400 bg-clip-text text-transparent">
            Autonomous Digital Colleague in 48 Hours
          </span>
        </h2>
        <p className="text-slate-400 text-base sm:text-lg">
          See exactly what you receive across our 30-day onboarding sprint, backed by guaranteed SLA milestones and deterministic open-source guardrails.
        </p>
      </div>

      {/* 30-Day Infographic Timeline Stepper */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-12">
        {roadmapPhases.map((phase, idx) => {
          const isSelected = selectedPhase === idx;
          return (
            <button
              key={idx}
              onClick={() => setSelectedPhase(idx)}
              className={`text-left p-5 rounded-2xl border transition-all duration-200 cursor-pointer ${
                isSelected
                  ? 'bg-slate-900 border-indigo-500/80 shadow-lg shadow-indigo-500/20 ring-1 ring-indigo-500/40'
                  : 'bg-slate-950/60 hover:bg-slate-900/60 border-white/10 hover:border-white/20'
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-mono text-slate-400 font-semibold">{phase.phase}</span>
                <span className={`text-[10px] font-mono px-2 py-0.5 rounded border ${phase.badgeColor}`}>
                  {phase.days}
                </span>
              </div>
              <h3 className="text-sm font-bold text-white font-space mb-1">
                {phase.title}
              </h3>
              <p className="text-xs text-slate-400 line-clamp-2">
                {phase.summary}
              </p>
            </button>
          );
        })}
      </div>

      {/* Selected Phase Detail Card */}
      <div className="relative rounded-3xl bg-slate-900/90 border border-white/10 p-6 sm:p-10 mb-16 shadow-2xl backdrop-blur-2xl overflow-hidden">
        <BorderBeam color="from-amber-400 via-indigo-500 to-cyan-400" duration={8} />
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5 space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono border border-indigo-500/30 text-indigo-300 bg-indigo-500/10">
              <Clock className="w-3.5 h-3.5" />
              <span>Sprint Window: {roadmapPhases[selectedPhase].days}</span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-bold font-space text-white">
              {roadmapPhases[selectedPhase].title}
            </h3>
            <p className="text-sm text-slate-300 leading-relaxed">
              {roadmapPhases[selectedPhase].summary}
            </p>
            <div className="pt-2">
              <span className="text-xs font-mono text-amber-400 font-semibold uppercase tracking-wider block mb-1">
                Execution Guarantee:
              </span>
              <p className="text-xs text-slate-400 font-mono">
                First functional AI employee deployed in staging within 48 hours of your Granola intake session.
              </p>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-3">
            <span className="text-xs font-mono text-slate-400 uppercase tracking-widest block mb-1">
              Deliverables & Sprints:
            </span>
            {roadmapPhases[selectedPhase].milestones.map((m, mIdx) => (
              <div 
                key={mIdx}
                className="p-4 rounded-xl bg-slate-950/80 border border-white/10 flex items-start gap-3 hover:border-indigo-500/30 transition-colors"
              >
                <span className="px-2 py-0.5 rounded bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 text-xs font-mono font-bold flex-shrink-0 mt-0.5">
                  {m.day}
                </span>
                <span className="text-xs sm:text-sm text-slate-200">
                  {m.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Pricing Architecture & Grand Opening Charter Box */}
      <div className="rounded-3xl bg-gradient-to-b from-slate-900 to-slate-950 border border-indigo-500/40 p-8 sm:p-12 mb-16 shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="px-3.5 py-1.5 rounded-full bg-gradient-to-r from-amber-500/20 to-indigo-500/20 border border-amber-500/30 text-amber-300 text-xs font-mono uppercase tracking-wider inline-block mb-3">
            Grand Opening Charter Pass
          </span>
          <h3 className="text-2xl sm:text-4xl font-bold font-space text-white tracking-tight">
            Flat $3,000 / Month Per Firm
          </h3>
          <p className="text-slate-300 text-sm sm:text-base mt-2">
            Unlimited dedicated autonomous agents. Zero per-token surcharges. $2,500 onboarding fee completely waived for our first 10 charter executive partners.
          </p>
        </div>

        {/* Pricing Options Side by Side */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto mb-10">
          {/* Option A */}
          <div className="p-6 rounded-2xl bg-slate-950/60 border border-white/10 flex flex-col justify-between">
            <div>
              <span className="text-xs font-mono text-slate-400 uppercase tracking-wider block mb-1">Standard Flexible</span>
              <h4 className="text-xl font-bold text-white font-space mb-2">Option A: Month-to-Month</h4>
              <div className="text-3xl font-bold text-white font-space mb-2">$3,000 <span className="text-xs text-slate-400 font-mono">/ month</span></div>
              <p className="text-xs text-slate-400 mb-4">
                Plus $2,500 one-time onboarding & Orgo Linux VM provisioning fee. Cancel anytime with 30-day written notice.
              </p>
            </div>
            <div className="text-xs font-mono text-slate-400 border-t border-white/10 pt-4">
              Best for short-term project pilots.
            </div>
          </div>

          {/* Option B (Featured) */}
          <div className="p-6 rounded-2xl bg-gradient-to-b from-indigo-950/40 to-slate-950 border-2 border-indigo-500 relative flex flex-col justify-between shadow-xl shadow-indigo-950/50">
            <div className="absolute -top-3 right-6 px-3 py-0.5 rounded-full bg-gradient-to-r from-amber-500 to-indigo-500 text-white text-[10px] font-mono font-bold uppercase tracking-wider shadow">
              Most Popular Charter
            </div>
            <div>
              <span className="text-xs font-mono text-amber-400 uppercase tracking-wider block mb-1">Charter Special</span>
              <h4 className="text-xl font-bold text-white font-space mb-2">Option B: 90-Day Charter Pass</h4>
              <div className="text-3xl font-bold text-white font-space mb-2">
                $3,000 <span className="text-xs text-slate-400 font-mono">/ month</span>
              </div>
              <p className="text-xs text-emerald-300 font-mono mb-4">
                ✅ $2,500 Onboarding Fee 100% WAIVED.<br/>
                ✅ Or pay $8,100 quarterly via ACH for an extra 10% discount ($2,700/mo effective).
              </p>
            </div>
            <div className="text-xs font-mono text-indigo-300 border-t border-indigo-500/30 pt-4">
              Grandfathered pricing locked for life.
            </div>
          </div>
        </div>

        {/* 4 Guardrails Accordion Grid */}
        <div className="border-t border-white/10 pt-8 max-w-5xl mx-auto">
          <div className="text-center mb-6">
            <span className="text-xs font-mono text-slate-400 uppercase tracking-widest block">
              Governance Architecture: The 4 Non-Negotiable Guardrails
            </span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {guardrails.map((g, gIdx) => (
              <div key={gIdx} className="p-4 rounded-xl bg-slate-950/60 border border-white/10">
                <span className="text-xs font-mono text-indigo-400 font-bold block mb-1">
                  Guardrail {g.num}
                </span>
                <h5 className="text-xs font-bold text-white font-space mb-1.5">
                  {g.title}
                </h5>
                <p className="text-[11px] text-slate-400 leading-relaxed">
                  {g.rule}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default DeliveryTimelineInfographic;
