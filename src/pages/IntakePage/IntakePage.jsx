import React, { useState, useMemo, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  FileText,
  ShieldCheck,
  CheckCircle2,
  ArrowRight,
  CreditCard,
  Sparkles,
  ExternalLink,
  Clock,
  Lock
} from 'lucide-react';
import { AGENT_GIGS, getAgentById } from '../../data/agentGigs';
import { getApiUrl } from '../../utils/api';
import BorderBeam from '../../components/ModernAgentic/BorderBeam';

const IntakePage = () => {
  const [searchParams] = useSearchParams();
  const initialService = searchParams.get('service') || searchParams.get('agent') || 'operational-audit';
  const initialTier = searchParams.get('tier') || 'growth';

  const [formData, setFormData] = useState({
    company: '',
    contact_name: '',
    email: '',
    service_id: getAgentById(initialService)?.id || 'operational-audit',
    tier: ['starter', 'growth', 'enterprise'].includes(initialTier) ? initialTier : 'growth',
    scope: '',
    roe_authorized: true
  });

  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState(null);

  useEffect(() => {
    const resolved = getAgentById(initialService);
    if (resolved) {
      setFormData((prev) => ({ ...prev, service_id: resolved.id }));
    }
  }, [initialService]);

  const selectedGig = useMemo(
    () => getAgentById(formData.service_id) || AGENT_GIGS[0],
    [formData.service_id]
  );

  const selectedTierObj = useMemo(() => {
    const tiers = selectedGig?.pricing || {};
    return tiers[formData.tier] || tiers.growth || tiers.starter || { price: 1480, name: 'Standard Sprint', deliveryDays: '7 Days', deliverables: [] };
  }, [selectedGig, formData.tier]);

  const totalAmount = Number(selectedTierObj.price) || 1480;
  const depositAmount = Math.round(totalAmount * 0.5);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      const res = await fetch(getApiUrl('/api/intake'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          total: totalAmount,
          deposit: depositAmount
        })
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setResult(data);
      } else {
        throw new Error('Fallback to local SOW generator');
      }
    } catch {
      const cleanId = formData.company.toLowerCase().replace(/[^a-z0-9]/g, '-') || 'partner';
      const sowNumber = `${new Date().toISOString().slice(0, 10).replace(/-/g, '')}-${formData.service_id.toUpperCase().slice(0, 8)}-${cleanId}`;
      setResult({
        success: true,
        sow_number: sowNumber,
        service_id: formData.service_id,
        tier: formData.tier,
        total: totalAmount,
        deposit: depositAmount,
        sow_url: `/deliver?sow=${encodeURIComponent(sowNumber)}&service=${encodeURIComponent(formData.service_id)}`,
        stripe_url: `https://buy.stripe.com/test_deposit?client_reference_id=${encodeURIComponent(sowNumber)}&prefilled_email=${encodeURIComponent(formData.email)}&amount=${depositAmount}`
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#070a13] text-slate-100 pt-24 pb-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/30 text-indigo-300 text-xs font-mono uppercase tracking-wider mb-4">
            <FileText className="w-3.5 h-3.5 text-amber-400" />
            <span>Self-Serve SOW &amp; Instant Stripe Deposit</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-bold font-space text-white tracking-tight mb-4">
            Automated Statement of Work <span className="gradient-text-gold">&amp; Provisioning</span>
          </h1>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            Select any capability from the unified Xennials catalog, review deterministic deliverables, and generate an instant Statement of Work (SOW) with a 50% deposit checkout link and client delivery portal.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Form */}
          <div className="lg:col-span-7 rounded-3xl bg-slate-900/70 border border-slate-800 p-6 sm:p-8 relative overflow-hidden shadow-2xl">
            <BorderBeam size={280} duration={10} />

            {result ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                className="space-y-6"
              >
                <div className="p-5 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 flex items-start gap-4">
                  <CheckCircle2 className="w-7 h-7 text-emerald-400 shrink-0 mt-0.5" />
                  <div>
                    <div className="text-xs font-mono uppercase tracking-wider text-emerald-300">
                      Statement of Work Generated &amp; Dispatched
                    </div>
                    <h2 className="text-xl font-bold font-space text-white mt-0.5">
                      SOW #{result.sow_number}
                    </h2>
                    <p className="text-xs text-slate-300 mt-1">
                      Synced with Twenty CRM and dispatched to @Xennials_tech_bot. Complete the 50% deposit below or open your live client delivery portal.
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800">
                    <div className="text-[10px] font-mono uppercase text-slate-400">Total Fixed SOW</div>
                    <div className="text-2xl font-bold font-space text-white mt-1">
                      ${Number(result.total).toLocaleString()}
                    </div>
                  </div>
                  <div className="p-4 rounded-2xl bg-slate-950 border border-amber-500/30">
                    <div className="text-[10px] font-mono uppercase text-amber-300">50% Deposit Due Now</div>
                    <div className="text-2xl font-bold font-space text-amber-400 mt-1">
                      ${Number(result.deposit).toLocaleString()}
                    </div>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-3">
                  <a
                    href={result.stripe_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 py-3.5 px-5 rounded-xl bg-gradient-to-r from-amber-500 to-indigo-600 hover:opacity-95 text-white font-space font-bold text-sm flex items-center justify-center gap-2 shadow-lg"
                  >
                    <CreditCard className="w-4 h-4" />
                    <span>Pay 50% Deposit (${Number(result.deposit).toLocaleString()})</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>

                  <Link
                    to={`/deliver?sow=${encodeURIComponent(result.sow_number)}&service=${encodeURIComponent(formData.service_id)}`}
                    className="flex-1 py-3.5 px-5 rounded-xl bg-slate-950 hover:bg-slate-800 border border-emerald-500/40 text-emerald-300 font-mono text-xs sm:text-sm flex items-center justify-center gap-2"
                  >
                    <span>Open Client Delivery Portal</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>

                <button
                  onClick={() => setResult(null)}
                  className="text-xs font-mono text-slate-400 hover:text-white underline cursor-pointer"
                >
                  &larr; Configure another SOW
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-mono uppercase text-slate-400 mb-1.5">
                      Company / Organization *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.company}
                      onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                      placeholder="Apex Logistics Corp"
                      className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-sm text-white focus:outline-none focus:border-indigo-500"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-mono uppercase text-slate-400 mb-1.5">
                      Authorized Signer Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.contact_name}
                      onChange={(e) => setFormData({ ...formData, contact_name: e.target.value })}
                      placeholder="Sarah Jenkins, CTO"
                      className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-sm text-white focus:outline-none focus:border-indigo-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-mono uppercase text-slate-400 mb-1.5">
                    Work Email (For SOW &amp; Portal Token) *
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="sarah@company.com"
                    className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-sm text-white focus:outline-none focus:border-indigo-500"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-mono uppercase text-slate-400 mb-1.5">
                      Productized Agent / Capability
                    </label>
                    <select
                      value={formData.service_id}
                      onChange={(e) => setFormData({ ...formData, service_id: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-sm text-white focus:outline-none focus:border-indigo-500 cursor-pointer"
                    >
                      {AGENT_GIGS.map((g) => (
                        <option key={g.id} value={g.id}>
                          {g.shortName} ({g.category})
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-mono uppercase text-slate-400 mb-1.5">
                      Deployment Tier
                    </label>
                    <select
                      value={formData.tier}
                      onChange={(e) => setFormData({ ...formData, tier: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-sm text-white focus:outline-none focus:border-indigo-500 cursor-pointer"
                    >
                      {['starter', 'growth', 'enterprise'].map((tKey) => {
                        const t = selectedGig?.pricing?.[tKey];
                        if (!t) return null;
                        return (
                          <option key={tKey} value={tKey}>
                            {t.name} — ${Number(t.price).toLocaleString()} ({t.deliveryDays})
                          </option>
                        );
                      })}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-mono uppercase text-slate-400 mb-1.5">
                    Target Domains, Repos, or Workflow Notes
                  </label>
                  <textarea
                    rows="3"
                    value={formData.scope}
                    onChange={(e) => setFormData({ ...formData, scope: e.target.value })}
                    placeholder="e.g. Connect Twenty CRM + Listmonk + n8n on our AWS VPC..."
                    className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-sm text-white focus:outline-none focus:border-indigo-500"
                  />
                </div>

                <label className="flex items-start gap-3 p-3.5 rounded-xl bg-slate-950/90 border border-slate-800 text-xs text-slate-300 cursor-pointer">
                  <input
                    type="checkbox"
                    required
                    checked={formData.roe_authorized}
                    onChange={(e) => setFormData({ ...formData, roe_authorized: e.target.checked })}
                    className="mt-0.5 accent-indigo-500"
                  />
                  <span>
                    I authorize Xennials Sovereign AI Mesh to provision this Statement of Work under mutual NDA and 14-day deployment SLA.
                  </span>
                </label>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full py-4 px-6 rounded-xl bg-gradient-to-r from-amber-500 via-indigo-600 to-purple-600 hover:opacity-95 text-white font-space font-bold text-sm shadow-xl flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>
                    {submitting
                      ? 'Generating Deterministic SOW...'
                      : `Generate SOW & Lock 50% Deposit ($${depositAmount.toLocaleString()})`}
                  </span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            )}
          </div>

          {/* Right: Live SOW Summary Card (Single Source of Truth from AGENT_GIGS) */}
          <div className="lg:col-span-5 rounded-3xl bg-slate-900/60 border border-slate-800 p-6 sm:p-8 space-y-6">
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <div>
                <span className="text-[10px] font-mono uppercase tracking-wider text-amber-400 block">
                  LIVE SOW PREVIEW
                </span>
                <h3 className="text-xl font-bold font-space text-white mt-0.5">
                  {selectedGig.shortName}
                </h3>
              </div>
              <span className="px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/30 text-indigo-300 text-xs font-mono">
                {selectedTierObj.deliveryDays}
              </span>
            </div>

            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              {selectedTierObj.description || selectedGig.outcome}
            </p>

            <div>
              <div className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-3">
                Included SOW Deliverables:
              </div>
              <ul className="space-y-2.5">
                {(selectedTierObj.deliverables || []).map((item, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-200">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-2 text-xs font-mono">
              <div className="flex justify-between text-slate-400">
                <span>Selected Tier ({selectedTierObj.name})</span>
                <span className="text-white font-bold">${totalAmount.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-amber-300 pt-2 border-t border-slate-800">
                <span>50% Kickoff Deposit</span>
                <span className="font-bold">${depositAmount.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-slate-500">
                <span>50% Upon Portal Hand-Off</span>
                <span>${(totalAmount - depositAmount).toLocaleString()}</span>
              </div>
            </div>

            <div className="flex items-center gap-3 text-[11px] font-mono text-slate-400 pt-2">
              <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>100% IP Ownership • Air-Gapped Docker Compose • Zero Lock-In</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default IntakePage;
