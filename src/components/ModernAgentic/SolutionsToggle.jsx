import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Scale,
  ShieldCheck,
  Megaphone,
  Boxes,
  Factory,
  Building2,
  CheckCircle2, 
  ArrowRight, 
  Sparkles,
  Film,
  Code2,
  Copy,
  Check
} from 'lucide-react';
import BorderBeam from './BorderBeam';
import { mediaUrl } from '../../config/media';

const industries = [
  {
    id: 'law-firms',
    name: 'Law Firms & Legal Practices',
    tagline: 'Zero-Cloud Privilege Vault & Deposition Discovery Mesh',
    icon: Scale,
    badgeColor: 'text-amber-400 bg-amber-500/10 border-amber-500/20',
    painPoint: 'Paralegal billing burn on multi-thousand page discovery binders, subpoena collation, and ethics risks of exposing attorney-client privileged evidence to third-party cloud LLMs.',
    solutionArchitecture: 'Air-gapped on-premise SLM cluster parses bates-stamped PDF discovery bundles, tags contradictions across witness depositions, and drafts preliminary motions with 100% evidentiary privilege intact.',
    keyFeatures: [
      'Zero-Cloud Attorney-Client Privilege retention (100% local VM execution)',
      'Automated Bates-stamping & multi-deposition cross-examination matrix',
      'Privileged document redacting and court deadline docket sync',
      'Sub-minute motion draft synthesis with verifiable statutory citations'
    ],
    videoSrc: mediaUrl('/videos/enterprise-immutable-audit-trails.mp4'),
    codeSnippet: `// 1. Ingest Bates-Stamped Discovery PDF into Air-Gapped Vault
const discoveryDoc = await LocalLegalVault.ingest({
  file: request.files['deposition_bundle.pdf'],
  bates_range: 'PL-00421..PL-01180',
  client_privilege: true // Air-gapped: 0.00 bytes cloud egress
});

// 2. Identify Testimony Contradictions via Sovereign SLM
const crossExamMatrix = await LocalLegalVault.crossExamine({
  doc_id: discoveryDoc.id,
  witness: 'John Doe',
  prior_deposition_dates: ['2025-04-12', '2025-08-19']
});

// 3. Draft Verified Motion Outline with Statutory Citations
const motionDraft = await LocalLegalVault.draftMotion({
  type: 'MOTION_IN_LIMINE',
  grounds: crossExamMatrix.inconsistencies,
  jurisdiction: 'US_DIST_COURT_SDNY'
});`,
    metricHighlight: '100% Privilege Intact (0 Egress)'
  },
  {
    id: 'insurance-agencies',
    name: 'Insurance Agencies & Brokerages',
    tagline: 'Automated Policy Intake, ACORD Parsing & Loss Run Audits',
    icon: ShieldCheck,
    badgeColor: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20',
    painPoint: 'Carriers emailing unformatted policy decks, slow turnaround on ACORD 25/125 certificate re-keying, and days wasted manually auditing loss run history for commercial renewals.',
    solutionArchitecture: 'Deterministic OCR and local reasoning agents ingest PDF carrier declarations and loss run statements, cross-verify coverage exclusions, and compile comparative premium spreadsheets in seconds.',
    keyFeatures: [
      'Instant ACORD 25/125/130 certificate generation & validation',
      'Automated multi-carrier quote comparison & premium delta tables',
      'Loss-run statement parsing with algorithmic claim severity tagging',
      'Proactive 90-day renewal book audit & automated client reach-outs'
    ],
    videoSrc: mediaUrl('/videos/enterprise-soc2-iso27001.mp4'),
    codeSnippet: `// 1. Ingest Carrier PDF Loss Run Statements
const lossRunAudit = await InsuranceAgent.auditLossRuns({
  carrier_pdf: request.files['travelers_loss_runs.pdf'],
  policyholder: 'Apex Logistics LLC',
  lookback_years: 5
});

// 2. Extract and Populate ACORD 125 Application
const acord125 = await InsuranceAgent.generateAcord({
  form_type: 'ACORD_125_COMMERCIAL',
  prior_claims: lossRunAudit.total_incurred,
  coverage_limits: { general_liability: 2000000, umbrella: 5000000 }
});

// 3. Dispatch Multi-Carrier Renewal Comparison Sheet
await AgencyManagement.syncPolicyRenewal({
  account_id: 'ACT-8842',
  acord_package: acord125.pdf_buffer,
  alert_producer: 'Terrance Fisher'
});`,
    metricHighlight: '94% Faster Policy Intake'
  },
  {
    id: 'marketing-agencies',
    name: 'Marketing & Creative Agencies',
    tagline: 'Autonomous Multi-Channel Content Ops & Client Attribution Mesh',
    icon: Megaphone,
    badgeColor: 'text-indigo-400 bg-indigo-500/10 border-indigo-500/20',
    painPoint: 'Creative directors drowning in client approval back-and-forth, manual multi-channel ad copy adaptations, and disjointed client reporting across GA4, Meta, and LinkedIn.',
    solutionArchitecture: 'Autonomous creative orchestration mesh generates brand-governed copy variations, schedules asset queues across client channels via open-source tools, and delivers automated white-labeled ROI reports.',
    keyFeatures: [
      'Client brand-voice locked tone enforcement across all deliverables',
      'Autonomous multi-platform copy generation (Meta, LinkedIn, Email, Blog)',
      'Automated cross-network ROAS & CAC performance rollups',
      'Zero-touch client weekly performance debrief generation'
    ],
    videoSrc: mediaUrl('/videos/service-marketing-campaign.mp4'),
    codeSnippet: `// 1. Ingest Client Creative Brief & Tone Guardrails
const brief = await CreativeMesh.loadBrandRules({
  client: 'OmniGrowth Corp',
  forbidden_words: ['cheap', 'guaranteed'],
  target_audience: 'VP of Operations'
});

// 2. Synthesize High-Converting Ad Variants Across Channels
const campaignAssets = await CreativeMesh.generateCampaign({
  campaign_goal: 'B2B Demo Signups',
  angles: ['Cost Reduction', 'Local Sovereignty', 'Speed'],
  formats: ['linkedin_post', 'meta_ad_copy', 'cold_email_sequence']
});

// 3. Push to Client Staging Queue for 1-Click Approval
await StagingPortal.createQueue({
  client_id: 'CL-3901',
  assets: campaignAssets,
  auto_publish_on_approval: true
});`,
    metricHighlight: '12x Content Production Velocity'
  },
  {
    id: 'wholesale-distribution',
    name: 'Wholesale & B2B Distribution',
    tagline: 'BOL Extraction, Order Desk Autopilot & 3-Way ERP Reconciliation',
    icon: Boxes,
    badgeColor: 'text-cyan-400 bg-cyan-500/10 border-cyan-500/20',
    painPoint: 'Order desk staff re-typing emailed purchase orders, inaccurate freight dock manifests, and messy 3-way invoice-to-packing-slip discrepancies stalling cash flow.',
    solutionArchitecture: 'Local vision OCR extracts line items, quantities, and UPCs from unstructured customer purchase orders, auto-creates sales orders in Odoo 18 ERP, and validates incoming vendor invoices against warehouse dock receipts.',
    keyFeatures: [
      'Unstructured PDF/Email Purchase Order extraction directly to ERP',
      '3-Way matching between Purchase Order, Bill of Lading, and Vendor Bill',
      'Dynamic LTL freight rate comparison & automated carrier dispatch',
      'Automated stock quant adjustments & backorder notification agent'
    ],
    videoSrc: mediaUrl('/videos/project-apex-logistics.mp4'),
    codeSnippet: `// 1. Ingest Customer PO Email Attachment via Vision OCR
const parsedPO = await Hermes.vision.extract({
  image: request.files['customer_po_9921.pdf'],
  model: 'qwen2.5:32b-vision'
});

// 2. Create Verified Sales Order in Odoo 18 ERP
const salesOrder = await Odoo.sale.order.create({
  partner_id: parsedPO.customer_odoo_id,
  order_line: parsedPO.line_items.map(i => ({
    product_id: i.sku_code,
    product_uom_qty: i.quantity,
    price_unit: i.unit_price
  }))
});

// 3. Trigger Warehouse Picking & BOL Generation
await Odoo.stock.picking.action_confirm(salesOrder.picking_ids);`,
    metricHighlight: '38ms ERP Order Ingestion'
  },
  {
    id: 'manufacturing',
    name: 'Manufacturing & Industrial Plants',
    tagline: 'Floor IoT Anomaly Watchdog, Predictive Maintenance & BOM Tracking',
    icon: Factory,
    badgeColor: 'text-orange-400 bg-orange-500/10 border-orange-500/20',
    painPoint: 'Unplanned machinery downtime causing thousands per hour in halted shifts, delayed scrap tracking, and manual bill-of-materials (BOM) recalculations when supplier parts change.',
    solutionArchitecture: 'Lightweight local agents continuously monitor machine PLC telemetry and work orders, flagging thermal/vibration outliers before failure and auto-updating BOM inventory thresholds in local ERP.',
    keyFeatures: [
      'Edge telemetry vibration & heat anomaly detection with instant alerts',
      'Dynamic Bill of Materials (BOM) cost and component substitute tracking',
      'Work order scheduling & machine technician work-ticket autopilot',
      'Automated scrap rate analysis & ISO 9001 quality audit trail logs'
    ],
    videoSrc: mediaUrl('/videos/007_Solutions-Architecture-System-Integration_a.mp4'),
    codeSnippet: `// 1. Ingest PLC Edge Sensor Stream from Production Line 4
IndustrialWatchdog.onTelemetry(async (packet) => {
  if (packet.vibration_rms > THRESHOLD || packet.bearing_temp_c > 88) {
    // 2. Prevent Catastrophic Failure: Raise Immediate Maintenance Ticket
    const ticket = await Odoo.mrp.workorder.createTicket({
      workcenter_id: packet.machine_id,
      priority: 'CRITICAL',
      reason: \`Thermal spike detected: \${packet.bearing_temp_c}°C\`
    });
    
    // 3. Page Plant Floor Supervisor via Local Mesh Alert
    await AlertMesh.broadcastFloor(\`🚨 Machine 4 Bearing Alert - Shift Lead Dispatched\`);
  }
});`,
    metricHighlight: 'Zero Cloud Dependent Downtime'
  },
  {
    id: 'commercial-real-estate',
    name: 'Commercial Real Estate (CRE)',
    tagline: 'Autonomous Rent Roll Audits, OM Underwriting & Lease Abstracting',
    icon: Building2,
    badgeColor: 'text-purple-400 bg-purple-500/10 border-purple-500/20',
    painPoint: 'Associates burning 40+ hours per deal manually abstracting 80-page commercial leases, transcribing messy rent rolls into Argus/Excel, and building underwriting models.',
    solutionArchitecture: 'Specialized financial extraction agents parse commercial leases, extract escalation clauses, CAM charges, and termination options, and auto-populate pro-forma cash flow underwriting models.',
    keyFeatures: [
      'Deep 80+ page commercial lease abstraction with statutory covenant tagging',
      'Automated rent roll transcription with lease-up and expiry timeline charts',
      'Underwriting model pre-population (NOI, Cap Rate, Debt Yield)',
      'Automated tenant creditworthiness scoring & OM package generation'
    ],
    videoSrc: mediaUrl('/videos/project-techstarz101-mesh.mp4'),
    codeSnippet: `// 1. Ingest 85-Page Commercial Retail Lease
const leaseAbstract = await CREAgent.abstractLease({
  pdf: request.files['suite_400_master_lease.pdf'],
  extract_covenants: ['CAM_EXPENSES', 'BASE_RENT_ESCALATION', 'CO_TENANCY']
});

// 2. Parse Rent Roll & Reconcile Historical Receivables
const rentRollAudit = await CREAgent.auditRentRoll({
  excel_file: request.files['march_2026_rent_roll.xlsx'],
  scheduled_rent: leaseAbstract.current_base_rent
});

// 3. Output Pro-Forma Cash Flow Model & NOI Analysis
const proForma = await CREAgent.calculateUnderwriting({
  gross_potential_rent: rentRollAudit.total_annual_rent,
  vacancy_credit_loss: 0.05,
  operating_expenses: leaseAbstract.allocated_cam
});`,
    metricHighlight: '40 Hrs Saved Per Deal'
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
