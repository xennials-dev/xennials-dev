import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Terminal, Play, RotateCcw, Sparkles, Check, Send, Activity, Cpu, ArrowRight, Film } from 'lucide-react';
import BorderBeam from './BorderBeam';
import { mediaUrl } from '../../config/media';

const presetPrompts = [
  {
    id: 'ai-employee',
    label: "Deploy Unlimited AI Employee Fleet",
    logs: [
      { text: "> [Orgo Orchestrator] Provisioning isolated Linux VM sandbox (orgo-vm-exec-01)...", delay: 250 },
      { text: "> [Hermes Harness] Initializing autonomous agent core with GPT 5.5 + Composio MCP...", delay: 650 },
      { text: "> [Agent Mail] Minted dedicated agent email identities: ea@client.agentmail.ai...", delay: 1050 },
      { text: "> [Obsidian Vault] Syncing company SOPs & CRM pipelines into structured second brain...", delay: 1500 },
      { text: "> [Gateway Watchdog] Health check 100% OK. Auto-recovery daemon armed...", delay: 1950 },
      { text: "SUCCESS: Unlimited AI Employee Fleet operational on custom retainer. First task executing.", delay: 2400, isSuccess: true }
    ]
  },
  {
    id: 'social-manager',
    label: "Automate Posts & 38 Comment Replies",
    logs: [
      { text: "> [Social Sentinel] Ingesting RSS feeds, trend data & scheduled product updates...", delay: 250 },
      { text: "> [Content Engine] Synthesizing 3 multi-platform posts for X, LinkedIn & Instagram...", delay: 650 },
      { text: "> [Dispatcher] Scheduled drops at peak engagement windows (9:15 AM & 2:30 PM EST).", delay: 1050 },
      { text: "> [Sentiment Listener] Detected 38 inbound comments & 12 customer DMs across channels.", delay: 1450 },
      { text: "> [Auto-Responder] Generated brand-aligned contextual replies (Tone match: 99.8%)...", delay: 1850 },
      { text: "SUCCESS: 38 comments replied in <1.2s avg latency. 0 unanswered inquiries.", delay: 2300, isSuccess: true }
    ]
  },
  {
    id: 'lead-gen',
    label: "Prospect & Enrich 250 ICP Leads",
    logs: [
      { text: "> [Data Crawler] Querying verified decision-makers: VP Operations / CTO in North America...", delay: 300 },
      { text: "> [Enrichment Core] Scraped verified work emails, LinkedIn handles & verified direct dials...", delay: 700 },
      { text: "> [Intent Scorer] Filtered 250 high-intent prospects (Scored >90 buying signals)...", delay: 1100 },
      { text: "> [Sequence Engine] Dispatched hyper-personalized 3-touch outreach sequences...", delay: 1600 },
      { text: "SUCCESS: 250 leads queued. 18 discovery meetings auto-booked on calendar.", delay: 2100, isSuccess: true }
    ]
  },
  {
    id: 'marketing-agent',
    label: "Launch & A/B Test Campaign",
    logs: [
      { text: "> [Campaign Strategist] Formulating Q4 Inbound Scale campaign angles...", delay: 250 },
      { text: "> [Copy Generator] Synthesized Variant A (Pain-point) vs Variant B (ROI Proof)...", delay: 650 },
      { text: "> [Ad Platform API] Deployed split test across Meta & Google Ads networks...", delay: 1100 },
      { text: "> [Telemetry Monitor] Variant B achieved 8.6% CTR vs Variant A 3.4% CTR...", delay: 1550 },
      { text: "SUCCESS: Reallocated 80% budget to winning Variant B. ROAS elevated to 5.2x.", delay: 2050, isSuccess: true }
    ]
  },
  {
    id: 'branding-agent',
    label: "Idea to Small Business Launch",
    logs: [
      { text: "> [Brand Generator] Ingesting concept: 'Eco-conscious mobile pet grooming Austin TX'...", delay: 300 },
      { text: "> [Naming Studio] Synthesized identity: 'Paws & Pure Mobile Grooming Co.'", delay: 700 },
      { text: "> [Design System] Generated vector logo suite, typography & hex color palette...", delay: 1100 },
      { text: "> [Codebase Synthesizer] Built responsive booking storefront with Stripe integration...", delay: 1600 },
      { text: "SUCCESS: Deployed live to custom domain with SSL in 4m 12s. Storefront ready.", delay: 2100, isSuccess: true }
    ]
  },
  {
    id: 'business-audit',
    label: "Execute 360° Business Audit",
    logs: [
      { text: "> [Audit Scanner] Ingesting CRM pipelines, communication channels & invoice workflows...", delay: 300 },
      { text: "> [Friction Diagnostics] Flagged 34 hrs/week lost in manual data re-entry and phone tag...", delay: 750 },
      { text: "> [ROI Simulator] Calculating annual waste: $96,000/yr operational drag identified...", delay: 1200 },
      { text: "> [Roadmap Architect] Formulating 3-phase AI agent implementation blueprint...", delay: 1650 },
      { text: "SUCCESS: Audit scorecard & prioritized action plan dispatched to executive dashboard.", delay: 2150, isSuccess: true }
    ]
  },
  {
    id: 'invoices',
    label: "Reconcile yesterday's invoices",
    logs: [
      { text: "> [Activepieces] Trigger received: 142 PDF invoices via secure webhook.", delay: 300 },
      { text: "> [Hermes Engine] Initializing VisionOCR agent fleet (Qwen 2.5 32B)...", delay: 700 },
      { text: "> [Ollama Node] Extraction complete. Confidence score: 99.4%.", delay: 1100 },
      { text: "> [FastAPI Gateway] Validating tax IDs and calculating dimensional weight...", delay: 1500 },
      { text: "> [Odoo 18] Pushing JSON-RPC payload to General Ledger & Vendor Bills...", delay: 1900 },
      { text: "SUCCESS: 142 records reconciled & posted. Total latency: 42ms. Zero cloud egress.", delay: 2400, isSuccess: true }
    ]
  }
];

