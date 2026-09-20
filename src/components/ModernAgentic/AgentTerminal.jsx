import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Terminal, Play, RotateCcw, Sparkles, Check, Send, Activity, Cpu, ArrowRight } from 'lucide-react';
import BorderBeam from './BorderBeam';

const presetPrompts = [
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
  },
  {
    id: 'freight-bol',
    label: "Extract BOL & Route Freight",
    logs: [
      { text: "> [Terminal Scanner] BOL receipt detected (Scan ID: #BOL-88219).", delay: 300 },
      { text: "> [Vision Agent] Parsing carrier codes, pallet count, and hazmat flags...", delay: 700 },
      { text: "> [Hermes Dispatcher] Optimizing LTL route for 14,200 lbs to Dallas Hub...", delay: 1100 },
      { text: "> [Odoo 18 Stock] Creating delivery order & assigning dock door #14...", delay: 1600 },
      { text: "SUCCESS: Freight scheduled. Odoo stock quant updated in 38ms.", delay: 2100, isSuccess: true }
    ]
  },
  {
    id: 'support-triage',
    label: "Triage 500 Inbound Support Tickets",
    logs: [
      { text: "> [Ingress API] 500 customer tickets queued from Email & Webhook.", delay: 300 },
      { text: "> [Hermes Triage] Semantic clustering & sentiment analysis in progress...", delay: 700 },
      { text: "> [Local SLM] Categorized 412 routine requests -> Auto-resolved with documentation.", delay: 1200 },
      { text: "> [Odoo CRM] Escalated 88 enterprise leads with pre-filled context summaries...", delay: 1700 },
      { text: "SUCCESS: 500 tickets processed in 48ms average latency. 0 human backlog.", delay: 2200, isSuccess: true }
    ]
  },
  {
    id: 'medical-intake',
    label: "Air-Gapped Clinical Record Summary",
    logs: [
      { text: "> [EHR Ingest] Encrypted doctor-patient transcript received in air-gapped VPC.", delay: 300 },
      { text: "> [KMS Vault] Decrypting inside isolated hardware enclave (AES-256)...", delay: 700 },
      { text: "> [Hermes Medical] Extracting ICD-10 diagnostic codes and treatment plans...", delay: 1200 },
      { text: "> [ChromaDB] Indexing patient phenotype for Phase III clinical trial match...", delay: 1600 },
      { text: "SUCCESS: Clinical summary generated with 100% data sovereignty. 0 bytes cloud egress.", delay: 2100, isSuccess: true }
    ]
  }
];

const AgentTerminal = () => {
  const [selectedPreset, setSelectedPreset] = useState(presetPrompts[0]);
  const [displayedLogs, setDisplayedLogs] = useState([]);
  const [isExecuting, setIsExecuting] = useState(false);
  const [customInput, setCustomInput] = useState('');
  const terminalBottomRef = useRef(null);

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
    // Initial run on mount
    runExecution(presetPrompts[0]);
  }, []);

  useEffect(() => {
    if (terminalBottomRef.current) {
      terminalBottomRef.current.scrollIntoView({ behavior: 'smooth' });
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
        <div className="flex items-center justify-between px-5 py-3.5 bg-slate-950/90 border-b border-white/10">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-rose-500" />
            <div className="w-3 h-3 rounded-full bg-amber-500" />
            <div className="w-3 h-3 rounded-full bg-emerald-500" />
            <span className="text-slate-400 ml-2 font-mono text-xs flex items-center gap-1.5">
              <Cpu className="w-3.5 h-3.5 text-indigo-400" />
              hermes-agent-daemon (Active Node: Qwen 2.5 32B)
            </span>
          </div>

          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1.5 text-emerald-400 text-[11px]">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
              Sub-50ms Ready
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

        {/* Terminal Log Output Body */}
        <div className="p-6 sm:p-8 min-h-[260px] max-h-[380px] overflow-y-auto space-y-3 font-mono leading-relaxed bg-[#05070e]/95">
          {displayedLogs.map((log, idx) => {
            const isSuccess = log.isSuccess;
            const isOdoo = log.text.includes('Odoo');
            const isHermes = log.text.includes('Hermes');
            const isOllama = log.text.includes('Ollama');
            const isActivepieces = log.text.includes('Activepieces');

            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.2 }}
                className={`text-xs sm:text-[13px] ${
                  isSuccess
                    ? 'text-emerald-300 font-bold bg-emerald-500/10 border border-emerald-500/20 p-2.5 rounded-xl'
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

          <div ref={terminalBottomRef} />
        </div>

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
