import React from 'react';
import { motion } from 'framer-motion';
import { 
  Bot, 
  Sparkles, 
  Calculator, 
  ArrowRight, 
  Zap, 
  Activity, 
  CheckCircle2, 
  Terminal 
} from 'lucide-react';
import BorderBeam from './BorderBeam';

export const Hero = ({ onOpenBooking }) => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 24 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: 'spring',
        stiffness: 100,
        damping: 15,
      },
    },
  };

  return (
    <section id="hero" className="relative pt-36 pb-24 overflow-hidden min-h-[92vh] flex flex-col justify-center">
      
      {/* Ambient Radial Gradient Glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-gradient-to-tr from-indigo-600/20 via-purple-600/15 to-amber-500/10 rounded-full blur-[140px] pointer-events-none -z-10" />
      <div className="absolute top-1/2 right-10 w-[450px] h-[450px] bg-pink-600/10 rounded-full blur-[120px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 w-full relative z-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="text-center max-w-4xl mx-auto mb-14"
        >
          
          {/* Eyebrow Status Badge */}
          <motion.div variants={itemVariants} className="inline-flex items-center justify-center mb-6">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-900/90 border border-amber-500/40 text-amber-300 text-xs font-semibold shadow-lg shadow-amber-500/10 backdrop-blur-md">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-500"></span>
              </span>
              <span>Autonomous Multi-Agent Fleet v3.0</span>
              <span className="text-gray-600">&bull;</span>
              <span className="text-gray-300 font-mono">Sub-50ms Neural Core</span>
            </div>
          </motion.div>

          {/* Main Title with Staggered Spring Motion */}
          <motion.h1
            variants={itemVariants}
            className="text-4xl sm:text-6xl lg:text-7xl font-bold font-space text-white leading-[1.08] tracking-tight mb-6"
          >
            Build &amp; Orchestrate <br className="hidden sm:inline" />
            <span className="gradient-text-gold">Autonomous AI Agents</span>{' '}
            <span className="gradient-text">At Scale.</span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            variants={itemVariants}
            className="text-base sm:text-xl text-gray-400 font-light max-w-2xl mx-auto leading-relaxed mb-10"
          >
            Deploy coordinated agent fleets that think, act, and execute across your enterprise stack. Real-time bi-directional Odoo ERP sync, zero-human latency, and bulletproof container isolation.
          </motion.p>

          {/* Action CTAs */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <motion.a
              href="#sandbox"
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.97 }}
              className="w-full sm:w-auto px-8 py-4 rounded-xl bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 text-white font-semibold text-sm shadow-xl shadow-indigo-600/30 flex items-center justify-center gap-2.5 transition-all"
            >
              <Bot className="w-4 h-4 text-white" />
              <span>Launch AI Sandbox</span>
            </motion.a>

            <motion.a
              href="#calculator"
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.97 }}
              className="w-full sm:w-auto px-8 py-4 rounded-xl bg-slate-900/90 border border-slate-700/80 text-gray-200 hover:text-white hover:border-amber-500/50 font-semibold text-sm flex items-center justify-center gap-2.5 transition-all"
            >
              <Calculator className="w-4 h-4 text-amber-400" />
              <span>Calculate Team ROI</span>
            </motion.a>

            <motion.button
              onClick={onOpenBooking}
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.97 }}
              className="w-full sm:w-auto px-6 py-4 rounded-xl bg-slate-900/60 border border-slate-800 text-gray-300 hover:text-white font-medium text-sm flex items-center justify-center gap-2 transition-all"
            >
              <span>Book Discovery Call</span>
              <ArrowRight className="w-4 h-4 text-indigo-400" />
            </motion.button>
          </motion.div>
        </motion.div>

        {/* ── Featured Visual Showcase: Embedded 002 MP4 with BorderBeam ── */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: 'spring', stiffness: 80, damping: 20, delay: 0.4 }}
          className="max-w-5xl mx-auto relative"
        >
          <div className="relative rounded-3xl p-4 sm:p-6 bg-slate-950/80 border border-slate-800/90 backdrop-blur-2xl shadow-2xl overflow-hidden group">
            
            {/* BorderBeam Dynamic Glowing Edge */}
            <BorderBeam size={300} duration={9} colorFrom="#6366f1" colorTo="#eab308" />

            {/* Window Controls & Live System Banner */}
            <div className="flex items-center justify-between pb-4 border-b border-slate-800/80 mb-4 px-2">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-red-500/80" />
                <div className="w-3 h-3 rounded-full bg-amber-500/80" />
                <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
                <span className="ml-3 text-xs font-mono text-gray-400 flex items-center gap-2">
                  <Terminal className="w-3.5 h-3.5 text-indigo-400" />
                  xennials-autonomous-fleet-orchestrator.ts
                </span>
              </div>
              <div className="flex items-center gap-3">
                <span className="px-2.5 py-1 rounded-full bg-emerald-950/80 border border-emerald-500/40 text-emerald-400 text-xs font-mono flex items-center gap-1.5">
                  <Activity className="w-3 h-3 text-emerald-400 animate-pulse" />
                  99.98% Pipeline Health
                </span>
                <span className="hidden sm:inline text-xs font-mono text-gray-500">Latency: 38ms</span>
              </div>
            </div>

            {/* Main Embedded 002 MP4 Video Asset */}
            <div className="relative rounded-2xl overflow-hidden bg-slate-950 border border-indigo-500/20 mb-6">
              <video
                autoPlay
                loop
                muted
                playsInline
                className="w-full h-auto max-h-[420px] object-cover rounded-2xl opacity-90 group-hover:opacity-100 transition-opacity"
              >
                <source src="/videos/002_Prompt-Abstract-high-tech-visual-of-an-autonomous-_a.mp4" type="video/mp4" />
              </video>
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-transparent to-transparent pointer-events-none" />
              
              <div className="absolute bottom-4 left-5 right-5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs font-mono text-gray-300 pointer-events-none">
                <div className="flex items-center gap-2">
                  <Zap className="w-4 h-4 text-amber-400" />
                  <span className="font-semibold text-white">Hermes Neural Agent Engine</span>
                  <span className="text-gray-500">&bull;</span>
                  <span className="text-emerald-400">0 Human Latency</span>
                </div>
                <span className="text-indigo-300 bg-slate-950/80 px-2.5 py-1 rounded-lg border border-indigo-800/40">
                  Continuous Async Event Stream
                </span>
              </div>
            </div>

            {/* Quick Architecture Micro-Nodes */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-left font-mono">
              <div className="p-3.5 rounded-xl bg-slate-900/80 border border-slate-800 flex flex-col gap-1">
                <span className="text-[10px] text-indigo-400 uppercase">Inbound Hook</span>
                <span className="text-xs font-bold text-white font-space">Omnichannel Ingest</span>
                <span className="text-[11px] text-emerald-400">200 OK &bull; 1.2ms</span>
              </div>
              <div className="p-3.5 rounded-xl bg-slate-900/80 border border-amber-500/30 flex flex-col gap-1">
                <span className="text-[10px] text-amber-400 uppercase">Multi-Agent</span>
                <span className="text-xs font-bold text-white font-space">Hermes Reasoning</span>
                <span className="text-[11px] text-amber-300">99.8% Accuracy</span>
              </div>
              <div className="p-3.5 rounded-xl bg-slate-900/80 border border-slate-800 flex flex-col gap-1">
                <span className="text-[10px] text-pink-400 uppercase">Enterprise ERP</span>
                <span className="text-xs font-bold text-white font-space">Odoo 18 Sync</span>
                <span className="text-[11px] text-pink-300">Auto-Reconciled</span>
              </div>
              <div className="p-3.5 rounded-xl bg-slate-900/80 border border-slate-800 flex flex-col gap-1">
                <span className="text-[10px] text-cyan-400 uppercase">Auto-Dispatch</span>
                <span className="text-xs font-bold text-white font-space">SLA Execution</span>
                <span className="text-[11px] text-cyan-300">0 Delay</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
