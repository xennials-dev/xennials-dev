import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import ROICalculator from '../../components/ModernAgentic/ROICalculator';
import { Sparkles, ArrowRight, ShieldCheck, CheckCircle2, PhoneCall, FileText } from 'lucide-react';

const ROIPage = () => {
  return (
    <div className="min-h-screen bg-[#070a13] text-slate-100 font-sans selection:bg-indigo-500 selection:text-white pt-24 pb-20">
      {/* Top Ambient Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-96 bg-gradient-to-b from-amber-500/10 via-indigo-500/5 to-transparent blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Money Page Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs font-mono uppercase tracking-wider mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Interactive Financial Model</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-bold font-space text-white tracking-tight mb-6">
            Quantify Your Enterprise <br className="hidden sm:inline" />
            <span className="gradient-text-gold">Autonomous AI ROI</span>
          </h1>

          <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
            See exactly how many thousands of dollars and hundreds of hours your team will reclaim by replacing repetitive manual tasks with self-healing AI agent fleets.
          </p>
        </div>

        {/* Embedded Full Interactive ROI Calculator */}
        <div className="mb-16">
          <ROICalculator />
        </div>

        {/* Direct Next Step Action Banner */}
        <div className="rounded-3xl bg-slate-950 border border-slate-800 p-8 sm:p-12 flex flex-col md:flex-row items-center justify-between gap-6 shadow-2xl">
          <div>
            <span className="text-xs font-mono text-emerald-400 uppercase tracking-widest block mb-2">
              ● Ready to Execute Your Blueprint?
            </span>
            <h3 className="text-2xl sm:text-3xl font-bold text-white font-space mb-2">
              Lock In Your Architecture Discovery Session
            </h3>
            <p className="text-sm text-slate-400 max-w-xl">
              Bring your numbers to a 30-minute private consultation with Terrance Fisher. We’ll review your workflows, validate your assumptions, and outline your 30-day implementation plan.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 flex-shrink-0 w-full md:w-auto">
            <Link
              to="/book"
              className="px-6 py-4 rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-500 hover:to-amber-600 text-slate-950 font-bold text-sm transition-all text-center shadow-lg shadow-amber-400/20 flex items-center justify-center gap-2"
            >
              <PhoneCall className="w-4 h-4" />
              <span>Book Discovery Call</span>
            </Link>

            <Link
              to="/audit"
              className="px-6 py-4 rounded-xl bg-slate-900 hover:bg-slate-800 border border-white/10 hover:border-emerald-500/40 text-emerald-300 font-medium text-sm transition-all text-center flex items-center justify-center gap-2"
            >
              <FileText className="w-4 h-4" />
              <span>Get $750 Audit (Credited 100%)</span>
            </Link>
          </div>
        </div>

      </div>
    </div>
  );
};

export default ROIPage;
