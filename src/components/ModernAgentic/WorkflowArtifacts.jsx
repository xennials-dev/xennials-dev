import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Workflow, 
  Code2, 
  Eye, 
  Copy, 
  Check, 
  Play, 
  Sliders, 
  CheckCircle, 
  Rocket, 
  FileCode, 
  Sparkles,
  Film,
  Bot
} from 'lucide-react';
import BorderBeam from './BorderBeam';

export const WorkflowArtifacts = () => {
  const [activeTab, setActiveTab] = useState('lead_router');
  const [viewMode, setViewMode] = useState('preview'); // 'preview' | 'code' | 'video'
  const [copied, setCopied] = useState(false);

  const workflows = {
    lead_router: {
      title: 'Multi-Agent Lead Router & Qualification Engine',
      filename: 'LeadRouterEngine.tsx',
      icon: Sliders,
      videoSrc: mediaUrl('/videos/006_Prompt-Modern-3D-infographic-concept-showing-autom_a.mp4'),
      code: `// Multi-Agent Lead Router with Hermes & Odoo 18
import { HermesAgent, OdooClient } from '@xennials/agent-sdk';

export const leadRouter = new HermesAgent({
  name: 'LeadRouterAgent',
  model: 'anthropic/claude-3-5-sonnet',
  tools: ['odoo_crm_create', 'slack_notify', 'clearbit_enrich'],
  async onEvent(event) {
    const enriched = await this.tools.clearbit_enrich(event.payload.email);
    const score = await this.evaluateLeadScore(enriched);
    
    if (score >= 85) {
      await this.tools.odoo_crm_create({
        name: event.payload.company,
        expected_revenue: 15000,
        priority: '3',
      });
      await this.tools.slack_notify({ channel: '#high-ticket-leads' });
    }
    return { status: 'DISPATCHED', score, latencyMs: 34 };
  }
});`,
      preview: {
        type: 'Lead Qualification',
        metrics: [
          { label: 'Ingest Rate', value: '1,400 leads/hr' },
          { label: 'Auto-Qualify Accuracy', value: '99.4%' },
          { label: 'ERP Sync Latency', value: '38ms' },
        ],
        steps: [
          'Webhook trigger receives customer payload',
          'DeepTutor semantic agent enriches domain & revenue profile',
          'Hermes multi-agent scores qualification confidence (Score: 94/100)',
          'Auto-creates Odoo 18 CRM Opportunity & alerts Slack channel',
        ],
      },
    },
    invoice_ocr: {
      title: 'Autonomous Invoice OCR & Ledger Reconciler',
      filename: 'InvoiceLedgerPipeline.ts',
      icon: FileCode,
      videoSrc: mediaUrl('/videos/005_AI-Automation-ROI-Analytics-Concept_a.mp4'),
      code: `// Autonomous Invoice OCR & General Ledger Reconciler
import { PaddleOCR, OdooAccounting } from '@xennials/core';

export async function processInvoiceBatch(invoices: Buffer[]) {
  const extracted = await PaddleOCR.extractStructured(invoices);
  const ledgerMatch = await OdooAccounting.matchPurchaseOrder({
    po_number: extracted.po_number,
    vendor: extracted.vendor_name,
    total_tax_inc: extracted.amount_total,
  });

  if (ledgerMatch.variance === 0) {
    return await OdooAccounting.postJournalEntry({
      journal: 'Vendor Bills',
      auto_reconcile: true,
    });
  }
  return { error: 'Variance detected. Flagged for review.' };
}`,
      preview: {
        type: 'Financial OCR & Reconciliation',
        metrics: [
          { label: 'Processing Speed', value: '1.4s / batch' },
          { label: 'Reconciliation', value: '100% Zero-Error' },
          { label: 'Overhead Saved', value: '$4,800 / mo' },
        ],
        steps: [
          'Inbound PDF/image invoice received via email or upload',
          'PaddleOCR extracts key-value pairs (PO#, Tax, Totals)',
          'Validates tax compliance and checks duplicate invoices',
          'Directly posts balanced journal entries to Odoo 18 Ledger',
        ],
      },
    },
    vector_search: {
      title: 'Enterprise Knowledge Semantic Vector RAG',
      filename: 'VectorRagEngine.py',
      icon: Sparkles,
      videoSrc: mediaUrl('/videos/004_Prompt-3D-isometric-illustration-of-a-futuristic-A_a.mp4'),
      code: `from xennials.rag import HybridVectorStore, Embeddings

rag_engine = HybridVectorStore(
    dimensions=1536,
    similarity_metric="cosine",
    reranker="cohere-rerank-v3"
)

async def query_knowledge_base(user_prompt: str):
    retrieved_docs = await rag_engine.hybrid_search(
        query=user_prompt,
        top_k=8,
        dense_weight=0.7,
        sparse_weight=0.3
    )
    return rag_engine.synthesize_grounded_response(
        query=user_prompt,
        context=retrieved_docs
    )`,
      preview: {
        type: 'Hybrid Semantic Vector Search',
        metrics: [
          { label: 'Retrieval Latency', value: '22ms' },
          { label: 'Embedding Model', value: 'Gemini Text-004' },
          { label: 'Reranker Precision', value: '98.7%' },
        ],
        steps: [
          'User query transformed into dense & sparse vector representations',
          'Hybrid search retrieves top-K documents across enterprise wikis',
          'Cohere reranker strips irrelevant fragments',
          'Synthesizes cited, grounded response with exact doc references',
        ],
      },
    },
    ai_employee: {
      title: 'Autonomous AI Employee & Hermes Daemon (Get a Quote)',
      filename: 'HermesAIEmployeeHarness.ts',
      icon: Bot,
      videoSrc: mediaUrl('/videos/002_Prompt-Abstract-high-tech-visual-of-an-autonomous-_a.mp4'),
      code: `// Autonomous AI Employee Fleet Harness (Orgo Cloud VM + Composio MCP)
import { HermesHarness, OrgoSandbox, ComposioMCP } from '@xennials/ai-employee';
import { mediaUrl } from '../../config/media';

export const aiEmployeeFleet = new HermesHarness({
  clientTier: 'Autonomous AI Employee Fleet (Unlimited Agents)',
  vmProvider: new OrgoSandbox({ snapshotRestoreSec: 45, isolation: 'strict-enclave' }),
  primaryModel: 'openai/gpt-5.5',
  fallbackModel: 'anthropic/claude-3-7-opus',
  mcpVault: new ComposioMCP({
    connectedApps: ['gmail', 'slack', 'google_calendar', 'notion', 'odoo_crm'],
    zeroCredentialStorage: true,
  }),
  identities: [
    { role: 'Executive Assistant', email: 'ea@company.agentmail.ai' },
    { role: 'Operations Coordinator', email: 'ops@company.agentmail.ai' },
  ],
  secondBrain: { engine: 'Obsidian', syncIntervalMinutes: 15 },
  watchdog: { autoRestartOnGatewayDrop: true, slaAlerts: 'operator@techstarz101.com' }
});`,
      preview: {
        type: 'Dedicated Autonomous AI Employee',
        metrics: [
          { label: 'Client Retainer', value: '$3,000/mo' },
          { label: 'Agents Included', value: 'Unlimited' },
          { label: 'VM Restore Speed', value: '< 60s Snapshot' },
        ],
        steps: [
          'Client VM instance spun up on Orgo isolated cloud computer',
          'Hermes Agent harness configured with GPT 5.5 and Composio MCP tools',
          'Dedicated Agent Mail address minted for independent correspondence',
          'Continuous Obsidian second-brain vault syncs company SOPs weekly',
        ],
      },
    },
  };

  const currentWf = workflows[activeTab];

  const handleCopy = () => {
    navigator.clipboard.writeText(currentWf.code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const steps = [
    { 
      num: '01', 
      title: 'Define', 
      desc: 'Describe agent objectives, tools, and guardrails in plain language.',
      video: mediaUrl('/assets/videos/workflow-step-01-define.mp4'),
      badge: 'Prompt Architecture'
    },
    { 
      num: '02', 
      title: 'Compose', 
      desc: 'Wire triggers, conditions, and subagent handoffs in the visual editor.',
      video: mediaUrl('/assets/videos/workflow-step-02-compose.mp4'),
      badge: 'Visual Subagent Graph'
    },
    { 
      num: '03', 
      title: 'Test', 
      desc: 'Execute sandboxed simulations and inspect decision traces in real-time.',
      video: mediaUrl('/assets/videos/workflow-step-03-test.mp4'),
      badge: 'Sandboxed Verification'
    },
    { 
      num: '04', 
      title: 'Deploy', 
      desc: 'Push globally in one click with auto-scaling and continuous health telemetry.',
      video: mediaUrl('/assets/videos/workflow-step-04-deploy.mp4'),
      badge: '1-Click Sovereign Fleet'
    },
  ];

  return (
    <section id="workflows" className="py-24 max-w-7xl mx-auto px-4 sm:px-6 relative">
      
      {/* 4-Step Lifecycle */}
      <div className="mb-20">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/60 border border-cyan-800/50 text-cyan-300 text-xs font-semibold uppercase tracking-wider mb-3">
            <Workflow className="w-3.5 h-3.5 text-cyan-400" />
            Execution Lifecycle
          </div>
          <h2 className="text-3xl sm:text-5xl font-bold font-space text-white tracking-tight mb-4">
            From Idea to Running Agent in <span className="gradient-text-cyan">Four Steps</span>.
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, idx) => (
            <motion.div
              key={step.num}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              whileHover={{ y: -4 }}
              className="glass-panel p-5 rounded-2xl border border-slate-800 relative group overflow-hidden flex flex-col justify-between"
            >
              {/* Top MP4 Video Infographic Preview */}
              <div className="relative w-full h-36 rounded-xl overflow-hidden mb-4 border border-cyan-500/20 bg-slate-950/80 shadow-md">
                <video
                  src={step.video}
                  autoPlay
                  loop
                  muted
                  playsInline
                  preload="metadata"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute top-2 left-2 px-2 py-0.5 rounded-full bg-slate-950/85 border border-cyan-500/40 text-[9px] font-mono text-cyan-300 backdrop-blur-md">
                  STEP {step.num}
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <div className="text-2xl font-bold font-space text-cyan-400 group-hover:text-cyan-300 transition-colors">
                    {step.num}
                  </div>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-cyan-950/60 text-cyan-300 border border-cyan-800/40">
                    {step.badge}
                  </span>
                </div>
                <h3 className="text-lg font-bold font-space text-white mb-1.5">{step.title}</h3>
                <p className="text-gray-400 text-xs leading-relaxed">{step.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Main Artifact Studio with Video 006 */}
      <div className="glass-panel rounded-3xl p-6 sm:p-10 border border-slate-800 shadow-2xl relative overflow-hidden">
        <BorderBeam size={320} duration={11} colorFrom="#06b6d4" colorTo="#6366f1" />

        {/* Video 006 MP4 Showcase Banner */}
        <div className="mb-8 relative rounded-2xl overflow-hidden border border-cyan-500/30 shadow-xl group bg-slate-950">
          <video
            autoPlay
            loop
            muted
            playsInline
            preload="metadata"
            className="w-full h-44 sm:h-64 object-cover opacity-90 group-hover:opacity-100 transition-opacity"
          >
            <source src={mediaUrl('/videos/006_Prompt-Modern-3D-infographic-concept-showing-autom_a.mp4')} type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-transparent to-transparent pointer-events-none" />
          <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-xs font-mono text-gray-300 pointer-events-none">
            <span className="text-cyan-300 flex items-center gap-2">
              <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
              Live 3D Automation Pipeline Execution
            </span>
            <span className="px-2.5 py-1 rounded-full bg-cyan-950/80 border border-cyan-800/40 text-[10px] text-cyan-300">
              Interactive Executable Artifacts
            </span>
          </div>
        </div>

        {/* Workflow Tabs */}
        <div className="flex items-center justify-center gap-3 flex-wrap mb-6">
          {Object.entries(workflows).map(([key, wf]) => {
            const Icon = wf.icon;
            const isActive = activeTab === key;
            return (
              <motion.button
                key={key}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setActiveTab(key)}
                className={`px-4 py-2.5 rounded-xl text-xs font-semibold flex items-center gap-2 transition-all ${
                  isActive
                    ? 'bg-cyan-600 text-white shadow-lg shadow-cyan-600/30 border border-cyan-400/50'
                    : 'bg-slate-900/80 border border-slate-700/80 text-gray-300 hover:text-white hover:border-slate-600'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{wf.title}</span>
              </motion.button>
            );
          })}
        </div>

        {/* Claude-Style Artifact Code / Preview Box */}
        <div className="bg-slate-950 rounded-2xl border border-slate-800 overflow-hidden shadow-2xl">
          
          {/* Header Bar */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-6 py-4 bg-slate-900/90 border-b border-slate-800">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-cyan-950/80 border border-cyan-500/30 flex items-center justify-center text-cyan-400 text-sm">
                <FileCode className="w-4 h-4" />
              </div>
              <div>
                <h4 className="text-xs sm:text-sm font-bold font-mono text-white">
                  {currentWf.filename}
                </h4>
                <p className="text-[11px] text-gray-400">{currentWf.title}</p>
              </div>
            </div>

            {/* Toggle Modes & Copy */}
            <div className="flex items-center gap-2">
              <div className="bg-slate-950 p-1 rounded-xl border border-slate-800 flex items-center">
                <button
                  onClick={() => setViewMode('preview')}
                  className={`px-3 py-1 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer ${
                    viewMode === 'preview'
                      ? 'bg-cyan-600 text-white shadow'
                      : 'text-gray-400 hover:text-white'
                  }`}
                >
                  <Eye className="w-3 h-3" />
                  <span>Preview</span>
                </button>
                <button
                  onClick={() => setViewMode('code')}
                  className={`px-3 py-1 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer ${
                    viewMode === 'code'
                      ? 'bg-cyan-600 text-white shadow'
                      : 'text-gray-400 hover:text-white'
                  }`}
                >
                  <Code2 className="w-3 h-3" />
                  <span>Source</span>
                </button>
                <button
                  onClick={() => setViewMode('video')}
                  className={`px-3 py-1 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer ${
                    viewMode === 'video'
                      ? 'bg-gradient-to-r from-amber-500 to-cyan-600 text-white shadow font-bold'
                      : 'text-gray-400 hover:text-white'
                  }`}
                >
                  <Film className="w-3 h-3 text-amber-300" />
                  <span>Live MP4 Feed</span>
                </button>
              </div>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleCopy}
                className="px-3 py-1.5 bg-slate-900 hover:bg-slate-800 border border-slate-700 rounded-xl text-xs text-gray-300 hover:text-white transition-all flex items-center gap-1.5 cursor-pointer"
                title="Copy Source Code"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'Copied' : 'Copy'}</span>
              </motion.button>
            </div>
          </div>

          {/* Body Area */}
          <div className="p-6">
            <AnimatePresence mode="wait">
              {viewMode === 'video' ? (
                <motion.div
                  key="video"
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.2 }}
                  className="space-y-4"
                >
                  <div className="relative aspect-video w-full rounded-2xl overflow-hidden bg-black border border-cyan-500/40 shadow-2xl">
                    <video
                      key={currentWf.videoSrc}
                      src={currentWf.videoSrc}
                      autoPlay
                      loop
                      muted
                      playsInline
                      preload="metadata"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-transparent to-transparent pointer-events-none" />
                    
                    {/* Live Badge Overlay */}
                    <div className="absolute top-3 left-3 flex items-center gap-2">
                      <span className="px-2.5 py-1 rounded bg-black/75 backdrop-blur-md border border-cyan-400/40 text-[11px] font-mono text-cyan-300 flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
                        {currentWf.title} • LIVE 1080P MP4
                      </span>
                    </div>

                    <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-xs font-mono text-slate-300 pointer-events-none bg-slate-950/80 backdrop-blur-md p-2.5 rounded-xl border border-white/10">
                      <span className="text-emerald-400 font-bold">Execution Engine: 0 Cloud Egress</span>
                      <span className="text-amber-300 font-bold">{currentWf.preview?.metrics?.[0]?.value || '100% Operational'}</span>
                    </div>
                  </div>
                </motion.div>
              ) : viewMode === 'preview' ? (
                <motion.div
                  key="preview"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                  className="space-y-6"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {currentWf.preview.metrics.map((m) => (
                      <div key={m.label} className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 text-center">
                        <div className="text-xl font-bold font-space text-cyan-400">{m.value}</div>
                        <div className="text-[11px] text-gray-400 font-mono mt-1">{m.label}</div>
                      </div>
                    ))}
                  </div>

                  <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800/80 space-y-2.5 font-mono text-xs text-gray-300">
                    <div className="text-[11px] font-bold text-gray-400 uppercase tracking-wider mb-2">
                      Execution Lifecycle Trace
                    </div>
                    {currentWf.preview.steps.map((step, sIdx) => (
                      <div key={sIdx} className="flex items-start gap-2.5">
                        <CheckCircle className="w-3.5 h-3.5 text-emerald-400 mt-0.5 shrink-0" />
                        <span>{step}</span>
                      </div>
                    ))}
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="code"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                  className="overflow-x-auto font-mono text-xs text-gray-300 max-h-[380px] overflow-y-auto"
                >
                  <pre className="leading-relaxed">
                    <code>{currentWf.code}</code>
                  </pre>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WorkflowArtifacts;
