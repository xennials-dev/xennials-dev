import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Server, 
  Cpu, 
  HardDrive, 
  ChevronDown, 
  CheckCircle2, 
  Sparkles, 
  ShieldCheck, 
  Zap, 
  Layers,
  Film
} from 'lucide-react';
import BorderBeam from './BorderBeam';
import { mediaUrl } from '../../config/media';

const tiers = [
  {
    id: 'rebel-tier',
    tierName: 'Open-Source Rebel Tier (8B - 14B Models)',
    tagline: 'Single GPU / Pro Workstation Setup',
    recommendedModels: 'Qwen 2.5 14B (Q4_K_M), Llama 3.3 8B, DeepSeek R1 Distill 8B',
    vram: '16 GB VRAM Minimum (24 GB Recommended)',
    recommendedGpu: 'NVIDIA RTX 4080 / RTX 3090 / Apple Silicon M2/M3 Max (36GB+ Unified)',
    systemRam: '32 GB DDR5 RAM',
    storage: '500 GB NVMe PCIe 4.0 SSD (Read speed > 5,000 MB/s)',
    network: '1 Gbps Local LAN / Zero Public Ingress Required',
    software: 'Docker Desktop, Ollama Daemon, Python 3.11+, PostgreSQL 16 / Odoo 18',
    throughput: '85 - 130 tokens/sec local generation',
    videoSrc: mediaUrl('/videos/xennials-airgapped-cluster.mp4'),
    videoTitle: 'Bare-Metal Pro Workstation Architecture (Ollama + Qwen)',
    color: 'border-amber-500/40 text-amber-400'
  },
  {
    id: 'growth-mesh',
    tierName: 'Growth Mesh Tier (32B Parameter Models)',
    tagline: 'High-Throughput Enterprise Workstation / Dual-GPU Rig',
    recommendedModels: 'Qwen 2.5 32B (Q5_K_M), DeepSeek R1 Distill 32B, Nemotron 30B',
    vram: '24 GB - 48 GB VRAM',
    recommendedGpu: '1x NVIDIA RTX 4090 24GB or Dual RTX 3090 48GB / Mac Studio M2 Ultra (64GB+)',
    systemRam: '64 GB DDR5 ECC RAM',
    storage: '1 TB NVMe PCIe 4.0 SSD (Dedicated ChromaDB Vector Store)',
    network: '2.5 Gbps / 10 Gbps Internal Subnet (WireGuard Encrypted)',
    software: 'Docker Swarm, vLLM / Ollama Backend, Activepieces, Odoo 18 ERP',
    throughput: '65 - 95 tokens/sec across multi-agent streams',
    videoSrc: mediaUrl('/videos/008_Prompt-Isometric-3D-dark-mode-network-diagram-inte_a.mp4'),
    videoTitle: 'Dual-GPU High-Throughput Cluster Mesh (vLLM Engine)',
    color: 'border-indigo-500/40 text-indigo-400'
  },
  {
    id: 'sovereign-enterprise',
    tierName: 'Enterprise Sovereign Tier (70B+ Parameter Air-Gapped Cluster)',
    tagline: 'Dedicated On-Premise GPU Server / Sovereign Private Cloud',
    recommendedModels: 'Llama 3.3 70B Instruct, Qwen 2.5 72B, DeepSeek 67B, Custom LoRA Ensembles',
    vram: '80 GB - 160 GB VRAM',
    recommendedGpu: '2x - 4x NVIDIA RTX 4090 (96GB VRAM) or Dual NVIDIA A100 / H100 80GB SXM',
    systemRam: '128 GB - 256 GB ECC Registered RAM',
    storage: '2 TB - 4 TB NVMe Gen5 Enterprise RAID-10 SSD (> 12,000 MB/s)',
    network: '10 Gbps / 40 Gbps Isolated Air-Gapped Datacenter VPC',
    software: 'Kubernetes (k3s), vLLM Distributed Engine, Hardware KMS HSM Vault, Odoo 18 Multi-Instance',
    throughput: 'Sub-40ms end-to-end response latency on high-concurrency swarms',
    videoSrc: mediaUrl('/videos/enterprise-vpc-airgapped.mp4'),
    videoTitle: 'Sovereign Air-Gapped Datacenter VPC & HSM Enclave',
    color: 'border-emerald-500/40 text-emerald-400'
  }
];