const AgentTerminal = () => {
  const [selectedPreset, setSelectedPreset] = useState(presetPrompts[0]);
  const [displayedLogs, setDisplayedLogs] = useState([]);
  const [isExecuting, setIsExecuting] = useState(false);
  const [customInput, setCustomInput] = useState('');
  const [terminalViewMode, setTerminalViewMode] = useState('logs'); // 'logs' | 'stream'
  const terminalContainerRef = useRef(null);

  const runExecution = (preset) => {
    setSelectedPreset(preset);
    setDisplayedLogs([]);
    setIsExecuting(true);

    preset.logs.forEach((item, index) => {
      setTimeout(() => {
        setDisplayedLogs(prev => [...prev, item]);
        if (index === preset.logs.length - 1) {
          setIsExecuting(false);
        }
      }, item.delay);
    });
  };

  useEffect(() => {
    // Initial run on mount (internal to terminal only)
    runExecution(presetPrompts[0]);
  }, []);

  useEffect(() => {
    // Scroll ONLY the inner terminal log box, never the whole browser window!
    if (terminalContainerRef.current) {
      terminalContainerRef.current.scrollTop = terminalContainerRef.current.scrollHeight;
    }
  }, [displayedLogs]);

  const handleCustomSubmit = (e) => {
    e.preventDefault();
    if (!customInput.trim() || isExecuting) return;

    const customLogs = [
      { text: `> [Custom Prompt] Input received: "${customInput}"`, delay: 300 },
      { text: "> [Hermes Router] Analyzing query intent & mapping required agent tools...", delay: 700 },
      { text: "> [Ollama Node] Executing local inference on Qwen 2.5 32B model...", delay: 1200 },
      { text: "> [FastAPI Gateway] Serializing response and dispatching Odoo 18 sync...", delay: 1700 },
      { text: `SUCCESS: Task "${customInput}" completed in 39ms. Local sovereignty verified.`, delay: 2200, isSuccess: true }
    ];

    const customPreset = {
      id: 'custom',
      label: customInput,
      logs: customLogs
    };

    setCustomInput('');
    runExecution(customPreset);
  };

  return (
    <section id="agent-terminal" className="relative py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Glow */}
      <div className="absolute top-1/2 left-1/3 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />

      {/* Header */}
      <div className="text-center max-w-3xl mx-auto mb-12">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-xs font-mono uppercase tracking-wider mb-4">
          <Terminal className="w-3.5 h-3.5" />
          Interactive Execution Sandbox
        </div>
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-space text-white tracking-tight mb-4">
          Test-Drive The <br className="hidden sm:inline" />
          <span className="gradient-text-gold">Autonomous Fleet Engine</span>
        </h2>
        <p className="text-slate-400 text-base sm:text-lg">
          Select a real-world enterprise scenario or type a command to inspect the real-time reasoning trace and sub-50ms execution speed.
        </p>
      </div>

      {/* Preset Prompt Buttons */}
      <div className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-8">
        {presetPrompts.map((preset) => (
          <button
            key={preset.id}
            onClick={() => !isExecuting && runExecution(preset)}
            disabled={isExecuting}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-mono text-xs transition-all duration-200 cursor-pointer disabled:opacity-50 ${
              selectedPreset.id === preset.id
                ? 'bg-indigo-600 text-white border border-indigo-400/40 shadow-lg shadow-indigo-600/25 font-bold'
                : 'bg-slate-900/80 hover:bg-slate-800 text-slate-300 border border-white/10'
            }`}
          >
            <Play className="w-3 h-3 text-amber-300" />
            <span>{preset.label}</span>
          </button>
        ))}
      </div>

      {/* Terminal UI Box */}
      <div className="relative rounded-3xl bg-[#060913] border border-indigo-500/40 shadow-2xl overflow-hidden font-mono text-xs">
        <BorderBeam color="from-indigo-400 via-amber-400 to-cyan-400" duration={8} />

        {/* Top Bar */}
        <div className="flex items-center justify-between px-3 sm:px-5 py-3 sm:py-3.5 bg-slate-950/90 border-b border-white/10 gap-2">
          <div className="flex items-center gap-1.5 sm:gap-2 min-w-0">
            <div className="flex items-center gap-1.5 flex-shrink-0">
              <div className="w-2.5 sm:w-3 h-2.5 sm:h-3 rounded-full bg-rose-500" />
              <div className="w-2.5 sm:w-3 h-2.5 sm:h-3 rounded-full bg-amber-500" />
              <div className="w-2.5 sm:w-3 h-2.5 sm:h-3 rounded-full bg-emerald-500" />
            </div>
            <span className="text-slate-400 ml-1 sm:ml-2 font-mono text-[11px] sm:text-xs flex items-center gap-1.5 min-w-0">
              <Cpu className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-indigo-400 flex-shrink-0" />
              <span className="truncate">hermes-daemon (Qwen 2.5 32B / GPT 5.5)</span>
            </span>
          </div>

          <div className="flex items-center gap-2 sm:gap-3 flex-shrink-0">
            {/* View Mode Toggle: Logs vs Live MP4 Stream */}
            <div className="flex items-center bg-slate-900 p-0.5 rounded-lg border border-white/10">
              <button
                type="button"
                onClick={() => setTerminalViewMode('logs')}
                className={`flex items-center gap-1 px-2.5 py-1 rounded-md text-[10px] font-mono transition-all cursor-pointer ${
                  terminalViewMode === 'logs'
                    ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-bold shadow-sm'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <Terminal className="w-3 h-3" />
                <span>Logs</span>
              </button>
              <button
                type="button"
                onClick={() => setTerminalViewMode('stream')}
                className={`flex items-center gap-1 px-2.5 py-1 rounded-md text-[10px] font-mono transition-all cursor-pointer ${
                  terminalViewMode === 'stream'
                    ? 'bg-gradient-to-r from-amber-500 to-indigo-600 text-white font-bold shadow-sm'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <Film className="w-3 h-3" />
                <span>Live MP4 Stream</span>
              </button>
            </div>

            <span className="flex items-center gap-1.5 text-emerald-400 text-[10px] sm:text-[11px] whitespace-nowrap">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
              <span className="hidden xs:inline">Sub-50ms Ready</span>
              <span className="inline xs:hidden">Ready</span>
            </span>
            <button
              onClick={() => runExecution(selectedPreset)}
              disabled={isExecuting}
              className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-slate-300 transition-colors"
              title="Re-run Scenario"
            >
              <RotateCcw className={`w-3.5 h-3.5 ${isExecuting ? 'animate-spin' : ''}`} />
            </button>
          </div>
        </div>

        {/* Window Content: Live MP4 Video Stream vs Terminal Log Output Body */}
        {terminalViewMode === 'stream' ? (
          <div className="relative aspect-video sm:min-h-[320px] w-full bg-black overflow-hidden flex items-center justify-center group">
            <video
              src={mediaUrl('/videos/xennials-mission-control-dispatch.mp4')}
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-102"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/95 via-transparent to-slate-950/50 pointer-events-none" />
            
            {/* Top HUD Badges */}
            <div className="absolute top-3 left-3 right-3 flex items-center justify-between text-[10px] font-mono pointer-events-none">
              <span className="px-2.5 py-1 rounded-full bg-slate-950/85 backdrop-blur-md border border-cyan-500/40 text-cyan-300 flex items-center gap-1.5 shadow">
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
                MISSION CONTROL LIVE DISPATCH • 1080P MP4
              </span>
              <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                HERMES SWARM ACTIVE
              </span>
            </div>

            {/* Bottom Telemetry Bar */}
            <div className="absolute bottom-3 left-3 right-3 flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-slate-300 pointer-events-none bg-slate-950/80 backdrop-blur-md p-2.5 rounded-xl border border-white/10">
              <div className="flex items-center gap-3">
                <span className="text-emerald-400 font-bold">Local RTX 4090: 98% Compute</span>
                <span className="text-slate-500">|</span>
                <span className="text-cyan-300">FastAPI Pipeline: 38ms</span>
              </div>
              <div className="flex items-center gap-2 text-amber-300">
                <span className="w-2 h-2 rounded-full bg-amber-400 animate-ping" />
                Zero Cloud Egress • Air-Gapped Sovereign
              </div>
            </div>
          </div>
        ) : (
          /* Terminal Log Output Body */
          <div 
            ref={terminalContainerRef}
            className="p-4 sm:p-6 md:p-8 min-h-[260px] max-h-[380px] overflow-y-auto space-y-3 font-mono leading-relaxed bg-[#05070e]/95"
          >
            {displayedLogs.map((log, idx) => {
              const isSuccess = log.isSuccess;
              const isOdoo = log.text.includes('Odoo');
              const isHermes = log.text.includes('Hermes');
              const isOllama = log.text.includes('Ollama');
              const isActivepieces = log.text.includes('Activepieces');
              const isOrgo = log.text.includes('Orgo') || log.text.includes('Agent Mail') || log.text.includes('Obsidian');

              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.2 }}
                  className={`text-xs sm:text-[13px] ${
                    isSuccess
                      ? 'text-emerald-300 font-bold bg-emerald-500/10 border border-emerald-500/20 p-2.5 rounded-xl'
                      : isOrgo
                      ? 'text-amber-300 font-semibold'
                      : isOdoo
                      ? 'text-cyan-300'
                      : isHermes
                      ? 'text-indigo-300'
                      : isOllama
                      ? 'text-amber-300'
                      : isActivepieces
                      ? 'text-purple-300'
                      : 'text-slate-300'
                  }`}
                >
                  {log.text}
                </motion.div>
              );
            })}

            {isExecuting && (
              <div className="flex items-center gap-2 text-indigo-400 text-xs animate-pulse pt-2">
                <span className="w-2 h-2 rounded-full bg-indigo-400" />
                <span>Streaming execution trace from local mesh daemon...</span>
              </div>
            )}
          </div>
        )}

        {/* Custom Terminal Prompt Input */}
        <form onSubmit={handleCustomSubmit} className="flex items-center gap-2 p-3 bg-slate-950 border-t border-white/10">
          <span className="text-amber-400 font-bold pl-2">&gt;</span>
          <input
            type="text"
            placeholder="Type custom task (e.g. 'Audit last 30 days of Odoo inventory variances')..."
            value={customInput}
            onChange={(e) => setCustomInput(e.target.value)}
            disabled={isExecuting}
            className="flex-1 bg-transparent text-white placeholder-slate-500 text-xs font-mono focus:outline-none"
          />
          <button
            type="submit"
            disabled={isExecuting || !customInput.trim()}
            className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-mono font-bold flex items-center gap-1.5 transition-colors disabled:opacity-50"
          >
            <span>Execute</span>
            <Send className="w-3 h-3" />
          </button>
        </form>
      </div>
    </section>
  );
};

export default AgentTerminal;
