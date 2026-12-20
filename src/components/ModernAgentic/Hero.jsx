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
  Terminal,
  Share2,
  TrendingUp,
  Users,
  Palette,
  Briefcase
} from 'lucide-react';
import BorderBeam from './BorderBeam';
import { mediaUrl } from '../../config/media';

export const Hero = ({ onOpenBooking }) => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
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
    <section id="hero" className="relative pt-4 sm:pt-6 pb-8 sm:pb-12 overflow-hidden min-h-screen flex flex-col justify-center items-center">
      
      {/* Ambient Radial Gradient Glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[600px] bg-gradient-to-tr from-indigo-600/25 via-purple-600/15 to-amber-500/15 rounded-full blur-[160px] pointer-events-none -z-10" />
      <div className="absolute top-1/2 right-4 w-[500px] h-[500px] bg-pink-600/10 rounded-full blur-[140px] pointer-events-none -z-10" />

      {/* ── Wide Hero Cockpit Window with Full-Screen Video Background & Overlay Text ── */}
      <div className="w-full px-2 sm:px-4 md:px-6 lg:px-8 max-w-[1780px] mx-auto relative z-10 flex-1 flex flex-col">
        <div className="relative rounded-2xl sm:rounded-3xl border border-slate-800/90 bg-slate-950/80 backdrop-blur-2xl shadow-2xl overflow-hidden group flex-1 flex flex-col justify-between min-h-[560px] sm:min-h-[680px] lg:min-h-[800px]">
          
          {/* BorderBeam Dynamic Glowing Edge */}
          <BorderBeam size={600} duration={9} colorFrom="#6366f1" colorTo="#eab308" />

          {/* Top Window Controls & Live System Banner */}
          <div className="relative z-20 flex items-center justify-between px-3 sm:px-6 py-2.5 sm:py-3.5 bg-slate-950/90 border-b border-slate-800/80 backdrop-blur-md gap-2">
            <div className="flex items-center gap-1.5 sm:gap-2 min-w-0">
              <div className="flex items-center gap-1.5 flex-shrink-0">
                <div className="w-2.5 sm:w-3 h-2.5 sm:h-3 rounded-full bg-red-500/80" />
                <div className="w-2.5 sm:w-3 h-2.5 sm:h-3 rounded-full bg-amber-500/80" />
                <div className="w-2.5 sm:w-3 h-2.5 sm:h-3 rounded-full bg-emerald-500/80" />
              </div>
              <span className="ml-1 sm:ml-3 text-[11px] sm:text-xs font-mono text-gray-400 flex items-center gap-1.5 min-w-0">
                <Terminal className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-indigo-400 flex-shrink-0" />
                <span className="truncate max-w-[130px] sm:max-w-none">xennials-autonomous-fleet.ts</span>
              </span>
            </div>
            <div className="flex items-center gap-2 sm:gap-3 flex-shrink-0">
              <span className="px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-full bg-emerald-950/80 border border-emerald-500/40 text-emerald-400 text-[10px] sm:text-xs font-mono flex items-center gap-1 sm:gap-1.5 shadow-sm whitespace-nowrap">
                <Activity className="w-2.5 sm:w-3 h-2.5 sm:h-3 text-emerald-400 animate-pulse" />
                <span className="hidden sm:inline">99.98% Pipeline Health</span>
                <span className="inline sm:hidden">99.98%</span>
              </span>
              <span className="hidden md:inline text-xs font-mono text-gray-400">Latency: 38ms</span>
            </div>
          </div>

          {/* ── Background Video Layer (The Hero Screen) ── */}
          <div className="absolute inset-0 top-[40px] sm:top-[45px] w-full h-[calc(100%-40px)] sm:h-[calc(100%-45px)] overflow-hidden pointer-events-none z-0">
            <video
              autoPlay
              loop
              muted
              playsInline
              preload="metadata"
              className="w-full h-full object-cover opacity-50 sm:opacity-65 scale-105"
            >
              <source src={mediaUrl('/videos/002_Prompt-Abstract-high-tech-visual-of-an-autonomous-_a.mp4')} type="video/mp4" />
            </video>
            
            {/* Cinematic Gradient Overlays for Crystal-Clear Text Readability */}
            <div className="absolute inset-0 bg-gradient-to-b from-[#070a13]/90 via-[#070a13]/70 to-[#070a13]/95 pointer-events-none" />
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-transparent via-[#070a13]/50 to-[#070a13]/90 pointer-events-none" />
          </div>

          {/* ── Text & Action Content Layer OVER the Hero Screen ── */}
          <div className="relative z-10 flex-1 flex flex-col justify-center items-center text-center px-3 sm:px-8 py-8 sm:py-16 my-auto">
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="max-w-4xl mx-auto flex flex-col items-center"
            >
              {/* Eyebrow Status Badge */}
              <motion.div variants={itemVariants} className="inline-flex items-center justify-center mb-4 sm:mb-5 max-w-full">
                <div className="inline-flex flex-wrap items-center justify-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-1 sm:py-1.5 rounded-full bg-slate-900/90 border border-amber-500/40 text-amber-300 text-[10px] sm:text-xs font-semibold shadow-lg shadow-amber-500/10 backdrop-blur-md text-center">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-500"></span>
                  </span>
                  <span>Autonomous Multi-Agent Fleet v3.0</span>
                  <span className="text-gray-600 hidden sm:inline">&bull;</span>
                  <span className="text-gray-300 font-mono hidden sm:inline">Sub-50ms Neural Core</span>
                </div>
              </motion.div>

              {/* Main Headline */}
              <motion.h1
                variants={itemVariants}
                className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-bold font-space text-white leading-[1.12] sm:leading-[1.08] tracking-tight mb-4 sm:mb-5 drop-shadow-lg"
              >
                Build &amp; Orchestrate <br className="hidden sm:inline" />
                <span className="gradient-text-gold">Autonomous AI Agents</span>{' '}
                <span className="gradient-text">At Scale.</span>
              </motion.h1>

              {/* Subtitle */}
              <motion.p
                variants={itemVariants}
                className="text-xs sm:text-base lg:text-lg text-slate-200 font-normal max-w-3xl mx-auto leading-relaxed mb-5 sm:mb-6 drop-shadow-md px-1"
              >
                Deploy autonomous agents that power your business: <span className="text-white font-semibold">hands-free social media management</span>, <span className="text-white font-semibold">growth marketing campaigns</span>, <span className="text-white font-semibold">hyper-targeted lead generation</span>, <span className="text-white font-semibold">turnkey small business branding</span>, and <span className="text-white font-semibold">executive AI operational audits</span>.
              </motion.p>

              {/* Core Service Tags */}
              <motion.div variants={itemVariants} className="flex flex-wrap items-center justify-center gap-1.5 sm:gap-2 mb-6 sm:mb-8 text-[10px] sm:text-xs font-mono max-w-4xl mx-auto">
                <a href="#agents" className="px-2.5 sm:px-3.5 py-1 sm:py-1.5 rounded-full bg-slate-900/90 hover:bg-slate-800/90 border border-pink-500/40 text-pink-300 backdrop-blur-md transition-all hover:scale-105 flex items-center gap-1 sm:gap-1.5">
                  <Share2 className="w-3 h-3 text-pink-400" />
                  <span>Social Media Automation</span>
                </a>
                <a href="#agents" className="px-2.5 sm:px-3.5 py-1 sm:py-1.5 rounded-full bg-slate-900/90 hover:bg-slate-800/90 border border-amber-500/40 text-amber-300 backdrop-blur-md transition-all hover:scale-105 flex items-center gap-1 sm:gap-1.5">
                  <TrendingUp className="w-3 h-3 text-amber-400" />
                  <span>Marketing Campaigns</span>
                </a>
                <a href="#agents" className="px-2.5 sm:px-3.5 py-1 sm:py-1.5 rounded-full bg-slate-900/90 hover:bg-slate-800/90 border border-indigo-500/40 text-indigo-300 backdrop-blur-md transition-all hover:scale-105 flex items-center gap-1 sm:gap-1.5">
                  <Users className="w-3 h-3 text-indigo-400" />
                  <span>Lead Generator</span>
                </a>
                <a href="#agents" className="px-2.5 sm:px-3.5 py-1 sm:py-1.5 rounded-full bg-slate-900/90 hover:bg-slate-800/90 border border-cyan-500/40 text-cyan-300 backdrop-blur-md transition-all hover:scale-105 flex items-center gap-1 sm:gap-1.5">
                  <Palette className="w-3 h-3 text-cyan-400" />
                  <span>Small Business Branding</span>
                </a>
                <a href="#agents" className="px-2.5 sm:px-3.5 py-1 sm:py-1.5 rounded-full bg-slate-900/90 hover:bg-slate-800/90 border border-emerald-500/40 text-emerald-300 backdrop-blur-md transition-all hover:scale-105 flex items-center gap-1 sm:gap-1.5">
                  <Briefcase className="w-3 h-3 text-emerald-400" />
                  <span>AI Business Audit</span>
                </a>
              </motion.div>

              {/* Action CTAs */}
              <motion.div
                variants={itemVariants}
                className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 w-full sm:w-auto"
              >
                <motion.a
                  href="#sandbox"
                  whileHover={{ scale: 1.03, y: -2 }}
                  whileTap={{ scale: 0.97 }}
                  className="w-full sm:w-auto px-6 sm:px-8 py-3 sm:py-3.5 rounded-xl bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 text-white font-semibold text-xs sm:text-sm shadow-xl shadow-indigo-600/30 flex items-center justify-center gap-2 sm:gap-2.5 transition-all text-center"
                >
                  <Bot className="w-4 h-4 text-white" />
                  <span>Launch AI Sandbox</span>
                </motion.a>

                <motion.a
                  href="#calculator"
                  whileHover={{ scale: 1.03, y: -2 }}
                  whileTap={{ scale: 0.97 }}
                  className="w-full sm:w-auto px-6 sm:px-8 py-3 sm:py-3.5 rounded-xl bg-slate-900/90 border border-slate-700/80 text-gray-200 hover:text-white hover:border-amber-500/50 font-semibold text-xs sm:text-sm flex items-center justify-center gap-2 sm:gap-2.5 transition-all backdrop-blur-md text-center"
                >
                  <Calculator className="w-4 h-4 text-amber-400" />
                  <span>Calculate Team ROI</span>
                </motion.a>

                <motion.button
                  onClick={onOpenBooking}
                  whileHover={{ scale: 1.03, y: -2 }}
                  whileTap={{ scale: 0.97 }}
                  className="w-full sm:w-auto px-6 py-3 sm:py-3.5 rounded-xl bg-slate-900/80 border border-slate-800 text-gray-200 hover:text-white hover:border-indigo-500/50 font-medium text-xs sm:text-sm flex items-center justify-center gap-2 transition-all backdrop-blur-md cursor-pointer text-center"
                >
                  <span>Book Discovery Call</span>
                  <ArrowRight className="w-4 h-4 text-indigo-400" />
                </motion.button>
              </motion.div>
            </motion.div>
          </div>

          {/* ── Bottom Telemetry & Status Bar Inside Hero Screen ── */}
          <div className="relative z-20 px-3 sm:px-6 py-2.5 sm:py-3.5 bg-slate-950/90 border-t border-slate-800/80 backdrop-blur-md flex flex-col md:flex-row items-center justify-between gap-2.5 sm:gap-3 text-[11px] sm:text-xs font-mono text-gray-300 text-center md:text-left">
            <div className="flex items-center gap-2 justify-center md:justify-start">
              <Zap className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-amber-400" />
              <span className="font-semibold text-white">Hermes Neural Engine</span>
              <span className="text-gray-500">&bull;</span>
              <span className="text-emerald-400 font-medium">0 Latency</span>
            </div>

            {/* Quick Micro-Node Pills */}
            <div className="flex flex-wrap items-center justify-center gap-1.5 sm:gap-2">
              <span className="px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-md bg-slate-900/90 border border-pink-500/30 text-pink-300 text-[10px] sm:text-[11px]">
                Social: Active
              </span>
              <span className="px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-md bg-slate-900/90 border border-amber-500/30 text-amber-300 text-[10px] sm:text-[11px]">
                Marketing: 5.2x ROAS
              </span>
              <span className="px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-md bg-slate-900/90 border border-indigo-500/30 text-indigo-300 text-[10px] sm:text-[11px]">
                Leads: Auto-Booked
              </span>
              <span className="px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-md bg-slate-900/90 border border-cyan-500/30 text-cyan-300 text-[10px] sm:text-[11px]">
                Branding: Turnkey Live
              </span>
              <span className="px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-md bg-slate-900/90 border border-emerald-500/30 text-emerald-300 text-[10px] sm:text-[11px]">
                Audit: 360° Roadmap
              </span>
            </div>

            <span className="text-indigo-300 bg-slate-900/80 px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-lg border border-indigo-800/40 text-[10px] sm:text-[11px] whitespace-nowrap hidden lg:inline">
              Continuous Async Event Stream
            </span>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;
