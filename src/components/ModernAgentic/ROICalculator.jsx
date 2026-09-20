import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Calculator, TrendingUp, Clock, DollarSign, Zap, ArrowRight, CheckCircle2 } from 'lucide-react';
import BorderBeam from './BorderBeam';

const ROICalculator = () => {
  const [teamSize, setTeamSize] = useState(25);
  const [hoursPerWeek, setHoursPerWeek] = useState(14);
  const [hourlyRate, setHourlyRate] = useState(65);
  const [automationRate, setAutomationRate] = useState(75);

  // Calculations
  const weeklyHoursPerPerson = hoursPerWeek * (automationRate / 100);
  const totalAnnualHoursSaved = Math.round(weeklyHoursPerPerson * teamSize * 50);
  const totalAnnualCostSavings = Math.round(totalAnnualHoursSaved * hourlyRate);
  const estimatedPlatformCost = Math.round(teamSize * 180 * 12);
  const netAnnualROI = Math.max(0, totalAnnualCostSavings - estimatedPlatformCost);
  const roiMultiplier = ((totalAnnualCostSavings / (estimatedPlatformCost || 1))).toFixed(1);

  return (
    <section id="roi-calculator" className="relative py-28 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Glow ambient */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />

      {/* Section Header */}
      <div className="text-center max-w-3xl mx-auto mb-16">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-300 text-xs font-mono uppercase tracking-wider mb-4"
        >
          <TrendingUp className="w-3.5 h-3.5" />
          Quantifiable Business Impact
        </motion.div>
        
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-3xl sm:text-4xl lg:text-5xl font-bold font-space tracking-tight text-white mb-6"
        >
          Calculate Your Autonomous <br className="hidden sm:inline" />
          <span className="gradient-text-gold">Operational ROI</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-slate-400 text-base sm:text-lg leading-relaxed"
        >
          Discover the compounding hours reclaimed and capital saved when transitioning manual workflows to self-orchestrating agent mesh pipelines.
        </motion.p>
      </div>

      {/* Main Interactive Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        
        {/* Sliders Input Panel */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="lg:col-span-6 relative p-6 sm:p-8 rounded-2xl bg-slate-900/60 backdrop-blur-xl border border-white/10 flex flex-col justify-between shadow-2xl"
        >
          <div className="flex items-center justify-between pb-6 border-b border-white/10 mb-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400">
                <Calculator className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-white font-semibold text-lg">Input Parameters</h3>
                <p className="text-xs text-slate-400 font-mono">Fine-tune your organizational metrics</p>
              </div>
            </div>
            <span className="px-2.5 py-1 rounded bg-slate-800 text-xs font-mono text-slate-300 border border-slate-700">
              Realtime Dynamic
            </span>
          </div>

          <div className="space-y-6">
            {/* Team Size Slider */}
            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="text-sm font-medium text-slate-300 flex items-center gap-2">
                  Knowledge Workers / Team Size
                </label>
                <span className="text-base font-bold font-mono text-amber-400 bg-amber-500/10 px-2.5 py-0.5 rounded border border-amber-500/20">
                  {teamSize} people
                </span>
              </div>
              <input
                type="range"
                min="3"
                max="200"
                value={teamSize}
                onChange={(e) => setTeamSize(Number(e.target.value))}
                className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-amber-400"
              />
              <div className="flex justify-between text-[11px] text-slate-500 font-mono mt-1">
                <span>3 small team</span>
                <span>50 mid-market</span>
                <span>200 enterprise</span>
              </div>
            </div>

            {/* Repetitive Hours Slider */}
            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="text-sm font-medium text-slate-300 flex items-center gap-2">
                  Repetitive Hours / Person / Week
                </label>
                <span className="text-base font-bold font-mono text-indigo-400 bg-indigo-500/10 px-2.5 py-0.5 rounded border border-indigo-500/20">
                  {hoursPerWeek} hrs/wk
                </span>
              </div>
              <input
                type="range"
                min="4"
                max="30"
                value={hoursPerWeek}
                onChange={(e) => setHoursPerWeek(Number(e.target.value))}
                className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-indigo-400"
              />
              <div className="flex justify-between text-[11px] text-slate-500 font-mono mt-1">
                <span>4 hrs (minimal)</span>
                <span>15 hrs (typical data/ops)</span>
                <span>30 hrs (high manual)</span>
              </div>
            </div>

            {/* Average Blended Hourly Rate */}
            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="text-sm font-medium text-slate-300 flex items-center gap-2">
                  Blended Fully Burdened Rate
                </label>
                <span className="text-base font-bold font-mono text-emerald-400 bg-emerald-500/10 px-2.5 py-0.5 rounded border border-emerald-500/20">
                  ${hourlyRate}/hr
                </span>
              </div>
              <input
                type="range"
                min="25"
                max="180"
                step="5"
                value={hourlyRate}
                onChange={(e) => setHourlyRate(Number(e.target.value))}
                className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-emerald-400"
              />
              <div className="flex justify-between text-[11px] text-slate-500 font-mono mt-1">
                <span>$25/hr (Junior)</span>
                <span>$65/hr (Ops Lead)</span>
                <span>$180/hr (Specialist)</span>
              </div>
            </div>

            {/* Target Autonomous Execution Rate */}
            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="text-sm font-medium text-slate-300 flex items-center gap-2">
                  Target Automation Coverage
                </label>
                <span className="text-base font-bold font-mono text-cyan-400 bg-cyan-500/10 px-2.5 py-0.5 rounded border border-cyan-500/20">
                  {automationRate}%
                </span>
              </div>
              <input
                type="range"
                min="40"
                max="95"
                step="5"
                value={automationRate}
                onChange={(e) => setAutomationRate(Number(e.target.value))}
                className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-cyan-400"
              />
              <div className="flex justify-between text-[11px] text-slate-500 font-mono mt-1">
                <span>40% (hybrid)</span>
                <span>75% (recommended)</span>
                <span>95% (full sovereign)</span>
              </div>
            </div>
          </div>

          <div className="mt-8 pt-4 border-t border-white/5 flex items-center justify-between text-xs text-slate-400">
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
              Includes 99.9% uptime SLA
            </span>
            <span className="font-mono text-slate-500">Model: Bayesian ROI Engine</span>
          </div>
        </motion.div>

        {/* Results & Video Showcase Panel */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="lg:col-span-6 flex flex-col gap-6"
        >
          {/* Main Stat Output Card with Border Beam */}
          <div className="relative p-6 sm:p-8 rounded-2xl bg-gradient-to-br from-slate-900/90 via-slate-900/60 to-slate-950/90 backdrop-blur-xl border border-amber-500/30 shadow-2xl overflow-hidden">
            <BorderBeam color="from-amber-400 via-indigo-500 to-amber-300" duration={7} />
            
            <div className="flex items-center justify-between mb-6">
              <span className="text-xs font-mono uppercase tracking-widest text-amber-400 bg-amber-400/10 px-3 py-1 rounded-full border border-amber-400/20">
                Annual Reclaimed Capital
              </span>
              <div className="flex items-center gap-1.5 text-xs text-emerald-400 font-mono bg-emerald-500/10 px-2.5 py-1 rounded border border-emerald-500/20">
                <Zap className="w-3 h-3" />
                <span>{roiMultiplier}x Capital Multiplier</span>
              </div>
            </div>

            <div className="mb-6">
              <div className="text-4xl sm:text-6xl font-black font-space tracking-tight text-white">
                ${totalAnnualCostSavings.toLocaleString()}
              </div>
              <p className="text-sm text-slate-400 mt-1">
                Net annual productivity yield after platform automation costs
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-6 border-t border-white/10">
              <div className="p-3.5 rounded-xl bg-white/5 border border-white/5">
                <div className="text-xs text-slate-400 font-mono flex items-center gap-1.5 mb-1">
                  <Clock className="w-3.5 h-3.5 text-indigo-400" />
                  Hours / Year
                </div>
                <div className="text-lg sm:text-xl font-bold font-mono text-white">
                  {totalAnnualHoursSaved.toLocaleString()}h
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-white/5 border border-white/5">
                <div className="text-xs text-slate-400 font-mono flex items-center gap-1.5 mb-1">
                  <DollarSign className="w-3.5 h-3.5 text-emerald-400" />
                  Monthly Yield
                </div>
                <div className="text-lg sm:text-xl font-bold font-mono text-white">
                  ${Math.round(totalAnnualCostSavings / 12).toLocaleString()}
                </div>
              </div>

              <div className="col-span-2 sm:col-span-1 p-3.5 rounded-xl bg-white/5 border border-white/5">
                <div className="text-xs text-slate-400 font-mono flex items-center gap-1.5 mb-1">
                  <Zap className="w-3.5 h-3.5 text-amber-400" />
                  Eff. Boost
                </div>
                <div className="text-lg sm:text-xl font-bold font-mono text-white">
                  +{automationRate}%
                </div>
              </div>
            </div>
          </div>

          {/* Integrated ROI Video Asset Card */}
          <div className="relative rounded-2xl bg-slate-900/60 backdrop-blur-xl border border-white/10 p-4 sm:p-5 overflow-hidden flex flex-col sm:flex-row items-center gap-5 shadow-xl">
            <div className="relative w-full sm:w-44 h-32 rounded-xl overflow-hidden flex-shrink-0 bg-slate-950 border border-white/10">
              <video
                src="/videos/005_AI-Automation-ROI-Analytics-Concept_a.mp4"
                autoPlay
                loop
                muted
                playsInline
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 to-transparent pointer-events-none" />
              <div className="absolute bottom-2 left-2 px-1.5 py-0.5 rounded bg-black/60 backdrop-blur-md text-[10px] font-mono text-amber-400 border border-amber-400/30">
                LIVE TELEMETRY
              </div>
            </div>

            <div className="flex-1 text-left">
              <h4 className="text-white font-semibold text-base mb-1">Continuous Real-Time Telemetry</h4>
              <p className="text-xs text-slate-400 leading-relaxed mb-3">
                Our embedded analytics stream measures execution velocity, token overhead, and worker handoff latency with sub-second accuracy.
              </p>
              <a
                href="#booking"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-400 hover:text-amber-300 transition-colors group"
              >
                <span>Request Custom ROI Audit</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
              </a>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default ROICalculator;
