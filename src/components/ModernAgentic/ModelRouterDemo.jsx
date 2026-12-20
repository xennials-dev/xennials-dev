import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Cpu, Zap, ShieldAlert, ArrowRight, CheckCircle, RefreshCw, Layers, Terminal, Sparkles } from 'lucide-react';
import BorderBeam from './BorderBeam';
import { mediaUrl } from '../../config/media';

const taskPresets = [
  {
    id: 'synthesis',
    name: 'Multi-Document Synthesis',
    tokens: '48,200',
    complexity: 'High',
    primary: 'Gemini 1.5 Pro',
    fallback: 'Groq Llama 3.3 70B',
    local: 'Ollama Qwen 2.5 32B',
  },
  {
    id: 'code',
    name: 'Autonomous Code Execution',
    tokens: '12,400',
    complexity: 'Extreme',
    primary: 'Claude 3.5 Sonnet',
    fallback: 'DeepSeek R1',
    local: 'Ollama CodeLlama 70B',
  },
  {
    id: 'extraction',
    name: 'Structured JSON Extraction',
    tokens: '4,150',
    complexity: 'Medium',
    primary: 'Gemini 1.5 Flash',
    fallback: 'Groq Mixtral 8x7B',
    local: 'Ollama Mistral Nemo',
  },
];

