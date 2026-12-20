import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Network, 
  Cpu, 
  Database, 
  ShieldCheck, 
  Server, 
  Zap, 
  Activity, 
  Radio, 
  CheckCircle2, 
  Layers, 
  ArrowRight,
  RefreshCw,
  Film,
  Play
} from 'lucide-react';
import BorderBeam from './BorderBeam';
import { mediaUrl } from '../../config/media';

const nodes = [
  {
    id: 'ingest',
    label: 'Ingest Webhook API',
    sublabel: 'FastAPI Gateway (Port 8000)',
    icon: Radio,
    color: 'border-cyan-500 text-cyan-400 bg-cyan-500/10',
    type: 'Edge Ingress',
    status: 'Nominal',
    throughput: '1,420 req/sec',
    pos: { x: 12, y: 30 }
  },
  {
    id: 'hermes',
    label: 'Hermes Agent Router',
    sublabel: 'Semantic Task Decomposer',
    icon: Cpu,
    color: 'border-indigo-500 text-indigo-400 bg-indigo-500/10',
    type: 'Orchestration',
    status: 'Active Mesh',
    throughput: '99.8% Accuracy',
    pos: { x: 50, y: 18 }
  },
  {
    id: 'ollama',
    label: 'Ollama Edge Node',
    sublabel: 'Qwen 2.5 32B (Air-Gapped)',
    icon: Zap,
    color: 'border-amber-500 text-amber-400 bg-amber-500/10',
    type: 'Local Inference',
    status: 'Zero-Egress',
    throughput: '114 tok/sec',
    pos: { x: 50, y: 70 }
  },
  {
    id: 'odoo',
    label: 'Odoo 18 ERP / DB',
    sublabel: 'General Ledger & CRM (JSON-RPC)',
    icon: Database,
    color: 'border-emerald-500 text-emerald-400 bg-emerald-500/10',
    type: 'Enterprise ERP',
    status: 'Synchronized',
    throughput: '38ms Post Time',
    pos: { x: 88, y: 30 }
  },
  {
    id: 'vector',
    label: 'ChromaDB Local Vector',
    sublabel: 'Context Cache (AES-256)',
    icon: Layers,
    color: 'border-purple-500 text-purple-400 bg-purple-500/10',
    type: 'Persistent Memory',
    status: 'Encrypted',
    throughput: '2.1M embeddings',
    pos: { x: 88, y: 75 }
  }
];

