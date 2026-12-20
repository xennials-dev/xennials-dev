import React, { useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import BookingSection from '../../components/ModernAgentic/BookingSection';
import { Calendar, Award } from 'lucide-react';
import { mediaUrl } from '../../config/media';

const BookingPage = () => {
  const [searchParams] = useSearchParams();
  const agentParam = searchParams.get('agent');
  const tierParam = searchParams.get('tier');

  useEffect(() => {
    if (agentParam) {
      window.dispatchEvent(
        new CustomEvent('select-service', {
          detail: { useCase: agentParam, tier: tierParam }
        })
      );
    }
  }, [agentParam, tierParam]);

  return (
    <div className="min-h-screen bg-[#070a13] text-slate-100 font-sans selection:bg-indigo-500 selection:text-white pt-24 pb-20">
      {/* Top Ambient Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-96 bg-gradient-to-b from-indigo-500/10 via-emerald-500/5 to-transparent blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Money Page Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-mono uppercase tracking-wider mb-4">
            <Calendar className="w-3.5 h-3.5" />
            <span>Direct Architecture Intake</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-bold font-space text-white tracking-tight mb-4">
            Schedule Your Private <br className="hidden sm:inline" />
            <span className="gradient-text-indigo">AI Architecture Session</span>
          </h1>

          <p className="text-base sm:text-lg text-slate-300 leading-relaxed mb-6">
            Direct 30-minute consultation with Lead Architect Terrance Fisher. We evaluate your operational friction, assess your tech stack (Odoo, ERP, CRM), and map your agent roadmap.
          </p>

          {/* Audit Credit Callout Box */}
          <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-xs font-mono text-emerald-300 max-w-xl mx-auto flex items-center justify-center gap-2">
            <Award className="w-4 h-4 flex-shrink-0" />
            <span>
              <strong>Looking for the guaranteed roadmap?</strong> Choose the <strong>$750 AI Opportunity Audit</strong> — 100% credited toward your subsequent build.
            </span>
          </div>
        </div>

        {/* Embedded Booking Component */}
        <div className="mb-16">
          <BookingSection />
        </div>

        {/* What to Expect On the Call */}
        <div className="p-8 sm:p-10 rounded-3xl bg-slate-950/80 border border-slate-800 max-w-4xl mx-auto mb-12">
          <h3 className="text-xl font-bold font-space text-white mb-6 text-center">
            What Happens on Your 30-Minute Architecture Call
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="p-4 rounded-2xl bg-slate-900/60 border border-white/5">
              <div className="w-8 h-8 rounded-xl bg-indigo-500/10 text-indigo-400 font-mono font-bold flex items-center justify-center mb-3">
                01
              </div>
              <h4 className="text-sm font-bold text-white font-space mb-1">Process Triage</h4>
              <p className="text-xs text-slate-400">
                Identify your team’s top 2–3 manual bottlenecks and calculate potential hours saved.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-slate-900/60 border border-white/5">
              <div className="w-8 h-8 rounded-xl bg-amber-500/10 text-amber-400 font-mono font-bold flex items-center justify-center mb-3">
                02
              </div>
              <h4 className="text-sm font-bold text-white font-space mb-1">Tech Stack Fit</h4>
              <p className="text-xs text-slate-400">
                Determine whether cloud models (Gemini/Groq) or local sovereign models (Ollama/Hermes) best fit your compliance.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-slate-900/60 border border-white/5">
              <div className="w-8 h-8 rounded-xl bg-emerald-500/10 text-emerald-400 font-mono font-bold flex items-center justify-center mb-3">
                03
              </div>
              <h4 className="text-sm font-bold text-white font-space mb-1">Execution Roadmap</h4>
              <p className="text-xs text-slate-400">
                Leave with a crystal-clear 30-day scope, fixed quote ($390 / $1,480 / $3,920), and launch timeline.
              </p>
            </div>
          </div>

          {/* Air-Gapped Local Cluster Video Showcase */}
          <div className="p-4 rounded-2xl bg-slate-900/70 border border-white/10 overflow-hidden">
            <div className="flex items-center justify-between mb-3 text-xs font-mono">
              <div className="flex items-center gap-2 text-emerald-400">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span>Architecture Target: Air-Gapped Local Intelligence</span>
              </div>
              <span className="text-[10px] text-slate-400">Ollama LLM Nodes & Secure Enclave</span>
            </div>
            <div className="relative rounded-xl overflow-hidden border border-white/5 bg-black aspect-video group">
              <video
                src={mediaUrl('/videos/xennials-airgapped-cluster.mp4')}
                poster={mediaUrl('/assets/images/poster_xennials_airgapped_cluster.jpg')}
                autoPlay
                loop
                muted
                playsInline
                preload="metadata"
                className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none" />
              <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between text-[11px] font-mono text-emerald-300">
                <span>Hardware-Level Privacy & Sovereign Cluster</span>
                <span className="text-amber-400 font-semibold">Evaluated on Call</span>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default BookingPage;
