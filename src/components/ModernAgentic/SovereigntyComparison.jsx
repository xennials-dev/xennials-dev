import React from 'react';
import { 
  ShieldCheck, 
  Lock, 
  Coins, 
  AlertTriangle, 
  CheckCircle2, 
  Cpu, 
  ArrowRight
} from 'lucide-react';

const comparisonPoints = [
  {
    feature: 'Data Sovereignty & Privacy',
    localOpenSource: {
      headline: '100% Private & Air-Gapped',
      description: 'Your confidential client files, contracts, and emails run locally on dedicated Orgo VMs. Zero cloud training, zero telemetry leakage, zero vendor surveillance.',
      badge: 'Zero Cloud Retention',
      badgeColor: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/30'
    },
    bigTech: {
      headline: 'Cloud Surveillance & Model Ingestion',
      description: 'Big Tech clouds reserve the right to ingest telemetry, logs, and prompt tokens to train future public foundation models. High data breach risk.',
      badge: 'Confidentiality Risk',
      badgeColor: 'text-rose-400 bg-rose-500/10 border-rose-500/30'
    }
  },
  {
    feature: 'Licensing & Cost Structure',
    localOpenSource: {
      headline: '$0 Per-Seat Fees & Zero Token Tax',
      description: 'Built on 100% open-source tools (Ollama, Hermes Agent, Odoo 18, n8n, Obsidian). No recurring software seat licenses or sudden API tier spikes.',
      badge: '75–85% Cost Reduction',
      badgeColor: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/30'
    },
    bigTech: {
      headline: 'Per-Seat Taxes & Token Surcharges',
      description: 'SaaS sprawl charging $50–$300/seat/month per employee plus unpredictable metered API surges. Costs multiply exponentially as your team scales.',
      badge: 'Runaway SaaS Sprawl',
      badgeColor: 'text-rose-400 bg-rose-500/10 border-rose-500/30'
    }
  },
  {
    feature: 'Reliability & Autonomy',
    localOpenSource: {
      headline: 'Unbounded 24/7 Execution & Failover',
      description: 'Multi-model failover router seamlessly shifts from Gemini/GPT to Groq Llama 3.3 70B and local Ollama if cloud rates spike. No 429 rate limit outages.',
      badge: '99.99% Self-Healing Mesh',
      badgeColor: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/30'
    },
    bigTech: {
      headline: 'Rate Limits & Arbitrary Throttling',
      description: 'Fragile API quotas (HTTP 429/503), surprise maintenance windows, and arbitrary policy changes that break production executive workflows without warning.',
      badge: 'Vendor Bottlenecks',
      badgeColor: 'text-rose-400 bg-rose-500/10 border-rose-500/30'
    }
  },
  {
    feature: 'Customization & Code Ownership',
    localOpenSource: {
      headline: 'You Own the Code & Memory Vault',
      description: 'Full code ownership. Your Obsidian knowledge vaults, custom prompt adapters, and tool scripts belong 100% to your firm. Never locked out.',
      badge: '100% Client IP Ownership',
      badgeColor: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/30'
    },
    bigTech: {
      headline: 'Proprietary Walled Gardens',
      description: 'Black-box algorithms where you cannot inspect agent logic, export memory representations, or transfer your operational data if you cancel.',
      badge: 'Hostage Data Traps',
      badgeColor: 'text-rose-400 bg-rose-500/10 border-rose-500/30'
    }
  }
];

