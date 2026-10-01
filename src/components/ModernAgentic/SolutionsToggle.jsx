import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Truck, 
  ShoppingBag, 
  HeartPulse, 
  Landmark, 
  CheckCircle2, 
  ArrowRight, 
  Sparkles,
  Film,
  Code2,
  Copy,
  Check
} from 'lucide-react';
import BorderBeam from './BorderBeam';

const industries = [
  {
    id: 'logistics',
    name: 'Logistics & Freight',
    tagline: 'Autonomous Supply Chain & Dock Friction Elimination',
    icon: Truck,
    badgeColor: 'text-amber-400 bg-amber-500/10 border-amber-500/20',
    painPoint: 'Manual Bill of Lading (BOL) re-keying, human dispatcher phone tags, and slow inventory reconciliations causing dock detention penalties.',
    solutionArchitecture: 'Air-gapped VisionOCR model (Qwen 2.5 32B) reads paper dock receipts, automatically resolves carriers, calculates dimensional weight, and posts stock quants to Odoo 18 in 38ms.',
    keyFeatures: [
      'Automated Bill of Lading & Waybill PDF Extraction',
      'Dynamic LTL Dispatcher Routing without Phone Tag',
      'Instant Odoo 18 Stock Quant & Warehouse Picking sync',
      'Zero-Detention automated gate check-in & check-out'
    ],
    videoSrc: '/videos/project-apex-logistics.mp4',
    codeSnippet: `// 1. Ingest BOL Scan from Terminal Scanner
const bol = await Hermes.vision.extract({
  image: request.files['bol_receipt.pdf'],
  model: 'qwen2.5:32b-vision'
});

// 2. Dispatch autonomous route optimization
const dispatch = await Hermes.dispatch({
  carrier: bol.carrier_code,
  pallets: bol.pallet_count,
  destination: bol.destination_zip
});

// 3. Post to Odoo 18 Inventory
await Odoo.stock.picking.create({
  origin: bol.tracking_number,
  scheduled_date: dispatch.eta
});`,
    metricHighlight: '38ms Odoo Post Time'
  },
  {
    id: 'saas-ecommerce',
    name: 'B2B SaaS & E-Commerce',
    tagline: 'High-Volume Lead Qualification & 3-Way Billing Reconciliation',
    icon: ShoppingBag,
    badgeColor: 'text-cyan-400 bg-cyan-500/10 border-cyan-500/20',
    painPoint: 'Lost revenue from uncollected chargebacks, slow Tier-1 customer support triage, and desynchronized Stripe vs Odoo invoices.',
    solutionArchitecture: 'Autonomous customer intake swarm triages 500+ inbound requests per minute, enriches CRM opportunities, and executes three-way invoice matching across bank feeds.',
    keyFeatures: [
      'Sub-50ms lead qualification & AI agent scoring',
      '3-Way Stripe, Bank Feeds, and Odoo Ledger sync',
      'Zero-human latency Tier-1 technical customer resolution',
      'Automated SaaS churn prediction & renewal agent workflows'
    ],
    videoSrc: '/videos/project-techstarz101-mesh.mp4',
    codeSnippet: `// Inbound Customer Event Listener
Hermes.on('lead.inbound', async (lead) => {
  // Autonomous qualification & enrichment
  const score = await Hermes.evaluate(lead.requirements);
  
  if (score.is_enterprise) {
    await Odoo.crm.lead.create({
      name: \`[High-Value] \${lead.company}\`,
      expected_revenue: score.projected_mrr * 12
    });
    await Telegram.alert(\`🔥 Enterprise Lead: \${lead.company}\`);
  }
});`,
    metricHighlight: '99.8% Auto-Reconciliation'
  },
  {
    id: 'healthcare',
    name: 'Healthcare & MedTech',
    tagline: 'HIPAA-Compliant Zero-Cloud Clinical Data Intelligence',
    icon: HeartPulse,
    badgeColor: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20',
    painPoint: 'Strict HIPAA laws preventing cloud LLM usage, multi-week audit timelines, and physician burnout from manual EHR documentation.',
    solutionArchitecture: 'Air-gapped on-premise SLM inference stack running inside isolated hospital VPCs. Extracts clinical notes and clinical trial eligibility with zero cloud egress.',
    keyFeatures: [
      '100% On-Premise Air-Gapped Medical LLM Execution',
      'Zero Cloud Retention (ZCR) with Hardware KMS Enclave',
      'Automated Doctor-Patient Encounter Summarization',
      'Clinical Trial Patient Inclusion & Phenotype Matching'
    ],
    videoSrc: '/videos/project-solstice-health.mp4',
    codeSnippet: `// On-Premise Air-Gapped Clinical Note Processing
const clinicalSummary = await LocalMedicalLLM.infer({
  transcript: encryptedEHRRecord,
  kms_key_id: "hospital-vault-01",
  zdr_enforce: true // Zero Data Retention
});

// Match clinical trial parameters locally
const trialMatches = await ChromaDB.query({
  vector: clinicalSummary.icd10_embeddings,
  filter: { status: "recruiting_active" }
});`,
    metricHighlight: '0.00 Bytes Cloud Egress'
  },
  {
    id: 'finance',
    name: 'Financial Advisory & CPA',
    tagline: 'Automated Invoice Ledgering & Tax Audit Vaulting',
    icon: Landmark,
    badgeColor: 'text-indigo-400 bg-indigo-500/10 border-indigo-500/20',
    painPoint: 'Tedious 1099/K-1 spreadsheet collation, human entry errors in general ledgers, and costly third-party OCR software licenses.',
    solutionArchitecture: 'Deterministic OCR and LLM reasoning pipeline extracts line items, validates tax IDs against IRS databases, and automatically balances Odoo 18 journal entries.',
    keyFeatures: [
      'Deterministic OCR for 1099s, K-1s, and Complex W-2s',
      'Automated Double-Entry Journaling in Odoo 18 General Ledger',
      'Mathematical Verification & Anomaly Detection Enclave',
      'Cryptographically Verifiable Audit Trail Generation'
    ],
    videoSrc: '/videos/project-veritas-financial.mp4',
    codeSnippet: `// Extract and Balance General Ledger Entries
const parsedInvoice = await Hermes.ocr.parseInvoice(doc);

if (parsedInvoice.debits === parsedInvoice.credits) {
  await Odoo.account.move.post({
    journal_id: 'Vendor_Bills',
    invoice_line_ids: parsedInvoice.lines,
    auto_reconcile: true
  });
}`,
    metricHighlight: '100% Balanced Books'
  }
];

