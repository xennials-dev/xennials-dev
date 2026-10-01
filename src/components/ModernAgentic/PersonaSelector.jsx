import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Flame, Compass, Shield, Rocket, ArrowRight, Terminal, Film, Volume2, VolumeX, Copy, Check } from 'lucide-react';
import BorderBeam from './BorderBeam';
import TerminalSnippet from './TerminalSnippet';

const personas = [
  {
    id: 'rebel',
    name: 'The Open-Source Rebel',
    roleTag: 'ANTI-SAAS & DATA FREEDOM',
    icon: Flame,
    color: 'emerald',
    badgeClass: 'bg-emerald-500/10 text-emerald-300 border-emerald-500/30',
    headline: 'Stop Renting Your Company’s Intelligence.',
    subtext: 'Why pay top dollar to hand your proprietary workflows over to big tech? Run cutting-edge open-source models (Llama 3.3, Qwen 2.5) locally on your own iron. Zero per-seat SaaS tax. Zero data harvesting.',
    quote: '"Your data is paying for their next venture round. Run local instead."',
    metrics: [
      { label: 'Cloud API Cost', val: '$0 / month' },
      { label: 'Vendor Lock-in', val: '0%' },
      { label: 'Data Egress', val: '0 KB' },
    ],
    techFocus: ['Ollama Local Engine', 'Air-Gapped SLMs', 'Self-Hosted n8n & Activepieces'],
  },
  {
    id: 'architect',
    name: 'The Digital Architect',
    roleTag: 'SYSTEMS & CODE CRAFTSMANSHIP',
    icon: Compass,
    color: 'cyan',
    badgeClass: 'bg-cyan-500/10 text-cyan-300 border-cyan-500/30',
    headline: 'Precision Multi-Agent Nervous Systems.',
    subtext: 'No brittle prompt wrappers or generic chatbots. We engineer deterministic, self-healing multi-agent workflows with Hermes Agent orchestration, semantic vector routing, and native Odoo 18 ERP integration.',
    quote: '"Building custom AI infrastructure that fits your business like a glove."',
    metrics: [
      { label: 'Execution Latency', val: '< 38ms' },
      { label: 'Failover Routing', val: '100% Active' },
      { label: 'Connector Support', val: 'REST / GraphQL / gRPC' },
    ],
    techFocus: ['Hermes Agent Core', 'Odoo 18 Multi-Sync', 'Deterministic JSON Schema'],
  },
  {
    id: 'ciso',
    name: "The CISO's Secret Weapon",
    roleTag: 'ZERO-TRUST & REGULATORY COMPLIANCE',
    icon: Shield,
    color: 'indigo',
    badgeClass: 'bg-indigo-500/10 text-indigo-300 border-indigo-500/30',
    headline: 'Absolute Data Sovereignty. Zero Cloud Leakage.',
    subtext: 'Eliminate shadow AI risk before it becomes a compliance disaster. We deploy air-gapped, zero-data-retention AI architectures behind your firewall, backed by AES-256 KMS encryption and tamper-proof cryptographic audit trails.',
    quote: '"True enterprise security begins where the public cloud boundary ends."',
    metrics: [
      { label: 'Compliance', val: 'SOC 2 / HIPAA / GDPR' },
      { label: 'Encryption', val: 'AES-256-GCM' },
      { label: 'Audit Logging', val: 'SHA-256 Hash Chains' },
    ],
    techFocus: ['Air-Gapped Private VPC', 'Zero Data Retention (ZDR)', 'Granular SAML / OIDC RBAC'],
  },
  {
    id: 'futurist',
    name: 'The Fractional AI Futurist',
    roleTag: 'HIGH-LEVERAGE OPERATIONAL SCALE',
    icon: Rocket,
    color: 'amber',
    badgeClass: 'bg-amber-500/10 text-amber-300 border-amber-500/30',
    headline: 'Scale Your Output, Not Your Headcount.',
    subtext: 'Unlock the operating leverage of a 20-person department with a 3-person agile core. Our autonomous agent mesh handles repetitive administration, document analysis, and triage so your team focuses on high-stakes strategy.',
    quote: '"The future belongs to lean teams with high operational leverage."',
    metrics: [
      { label: 'Productivity Lift', val: '+75% Target' },
      { label: 'Team Capacity', val: '10x Multiplier' },
      { label: 'Payback Period', val: '< 30 Days' },
    ],
    techFocus: ['Autonomous Fleet Delegation', 'Bayesian ROI Analytics', 'Fractional AI Leadership'],
  },
];

