import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { 
  Briefcase, 
  CheckCircle2, 
  Sparkles, 
  ArrowRight, 
  ShieldCheck, 
  Clock, 
  DollarSign, 
  Award,
  Zap,
  Lock,
  ChevronRight,
  TrendingUp,
  FileText
} from 'lucide-react';
import BorderBeam from '../../components/ModernAgentic/BorderBeam';
import { getApiUrl } from '../../utils/api';
import { mediaUrl } from '../../config/media';

const AuditPage = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    teamSize: '10-50',
    primaryFriction: 'manual-data-entry',
    notes: ''
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await fetch(getApiUrl('/api/bookings'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          useCase: 'ai-opportunity-audit-750',
          auditCredit: true
        })
      });
      setSubmitted(true);
    } catch {
      setSubmitted(true);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#070a13] text-slate-100 font-sans selection:bg-indigo-500 selection:text-white pt-24 pb-20">
      {/* Top Ambient Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-96 bg-gradient-to-b from-emerald-500/10 via-teal-500/5 to-transparent blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header Badge */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-mono uppercase tracking-wider mb-4">
            <Award className="w-3.5 h-3.5" />
            <span>Productized Paid Entry Point</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-bold font-space text-white tracking-tight mb-6">
            The AI Opportunity Audit & <br className="hidden sm:inline" />
            <span className="gradient-text-gold">Actionable ROI Roadmap</span>
          </h1>

          <p className="text-base sm:text-lg text-slate-300 leading-relaxed mb-6">
            The lowest-risk, highest-clarity investment you can make before touching a line of code. We diagnose your workflows, quantify your operational drag, and build your 30-day implementation plan.
          </p>

          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-2xl bg-slate-900 border border-emerald-500/30 text-xs font-mono text-emerald-300">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>
              <strong>Zero-Risk Guarantee:</strong> 100% of the $750 fee credits directly toward your subsequent agent build or retainer.
            </span>
          </div>
        </div>

        {/* ── Main Offer Grid ── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-16">
          
          {/* Left Column: What You Receive */}
          <div className="lg:col-span-7 space-y-6">
            <div className="p-8 rounded-3xl bg-slate-950/80 border border-slate-800">
              <h3 className="text-xl font-bold font-space text-white mb-4">
                What’s Delivered in Your $750 Audit
              </h3>

              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="p-2 rounded-xl bg-indigo-500/10 text-indigo-400 font-mono font-bold text-xs mt-0.5">
                    01
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-white font-space">360° Operational Drag Inspection</h4>
                    <p className="text-xs text-slate-400 leading-relaxed mt-0.5">
                      We analyze your team’s daily routines across sales, customer support, lead intake, and ERP/accounting to identify where hours and dollars are leaking.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="p-2 rounded-xl bg-amber-500/10 text-amber-400 font-mono font-bold text-xs mt-0.5">
                    02
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-white font-space">Quantified Friction Scorecard</h4>
                    <p className="text-xs text-slate-400 leading-relaxed mt-0.5">
                      A rigorous breakdown calculating annual hours lost, payroll dollars burned on repetitive keyboard entry, and error rates per department.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="p-2 rounded-xl bg-emerald-500/10 text-emerald-400 font-mono font-bold text-xs mt-0.5">
                    03
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-white font-space">Ranked AI Opportunity Matrix</h4>
                    <p className="text-xs text-slate-400 leading-relaxed mt-0.5">
                      Prioritized matrix ranking potential agents by ROI velocity: quick wins deployable in 48 hours vs. enterprise fleet integrations.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="p-2 rounded-xl bg-teal-500/10 text-teal-400 font-mono font-bold text-xs mt-0.5">
                    04
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-white font-space">Open-Source Architecture Blueprint</h4>
                    <p className="text-xs text-slate-400 leading-relaxed mt-0.5">
                      Exact specifications for your stack (n8n workflows, local Ollama models, Hermes reasoning, Odoo 18 ledger) with zero cloud vendor lock-in.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="p-2 rounded-xl bg-purple-500/10 text-purple-400 font-mono font-bold text-xs mt-0.5">
                    05
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-white font-space">45-Minute Executive Strategy Consultation</h4>
                    <p className="text-xs text-slate-400 leading-relaxed mt-0.5">
                      1-on-1 live session with Terrance Fisher to walk through the roadmap, answer technical objections, and hand over all files.
                    </p>
                  </div>
                </div>
              </div>

              {/* 100% Credit Box */}
              <div className="mt-8 p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 flex items-center gap-3">
                <CheckCircle2 className="w-5 h-5 text-emerald-400 flex-shrink-0" />
                <span className="text-xs text-slate-300">
                  <strong className="text-emerald-300">The 100% Credit Mechanism:</strong> If you proceed with any Xennials agent build ($390 / $1,480 / $3,920), the entire $750 is credited directly as a discount on your invoice.
                </span>
              </div>

              {/* Architecture Blueprint Video Demo */}
              <div className="mt-6 rounded-2xl border border-slate-800 bg-slate-900/60 p-4 overflow-hidden">
                <div className="flex items-center justify-between mb-3 text-xs font-mono">
                  <div className="flex items-center gap-2 text-indigo-400">
                    <span className="w-2 h-2 rounded-full bg-indigo-400 animate-pulse" />
                    <span>Audit Diagnostic Scope: Hermes Router Core v3.2.1</span>
                  </div>
                  <span className="text-[10px] text-slate-400">Zero Cloud Egress</span>
                </div>
                <div className="relative rounded-xl overflow-hidden border border-white/5 bg-black aspect-video group">
                  <video
                    src={mediaUrl('/videos/xennials-router-core.mp4')}
                    poster={mediaUrl('/assets/images/poster_xennials_router_core.jpg')}
                    autoPlay
                    loop
                    muted
                    playsInline
                    preload="metadata"
                    className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none" />
                  <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between text-[11px] font-mono text-emerald-300">
                    <span>Autonomous Model Router & VPS Mesh</span>
                    <span className="text-[10px] text-slate-400">Sub-50ms Latency</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Order / Intake Card */}
          <div className="lg:col-span-5">
            <div className="relative rounded-3xl bg-slate-950 border border-emerald-500/50 p-6 sm:p-8 shadow-2xl backdrop-blur-2xl">
              <BorderBeam size={220} duration={10} />

              <div className="flex items-center justify-between pb-4 border-b border-white/10 mb-6">
                <div>
                  <span className="text-[10px] font-mono text-emerald-400 uppercase tracking-widest block">
                    Productized Audit
                  </span>
                  <h3 className="text-xl font-bold text-white font-space">
                    Lock In Your Audit
                  </h3>
                </div>
                <div className="text-right">
                  <span className="text-2xl sm:text-3xl font-bold text-white font-space">$750</span>
                  <span className="text-[10px] font-mono text-slate-400 block">Flat / 100% Credited</span>
                </div>
              </div>

              {submitted ? (
                <div className="py-8 text-center space-y-4">
                  <div className="w-12 h-12 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <h4 className="text-lg font-bold text-white font-space">Audit Intake Received</h4>
                  <p className="text-xs text-slate-300">
                    Lead Architect Terrance Fisher has been dispatched. Check your inbox ({formData.email}) for your intake checklist and Google Meet scheduler link.
                  </p>
                  <Link
                    to="/roi-calculator"
                    className="inline-flex items-center gap-2 text-xs font-mono text-amber-400 hover:text-amber-300 underline"
                  >
                    <span>Run ROI Calculator While You Wait</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="text-xs font-mono text-slate-300 block mb-1">Your Full Name</label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Sarah Jenkins"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-white text-xs focus:outline-none focus:border-emerald-500"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-mono text-slate-300 block mb-1">Work Email</label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="sarah@logisticsgroup.com"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-white text-xs focus:outline-none focus:border-emerald-500"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-mono text-slate-300 block mb-1">Company / Organization</label>
                    <input
                      type="text"
                      required
                      value={formData.company}
                      onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                      placeholder="Apex Freight Logistics"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-white text-xs focus:outline-none focus:border-emerald-500"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="text-xs font-mono text-slate-300 block mb-1">Team Size</label>
                      <select
                        value={formData.teamSize}
                        onChange={(e) => setFormData({ ...formData, teamSize: e.target.value })}
                        className="w-full px-3 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-white text-xs focus:outline-none focus:border-emerald-500"
                      >
                        <option value="1-10">1–10 employees</option>
                        <option value="10-50">10–50 employees</option>
                        <option value="50-250">50–250 employees</option>
                        <option value="250+">250+ enterprise</option>
                      </select>
                    </div>

                    <div>
                      <label className="text-xs font-mono text-slate-300 block mb-1">Main Friction</label>
                      <select
                        value={formData.primaryFriction}
                        onChange={(e) => setFormData({ ...formData, primaryFriction: e.target.value })}
                        className="w-full px-3 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-white text-xs focus:outline-none focus:border-emerald-500"
                      >
                        <option value="manual-data-entry">Data Entry / Invoicing</option>
                        <option value="lead-followup">Slow Inbound Lead Speed</option>
                        <option value="social-dms">Customer Support / DMs</option>
                        <option value="ad-scaling">Ad Copy & Scaling</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="text-xs font-mono text-slate-300 block mb-1">Current Tech Stack / Notes</label>
                    <textarea
                      rows={3}
                      value={formData.notes}
                      onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                      placeholder="e.g. Odoo 18, HubSpot, Slack, manual Excel spreadsheets"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-white text-xs focus:outline-none focus:border-emerald-500 resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full py-3.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-slate-950 font-bold text-xs font-mono uppercase tracking-wider transition-all shadow-lg shadow-emerald-500/25 flex items-center justify-center gap-2 mt-4"
                  >
                    <span>{loading ? 'Submitting Intake...' : 'Secure $750 Audit (Credited 100%)'}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  <p className="text-[10px] text-center text-slate-400 mt-2">
                    Invoiced via Stripe or direct Odoo ledger. Zero risk.
                  </p>
                </form>
              )}
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};

export default AuditPage;
