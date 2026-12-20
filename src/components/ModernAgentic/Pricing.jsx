import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Sparkles, Zap, ArrowRight, ShieldCheck } from 'lucide-react';
import BorderBeam from './BorderBeam';
import { mediaUrl } from '../../config/media';

const tiers = [
  {
    name: 'Open-Source Rebel',
    id: 'starter',
    badge: 'ANTI-SAAS & LOCAL IRON',
    description: 'Perfect for fast-growing teams seeking to automate repetitive operational workflows on local hardware.',
    monthlyPrice: 490,
    annualPrice: 390,
    popular: false,
    videoSrc: mediaUrl('/videos/xennials-router-core.mp4'),
    features: [
      'Up to 3 Autonomous Agent Fleets',
      '25,000 monthly task executions',
      'Standard ERP & CRM Integrations (Odoo, HubSpot, Slack)',
      'Sub-second model routing (Gemini 1.5 + Groq LPU)',
      'Email & Discord Community SLA (12h)',
      'Standard audit log retention (30 days)',
    ],
    ctaText: 'Deploy Rebel Fleet',
    ctaLink: '#booking',
  },
  {
    name: 'Growth Mesh',
    id: 'growth',
    badge: 'MOST POPULAR',
    description: 'For scaling enterprises deploying collaborative multi-agent mesh architectures with failover routing.',
    monthlyPrice: 1850,
    annualPrice: 1480,
    popular: true,
    videoSrc: mediaUrl('/videos/008_Prompt-Isometric-3D-dark-mode-network-diagram-inte_a.mp4'),
    features: [
      'Unlimited Autonomous Agent Fleets',
      '250,000 monthly task executions',
      'Full Odoo 18 & Activepieces custom sync pipelines',
      'Multi-LLM Failover Router (Claude, Gemini, Groq, DeepSeek)',
      'DeepTutor Research & Autonomous Code Sandbox',
      '1-Hour Dedicated Engineering SLA',
      '90-day cryptographic audit trail history',
      'Custom human-in-the-loop approval gates',
    ],
    ctaText: 'Deploy Growth Mesh',
    ctaLink: '#booking',
  },
  {
    name: 'Enterprise Fleet',
    id: 'enterprise',
    badge: 'SOVEREIGN PRIVATE VPC',
    description: 'Bespoke on-premise infrastructure, dedicated VPC peering, and custom compliance frameworks.',
    monthlyPrice: 4500,
    annualPrice: 3600,
    popular: false,
    videoSrc: mediaUrl('/videos/007_Solutions-Architecture-System-Integration_a.mp4'),
    features: [
      'Unlimited Fleets across Multi-Region VPCs',
      'Custom monthly task execution volume',
      'Dedicated On-Premise GPU & RTX Cluster Orchestration',
      'Air-Gapped Zero Data Retention (ZDR) Enclaves',
      'Custom Odoo 18 & Enterprise ERP Module Development',
      '15-Minute Critical Incident Response SLA',
      'SOC 2 Type II, HIPAA, and GDPR Audit Packaging',
      'Dedicated Fractional AI Systems Architect',
    ],
    ctaText: 'Deploy Enterprise Mesh',
    ctaLink: '#booking',
  },
];