const SolutionsToggle = () => {
  const [selectedIndustry, setSelectedIndustry] = useState(industries[0]);
  const [viewMode, setViewMode] = useState('video'); // 'video' | 'code'
  const [copiedCode, setCopiedCode] = useState(false);

  const handleCopyCode = () => {
    navigator.clipboard.writeText(selectedIndustry.codeSnippet);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2000);
  };

  return (
    <section id="solutions" className="relative py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Background Glow */}
      <div className="absolute top-1/3 left-1/4 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />

      {/* Header */}
      <div className="text-center max-w-3xl mx-auto mb-14">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-300 text-xs font-mono uppercase tracking-wider mb-4">
          <Sparkles className="w-3.5 h-3.5" />
          Pre-Built Industry Templates
        </div>
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-space text-white tracking-tight mb-4">
          Engineered For Your <br className="hidden sm:inline" />
          <span className="gradient-text-gold">Exact Operational Domain</span>
        </h2>
        <p className="text-slate-400 text-base sm:text-lg">
          Switch industries to preview how our sovereign agent mesh solves domain-specific bottlenecks with sub-50ms deterministic accuracy.
        </p>
      </div>

      {/* Industry Tabs Selector */}
      <div className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-12">
        {industries.map((ind) => {
          const IconComponent = ind.icon;
          const isSelected = selectedIndustry.id === ind.id;
          return (
            <button
              key={ind.id}
              onClick={() => setSelectedIndustry(ind)}
              className={`flex items-center gap-2 px-4 sm:px-6 py-3 rounded-2xl font-space text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer ${
                isSelected
                  ? 'bg-gradient-to-r from-indigo-600 to-indigo-700 text-white shadow-lg shadow-indigo-600/30 border border-indigo-400/40 scale-102'
                  : 'bg-slate-900/80 hover:bg-slate-800 text-slate-300 border border-white/10 hover:border-white/20'
              }`}
            >
              <IconComponent className={`w-4 h-4 ${isSelected ? 'text-amber-300' : 'text-slate-400'}`} />
              <span>{ind.name}</span>
            </button>
          );
        })}
      </div>

      {/* Dynamic Industry Template Card */}
      <div className="relative rounded-3xl bg-slate-900/90 border border-white/10 p-6 sm:p-10 lg:p-12 shadow-2xl backdrop-blur-2xl overflow-hidden">
        <BorderBeam color="from-amber-400 via-indigo-500 to-cyan-400" duration={8} />

        <AnimatePresence mode="wait">
          <motion.div
            key={selectedIndustry.id}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.3 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center"
          >
            {/* Left Column: Solution Details */}
            <div className="lg:col-span-6 space-y-6">
              <div>
                <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-medium border mb-3 ${selectedIndustry.badgeColor}`}>
                  {selectedIndustry.name} Solution Blueprint
                </span>
                <h3 className="text-2xl sm:text-3xl font-bold font-space text-white mb-2">
                  {selectedIndustry.tagline}
                </h3>
              </div>

              {/* The Problem / Pain Point */}
              <div className="p-4 rounded-xl bg-rose-500/5 border border-rose-500/20 text-xs text-rose-200 font-mono leading-relaxed">
                <span className="text-rose-400 font-bold uppercase block mb-1">Bottleneck Eliminated:</span>
                {selectedIndustry.painPoint}
              </div>

              {/* The Solution */}
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                {selectedIndustry.solutionArchitecture}
              </p>

              {/* Key Features List */}
              <div className="space-y-2.5 pt-1">
                {selectedIndustry.keyFeatures.map((feat, i) => (
                  <div key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-300">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>

              <div className="pt-2">
                <a
                  href="#booking"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-mono text-xs font-bold transition-colors shadow-lg shadow-indigo-600/25"
                >
                  <span>Deploy {selectedIndustry.name} Mesh</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Right Column: MP4 Video Window (with Code Toggle) */}
            <div className="lg:col-span-6">
              <div className="rounded-2xl bg-[#060913] border border-indigo-500/30 overflow-hidden shadow-2xl font-mono text-xs">
                {/* Code Window Header with Video / Code Switcher */}
                <div className="flex items-center justify-between px-4 py-3 bg-slate-950 border-b border-white/10">
                  <div className="flex items-center gap-2">
                    <div className="w-2.5 h-2.5 rounded-full bg-rose-500" />
                    <div className="w-2.5 h-2.5 rounded-full bg-amber-500" />
                    <div className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                    <span className="text-slate-400 ml-2 text-[11px] hidden sm:inline">
                      {selectedIndustry.id}-mesh.ts
                    </span>
                  </div>

                  {/* View Mode Switcher */}
                  <div className="flex items-center gap-2">
                    <div className="flex items-center bg-slate-900 p-0.5 rounded-lg border border-white/10">
                      <button
                        type="button"
                        onClick={() => setViewMode('video')}
                        className={`flex items-center gap-1 px-2.5 py-1 rounded-md text-[10px] font-mono transition-all cursor-pointer ${
                          viewMode === 'video'
                            ? 'bg-indigo-600 text-white font-bold shadow-sm'
                            : 'text-slate-400 hover:text-white'
                        }`}
                      >
                        <Film className="w-3 h-3" />
                        <span>Live MP4</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setViewMode('code')}
                        className={`flex items-center gap-1 px-2.5 py-1 rounded-md text-[10px] font-mono transition-all cursor-pointer ${
                          viewMode === 'code'
                            ? 'bg-indigo-600 text-white font-bold shadow-sm'
                            : 'text-slate-400 hover:text-white'
                        }`}
                      >
                        <Code2 className="w-3 h-3" />
                        <span>Code</span>
                      </button>
                    </div>

                    <span className="px-2 py-0.5 rounded bg-amber-500/10 text-amber-300 border border-amber-500/20 text-[10px]">
                      {selectedIndustry.metricHighlight}
                    </span>
                  </div>
                </div>

                {/* Window Body: Video vs Code */}
                {viewMode === 'video' ? (
                  <div className="relative aspect-video w-full bg-black overflow-hidden flex items-center justify-center group">
                    <video
                      key={selectedIndustry.id}
                      src={selectedIndustry.videoSrc}
                      autoPlay
                      muted
                      loop
                      playsInline
                      preload="metadata"
                      className="hero-bg w-full h-full object-cover"
                    />

                    {/* Subtle bottom badge */}
                    <div className="absolute bottom-3 left-3 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-slate-950/80 backdrop-blur-md border border-white/10 text-[10px] text-slate-300 shadow-lg pointer-events-none">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                      <span>{selectedIndustry.name} Swarm Active</span>
                    </div>
                  </div>
                ) : (
                  <div>
                    <div className="p-4 sm:p-6 overflow-x-auto text-slate-300 leading-relaxed max-h-[340px]">
                      <pre className="text-xs font-mono">
                        <code>
                          {selectedIndustry.codeSnippet.split('\n').map((line, idx) => (
                            <div key={idx} className="table-row">
                              <span className="table-cell select-none text-slate-600 pr-4 text-right">{idx + 1}</span>
                              <span className={`table-cell ${line.trim().startsWith('//') ? 'text-slate-500 italic' : line.includes('Hermes') || line.includes('Odoo') ? 'text-indigo-300' : 'text-slate-200'}`}>
                                {line}
                              </span>
                            </div>
                          ))}
                        </code>
                      </pre>
                    </div>
                    <div className="px-4 py-2 bg-slate-950 border-t border-white/10 flex justify-end">
                      <button
                        type="button"
                        onClick={handleCopyCode}
                        className="flex items-center gap-1.5 px-3 py-1 rounded-lg bg-white/5 hover:bg-white/10 text-slate-300 text-[11px] font-mono border border-white/10 transition-colors cursor-pointer"
                      >
                        {copiedCode ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                        <span>{copiedCode ? 'Copied' : 'Copy Snippet'}</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>

          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
};

export default SolutionsToggle;