const MeshVisualizer = () => {
  const [viewMode, setViewMode] = useState('infographic'); // 'infographic' (default MP4s) | 'interactive'
  const [activeNode, setActiveNode] = useState(nodes[1]);
  const [latency, setLatency] = useState(38);
  const [packetCount, setPacketCount] = useState(14820);
  const [liveEvents, setLiveEvents] = useState([
    { id: 1, text: 'Inbound Webhook -> Hermes Router: 142 PDF BOL invoices received', time: '1s ago' },
    { id: 2, text: 'Hermes -> Ollama Qwen 2.5: VisionOCR extraction dispatched (114 tok/sec)', time: '2s ago' },
    { id: 3, text: 'Ollama -> Odoo 18: JSON-RPC crm.lead & account.move created (38ms)', time: '4s ago' }
  ]);

  // Dynamic simulated telemetry stream
  useEffect(() => {
    const interval = setInterval(() => {
      setLatency(Math.floor(Math.random() * 8) + 36); // 36ms - 44ms
      setPacketCount(prev => prev + Math.floor(Math.random() * 12) + 3);
    }, 2400);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="mesh-visualizer" className="relative py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Glow ambient */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-gradient-to-r from-indigo-500/10 via-cyan-500/10 to-amber-500/10 rounded-full blur-3xl pointer-events-none" />

      {/* Section Header */}
      <div className="text-center max-w-3xl mx-auto mb-12">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-xs font-mono uppercase tracking-wider mb-4">
          <Network className="w-3.5 h-3.5" />
          Interactive Mesh Topology
        </div>
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-space text-white tracking-tight mb-4">
          Real-Time Sovereign <br className="hidden sm:inline" />
          <span className="gradient-text-gold">Peer-to-Peer Visualizer</span>
        </h2>
        <p className="text-slate-400 text-base sm:text-lg mb-6">
          Explore the zero-cloud execution path. Data stays strictly within your on-premise hardware subnet, routing securely between local reasoning engines and Odoo 18.
        </p>

        {/* View Mode Switcher Pill */}
        <div className="inline-flex items-center p-1 rounded-full bg-slate-950/80 border border-slate-700/60 shadow-xl backdrop-blur-md">
          <button
            onClick={() => setViewMode('infographic')}
            className={`flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-mono transition-all cursor-pointer ${
              viewMode === 'infographic'
                ? 'bg-gradient-to-r from-amber-500 via-indigo-600 to-purple-600 text-white font-bold shadow-md shadow-amber-500/25'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <Film className="w-3.5 h-3.5 text-amber-300" />
            <span>Motion Infographics (MP4)</span>
          </button>
          <button
            onClick={() => setViewMode('interactive')}
            className={`flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-mono transition-all cursor-pointer ${
              viewMode === 'interactive'
                ? 'bg-gradient-to-r from-indigo-600 to-cyan-500 text-white font-bold shadow-md shadow-indigo-500/25'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <Zap className="w-3.5 h-3.5 text-cyan-300" />
            <span>Interactive Node Inspector</span>
          </button>
        </div>
      </div>

      {/* Main Interactive Topology Container */}
      <div className="relative rounded-3xl bg-slate-900/90 border border-indigo-500/30 p-6 sm:p-8 lg:p-10 shadow-2xl backdrop-blur-2xl overflow-hidden">
        <BorderBeam color="from-cyan-400 via-indigo-500 to-amber-400" duration={10} />

        {/* Telemetry Dashboard Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-8 border-b border-white/10 font-mono text-xs">
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1.5 text-emerald-400">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
              Mesh Status: 100% Sovereign
            </span>
            <span className="text-slate-700">|</span>
            <span className="text-slate-400">Subnet: <strong className="text-slate-200">100.64.0.0/10 (WireGuard)</strong></span>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1.5 text-indigo-300">
              <Activity className="w-3.5 h-3.5 text-indigo-400" />
              <span>Live Latency:</span>
              <strong className="text-amber-300 font-bold">{latency}ms</strong>
            </div>
            <div className="hidden sm:flex items-center gap-1.5 text-slate-400">
              <span>Telemetry Packets:</span>
              <strong className="text-white font-mono">{packetCount.toLocaleString()}</strong>
            </div>
          </div>
        </div>

        {/* 2-Column Layout: Visual Map (Left) & Node Inspector (Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left Column: Window 1 (Mesh Topology Window) */}
          <div className="lg:col-span-8 relative min-h-[260px] sm:min-h-[380px] md:min-h-[460px] rounded-2xl bg-[#060913] border border-white/10 overflow-hidden flex flex-col justify-between shadow-2xl group">
            {viewMode === 'infographic' ? (
              <div className="relative w-full h-full flex flex-col justify-between">
                {/* Status Badge */}
                <div className="absolute top-3 left-3 z-20 flex items-center gap-2 px-3 py-1 rounded-full bg-slate-950/85 border border-indigo-500/40 text-[11px] font-mono text-indigo-300 backdrop-blur-md shadow-lg">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  <span>TOPOLOGY INFOGRAPHIC MP4 • 100% AIR-GAPPED</span>
                </div>

                {/* Infographic MP4 Loop */}
                <video
                  src={mediaUrl('/assets/videos/mesh-topology-interactive.mp4')}
                  autoPlay
                  loop
                  muted
                  playsInline
                  preload="metadata"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.01]"
                />

                {/* Bottom KMS Status Bar */}
                <div className="relative z-10 p-3 bg-gradient-to-t from-[#060913] to-transparent border-t border-white/10 flex items-center justify-between text-[11px] font-mono text-slate-400">
                  <span className="flex items-center gap-1.5 text-indigo-300">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                    Air-Gapped KMS Enclave Active
                  </span>
                  <span className="text-slate-400 hidden sm:inline">FastAPI Gateway • Hermes Router • Ollama 32B • Odoo 18</span>
                </div>
              </div>
            ) : (
              <div className="relative w-full h-full p-6 flex flex-col justify-between">
                {/* Background Grid Lines */}
                <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b15_1px,transparent_1px),linear-gradient(to_bottom,#1e293b15_1px,transparent_1px)] bg-[size:24px_24px]" />

                {/* SVG Pulsing Connection Paths */}
                <svg className="absolute inset-0 w-full h-full pointer-events-none" xmlns="http://www.w3.org/2000/svg">
                  <defs>
                    <linearGradient id="cyanIndigo" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#06b6d4" stopOpacity="0.8" />
                      <stop offset="100%" stopColor="#6366f1" stopOpacity="0.8" />
                    </linearGradient>
                    <linearGradient id="indigoAmber" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#6366f1" stopOpacity="0.8" />
                      <stop offset="100%" stopColor="#f59e0b" stopOpacity="0.8" />
                    </linearGradient>
                    <linearGradient id="amberEmerald" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.8" />
                      <stop offset="100%" stopColor="#10b981" stopOpacity="0.8" />
                    </linearGradient>
                  </defs>

                  {/* Path 1: Ingest -> Hermes */}
                  <line x1="20%" y1="35%" x2="50%" y2="25%" stroke="url(#cyanIndigo)" strokeWidth="2" strokeDasharray="4 4" className="animate-pulse" />
                  {/* Path 2: Hermes -> Ollama */}
                  <line x1="50%" y1="30%" x2="50%" y2="70%" stroke="url(#indigoAmber)" strokeWidth="2" strokeDasharray="6 6" />
                  {/* Path 3: Hermes -> Odoo */}
                  <line x1="50%" y1="25%" x2="80%" y2="35%" stroke="url(#cyanIndigo)" strokeWidth="2" strokeDasharray="4 4" className="animate-pulse" />
                  {/* Path 4: Ollama -> Vector */}
                  <line x1="50%" y1="75%" x2="80%" y2="75%" stroke="url(#amberEmerald)" strokeWidth="2" strokeDasharray="5 5" />
                  {/* Path 5: Odoo -> Vector */}
                  <line x1="85%" y1="45%" x2="85%" y2="65%" stroke="url(#amberEmerald)" strokeWidth="1.5" strokeDasharray="3 3" />
                </svg>

                {/* Nodes Rendered on Grid */}
                <div className="relative z-10 grid grid-cols-1 sm:grid-cols-3 gap-6 my-auto">
                  {/* Ingress Column */}
                  <div className="flex flex-col justify-center space-y-6">
                    <NodeCard node={nodes[0]} activeNode={activeNode} setActiveNode={setActiveNode} />
                  </div>

                  {/* Core AI Mesh Column */}
                  <div className="flex flex-col justify-between space-y-6">
                    <NodeCard node={nodes[1]} activeNode={activeNode} setActiveNode={setActiveNode} />
                    <NodeCard node={nodes[2]} activeNode={activeNode} setActiveNode={setActiveNode} />
                  </div>

                  {/* Enterprise ERP & Memory Column */}
                  <div className="flex flex-col justify-between space-y-6">
                    <NodeCard node={nodes[3]} activeNode={activeNode} setActiveNode={setActiveNode} />
                    <NodeCard node={nodes[4]} activeNode={activeNode} setActiveNode={setActiveNode} />
                  </div>
                </div>

                {/* Bottom Live Trace Bar */}
                <div className="relative z-10 pt-4 border-t border-white/5 flex items-center justify-between text-[11px] font-mono text-slate-400">
                  <span className="flex items-center gap-1.5 text-indigo-300">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                    Air-Gapped KMS Enclave Active
                  </span>
                  <span className="text-slate-500">Click any node to inspect telemetry</span>
                </div>
              </div>
            )}
          </div>

          {/* Right Column: Window 2 & Window 3 */}
          <div className="lg:col-span-4 flex flex-col justify-between gap-6">
            
            {/* Window 2: Node Telemetry Inspector */}
            <div className="rounded-2xl bg-slate-950/80 border border-white/10 overflow-hidden shadow-xl group flex-1">
              {viewMode === 'infographic' ? (
                <div className="relative w-full h-full min-h-[200px]">
                  <div className="absolute top-2.5 left-2.5 z-20 flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-slate-950/85 border border-amber-500/40 text-[10px] font-mono text-amber-300 backdrop-blur-md">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
                    <span>TELEMETRY HUD MP4 • ACTIVE MESH</span>
                  </div>
                  <video
                    src={mediaUrl('/assets/videos/mesh-telemetry-inspector.mp4')}
                    autoPlay
                    loop
                    muted
                    playsInline
                    preload="metadata"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.01]"
                  />
                </div>
              ) : (
                <div className="p-6 space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-mono text-indigo-400 uppercase tracking-wider font-semibold">
                      Node Telemetry Inspector
                    </span>
                    <span className="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 text-[10px] font-mono border border-emerald-500/20">
                      {activeNode.status}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-xl font-bold font-space text-white flex items-center gap-2">
                      {activeNode.label}
                    </h3>
                    <p className="text-xs text-slate-400 font-mono mt-0.5">
                      {activeNode.sublabel}
                    </p>
                  </div>

                  <div className="space-y-2.5 pt-2 font-mono text-xs">
                    <div className="flex justify-between p-2 rounded-lg bg-slate-900 border border-white/5">
                      <span className="text-slate-400">Node Role:</span>
                      <span className="text-slate-200 font-bold">{activeNode.type}</span>
                    </div>
                    <div className="flex justify-between p-2 rounded-lg bg-slate-900 border border-white/5">
                      <span className="text-slate-400">Throughput:</span>
                      <span className="text-amber-300 font-bold">{activeNode.throughput}</span>
                    </div>
                    <div className="flex justify-between p-2 rounded-lg bg-slate-900 border border-white/5">
                      <span className="text-slate-400">Egress Boundary:</span>
                      <span className="text-emerald-400 font-bold">0.00 Bytes Cloud</span>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Window 3: Real-Time Mesh Events Stream */}
            <div className="rounded-2xl bg-slate-950/80 border border-white/10 overflow-hidden shadow-xl group flex-1">
              {viewMode === 'infographic' ? (
                <div className="relative w-full h-full min-h-[200px]">
                  <div className="absolute top-2.5 left-2.5 z-20 flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-slate-950/85 border border-emerald-500/40 text-[10px] font-mono text-emerald-300 backdrop-blur-md">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    <span>REAL-TIME EVENTS MP4 • NOC BEACON</span>
                  </div>
                  <video
                    src={mediaUrl('/assets/videos/mesh-realtime-events.mp4')}
                    autoPlay
                    loop
                    muted
                    playsInline
                    preload="metadata"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.01]"
                  />
                </div>
              ) : (
                <div className="p-4 space-y-2 font-mono text-[11px]">
                  <div className="text-slate-400 font-semibold uppercase text-[10px] flex items-center justify-between">
                    <span>Real-Time Mesh Events</span>
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  </div>
                  <div className="space-y-2 text-slate-300">
                    {liveEvents.map(evt => (
                      <div key={evt.id} className="p-2 rounded bg-slate-900/60 border border-white/5 text-[10px] leading-relaxed">
                        <span className="text-indigo-400 font-bold">&gt;</span> {evt.text}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};

const NodeCard = ({ node, activeNode, setActiveNode }) => {
  const isSelected = activeNode.id === node.id;
  const IconComponent = node.icon;

  return (
    <button
      onClick={() => setActiveNode(node)}
      className={`text-left p-3.5 rounded-xl border transition-all duration-200 cursor-pointer w-full backdrop-blur-md ${
        isSelected
          ? `${node.color} shadow-lg scale-102 border-2`
          : 'bg-slate-900/70 border-white/10 hover:border-white/20 text-slate-300'
      }`}
    >
      <div className="flex items-center gap-2.5 mb-1.5">
        <div className={`p-1.5 rounded-lg ${isSelected ? 'bg-white/10' : 'bg-slate-800'}`}>
          <IconComponent className="w-4 h-4" />
        </div>
        <span className="text-xs font-bold font-space text-white truncate">{node.label}</span>
      </div>
      <div className="text-[10px] font-mono text-slate-400 truncate">{node.sublabel}</div>
    </button>
  );
};

export default MeshVisualizer;