const Pricing = ({ onOpenBooking }) => {
  const [isAnnual, setIsAnnual] = useState(true);

  return (
    <section id="pricing" className="relative py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Background ambient light */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />

      {/* Header */}
      <div className="text-center max-w-3xl mx-auto mb-16">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-xs font-mono uppercase tracking-wider mb-4"
        >
          <Sparkles className="w-3.5 h-3.5" />
          Transparent Investment
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-3xl sm:text-4xl lg:text-5xl font-bold font-space tracking-tight text-white mb-6"
        >
          Scale Autonomous Operations <br className="hidden sm:inline" />
          <span className="gradient-text-indigo">With Predictable Pricing</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-slate-400 text-base sm:text-lg leading-relaxed mb-8"
        >
          Every tier includes full orchestration pipelines, multi-model failover, and zero lock-in open standard architectures.
        </motion.p>

        {/* Monthly / Annual Toggle Switch */}
        <div className="inline-flex items-center gap-3 p-1.5 rounded-xl bg-slate-900 border border-white/10">
          <button
            onClick={() => setIsAnnual(false)}
            className={`px-4 py-2 rounded-lg text-xs font-semibold font-mono transition-all cursor-pointer ${
              !isAnnual ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-400 hover:text-white'
            }`}
          >
            Monthly Billing
          </button>
          <button
            onClick={() => setIsAnnual(true)}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold font-mono transition-all cursor-pointer ${
              isAnnual ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-400 hover:text-white'
            }`}
          >
            <span>Annual Billing</span>
            <span className="px-1.5 py-0.5 rounded bg-amber-400 text-slate-950 text-[10px] font-bold">
              SAVE 20%
            </span>
          </button>
        </div>
      </div>

      {/* Pricing Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6 lg:gap-8 items-stretch">
        {tiers.map((tier, idx) => {
          const price = isAnnual ? tier.annualPrice : tier.monthlyPrice;

          return (
            <motion.div
              key={tier.id}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
              whileHover={{ y: -6 }}
              className={`relative rounded-2xl sm:rounded-3xl p-5 sm:p-7 lg:p-8 flex flex-col justify-between transition-all duration-300 shadow-2xl ${
                tier.popular
                  ? 'bg-gradient-to-b from-slate-900/90 via-slate-900/80 to-slate-950/90 border border-indigo-500/50 shadow-indigo-500/10'
                  : 'bg-slate-900/60 backdrop-blur-xl border border-white/10 hover:border-white/20'
              }`}
            >
              {tier.popular && (
                <BorderBeam color="from-indigo-400 via-pink-500 to-amber-300" duration={6} />
              )}

              <div>
                {/* Badge & Name */}
                <div className="flex items-center justify-between mb-4">
                  <span className={`text-[10px] font-mono uppercase tracking-wider px-3 py-1 rounded-full font-bold ${
                    tier.popular
                      ? 'bg-indigo-500/20 text-indigo-300 border border-indigo-500/40'
                      : 'bg-white/5 text-slate-400 border border-white/5'
                  }`}>
                    {tier.badge}
                  </span>
                  {tier.popular && (
                    <span className="flex items-center gap-1 text-xs text-amber-400 font-mono">
                      <Zap className="w-3.5 h-3.5 fill-amber-400" />
                      Recommended
                    </span>
                  )}
                </div>

                <h3 className="text-2xl font-bold font-space text-white mb-2">{tier.name}</h3>
                <p className="text-slate-400 text-xs sm:text-sm leading-relaxed mb-5">
                  {tier.description}
                </p>

                {/* Tier Video Showcase Loop */}
                <div className="relative aspect-video w-full rounded-2xl overflow-hidden border border-white/10 bg-black/60 shadow-lg mb-6 group">
                  <video
                    src={tier.videoSrc}
                    autoPlay
                    muted
                    loop
                    playsInline
                    preload="metadata"
                    className="hero-bg w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent pointer-events-none" />
                  <div className="absolute bottom-2.5 left-2.5 flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-slate-950/80 backdrop-blur-md border border-white/10 text-[9px] font-mono text-slate-300 pointer-events-none">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    <span>{tier.name} Architecture</span>
                  </div>
                </div>

                {/* Price Display */}
                <div className="mb-8 pb-6 border-b border-white/10">
                  <div className="flex items-baseline gap-1">
                    <span className="text-4xl sm:text-5xl font-extrabold font-space text-white tracking-tight">
                      ${price.toLocaleString()}
                    </span>
                    <span className="text-slate-400 text-sm font-mono">
                      / month
                    </span>
                  </div>
                  {isAnnual && (
                    <span className="text-xs text-emerald-400 font-mono block mt-1">
                      Billed annually (${(price * 12).toLocaleString()} / yr)
                    </span>
                  )}
                </div>

                {/* Feature List */}
                <div className="space-y-3.5 mb-8">
                  <div className="text-xs font-mono uppercase tracking-wider text-slate-400 font-semibold mb-2">
                    Included Capabilities:
                  </div>
                  {tier.features.map((feat, fIdx) => (
                    <div key={fIdx} className="flex items-start gap-3 text-xs sm:text-sm text-slate-300">
                      <div className="w-4 h-4 rounded-full bg-indigo-500/20 text-indigo-400 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <Check className="w-3 h-3" />
                      </div>
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Call to Action Button */}
              <div>
                <a
                  href={tier.ctaLink}
                  className={`w-full py-3.5 px-6 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 transition-all duration-300 group ${
                    tier.popular
                      ? 'bg-gradient-to-r from-indigo-500 to-indigo-600 hover:from-indigo-400 hover:to-indigo-500 text-white shadow-lg shadow-indigo-500/25 active:scale-98'
                      : 'bg-white/10 hover:bg-white/15 text-white border border-white/10 active:scale-98'
                  }`}
                >
                  <span>{tier.ctaText}</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </a>
                <p className="text-[11px] text-center text-slate-500 font-mono mt-3">
                  No credit card required for consultation
                </p>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Enterprise Custom Note */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.3 }}
        className="mt-12 text-center text-xs text-slate-400 flex items-center justify-center gap-2"
      >
        <ShieldCheck className="w-4 h-4 text-indigo-400" />
        <span>Need custom SLA guarantees, dedicated VPC peering, or invoice-based procurement?</span>
        <a href="#booking" className="text-indigo-400 hover:text-indigo-300 font-semibold underline">
          Talk to Enterprise Sales
        </a>
      </motion.div>
    </section>
  );
};

export default Pricing;
