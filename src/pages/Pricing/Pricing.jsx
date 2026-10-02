import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  Check, 
  Sparkles, 
  Zap, 
  ShieldCheck, 
  ArrowRight, 
  Calculator, 
  Users, 
  Clock, 
  DollarSign, 
  Cpu, 
  Share2, 
  Compass, 
  Layers, 
  HelpCircle,
  TrendingUp,
  CheckCircle2
} from 'lucide-react';
import BorderBeam from '../../components/ModernAgentic/BorderBeam';
import OnboardingWizard from '../../components/OnboardingWizard/OnboardingWizard';

const Pricing = () => {
  const [annual, setAnnual] = useState(true);
  const [isOnboardingOpen, setIsOnboardingOpen] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState('Professional Swarm');

  // ROI Calculator State
  const [teamSize, setTeamSize] = useState(25);
  const [weeklyHours, setWeeklyHours] = useState(12);
  const [hourlyRate, setHourlyRate] = useState(65);

  const monthlyHoursSaved = Math.round(teamSize * weeklyHours * 4.33 * 0.75);
  const monthlySavingsDollars = Math.round(monthlyHoursSaved * hourlyRate);
  const annualSavingsDollars = monthlySavingsDollars * 12;

  let recommendedTier = 'Starter Swarm';
  let recommendedPrice = annual ? 1999 : 2499;

  if (monthlyHoursSaved > 3500 || teamSize > 100) {
    recommendedTier = 'Enterprise Swarm';
    recommendedPrice = annual ? 7999 : 9999;
  } else if (monthlyHoursSaved > 800 || teamSize > 15) {
    recommendedTier = 'Professional Swarm';
    recommendedPrice = annual ? 3999 : 4999;
  }

  const roiMultiplier = ((annualSavingsDollars) / (recommendedPrice * 12)).toFixed(1);

  const handleOpenOnboarding = (planName) => {
    if (planName) setSelectedPlan(planName);
    setIsOnboardingOpen(true);
  };

  const plans = [
    {
      name: 'Starter Agent Sprint',
      badge: 'Rapid Prototype',
      description: 'Single-channel autonomous AI agent setup, webhook ingestion, and CRM auto-dispatch.',
      monthlyPrice: 490,
      annualPrice: 390,
      features: [
        'Full Autonomous AI Agent Build (Fiverr / Upwork Sprint)',
        'Sub-60s Inbound Form / Webhook Lead Qualifier',
        '25,000 monthly telemetry execution runs',
        'Telegram & Slack Instant Executive Notifications',
        'Odoo 18 / HubSpot / Activepieces Webhook Push',
        'Standard RAG Vector Memory & Complete Source Code',
        'Email & Discord Community SLA Support',
      ],
      highlighted: false,
      cta: 'Deploy Starter ($390)',
    },
    {
      name: 'Growth Agent Fleet',
      badge: 'Most Popular',
      description: 'Multi-touch autonomous agent fleet, deep ICP data enrichment, and 24/7 calendar booking.',
      monthlyPrice: 1850,
      annualPrice: 1480,
      features: [
        'Unlimited Autonomous Sub-Agent Swarms',
        'Deep Apollo / LinkedIn Company Enrichment',
        'Cal.com / Google Meet 2-Way Calendar Booking',
        'Self-Hosted n8n Self-Healing Orchestration',
        'Full Odoo 18 Bi-Directional Opportunity Sync',
        '150,000 monthly telemetry execution runs',
        'Fine-Tuned Local LLMs (Ollama / Llama 3 / DeepSeek)',
        '14 Days of Hypercare & 1h Priority SLA',
      ],
      highlighted: true,
      cta: 'Deploy Growth Fleet ($1,480)',
    },
    {
      name: 'Enterprise Sovereign Retainer',
      badge: 'Air-Gapped & Managed',
      description: 'Dedicated on-premises multi-GPU clusters, zero-cloud egress air-gapped security, and monthly managed retainer.',
      monthlyPrice: 4900,
      annualPrice: 3920,
      features: [
        'Private On-Premise Ollama / Hermes Sub-Agent Mesh',
        'Zero Cloud Egress / 100% Local Data Privacy Guarantee',
        'Unlimited Monthly Execution Volume & Concurrency',
        'Full Retainer Management & Continuous Prompt Tuning',
        'SOC 2 Type II & HIPAA Audit Blueprints',
        'Dedicated Solutions Architect & Terrance Fisher Hotline',
        '15-Minute Critical Incident SLA Guarantee',
      ],
      highlighted: false,
      cta: 'Deploy Sovereign Retainer ($3,920)',
    },
  ];

  const comparisonFeatures = [
    { feature: 'Autonomous Swarm Capacity', starter: '5 Swarms', pro: '20 Swarms', enterprise: 'Unlimited' },
    { feature: 'Social Media Manager (Posts & Replies)', starter: 'Included', pro: 'Included (Multi-Channel)', enterprise: 'Included (Enterprise)' },
    { feature: 'Autonomous Marketing Campaigns', starter: 'Standard Prompts', pro: 'Full Automated Matrix', enterprise: 'Bespoke Omnichannel' },
    { feature: 'Lead Generator & Outreach Pipeline', starter: '1,000 Leads/mo', pro: '10,000 Leads/mo', enterprise: 'Unlimited Pipeline' },
    { feature: 'Brand-to-Deploy Swarm', starter: '—', pro: 'Included', enterprise: 'Full White-Glove' },
    { feature: 'Strategic AI Consulting & Business Audit', starter: 'Quarterly', pro: 'Bi-Weekly', enterprise: 'Continuous On-Demand' },
    { feature: 'Monthly Execution Runs', starter: '25,000', pro: '150,000', enterprise: '1,000,000+' },
    { feature: 'Air-Gapped / Zero Cloud Egress', starter: '—', pro: 'Optional Add-on', enterprise: 'Native Air-Gapped' },
    { feature: 'Support SLA', starter: '24h Response', pro: '1h Priority Support', enterprise: 'Direct Dedicated Architect' },
  ];

  const [activeFaq, setActiveFaq] = useState(null);
  const faqs = [
    { 
      q: 'How quickly can our team deploy an active agent swarm?', 
      a: 'Starter and Professional swarms deploy in under 15 minutes through our pre-built agent templates. For custom Enterprise air-gapped setups, our team deploys the on-premise hardware and Odoo 18 connectors within 5 business days.' 
    },
    { 
      q: 'Can we switch between monthly and annual billing?', 
      a: 'Yes, you can upgrade, downgrade, or switch between monthly and annual billing at any point directly from your control dashboard. When upgrading, prorated credits apply immediately.' 
    },
    { 
      q: 'Is there a free trial to evaluate agent performance?', 
      a: 'We offer an interactive 14-day free pilot on Starter and Professional swarms with full access to social media auto-posting, lead generation scrapers, and analytics without credit card lock-in.' 
    },
    { 
      q: 'What happens if we exceed monthly execution runs?', 
      a: 'Your agents will continue executing uninterrupted. We notify you at 80% and 100% capacity thresholds. Overages are billed at transparent rates ($0.015 per execution run) with no surprise penalties.' 
    },
    { 
      q: 'Do you offer security audits and compliance reports?', 
      a: 'Yes. Enterprise swarms include SOC 2 Type II audit blueprints, HIPAA Business Associate Agreements (BAA), and zero-cloud-egress local network validation guarantees.' 
    },
  ];

  return (
    <div className="min-h-screen bg-[#070a13] text-white selection:bg-indigo-500/30">
      {/* Background radial glow effects */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[450px] bg-gradient-to-b from-indigo-600/15 via-purple-600/5 to-transparent blur-3xl pointer-events-none -z-10" />

      {/* Page Hero */}
      <section className="pt-32 pb-16 px-4 md:px-8 max-w-7xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-950/60 border border-indigo-500/30 text-indigo-300 text-xs font-mono uppercase tracking-wider mb-6 backdrop-blur-md">
            <Sparkles className="w-3.5 h-3.5 text-yellow-400" />
            Transparent ROI & Swarm Tiers
          </div>
          <h1 className="text-4xl md:text-6xl font-bold font-['Space_Grotesk'] tracking-tight mb-6">
            Transparent Pricing for <span className="gradient-text-gold">Autonomous Power</span>
          </h1>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg leading-relaxed mb-10">
            Scale your operations with dedicated AI agent swarms. No hidden tokens, guaranteed execution throughput, and complete data sovereignty.
          </p>

          {/* Billing Switch */}
          <div className="inline-flex items-center gap-4 p-1.5 rounded-full bg-slate-900/80 border border-slate-800 backdrop-blur-md">
            <button
              onClick={() => setAnnual(false)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${
                !annual ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/25' : 'text-gray-400 hover:text-white'
              }`}
            >
              Monthly Billing
            </button>
            <button
              onClick={() => setAnnual(true)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all flex items-center gap-2 ${
                annual ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/25' : 'text-gray-400 hover:text-white'
              }`}
            >
              <span>Annual Billing</span>
              <span className="text-[10px] font-mono font-bold bg-amber-400 text-black px-2 py-0.5 rounded-full">
                SAVE 20%
              </span>
            </button>
          </div>
        </motion.div>
      </section>

      {/* Pricing Cards Grid */}
      <section className="py-12 px-4 md:px-8 max-w-7xl mx-auto">
        {/* Productized Audit Banner */}
        <div className="mb-12 p-6 rounded-3xl bg-gradient-to-r from-emerald-500/10 via-slate-900 to-emerald-500/10 border border-emerald-500/40 flex flex-col md:flex-row items-center justify-between gap-6 shadow-2xl">
          <div className="flex items-center gap-4 text-left">
            <div className="w-14 h-14 rounded-2xl bg-emerald-500/20 text-emerald-400 font-bold font-space text-lg flex items-center justify-center shrink-0 border border-emerald-500/30">
              $750
            </div>
            <div>
              <div className="inline-flex items-center gap-1.5 text-[10px] font-mono text-emerald-400 uppercase tracking-widest font-bold mb-1">
                <span>The Easiest Yes for Skeptical Buyers</span>
                <span>• 100% Credited</span>
              </div>
              <h3 className="text-white font-space font-bold text-lg md:text-xl">
                The 360° AI Opportunity Audit &amp; ROI Roadmap
              </h3>
              <p className="text-xs text-slate-300 max-w-2xl leading-relaxed mt-1">
                A fixed-price diagnostic that analyzes your workflows, quantifies friction points, and outputs your custom 30-day implementation plan. <strong>The entire $750 fee credits directly toward any subsequent agent build.</strong>
              </p>
            </div>
          </div>
          <Link
            to="/audit"
            className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-slate-950 font-bold text-xs font-mono uppercase tracking-wider flex items-center gap-2 shrink-0 shadow-lg shadow-emerald-500/20"
          >
            <span>Lock In Audit ($750)</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 items-stretch">
          {plans.map((plan, idx) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className={`relative flex flex-col justify-between rounded-2xl glass-panel p-6 sm:p-8 transition-all duration-300 ${
                plan.highlighted 
                  ? 'border-indigo-500/60 shadow-2xl shadow-indigo-500/10 lg:-translate-y-2' 
                  : 'border-slate-800 hover:border-slate-700'
              }`}
            >
              {plan.highlighted && <BorderBeam duration={8} size={280} colorFrom="#eab308" colorTo="#6366f1" />}

              <div>
                {/* Header & Badge */}
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="font-['Space_Grotesk'] text-xl font-bold text-white">{plan.name}</span>
                  <span className={`text-[11px] font-mono px-2.5 py-1 rounded-full border ${
                    plan.highlighted 
                      ? 'bg-amber-500/20 text-amber-300 border-amber-500/30' 
                      : 'bg-slate-800 text-gray-300 border-slate-700'
                  }`}>
                    {plan.badge}
                  </span>
                </div>

                <p className="text-gray-400 text-sm leading-relaxed mb-6">
                  {plan.description}
                </p>

                {/* Price Display */}
                <div className="mb-8 pb-6 border-b border-slate-800/80">
                  {plan.monthlyPrice ? (
                    <div className="flex items-baseline gap-2">
                      <span className="text-4xl md:text-5xl font-bold font-['Space_Grotesk'] text-white">
                        ${annual ? plan.annualPrice.toLocaleString() : plan.monthlyPrice.toLocaleString()}
                      </span>
                      <span className="text-gray-400 text-sm font-mono">/month</span>
                    </div>
                  ) : (
                    <div className="flex items-baseline gap-2">
                      <span className="text-3xl md:text-4xl font-bold font-['Space_Grotesk'] text-white">
                        Custom Tier
                      </span>
                    </div>
                  )}
                  {plan.monthlyPrice && annual && (
                    <span className="text-xs text-amber-400/90 font-mono mt-1 block">
                      Billed annually (${(plan.annualPrice * 12).toLocaleString()}/yr)
                    </span>
                  )}
                  {!plan.monthlyPrice && (
                    <span className="text-xs text-indigo-400 font-mono mt-1 block">
                      Tailored to hardware & workflow specs
                    </span>
                  )}
                </div>

                {/* Features List */}
                <div className="space-y-3.5 mb-8">
                  <span className="text-xs font-mono uppercase tracking-wider text-gray-400 block mb-2">
                    Included Capabilities:
                  </span>
                  {plan.features.map((feat, fIdx) => (
                    <div key={fIdx} className="flex items-start gap-3 text-sm text-gray-300">
                      <Check className={`w-4 h-4 mt-0.5 shrink-0 ${plan.highlighted ? 'text-amber-400' : 'text-indigo-400'}`} />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Button */}
              <div className="pt-4">
                {plan.monthlyPrice ? (
                  <button
                    onClick={() => handleOpenOnboarding(plan.name)}
                    className={`w-full py-3.5 px-6 rounded-xl font-medium text-sm flex items-center justify-center gap-2 transition-all duration-300 ${
                      plan.highlighted
                        ? 'bg-gradient-to-r from-amber-500 to-indigo-600 text-white shadow-lg shadow-indigo-600/30 hover:opacity-95'
                        : 'bg-slate-800/80 hover:bg-slate-800 text-white border border-slate-700/80 hover:border-slate-600'
                    }`}
                  >
                    <span>{plan.cta}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                ) : (
                  <Link
                    to="/contact"
                    className="w-full py-3.5 px-6 rounded-xl font-medium text-sm flex items-center justify-center gap-2 bg-slate-800/80 hover:bg-slate-800 text-white border border-slate-700/80 hover:border-slate-600 transition-all duration-300"
                  >
                    <span>{plan.cta}</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Interactive ROI Calculator Section */}
      <section className="py-16 px-4 md:px-8 max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative rounded-3xl glass-panel p-8 md:p-12 border-slate-800 overflow-hidden"
        >
          <BorderBeam duration={12} size={350} colorFrom="#6366f1" colorTo="#eab308" />

          <div className="text-center max-w-3xl mx-auto mb-12">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-mono uppercase tracking-wider mb-4">
              <Calculator className="w-3.5 h-3.5" />
              Dynamic Payback Analysis
            </div>
            <h2 className="text-3xl md:text-4xl font-bold font-['Space_Grotesk'] text-white mb-4">
              Estimate Your Operational <span className="gradient-text-gold">Savings & ROI</span>
            </h2>
            <p className="text-gray-400 text-sm md:text-base">
              Slide the metrics to calculate monthly hours reclaimed, annual operating payback, and your team's recommended swarm tier.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Input Controls */}
            <div className="lg:col-span-7 space-y-6">
              {/* Slider 1 */}
              <div className="p-5 rounded-2xl bg-slate-900/60 border border-slate-800">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-medium text-gray-300 flex items-center gap-2">
                    <Users className="w-4 h-4 text-indigo-400" />
                    Team Members in Scope:
                  </span>
                  <span className="font-mono text-base font-bold text-amber-400">
                    {teamSize} Employees
                  </span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="200"
                  value={teamSize}
                  onChange={(e) => setTeamSize(parseInt(e.target.value))}
                  className="w-full accent-indigo-500 cursor-pointer h-2 bg-slate-800 rounded-lg"
                />
                <div className="flex justify-between text-[11px] text-gray-400 font-mono mt-1">
                  <span>1 user</span>
                  <span>100 users</span>
                  <span>200 users</span>
                </div>
              </div>

              {/* Slider 2 */}
              <div className="p-5 rounded-2xl bg-slate-900/60 border border-slate-800">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-medium text-gray-300 flex items-center gap-2">
                    <Clock className="w-4 h-4 text-indigo-400" />
                    Repetitive Weekly Hours Per Person:
                  </span>
                  <span className="font-mono text-base font-bold text-amber-400">
                    {weeklyHours} Hours / week
                  </span>
                </div>
                <input
                  type="range"
                  min="2"
                  max="35"
                  value={weeklyHours}
                  onChange={(e) => setWeeklyHours(parseInt(e.target.value))}
                  className="w-full accent-indigo-500 cursor-pointer h-2 bg-slate-800 rounded-lg"
                />
                <div className="flex justify-between text-[11px] text-gray-400 font-mono mt-1">
                  <span>2 hrs</span>
                  <span>18 hrs</span>
                  <span>35 hrs</span>
                </div>
              </div>

              {/* Slider 3 */}
              <div className="p-5 rounded-2xl bg-slate-900/60 border border-slate-800">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-medium text-gray-300 flex items-center gap-2">
                    <DollarSign className="w-4 h-4 text-indigo-400" />
                    Average Blended Hourly Wage:
                  </span>
                  <span className="font-mono text-base font-bold text-amber-400">
                    ${hourlyRate} / hour
                  </span>
                </div>
                <input
                  type="range"
                  min="20"
                  max="175"
                  step="5"
                  value={hourlyRate}
                  onChange={(e) => setHourlyRate(parseInt(e.target.value))}
                  className="w-full accent-indigo-500 cursor-pointer h-2 bg-slate-800 rounded-lg"
                />
                <div className="flex justify-between text-[11px] text-gray-400 font-mono mt-1">
                  <span>$20/hr</span>
                  <span>$95/hr</span>
                  <span>$175/hr</span>
                </div>
              </div>
            </div>

            {/* Results Display Panel */}
            <div className="lg:col-span-5 flex flex-col justify-between p-6 md:p-8 rounded-2xl bg-gradient-to-br from-indigo-950/40 via-slate-900/70 to-slate-900/90 border border-indigo-500/30">
              <div className="space-y-6">
                <div>
                  <span className="text-xs font-mono uppercase tracking-wider text-indigo-300">
                    Estimated Monthly Hours Saved
                  </span>
                  <div className="text-3xl md:text-4xl font-bold font-['Space_Grotesk'] text-white mt-1">
                    {monthlyHoursSaved.toLocaleString()} <span className="text-sm font-normal text-gray-400">hrs/mo</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 pt-4 border-t border-slate-800">
                  <div>
                    <span className="text-xs font-mono uppercase tracking-wider text-gray-400">
                      Annual Savings
                    </span>
                    <div className="text-2xl font-bold text-emerald-400 mt-1">
                      ${annualSavingsDollars.toLocaleString()}
                    </div>
                  </div>
                  <div>
                    <span className="text-xs font-mono uppercase tracking-wider text-gray-400">
                      Projected ROI
                    </span>
                    <div className="text-2xl font-bold text-amber-400 mt-1">
                      {roiMultiplier}x
                    </div>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800">
                  <span className="text-[11px] font-mono text-gray-400 uppercase tracking-wider block">
                    Recommended Architecture
                  </span>
                  <div className="text-lg font-bold text-white mt-1 flex items-center justify-between">
                    <span>{recommendedTier}</span>
                    <span className="text-xs font-mono text-indigo-400">${recommendedPrice}/mo</span>
                  </div>
                </div>
              </div>

              <div className="mt-8">
                <button
                  onClick={() => handleOpenOnboarding(recommendedTier)}
                  className="w-full py-3.5 px-6 rounded-xl font-medium text-sm flex items-center justify-center gap-2 bg-gradient-to-r from-amber-500 to-indigo-600 text-white shadow-lg shadow-indigo-600/30 hover:opacity-95 transition-all"
                >
                  <span>Deploy {recommendedTier}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Synchronized Comparison Matrix */}
      <section className="py-16 px-4 md:px-8 max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-3xl font-bold font-['Space_Grotesk'] text-white mb-4">
            Feature Comparison Matrix
          </h2>
          <p className="text-gray-400 text-sm">
            All tiers run on production-grade infrastructure with automated health monitoring and data isolation.
          </p>
        </div>

        <div className="rounded-2xl glass-panel border-slate-800 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-800 bg-slate-900/60 font-['Space_Grotesk'] text-sm">
                  <th className="py-4 px-6 text-gray-300 font-semibold">Swarm Capability</th>
                  <th className="py-4 px-6 text-gray-300 font-semibold">Starter Swarm</th>
                  <th className="py-4 px-6 text-amber-300 font-semibold bg-amber-500/5">Professional Swarm</th>
                  <th className="py-4 px-6 text-gray-300 font-semibold">Enterprise Swarm</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60 text-sm">
                {comparisonFeatures.map((row, idx) => (
                  <tr key={idx} className="hover:bg-slate-800/30 transition-colors">
                    <td className="py-4 px-6 font-medium text-gray-200">{row.feature}</td>
                    <td className="py-4 px-6 text-gray-400 font-mono text-xs">{row.starter}</td>
                    <td className="py-4 px-6 text-amber-300/90 font-mono text-xs bg-amber-500/5 font-semibold">{row.pro}</td>
                    <td className="py-4 px-6 text-indigo-300 font-mono text-xs">{row.enterprise}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Pricing FAQ Accordion */}
      <section className="py-16 px-4 md:px-8 max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold font-['Space_Grotesk'] text-white mb-4">
            Pricing & Architecture FAQ
          </h2>
          <p className="text-gray-400 text-sm">
            Have questions about billing, security, or deployment timelines?
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, idx) => {
            const isOpen = activeFaq === idx;
            return (
              <div
                key={idx}
                className="rounded-xl glass-panel border-slate-800 overflow-hidden transition-all duration-200"
              >
                <button
                  onClick={() => setActiveFaq(isOpen ? null : idx)}
                  className="w-full py-4 px-6 text-left flex items-center justify-between gap-4 hover:bg-slate-800/40"
                >
                  <span className="font-medium text-gray-200 font-['Space_Grotesk']">{faq.q}</span>
                  <span className={`text-indigo-400 font-mono text-xl transition-transform duration-200 ${isOpen ? 'rotate-45' : ''}`}>
                    +
                  </span>
                </button>
                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                      className="px-6 pb-5 text-gray-400 text-sm leading-relaxed border-t border-slate-800/60 pt-3"
                    >
                      {faq.a}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </section>

      {/* CTA Bottom Banner */}
      <section className="py-16 px-4 md:px-8 max-w-7xl mx-auto text-center">
        <div className="relative rounded-3xl glass-panel p-10 md:p-14 border-indigo-500/30 overflow-hidden">
          <BorderBeam duration={10} size={300} colorFrom="#eab308" colorTo="#6366f1" />
          <h2 className="text-3xl md:text-4xl font-bold font-['Space_Grotesk'] text-white mb-4">
            Need a Custom Architecture or Hardware Quote?
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-base mb-8">
            Speak directly with Terrance to architect your on-premise AI swarms, integrate your existing CRM, or schedule an executive pilot.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/contact"
              className="py-3.5 px-8 rounded-xl font-medium text-sm bg-gradient-to-r from-amber-500 to-indigo-600 text-white shadow-lg shadow-indigo-600/30 hover:opacity-95 transition-all flex items-center gap-2"
            >
              <span>Schedule Architecture Call</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href="mailto:tfisher@techstarz101.com"
              className="py-3.5 px-8 rounded-xl font-medium text-sm bg-slate-800/80 hover:bg-slate-800 text-white border border-slate-700 transition-all"
            >
              Email Terrance Directly
            </a>
          </div>
        </div>
      </section>

      {/* Onboarding Wizard Modal */}
      {isOnboardingOpen && (
        <OnboardingWizard
          initialPlan={selectedPlan}
          onClose={() => setIsOnboardingOpen(false)}
        />
      )}
    </div>
  );
};

export default Pricing;