const ModelRouterDemo = () => {
  const [selectedTask, setSelectedTask] = useState(taskPresets[0]);
  const [isPrimaryDown, setIsPrimaryDown] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [logTrace, setLogTrace] = useState([
    '[INIT] Mesh Model Router initialized with multi-cloud consensus',
    '[HEALTH] Gemini 1.5 Pro: 200 OK (Latency: 280ms)',
    '[HEALTH] Groq Llama 3.3 70B: 200 OK (Latency: 95ms)',
    '[HEALTH] Ollama Air-Gapped Local: READY (Latency: 12ms)',
  ]);

  const simulateRouting = () => {
    setIsProcessing(true);
    const newLogs = [
      `[ROUTER] Request received for: ${selectedTask.name}`,
      `[PAYLOAD] Token footprint: ~${selectedTask.tokens} tokens`,
    ];

    if (isPrimaryDown) {
      newLogs.push(
        `[WARN] Primary upstream (${selectedTask.primary}) rate-limited or unavailable (503)`,
        `[FAILOVER] Instant failover triggered -> Routing to ${selectedTask.fallback} via Groq LPU`,
        `[SUCCESS] Response generated in 184ms (0 token data loss, zero client interruption)`
      );
    } else {
      newLogs.push(
        `[ROUTE] Optimal path selected -> ${selectedTask.primary}`,
        `[STREAM] Processing parallel context windows with cached KV-state`,
        `[SUCCESS] 200 OK - Latency: 310ms | Cost: $0.0028`
      );
    }

    setTimeout(() => {
      setLogTrace(newLogs);
      setIsProcessing(false);
    }, 450);
  };

  return (
    <section id="model-router" className="relative py-28 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Background radial glow */}
      <div className="absolute top-1/2 left-1/3 -translate-y-1/2 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-1/4 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />

      {/* Header */}
      <div className="text-center max-w-3xl mx-auto mb-16">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-300 text-xs font-mono uppercase tracking-wider mb-4"
        >
          <Cpu className="w-3.5 h-3.5" />
          Intelligent Model Arbitration
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-3xl sm:text-4xl lg:text-5xl font-bold font-space tracking-tight text-white mb-6"
        >
          Zero-Downtime <br className="hidden sm:inline" />
          <span className="gradient-text-cyan">Multi-LLM Failover Router</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-slate-400 text-base sm:text-lg leading-relaxed"
        >
          Never let an API outage halt your enterprise. Our autonomous router dynamically balances workloads across Gemini, Groq, Anthropic, DeepSeek, and on-prem Ollama nodes.
        </motion.p>
      </div>

      {/* Interactive Sandbox & Video View */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        
        {/* Interactive Control Sandbox */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="lg:col-span-7 rounded-2xl bg-slate-900/60 backdrop-blur-xl border border-white/10 p-6 sm:p-8 flex flex-col justify-between shadow-2xl"
        >
          <div>
            <div className="flex flex-wrap items-center justify-between gap-3 pb-6 border-b border-white/10 mb-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400">
                  <Layers className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-white font-semibold text-lg">Routing Simulator</h3>
                  <p className="text-xs text-slate-400 font-mono">Simulate failovers and benchmark latency</p>
                </div>
              </div>

              {/* Toggle Primary Outage Simulation */}
              <button
                onClick={() => setIsPrimaryDown(!isPrimaryDown)}
                className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-mono font-medium transition-all ${
                  isPrimaryDown
                    ? 'bg-rose-500/20 border border-rose-500/40 text-rose-300 shadow-lg shadow-rose-500/10'
                    : 'bg-slate-800 border border-slate-700 text-slate-300 hover:border-slate-600'
                }`}
              >
                <ShieldAlert className="w-3.5 h-3.5 text-rose-400" />
                {isPrimaryDown ? 'Simulated Outage: ACTIVE' : 'Simulate API Outage'}
              </button>
            </div>

            {/* Task Type Selection */}
            <div className="mb-6">
              <label className="text-xs font-mono uppercase tracking-wider text-slate-400 block mb-3">
                Select Workload Payload
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {taskPresets.map((task) => (
                  <button
                    key={task.id}
                    onClick={() => setSelectedTask(task)}
                    className={`p-3 rounded-xl text-left border transition-all ${
                      selectedTask.id === task.id
                        ? 'bg-cyan-500/10 border-cyan-500/40 shadow-lg shadow-cyan-500/5'
                        : 'bg-white/5 border-white/5 hover:border-white/10'
                    }`}
                  >
                    <div className="text-sm font-semibold text-white mb-1">{task.name}</div>
                    <div className="flex items-center justify-between text-[11px] font-mono text-slate-400">
                      <span>{task.tokens} toks</span>
                      <span className="text-cyan-400">{task.complexity}</span>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Routing Topology Visualizer */}
            <div className="mb-6 p-4 rounded-xl bg-slate-950/80 border border-white/10 font-mono text-xs space-y-3">
              <div className="flex items-center justify-between text-slate-400 text-[11px] pb-2 border-b border-white/5">
                <span>HIERARCHICAL FAILOVER PIPELINE</span>
                <span>STATE: ACTIVE</span>
              </div>

              {/* Node 1: Primary */}
              <div className={`flex items-center justify-between p-2.5 rounded-lg border transition-all ${
                isPrimaryDown
                  ? 'bg-rose-500/10 border-rose-500/30 text-rose-300 line-through opacity-70'
                  : 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300'
              }`}>
                <div className="flex items-center gap-2.5">
                  <div className={`w-2 h-2 rounded-full ${isPrimaryDown ? 'bg-rose-500' : 'bg-emerald-400 animate-pulse'}`} />
                  <span className="font-semibold">Tier 1 (Primary Cloud):</span>
                  <span>{selectedTask.primary}</span>
                </div>
                <span className="text-[10px] px-2 py-0.5 rounded bg-black/40 border border-white/5">
                  {isPrimaryDown ? '503 OUTAGE' : 'ONLINE • 280ms'}
                </span>
              </div>

              {/* Node 2: Secondary / LPU Fallback */}
              <div className={`flex items-center justify-between p-2.5 rounded-lg border transition-all ${
                isPrimaryDown
                  ? 'bg-amber-500/15 border-amber-500/40 text-amber-300 shadow-md shadow-amber-500/10'
                  : 'bg-slate-900 border-white/5 text-slate-400'
              }`}>
                <div className="flex items-center gap-2.5">
                  <div className={`w-2 h-2 rounded-full ${isPrimaryDown ? 'bg-amber-400 animate-ping' : 'bg-slate-600'}`} />
                  <span className="font-semibold">Tier 2 (High-Speed LPU):</span>
                  <span>{selectedTask.fallback}</span>
                </div>
                <span className="text-[10px] px-2 py-0.5 rounded bg-black/40 border border-white/5">
                  {isPrimaryDown ? 'EXECUTING • 95ms' : 'STANDBY'}
                </span>
              </div>

              {/* Node 3: Air-gapped Sovereign Local */}
              <div className="flex items-center justify-between p-2.5 rounded-lg bg-slate-900 border border-white/5 text-slate-400">
                <div className="flex items-center gap-2.5">
                  <div className="w-2 h-2 rounded-full bg-cyan-400/50" />
                  <span className="font-semibold">Tier 3 (Local Sovereign):</span>
                  <span>{selectedTask.local}</span>
                </div>
                <span className="text-[10px] px-2 py-0.5 rounded bg-black/40 border border-white/5">
                  AIR-GAPPED READY
                </span>
              </div>
            </div>

            {/* Simulated Terminal Log Stream */}
            <div className="rounded-xl bg-slate-950 p-4 border border-white/5 font-mono text-xs">
              <div className="flex items-center justify-between text-slate-500 mb-2 pb-1 border-b border-slate-800 text-[10px]">
                <div className="flex items-center gap-1.5">
                  <Terminal className="w-3 h-3 text-cyan-400" />
                  <span>LIVE ROUTER LOG</span>
                </div>
                <span>AUTO-HEALING: ON</span>
              </div>
              <div className="space-y-1 text-slate-300 h-24 overflow-y-auto">
                {logTrace.map((log, i) => (
                  <div key={i} className={`text-[11px] ${
                    log.includes('WARN') || log.includes('FAILOVER') ? 'text-amber-400' :
                    log.includes('SUCCESS') ? 'text-emerald-400 font-semibold' : 'text-slate-400'
                  }`}>
                    {log}
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between">
            <button
              onClick={simulateRouting}
              disabled={isProcessing}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-semibold text-sm transition-all shadow-lg shadow-cyan-500/20 active:scale-95 disabled:opacity-50"
            >
              <RefreshCw className={`w-4 h-4 ${isProcessing ? 'animate-spin' : ''}`} />
              <span>{isProcessing ? 'Routing Query...' : 'Test Route Execution'}</span>
            </button>
            <span className="text-xs font-mono text-slate-400">
              Avg Failover Latency: <span className="text-cyan-400 font-bold">&lt; 45ms</span>
            </span>
          </div>
        </motion.div>

        {/* Video Showcase & Technical Specs */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="lg:col-span-5 flex flex-col gap-6"
        >
          {/* Integrated 004 Video Asset with Border Beam */}
          <div className="relative rounded-2xl bg-slate-900/60 backdrop-blur-xl border border-cyan-500/30 overflow-hidden shadow-2xl group flex flex-col justify-between p-6">
            <BorderBeam color="from-cyan-400 via-indigo-500 to-cyan-300" duration={8} />

            <div className="relative aspect-video rounded-xl overflow-hidden bg-slate-950 border border-white/10 mb-6">
              <video
                src={mediaUrl('/videos/004_Prompt-3D-isometric-illustration-of-a-futuristic-A_a.mp4')}
                autoPlay
                loop
                muted
                playsInline
                preload="metadata"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent pointer-events-none" />
              <div className="absolute top-3 left-3 px-2 py-1 rounded bg-black/70 backdrop-blur-md text-[10px] font-mono text-cyan-400 border border-cyan-400/30 flex items-center gap-1.5">
                <Sparkles className="w-3 h-3" />
                NEURAL ARBITRATION MATRIX
              </div>
            </div>

            <div>
              <h4 className="text-white font-bold text-xl font-space mb-2">
                Hybrid Cloud & Sovereign Edge Mesh
              </h4>
              <p className="text-sm text-slate-400 leading-relaxed mb-4">
                Seamlessly bridge enterprise private data with zero-data-retention APIs and localized Ollama models running inside your own VPC or bare-metal clusters.
              </p>

              <div className="grid grid-cols-2 gap-3 pt-4 border-t border-white/10 text-xs font-mono">
                <div className="p-3 rounded-lg bg-white/5 border border-white/5">
                  <div className="text-slate-400">Failover Speed</div>
                  <div className="text-white font-bold text-sm mt-0.5">38ms Guaranteed</div>
                </div>
                <div className="p-3 rounded-lg bg-white/5 border border-white/5">
                  <div className="text-slate-400">Token Cost Reduction</div>
                  <div className="text-cyan-400 font-bold text-sm mt-0.5">Up to 68%</div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default ModelRouterDemo;
