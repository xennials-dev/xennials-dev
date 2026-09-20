import React from 'react';
import { motion } from 'framer-motion';
import { 
  Bot, 
  Search, 
  Code2, 
  BarChart3, 
  Cpu, 
  Sparkles, 
  ArrowUpRight, 
  CheckCircle2, 
  Globe 
} from 'lucide-react';
import BorderBeam from './BorderBeam';

export const AgentFleet = () => {
  const agents = [
    {
      title: 'Web & Data Research Agent',
      badge: 'DeepTutor Platform',
      icon: Search,
      color: 'from-pink-500/20 to-rose-500/10',
      borderColor: 'border-pink-500/30',
      iconColor: 'text-pink-400',
      description: 'Autonomously browses the web, extracts structured tables with AgentQL, and synthesizes multi-source reports with full citations.',
      features: ['DOM semantic extraction', 'Automated citation indexing', 'Multi-source synthesis'],
      hasVideo: true,
    },
    {
      title: 'Code Generation & Review Agent',
      badge: 'Hermes Engine',
      icon: Code2,
      color: 'from-indigo-500/20 to-blue-500/10',
      borderColor: 'border-indigo-500/30',
      iconColor: 'text-indigo-400',
      description: 'Writes, refactors, and reviews code across 40+ languages. Runs tests, fixes bugs, and opens pull requests automatically.',
      features: ['Full AST CodeGraph indexing', 'Automated test generation', 'Semgrep SAST security scans'],
    },
    {
      title: 'Data Analysis & Insights Agent',
      badge: 'Telemetry Core',
      icon: BarChart3,
      color: 'from-amber-500/20 to-yellow-500/10',
      borderColor: 'border-amber-500/30',
      iconColor: 'text-amber-400',
      description: 'Connects to your databases, executes complex SQL queries, models financial forecasts, and flags operational anomalies.',
      features: ['Real-time anomaly detection', 'Predictive ROI modeling', 'Executive report generation'],
    },
    {
      title: 'Workflow Execution & Action Agent',
      badge: 'Enterprise Dispatch',
      icon: Cpu,
      color: 'from-cyan-500/20 to-teal-500/10',
      borderColor: 'border-cyan-500/30',
      iconColor: 'text-cyan-400',
      description: 'Executes actions across 200+ APIs: triggers webhooks, updates Odoo 18 ERP records, dispatches Slack alerts, and reconciles ledgers.',
      features: ['Sub-50ms event ingestion', 'Bi-directional ERP sync', 'Zero human intervention'],
    },
  ];

  return (
    <section id="agents" className="py-24 max-w-7xl mx-auto px-4 sm:px-6 relative">
      
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto mb-16">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-pink-950/60 border border-pink-800/50 text-pink-300 text-xs font-semibold uppercase tracking-wider mb-3">
          <Bot className="w-3.5 h-3.5 text-pink-400" />
          Autonomous Swarm
        </div>
        <h2 className="text-3xl sm:text-5xl font-bold font-space text-white tracking-tight mb-4">
          Plug-and-Play <span className="gradient-text-pink">Agents Ready to Deploy</span>.
        </h2>
        <p className="text-gray-400 text-sm sm:text-base leading-relaxed">
          Start with a pre-built agent or compose your own from primitives. Every agent is versioned, sandboxed, observable, and ready for production.
        </p>
      </div>

      {/* Grid of Agents */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {agents.map((agent, index) => {
          const Icon = agent.icon;
          return (
            <motion.div
              key={agent.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ type: 'spring', stiffness: 90, damping: 15, delay: index * 0.1 }}
              whileHover={{ y: -4 }}
              className={`glass-panel rounded-3xl p-6 sm:p-8 flex flex-col justify-between border ${agent.borderColor} relative overflow-hidden group shadow-xl`}
            >
              {agent.hasVideo && (
                <BorderBeam size={260} duration={8} colorFrom="#ec4899" colorTo="#a855f7" />
              )}

              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className={`w-12 h-12 rounded-2xl bg-slate-900 border ${agent.borderColor} flex items-center justify-center ${agent.iconColor} shadow-lg`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <span className={`text-xs font-mono px-3 py-1 rounded-full bg-slate-900 border ${agent.borderColor} text-gray-300`}>
                    {agent.badge}
                  </span>
                </div>

                <h3 className="text-xl font-bold font-space text-white mb-2 flex items-center justify-between">
                  <span>{agent.title}</span>
                  <ArrowUpRight className="w-4 h-4 text-gray-500 group-hover:text-white transition-colors" />
                </h3>
                
                <p className="text-gray-400 text-xs sm:text-sm leading-relaxed mb-6">
                  {agent.description}
                </p>

                {/* Video 003 integration for DeepTutor Research Agent */}
                {agent.hasVideo && (
                  <div className="relative rounded-2xl overflow-hidden border border-pink-500/30 my-4 shadow-lg bg-slate-950">
                    <video
                      autoPlay
                      loop
                      muted
                      playsInline
                      className="w-full h-44 sm:h-52 object-cover opacity-90 transition-opacity group-hover:opacity-100"
                    >
                      <source src="/videos/003_DeepTutor-Platform-Feature-Graphic_a.mp4" type="video/mp4" />
                    </video>
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent pointer-events-none" />
                    <span className="absolute bottom-2.5 left-3 text-[10px] font-mono text-pink-300 bg-slate-950/80 px-2.5 py-0.5 rounded border border-pink-800/40 flex items-center gap-1.5">
                      <Globe className="w-3 h-3 text-pink-400" />
                      DeepTutor Adaptive Research Telemetry
                    </span>
                  </div>
                )}
              </div>

              {/* Feature Tags */}
              <div className="pt-4 border-t border-slate-800/80 space-y-2">
                {agent.features.map((feat) => (
                  <div key={feat} className="flex items-center gap-2 text-xs text-gray-300 font-mono">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
};

export default AgentFleet;