const SovereigntyComparison = () => {
  return (
    <section className="relative py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Background Ambience */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />

      {/* Section Header */}
      <div className="text-center max-w-3xl mx-auto mb-16">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 text-xs font-mono uppercase tracking-wider mb-4">
          <ShieldCheck className="w-4 h-4 text-emerald-400" />
          Data Sovereignty & Open Source Moat
        </div>
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-space text-white tracking-tight mb-4">
          Local-First & Open-Source <br className="hidden sm:inline" />
          <span className="bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-400 bg-clip-text text-transparent">
            Versus Big Tech Cloud Lock-In
          </span>
        </h2>
        <p className="text-slate-400 text-base sm:text-lg">
          Why legacy executive teams choose sovereign on-premise execution and open-source infrastructure over brittle, high-cost Big Tech SaaS sprawl.
        </p>
      </div>

      {/* High-Level Impact Bar */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
        <div className="p-6 rounded-2xl bg-slate-900/80 border border-emerald-500/30 backdrop-blur-xl flex items-center gap-4 shadow-xl shadow-emerald-950/20">
          <div className="w-12 h-12 rounded-xl bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center text-emerald-400 flex-shrink-0">
            <Coins className="w-6 h-6" />
          </div>
          <div>
            <div className="text-2xl font-bold font-space text-white">75% – 85% Cut</div>
            <div className="text-xs font-mono text-emerald-400 uppercase tracking-wider">Software Cost Reduction</div>
            <div className="text-xs text-slate-400 mt-0.5">$0 per-seat licenses; zero token surges</div>
          </div>
        </div>

        <div className="p-6 rounded-2xl bg-slate-900/80 border border-indigo-500/30 backdrop-blur-xl flex items-center gap-4 shadow-xl shadow-indigo-950/20">
          <div className="w-12 h-12 rounded-xl bg-indigo-500/20 border border-indigo-500/30 flex items-center justify-center text-indigo-400 flex-shrink-0">
            <Lock className="w-6 h-6" />
          </div>
          <div>
            <div className="text-2xl font-bold font-space text-white">0.00 Bytes</div>
            <div className="text-xs font-mono text-indigo-400 uppercase tracking-wider">Cloud Data Retention</div>
            <div className="text-xs text-slate-400 mt-0.5">Isolated Orgo Linux VMs per firm</div>
          </div>
        </div>

        <div className="p-6 rounded-2xl bg-slate-900/80 border border-cyan-500/30 backdrop-blur-xl flex items-center gap-4 shadow-xl shadow-cyan-950/20">
          <div className="w-12 h-12 rounded-xl bg-cyan-500/20 border border-cyan-500/30 flex items-center justify-center text-cyan-400 flex-shrink-0">
            <Cpu className="w-6 h-6" />
          </div>
          <div>
            <div className="text-2xl font-bold font-space text-white">100% Ownership</div>
            <div className="text-xs font-mono text-cyan-400 uppercase tracking-wider">Open Source Stack</div>
            <div className="text-xs text-slate-400 mt-0.5">Ollama, Hermes, Odoo 18, Obsidian</div>
          </div>
        </div>
      </div>

      {/* Comparison Grid */}
      <div className="space-y-6">
        {comparisonPoints.map((item, idx) => (
          <div 
            key={idx}
            className="rounded-3xl bg-slate-950/90 border border-white/10 p-6 sm:p-8 backdrop-blur-2xl grid grid-cols-1 lg:grid-cols-12 gap-6 items-center shadow-2xl relative overflow-hidden"
          >
            {/* Feature Label */}
            <div className="lg:col-span-3">
              <span className="text-xs font-mono text-slate-400 uppercase tracking-widest block mb-1">
                Dimension 0{idx + 1}
              </span>
              <h3 className="text-lg sm:text-xl font-bold font-space text-white">
                {item.feature}
              </h3>
            </div>

            {/* Local & Open Source (The Winner) */}
            <div className="lg:col-span-5 p-5 rounded-2xl bg-emerald-950/20 border border-emerald-500/40 relative group hover:border-emerald-500/70 transition-all">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-mono font-bold text-emerald-400 flex items-center gap-1.5 uppercase tracking-wider">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  Techstarz 101 Sovereign Core
                </span>
                <span className={`text-[10px] font-mono px-2 py-0.5 rounded border ${item.localOpenSource.badgeColor}`}>
                  {item.localOpenSource.badge}
                </span>
              </div>
              <h4 className="text-base font-bold text-white mb-1.5">
                {item.localOpenSource.headline}
              </h4>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                {item.localOpenSource.description}
              </p>
            </div>

            {/* Big Tech & Proprietary SaaS (The Loser) */}
            <div className="lg:col-span-4 p-5 rounded-2xl bg-rose-950/10 border border-rose-500/20 relative group hover:border-rose-500/40 transition-all">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-mono font-bold text-rose-400 flex items-center gap-1.5 uppercase tracking-wider">
                  <AlertTriangle className="w-4 h-4 text-rose-400" />
                  Big Tech Proprietary SaaS
                </span>
                <span className={`text-[10px] font-mono px-2 py-0.5 rounded border ${item.bigTech.badgeColor}`}>
                  {item.bigTech.badge}
                </span>
              </div>
              <h4 className="text-sm font-bold text-slate-200 mb-1.5">
                {item.bigTech.headline}
              </h4>
              <p className="text-xs text-slate-400 leading-relaxed">
                {item.bigTech.description}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* CTA Box */}
      <div className="mt-12 text-center">
        <a 
          href="#booking"
          className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-mono text-sm font-bold shadow-xl shadow-emerald-600/30 transition-all scale-100 hover:scale-102"
        >
          <span>Calculate Your Firm's Sovereignty ROI</span>
          <ArrowRight className="w-4 h-4" />
        </a>
      </div>
    </section>
  );
};

export default SovereigntyComparison;