const InfraAccordion = () => {
  const [openTier, setOpenTier] = useState('rebel-tier');

  const toggle = (id) => {
    setOpenTier(prev => prev === id ? '' : id);
  };

  return (
    <section id="infrastructure" className="relative py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 right-1/4 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />

      {/* Header */}
      <div className="text-center max-w-3xl mx-auto mb-16">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-mono uppercase tracking-wider mb-4">
          <Server className="w-3.5 h-3.5" />
          Hardware & Infrastructure Architecture
        </div>
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-space text-white tracking-tight mb-4">
          Hardware Requirements for <br className="hidden sm:inline" />
          <span className="gradient-text-gold">Zero-Latency Local Execution</span>
        </h2>
        <p className="text-slate-400 text-base sm:text-lg">
          Transparent technical specifications for technical buyers, CTOs, and CISOs. Know exactly what hardware is needed to operate an uncompromised sovereign AI fleet.
        </p>
      </div>

      {/* Accordion List */}
      <div className="space-y-4 max-w-5xl mx-auto">
        {tiers.map((tier) => {
          const isOpen = openTier === tier.id;

          return (
            <div
              key={tier.id}
              className={`rounded-3xl bg-slate-900/90 border transition-all duration-300 backdrop-blur-2xl overflow-hidden ${
                isOpen ? `${tier.color} shadow-2xl` : 'border-white/10 hover:border-white/20'
              }`}
            >
              {/* Accordion Header */}
              <button
                onClick={() => toggle(tier.id)}
                className="w-full px-6 sm:px-8 py-6 flex items-center justify-between text-left cursor-pointer transition-colors"
                aria-expanded={isOpen}
              >
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl bg-slate-800 border border-white/10 flex items-center justify-center text-indigo-400 flex-shrink-0">
                    <Cpu className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-lg sm:text-xl font-bold font-space text-white">
                      {tier.tierName}
                    </h3>
                    <p className="text-xs sm:text-sm font-mono text-slate-400 mt-0.5">
                      {tier.tagline}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <span className="hidden sm:inline-block px-3 py-1 rounded-full text-xs font-mono bg-white/5 border border-white/10 text-slate-300">
                    {tier.vram.split('(')[0]}
                  </span>
                  <div className={`w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center transition-transform duration-300 ${isOpen ? 'rotate-180 text-amber-300' : 'text-slate-400'}`}>
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </div>
              </button>

              {/* Accordion Expanded Content */}
              <AnimatePresence>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="px-6 sm:px-8 pb-8 pt-2 border-t border-white/10 space-y-6">
                      
                      {/* Spec Grid */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 font-mono text-xs">
                        <div className="p-4 rounded-xl bg-slate-950/80 border border-white/5 space-y-1">
                          <span className="text-slate-500 uppercase text-[10px]">Recommended Models</span>
                          <div className="text-slate-200 font-bold">{tier.recommendedModels}</div>
                        </div>

                        <div className="p-4 rounded-xl bg-slate-950/80 border border-white/5 space-y-1">
                          <span className="text-slate-500 uppercase text-[10px]">GPU / Hardware Acceleration</span>
                          <div className="text-amber-300 font-bold">{tier.recommendedGpu}</div>
                        </div>

                        <div className="p-4 rounded-xl bg-slate-950/80 border border-white/5 space-y-1">
                          <span className="text-slate-500 uppercase text-[10px]">VRAM Capacity</span>
                          <div className="text-indigo-300 font-bold">{tier.vram}</div>
                        </div>

                        <div className="p-4 rounded-xl bg-slate-950/80 border border-white/5 space-y-1">
                          <span className="text-slate-500 uppercase text-[10px]">Host System RAM</span>
                          <div className="text-slate-200 font-bold">{tier.systemRam}</div>
                        </div>

                        <div className="p-4 rounded-xl bg-slate-950/80 border border-white/5 space-y-1">
                          <span className="text-slate-500 uppercase text-[10px]">NVMe Storage I/O</span>
                          <div className="text-slate-200 font-bold">{tier.storage}</div>
                        </div>

                        <div className="p-4 rounded-xl bg-slate-950/80 border border-white/5 space-y-1">
                          <span className="text-slate-500 uppercase text-[10px]">Generation Throughput</span>
                          <div className="text-emerald-400 font-bold">{tier.throughput}</div>
                        </div>
                      </div>

                      {/* Software & Deployment Stack */}
                      <div className="p-4 rounded-xl bg-slate-950/50 border border-white/5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs font-mono">
                        <div>
                          <span className="text-slate-500 uppercase text-[10px] block">Software & Integration Pre-Requisites</span>
                          <span className="text-slate-300">{tier.software}</span>
                        </div>
                        <div className="flex items-center gap-2 text-emerald-400 flex-shrink-0">
                          <ShieldCheck className="w-4 h-4" />
                          <span>Air-Gapped Validated</span>
                        </div>
                      </div>

                      {/* Hardware Architecture Live MP4 Video Window */}
                      <div className="relative rounded-2xl overflow-hidden bg-slate-950 border border-white/10 shadow-xl group">
                        <div className="flex items-center justify-between px-4 py-2.5 bg-slate-950/90 border-b border-white/10 text-xs font-mono">
                          <div className="flex items-center gap-2">
                            <span className="w-2 h-2 rounded-full bg-rose-500" />
                            <span className="w-2 h-2 rounded-full bg-amber-500" />
                            <span className="w-2 h-2 rounded-full bg-emerald-500" />
                            <span className="text-slate-300 ml-2 font-semibold flex items-center gap-1.5">
                              <Film className="w-3.5 h-3.5 text-amber-400" />
                              {tier.videoTitle}
                            </span>
                          </div>
                          <span className="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-300 border border-emerald-500/30 text-[10px] flex items-center gap-1">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" /> LIVE CLUSTER MP4
                          </span>
                        </div>
                        <div className="relative aspect-video max-h-[250px] w-full overflow-hidden bg-black flex items-center justify-center">
                          <video
                            src={tier.videoSrc}
                            autoPlay
                            loop
                            muted
                            playsInline
                            preload="metadata"
                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-102 opacity-90 group-hover:opacity-100"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-transparent to-transparent pointer-events-none" />
                          <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between text-[11px] font-mono text-slate-300 pointer-events-none">
                            <span className="text-amber-300 font-bold">{tier.throughput}</span>
                            <span className="text-cyan-300 font-bold">{tier.vram}</span>
                          </div>
                        </div>
                      </div>

                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default InfraAccordion;
