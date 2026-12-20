import React from 'react';
import { motion } from 'framer-motion';
import { 
  Network, 
  Gauge, 
  Lock, 
  RefreshCw, 
  Cpu, 
  Server, 
  CheckCircle2, 
  Database 
} from 'lucide-react';
import BorderBeam from './BorderBeam';
import { mediaUrl } from '../../config/media';

export const BentoFeatures = () => {
  return (
    <section id="platform" className="py-24 max-w-7xl mx-auto px-4 sm:px-6 relative">
      
      {/* Section Header */}
      <div className="text-center max-w-3xl mx-auto mb-16">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-950/60 border border-indigo-800/50 text-indigo-300 text-xs font-semibold uppercase tracking-wider mb-3">
          <Cpu className="w-3.5 h-3.5 text-indigo-400" />
          Architectural Core
        </div>
        <h2 className="text-3xl sm:text-5xl font-bold font-space text-white tracking-tight mb-4">
          Everything You Need to <span className="gradient-text-gold">Ship Agents</span>.
        </h2>
        <p className="text-gray-400 text-sm sm:text-base leading-relaxed">
          Every workflow, agent, and ERP connector is engineered with enterprise reliability, sub-50ms latency, and isolated security.
        </p>
      </div>

      {/* Bento Grid */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        
        {/* Card 1: Multi-Agent Orchestration (Span 8) with Video 008 */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ type: 'spring', stiffness: 90, damping: 15 }}
          className="glass-panel md:col-span-8 rounded-3xl p-6 sm:p-8 flex flex-col justify-between relative overflow-hidden group shadow-2xl"
        >
          <BorderBeam size={280} duration={10} colorFrom="#6366f1" colorTo="#38bdf8" />
          
          <div>
            <div className="flex items-center justify-between mb-6">
              <div className="w-12 h-12 rounded-2xl bg-indigo-950/80 border border-indigo-500/30 flex items-center justify-center text-indigo-400 text-xl shadow-lg">
                <Network className="w-6 h-6" />
              </div>
              <span className="text-xs font-mono text-indigo-300 bg-indigo-950/60 px-3 py-1 rounded-full border border-indigo-800/40">
                Multi-Agent Mesh v3
              </span>
            </div>
            <h3 className="text-2xl font-bold font-space text-white mb-3">
              Autonomous Multi-Agent Orchestration
            </h3>
            <p className="text-gray-400 text-sm leading-relaxed max-w-xl mb-4">
              Deploy coordinated agent networks where specialized subagents handle lead intake, OCR document intelligence, fraud verification, and ERP ledger posting with zero human intervention.
            </p>
          </div>

          {/* Video 008 MP4 Embedded Asset */}
          <div className="relative rounded-2xl overflow-hidden border border-indigo-500/30 my-4 shadow-xl group/vid bg-slate-950">
            <video
              autoPlay
              loop
              muted
              playsInline
              preload="metadata"
              className="w-full h-48 sm:h-60 object-cover opacity-90 transition-opacity group-hover/vid:opacity-100"
            >
              <source src={mediaUrl('/videos/008_Prompt-Isometric-3D-dark-mode-network-diagram-inte_a.mp4')} type="video/mp4" />
            </video>
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-transparent to-transparent pointer-events-none" />
            <span className="absolute bottom-3 left-3 text-[11px] font-mono text-indigo-300 bg-slate-950/80 px-2.5 py-1 rounded-lg border border-indigo-800/40 flex items-center gap-1.5">
              <Network className="w-3.5 h-3.5 text-indigo-400" />
              Multi-Agent Mesh Topology Telemetry
            </span>
          </div>

          {/* Live Code & Pipeline Simulation Box */}
          <div className="bg-slate-950/90 rounded-2xl border border-slate-800/90 p-4 font-mono text-xs text-gray-300 space-y-2">
            <div className="flex items-center justify-between text-gray-500 border-b border-slate-800 pb-2">
              <span className="text-[11px]">AGENT_DISPATCH_PIPELINE</span>
              <span className="text-emerald-400 font-semibold flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" /> ACTIVE
              </span>
            </div>
            <div className="text-indigo-300">&gt; Hermes.dispatch(&#123; task: 'Odoo_Ledger_Reconcile', confidence: 0.998 &#125;)</div>
            <div className="text-gray-400">&gt; VisionOCR: Processed 42 invoices in 1.4s &rarr; Dispatched to Odoo 18</div>
            <div className="text-emerald-400">&gt; Workflow Complete: 0 exceptions, $14,200 invoices verified.</div>
          </div>
        </motion.div>

        {/* Card 2: Sub-50ms Latency (Span 4) */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ type: 'spring', stiffness: 90, damping: 15, delay: 0.1 }}
          className="glass-panel md:col-span-4 rounded-3xl p-6 sm:p-8 flex flex-col justify-between shadow-2xl relative overflow-hidden"
        >
          <div>
            <div className="w-12 h-12 rounded-2xl bg-amber-950/80 border border-amber-500/30 flex items-center justify-center text-amber-400 text-xl mb-6 shadow-lg">
              <Gauge className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold font-space text-white mb-3">Sub-50ms Latency</h3>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              High-throughput asynchronous event ingestion powered by FastAPI and Redis queues for instantaneous pipeline execution.
            </p>
          </div>

          <div className="p-6 bg-slate-950/90 rounded-2xl border border-slate-800 text-center space-y-1">
            <div className="text-5xl font-bold font-space text-amber-400">38ms</div>
            <div className="text-xs text-gray-500 uppercase font-mono tracking-wider">
              Avg Event Ingestion Latency
            </div>
            <div className="pt-2 text-[11px] text-emerald-400 font-mono flex items-center justify-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> 0 Queued Bottlenecks
            </div>
          </div>
        </motion.div>

        {/* Card 3: Docker Container Isolation (Span 4) */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ type: 'spring', stiffness: 90, damping: 15, delay: 0.2 }}
          className="glass-panel md:col-span-4 rounded-3xl p-6 sm:p-8 flex flex-col justify-between shadow-2xl relative overflow-hidden"
        >
          <div>
            <div className="w-12 h-12 rounded-2xl bg-purple-950/80 border border-purple-500/30 flex items-center justify-center text-purple-400 text-xl mb-6 shadow-lg">
              <Lock className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold font-space text-white mb-2">Docker Container Isolation</h3>
            <p className="text-gray-400 text-xs sm:text-sm leading-relaxed mb-4">
              Self-hosted or private cloud containerized deployment guarantees that your business data, API keys, and private models never leak.
            </p>
          </div>

          {/* Embedded Sandbox MP4 Video Window */}
          <div className="relative rounded-2xl overflow-hidden border border-purple-500/30 my-3 shadow-xl bg-slate-950 group">
            <div className="flex items-center justify-between px-3 py-1.5 bg-slate-950/90 border-b border-white/10 text-[10px] font-mono">
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-rose-500" />
                <span className="w-2 h-2 rounded-full bg-amber-500" />
                <span className="w-2 h-2 rounded-full bg-emerald-500" />
                <span className="text-purple-300 ml-1">sandbox-enclave://docker</span>
              </div>
              <span className="text-emerald-400 font-bold flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" /> AIR-GAPPED
              </span>
            </div>
            <div className="relative aspect-video max-h-[140px] w-full overflow-hidden bg-black">
              <video
                src={mediaUrl('/videos/enterprise-zero-knowledge-encryption.mp4')}
                autoPlay
                loop
                muted
                playsInline
                preload="metadata"
                className="w-full h-full object-cover opacity-90 group-hover:opacity-100 transition-opacity"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-transparent to-transparent pointer-events-none" />
            </div>
          </div>

          <div className="flex items-center gap-2.5 text-xs font-mono text-purple-300 bg-purple-950/40 border border-purple-800/40 p-3 rounded-xl">
            <Lock className="w-4 h-4 text-purple-400" />
            <span>Zero-Knowledge Sandbox Architecture</span>
          </div>
        </motion.div>

        {/* Card 4: Odoo ERP Synchronization (Span 8) with Video 007 */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ type: 'spring', stiffness: 90, damping: 15, delay: 0.3 }}
          className="glass-panel md:col-span-8 rounded-3xl p-6 sm:p-8 flex flex-col justify-between relative overflow-hidden group shadow-2xl"
        >
          <BorderBeam size={280} duration={10} colorFrom="#ec4899" colorTo="#eab308" />

          <div>
            <div className="flex items-center justify-between mb-6">
              <div className="w-12 h-12 rounded-2xl bg-pink-950/80 border border-pink-500/30 flex items-center justify-center text-pink-400 text-xl shadow-lg">
                <RefreshCw className="w-6 h-6" />
              </div>
              <span className="text-xs font-mono text-pink-300 bg-pink-950/60 px-3 py-1 rounded-full border border-pink-800/40">
                Bi-Directional Sync
              </span>
            </div>
            <h3 className="text-2xl font-bold font-space text-white mb-3">
              Deep Odoo 18 ERP Synchronization
            </h3>
            <p className="text-gray-400 text-sm leading-relaxed max-w-xl mb-4">
              Seamless integration with Odoo CRM, Sales Orders, General Ledger, Inventory Quants, and Payroll modules via high-performance JSON-RPC endpoints.
            </p>
          </div>

          {/* Video 007 MP4 Embedded Asset */}
          <div className="relative rounded-2xl overflow-hidden border border-pink-500/30 my-4 shadow-xl group/vid bg-slate-950">
            <video
              autoPlay
              loop
              muted
              playsInline
              preload="metadata"
              className="w-full h-48 sm:h-60 object-cover opacity-90 transition-opacity group-hover/vid:opacity-100"
            >
              <source src={mediaUrl('/videos/007_Solutions-Architecture-System-Integration_a.mp4')} type="video/mp4" />
            </video>
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-transparent to-transparent pointer-events-none" />
            <span className="absolute bottom-3 left-3 text-[11px] font-mono text-pink-300 bg-slate-950/80 px-2.5 py-1 rounded-lg border border-pink-800/40 flex items-center gap-1.5">
              <Database className="w-3.5 h-3.5 text-pink-400" />
              Solutions Architecture &amp; System Integration
            </span>
          </div>

          {/* Quick Metrics */}
          <div className="grid grid-cols-3 gap-3 text-center">
            <div className="p-3 bg-slate-950/80 rounded-xl border border-slate-800">
              <div className="text-sm font-bold text-white font-mono">100%</div>
              <div className="text-[11px] text-gray-400">Reconciliation</div>
            </div>
            <div className="p-3 bg-slate-950/80 rounded-xl border border-slate-800">
              <div className="text-sm font-bold text-white font-mono">0 Manual</div>
              <div className="text-[11px] text-gray-400">Data Entry</div>
            </div>
            <div className="p-3 bg-slate-950/80 rounded-xl border border-slate-800">
              <div className="text-sm font-bold text-white font-mono">Real-Time</div>
              <div className="text-[11px] text-gray-400">Inventory Sync</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default BentoFeatures;