const PersonaSelector = () => {
  const [activePersona, setActivePersona] = useState(personas[0]);
  const [rebelTab, setRebelTab] = useState('video'); // 'video' | 'terminal'
  const [isMuted, setIsMuted] = useState(true);
  const [copiedQuick, setCopiedQuick] = useState(false);
  const videoRef = useRef(null);

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !videoRef.current.muted;
      setIsMuted(videoRef.current.muted);
    }
  };

  const handleCopyQuick = () => {
    navigator.clipboard.writeText('curl -sL https://xennials.tech/install.sh | bash');
    setCopiedQuick(true);
    setTimeout(() => setCopiedQuick(false), 2000);
  };

  return (
    <div className="relative my-16 p-6 sm:p-8 rounded-3xl bg-slate-900/70 backdrop-blur-2xl border border-white/10 shadow-2xl">
      <BorderBeam color="from-indigo-500 via-cyan-400 to-amber-400" duration={9} />

      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-white/10 mb-8">
        <div>
          <span className="text-xs font-mono uppercase tracking-widest text-indigo-400 font-semibold block mb-1">
            Brand Persona Matrix • Choose Your Lens
          </span>
          <h3 className="text-xl sm:text-2xl font-bold font-space text-white">
            How Would You Like to Experience Xennials?
          </h3>
        </div>

        {/* Persona Pill Selector */}
        <div className="flex flex-wrap gap-2">
          {personas.map((p) => {
            const Icon = p.icon;
            const isSelected = activePersona.id === p.id;
            return (
              <button
                key={p.id}
                onClick={() => setActivePersona(p)}
                className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-mono font-medium transition-all cursor-pointer ${
                  isSelected
                    ? `${p.badgeClass} shadow-lg shadow-black/40 scale-102`
                    : 'bg-slate-950/60 text-slate-400 border border-white/5 hover:text-white hover:border-white/15'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{p.name.split(' ')[1] || p.name}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Dynamic Persona Content Pane */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activePersona.id}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.3 }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
        >
          {/* Persona Pitch & Quote */}
          <div className="lg:col-span-6">
            <div className="flex items-center gap-3 mb-4">
              <span className={`text-[10px] font-mono uppercase tracking-wider px-3 py-1 rounded-full border font-bold ${activePersona.badgeClass}`}>
                {activePersona.roleTag}
              </span>
            </div>

            <h4 className="text-2xl sm:text-3xl font-extrabold font-space text-white tracking-tight mb-4">
              {activePersona.headline}
            </h4>

            <p className="text-slate-300 text-sm sm:text-base leading-relaxed mb-6 font-sans">
              {activePersona.subtext}
            </p>

            <blockquote className="p-4 rounded-xl bg-slate-950/80 border-l-4 border-indigo-500 text-xs sm:text-sm font-mono text-slate-400 italic mb-6">
              {activePersona.quote}
            </blockquote>

            <div className="flex flex-wrap gap-2 text-xs font-mono">
              {activePersona.techFocus.map((tech, idx) => (
                <span key={idx} className="px-2.5 py-1 rounded-lg bg-white/5 border border-white/5 text-slate-300">
                  ⚡ {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Persona Right Column: If Rebel, render Embedded Video / Terminal; otherwise render Benchmark card */}
          <div className="lg:col-span-6">
            {activePersona.id === 'rebel' ? (
              <div className="relative rounded-2xl bg-[#090d1a] border border-emerald-500/40 shadow-2xl overflow-hidden font-mono">
                <BorderBeam color="from-emerald-400 via-indigo-500 to-amber-400" duration={8} />

                {/* Top Header / Mode Switcher */}
                <div className="flex items-center justify-between px-4 py-3 bg-slate-950/90 border-b border-white/10">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-rose-500/80" />
                    <div className="w-3 h-3 rounded-full bg-amber-500/80" />
                    <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
                    <span className="text-[11px] text-slate-300 ml-1.5 flex items-center gap-1.5 font-bold">
                      <Flame className="w-3.5 h-3.5 text-emerald-400" />
                      Stop Renting Intelligence
                    </span>
                  </div>

                  {/* Toggle between Video Showcase and CLI Terminal */}
                  <div className="flex items-center bg-slate-900/90 p-0.5 rounded-xl border border-white/10">
                    <button
                      type="button"
                      onClick={() => setRebelTab('video')}
                      className={`flex items-center gap-1 px-2.5 py-1 rounded-lg text-[10px] sm:text-[11px] font-mono transition-all cursor-pointer ${
                        rebelTab === 'video'
                          ? 'bg-emerald-500 text-slate-950 font-bold shadow-md shadow-emerald-500/30'
                          : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      <Film className="w-3 h-3" />
                      <span>Video</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setRebelTab('terminal')}
                      className={`flex items-center gap-1 px-2.5 py-1 rounded-lg text-[10px] sm:text-[11px] font-mono transition-all cursor-pointer ${
                        rebelTab === 'terminal'
                          ? 'bg-emerald-500 text-slate-950 font-bold shadow-md shadow-emerald-500/30'
                          : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      <Terminal className="w-3 h-3" />
                      <span>CLI Snippet</span>
                    </button>
                  </div>
                </div>

                {rebelTab === 'video' ? (
                  <div>
                    {/* Embedded 10-Second Cinematic Video */}
                    <div className="relative aspect-video w-full bg-black overflow-hidden group">
                      <video
                        ref={videoRef}
                        src="/videos/stop_renting_intelligence.mp4"
                        autoPlay
                        loop
                        muted={isMuted}
                        playsInline
                        preload="metadata"
                        className="w-full h-full object-cover"
                      />
                      
                      {/* Top Status Overlay */}
                      <div className="absolute top-3 left-3 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-slate-950/85 backdrop-blur-md border border-emerald-500/40 text-[10px] font-mono text-emerald-300 shadow-xl pointer-events-none">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                        <span>ANTI-SAAS ARCHITECTURE • RUN LOCAL</span>
                      </div>

                      {/* Sound Control Button */}
                      <div className="absolute bottom-3 right-3 flex items-center gap-2 z-10">
                        <button
                          type="button"
                          onClick={toggleMute}
                          className="px-3 py-1.5 rounded-xl bg-slate-950/85 hover:bg-slate-900 border border-white/20 hover:border-emerald-400 text-slate-200 text-xs font-mono flex items-center gap-1.5 transition-all shadow-lg backdrop-blur-md cursor-pointer"
                          title={isMuted ? "Unmute Audio" : "Mute Audio"}
                        >
                          {isMuted ? (
                            <>
                              <VolumeX className="w-3.5 h-3.5 text-slate-400" />
                              <span className="text-[11px]">Unmute</span>
                            </>
                          ) : (
                            <>
                              <Volume2 className="w-3.5 h-3.5 text-emerald-400 animate-pulse" />
                              <span className="text-[11px] text-emerald-300">Audio Playing</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>

                    {/* Quick 1-Line Install Strip with 1-Click Copy */}
                    <div className="p-3 bg-slate-950/95 border-t border-white/10 flex items-center justify-between gap-2 text-xs">
                      <div className="flex items-center gap-2 truncate text-slate-300 font-mono text-[11px]">
                        <span className="text-emerald-400 font-bold">$</span>
                        <code className="truncate text-slate-200">curl -sL https://xennials.tech/install.sh | bash</code>
                      </div>
                      <button
                        type="button"
                        onClick={handleCopyQuick}
                        className={`flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-mono transition-all border flex-shrink-0 cursor-pointer ${
                          copiedQuick
                            ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                            : 'bg-white/5 hover:bg-white/10 text-slate-300 border-white/10'
                        }`}
                      >
                        {copiedQuick ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                        <span>{copiedQuick ? 'Copied' : 'Copy'}</span>
                      </button>
                    </div>

                    {/* Footer Status Indicators */}
                    <div className="flex items-center justify-between px-4 py-2 bg-slate-950 border-t border-white/5 text-[10px] text-slate-400">
                      <span className="flex items-center gap-1.5 text-emerald-400 font-medium">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                        Zero Cloud Egress • 100% On-Premise
                      </span>
                      <span>Latency: &lt; 50ms</span>
                    </div>
                  </div>
                ) : (
                  <TerminalSnippet />
                )}
              </div>
            ) : (
              <div className="rounded-2xl bg-slate-950 p-6 border border-white/10 flex flex-col justify-between shadow-xl">
                <div className="flex items-center justify-between pb-3 border-b border-slate-800 mb-4 text-xs font-mono text-slate-400">
                  <span>PERSONA BENCHMARK</span>
                  <span className="text-emerald-400">SOVEREIGN VERIFIED</span>
                </div>

                <div className="space-y-3 mb-6">
                  {activePersona.metrics.map((m, idx) => (
                    <div key={idx} className="p-3 rounded-xl bg-white/5 border border-white/5 flex items-center justify-between">
                      <span className="text-xs font-mono text-slate-400">{m.label}</span>
                      <span className="text-sm font-bold font-mono text-white">{m.val}</span>
                    </div>
                  ))}
                </div>

                <a
                  href="#booking"
                  className="w-full py-3 rounded-xl bg-gradient-to-r from-indigo-600 to-indigo-700 hover:from-indigo-500 hover:to-indigo-600 text-white font-semibold text-xs font-mono flex items-center justify-center gap-2 transition-all shadow-md shadow-indigo-600/20"
                >
                  <span>Explore {activePersona.name} Deployment</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            )}
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
};

export default PersonaSelector;
