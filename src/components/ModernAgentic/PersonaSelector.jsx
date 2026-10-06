import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Flame, Compass, Shield, Rocket, Zap, ArrowRight } from 'lucide-react';
import BorderBeam from './BorderBeam';
import TerminalSnippet from './TerminalSnippet';

const personas = [
  {
    id: 'rebel',
    label: 'Open-Source',
    name: 'The Open-Source Rebel',
    roleTag: 'ANTI-SAAS & DATA FREEDOM',
    icon: Flame,
    color: 'emerald',
    badgeClass: 'bg-emerald-500/10 text-emerald-300 border-emerald-500/30',
    headline: 'Stop Renting Your Company’s Intelligence.',
    subtext: 'Why pay top dollar to hand your proprietary workflows over to big tech? Run cutting-edge open-source models (Llama 3.3, Qwen 2.5) locally on your own iron. Zero per-seat SaaS tax. Zero data harvesting.',
    quote: 'Your data is paying for their next venture round. Run local instead.',
    techFocus: ['Ollama Local Engine', 'Air-Gapped SLMs', 'Self-Hosted n8n & Activepieces'],
    metrics: [
      { label: 'Cloud API Cost', val: '$0 / month' },
      { label: 'Vendor Lock-in', val: '0%' },
      { label: 'Data Egress', val: '0 KB' },
    ],
    snippets: [
      {
        id: 'cli',
        label: 'Mesh CLI (1-Line)',
        lang: 'bash',
        lines: [
          { type: 'comment', text: '# 1. Install the Xennials Mesh CLI' },
          { type: 'command', text: 'curl -sL https://techstarz101.com/install.sh | bash' },
          { type: 'blank', text: '' },
          { type: 'comment', text: '# 2. Initialize local Ollama engine & FastAPI microse' },
          { type: 'command', text: '  xennials mesh init --erp=odoo18 --models=qwen2.5' },
          { type: 'code', text: '}' },
          { type: 'blank', text: '' },
          { type: 'comment', text: '# 3. Start the autonomous swarm' },
          { type: 'command', text: '  docker-compose up -d' },
          { type: 'code', text: '}' }
        ],
        raw: `# 1. Install the Xennials Mesh CLI\ncurl -sL https://techstarz101.com/install.sh | bash\n\n# 2. Initialize local Ollama engine & FastAPI microservices\nxennials mesh init --erp=odoo18 --models=qwen2.5\n\n# 3. Start the autonomous swarm\ndocker-compose up -d`
      },
      {
        id: 'python',
        label: 'Python SDK',
        lang: 'python',
        lines: [
          { type: 'comment', text: '# Sovereign Python SDK & In-Memory Pipeline' },
          { type: 'command', text: 'from xennials import SovereignMesh, OdooConnector' },
          { type: 'blank', text: '' },
          { type: 'comment', text: '# Initialize zero-cloud local mesh' },
          { type: 'command', text: 'mesh = SovereignMesh(engine="ollama", model="qwen2.5:32b")' },
          { type: 'command', text: 'erp = OdooConnector(url="http://localhost:8069", db="xennials")' },
          { type: 'blank', text: '' },
          { type: 'comment', text: '# Dispatch autonomous ledger reconciliation' },
          { type: 'command', text: 'result = mesh.dispatch(task="reconcile_invoices", confidence=0.99)' },
          { type: 'code', text: 'print(f"Reconciled {result.count} in {result.latency_ms}ms")' }
        ],
        raw: `from xennials import SovereignMesh, OdooConnector\n\nmesh = SovereignMesh(engine="ollama", model="qwen2.5:32b")\nerp = OdooConnector(url="http://localhost:8069", db="xennials")\n\nresult = mesh.dispatch(task="reconcile_invoices", confidence=0.99)\nprint(f"Reconciled {result.count} in {result.latency_ms}ms")`
      },
      {
        id: 'docker',
        label: 'docker-compose.yml',
        lang: 'yaml',
        lines: [
          { type: 'comment', text: '# Air-Gapped High-Performance Local Stack' },
          { type: 'command', text: "version: '3.8'" },
          { type: 'command', text: 'services:' },
          { type: 'command', text: '  hermes-mesh:' },
          { type: 'command', text: '    image: xennials/hermes-router:latest' },
          { type: 'command', text: '    ports: ["8787:8787"]' },
          { type: 'command', text: '    environment:' },
          { type: 'command', text: '      - OLLAMA_HOST=http://ollama:11434' },
          { type: 'command', text: '      - ODOO_URL=http://odoo:8069' },
          { type: 'command', text: '    deploy:' },
          { type: 'command', text: '      resources:' },
          { type: 'command', text: '        reservations:' },
          { type: 'command', text: '          devices: [{ capabilities: ["gpu"] }]' }
        ],
        raw: `version: '3.8'\nservices:\n  hermes-mesh:\n    image: xennials/hermes-router:latest\n    ports: ["8787:8787"]\n    environment:\n      - OLLAMA_HOST=http://ollama:11434\n      - ODOO_URL=http://odoo:8069\n    deploy:\n      resources:\n        reservations:\n          devices: [{ capabilities: ["gpu"] }]`
      }
    ]
  },
  {
    id: 'architect',
    label: 'Digital',
    name: 'The Digital Architect',
    roleTag: 'SYSTEMS & CODE CRAFTSMANSHIP',
    icon: Compass,
    color: 'cyan',
    badgeClass: 'bg-cyan-500/10 text-cyan-300 border-cyan-500/30',
    headline: 'Precision Multi-Agent Nervous Systems.',
    subtext: 'No brittle prompt wrappers or generic chatbots. We engineer deterministic, self-healing multi-agent workflows with Hermes Agent orchestration, semantic vector routing, and native Odoo 18 ERP integration.',
    quote: 'Building custom AI infrastructure that fits your business like a glove.',
    techFocus: ['Hermes Agent Core', 'Odoo 18 Multi-Sync', 'Deterministic JSON Schema'],
    metrics: [
      { label: 'Execution Latency', val: '< 38ms' },
      { label: 'Failover Routing', val: '100% Active' },
      { label: 'Connector Support', val: 'REST / GraphQL / gRPC' },
    ],
    snippets: [
      {
        id: 'orchestrator',
        label: 'HermesMesh.ts',
        lang: 'typescript',
        lines: [
          { type: 'comment', text: '// Deterministic multi-agent swarm router' },
          { type: 'command', text: 'import { HermesMesh, RoutingStrategy } from "@xennials/core";' },
          { type: 'blank', text: '' },
          { type: 'command', text: 'export const mesh = new HermesMesh({' },
          { type: 'command', text: '  strategy: RoutingStrategy.LATENCY_OPTIMAL,' },
          { type: 'command', text: '  failoverTiers: ["groq-llama3", "gemini-flash", "local-qwen"],' },
          { type: 'command', text: '  maxP99LatencyMs: 45,' },
          { type: 'code', text: '});' },
          { type: 'blank', text: '' },
          { type: 'comment', text: '// Dispatch stateful workflow with schema contract' },
          { type: 'command', text: 'await mesh.dispatchPipeline("invoice_extraction", payload);' }
        ],
        raw: `import { HermesMesh, RoutingStrategy } from "@xennials/core";\n\nexport const mesh = new HermesMesh({\n  strategy: RoutingStrategy.LATENCY_OPTIMAL,\n  failoverTiers: ["groq-llama3", "gemini-flash", "local-qwen"],\n  maxP99LatencyMs: 45,\n});\n\nawait mesh.dispatchPipeline("invoice_extraction", payload);`
      },
      {
        id: 'odoo',
        label: 'OdooSync.py',
        lang: 'python',
        lines: [
          { type: 'comment', text: '# Odoo 18 JSON-RPC Fast Connector' },
          { type: 'command', text: 'from xennials.odoo import OdooSyncClient' },
          { type: 'blank', text: '' },
          { type: 'command', text: 'client = OdooSyncClient(protocol="jsonrpc+tls")' },
          { type: 'command', text: 'await client.reconcile_invoices(batch_size=500, verify_tax=True)' },
          { type: 'comment', text: '# Zero human manual data entry verified' },
          { type: 'code', text: 'print("Ledger balanced with zero discrepancy.")' }
        ],
        raw: `from xennials.odoo import OdooSyncClient\n\nclient = OdooSyncClient(protocol="jsonrpc+tls")\nawait client.reconcile_invoices(batch_size=500, verify_tax=True)\nprint("Ledger balanced with zero discrepancy.")`
      }
    ]
  },
  {
    id: 'ciso',
    label: "CISO's",
    name: "The CISO's Secret Weapon",
    roleTag: 'ZERO-TRUST & REGULATORY COMPLIANCE',
    icon: Shield,
    color: 'indigo',
    badgeClass: 'bg-indigo-500/10 text-indigo-300 border-indigo-500/30',
    headline: 'Absolute Data Sovereignty. Zero Cloud Leakage.',
    subtext: 'Eliminate shadow AI risk before it becomes a compliance disaster. We deploy air-gapped, zero-data-retention AI architectures behind your firewall, backed by AES-256 KMS encryption and tamper-proof cryptographic audit trails.',
    quote: 'True enterprise security begins where the public cloud boundary ends.',
    techFocus: ['Air-Gapped Private VPC', 'Zero Data Retention (ZDR)', 'Granular SAML / OIDC RBAC'],
    metrics: [
      { label: 'Compliance', val: 'SOC 2 / HIPAA / GDPR' },
      { label: 'Encryption', val: 'AES-256-GCM' },
      { label: 'Audit Logging', val: 'SHA-256 Hash Chains' },
    ],
    snippets: [
      {
        id: 'security_policy',
        label: 'zero-trust-policy.yaml',
        lang: 'yaml',
        lines: [
          { type: 'comment', text: '# Strict Zero-Egress Air-Gap Policy' },
          { type: 'command', text: 'apiVersion: security.xennials.io/v1' },
          { type: 'command', text: 'kind: EgressLockdown' },
          { type: 'command', text: 'spec:' },
          { type: 'command', text: '  allowPublicInternet: false' },
          { type: 'command', text: '  enforceZeroDataRetention: true' },
          { type: 'command', text: '  kmsKeyRing: "projects/internal/locations/global/keyRings/hsm"' },
          { type: 'command', text: '  cryptographicAuditHash: SHA-256-MERKLE-TREE' }
        ],
        raw: `apiVersion: security.xennials.io/v1\nkind: EgressLockdown\nspec:\n  allowPublicInternet: false\n  enforceZeroDataRetention: true\n  kmsKeyRing: "projects/internal/locations/global/keyRings/hsm"\n  cryptographicAuditHash: SHA-256-MERKLE-TREE`
      }
    ]
  },
  {
    id: 'futurist',
    label: 'Fractional',
    name: 'The Fractional AI Futurist',
    roleTag: 'HIGH-LEVERAGE OPERATIONAL SCALE',
    icon: Rocket,
    color: 'amber',
    badgeClass: 'bg-amber-500/10 text-amber-300 border-amber-500/30',
    headline: 'Scale Your Output, Not Your Headcount.',
    subtext: 'Unlock the operating leverage of a 20-person department with a 3-person agile core. Our autonomous agent mesh handles repetitive administration, document analysis, and triage so your team focuses on high-stakes strategy.',
    quote: 'The future belongs to lean teams with high operational leverage.',
    techFocus: ['Autonomous Fleet Delegation', 'Bayesian ROI Analytics', 'Fractional AI Leadership'],
    metrics: [
      { label: 'Productivity Lift', val: '+75% Target' },
      { label: 'Team Capacity', val: '10x Multiplier' },
      { label: 'Payback Period', val: '< 30 Days' },
    ],
    snippets: [
      {
        id: 'swarm',
        label: 'fleet-orchestrator.js',
        lang: 'javascript',
        lines: [
          { type: 'comment', text: '// Deploy autonomous multi-agent departmental swarm' },
          { type: 'command', text: 'import { SwarmFleet } from "@xennials/agent-swarm";' },
          { type: 'blank', text: '' },
          { type: 'command', text: 'const fleet = new SwarmFleet({' },
          { type: 'command', text: '  agents: ["SocialMediaManager", "GrowthMarketer", "LeadGenerator"],' },
          { type: 'command', text: '  concurrency: 32,' },
          { type: 'command', text: '  autoTriageExceptions: true,' },
          { type: 'code', text: '});' },
          { type: 'blank', text: '' },
          { type: 'comment', text: '// Continuous 24/7 background revenue operations' },
          { type: 'command', text: 'await fleet.startAutonomousLifecycle();' }
        ],
        raw: `import { SwarmFleet } from "@xennials/agent-swarm";\n\nconst fleet = new SwarmFleet({\n  agents: ["SocialMediaManager", "GrowthMarketer", "LeadGenerator"],\n  concurrency: 32,\n  autoTriageExceptions: true,\n});\n\nawait fleet.startAutonomousLifecycle();`
      }
    ]
  },
];

const PersonaSelector = () => {
  const [activePersona, setActivePersona] = useState(personas[0]);

  return (
    <div className="relative my-10 sm:my-16 p-4 sm:p-6 md:p-8 rounded-2xl sm:rounded-3xl bg-slate-900/70 backdrop-blur-2xl border border-white/10 shadow-2xl">
      <BorderBeam color="from-indigo-500 via-cyan-400 to-amber-400" duration={9} />

      {/* Header & Lens Selection Strip: Responsively Stacks on Mobile, Aligns on Tablet/Desktop */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-5 sm:pb-6 border-b border-white/10 mb-6 sm:mb-8">
        <div>
          <span className="text-[11px] sm:text-xs font-mono uppercase tracking-widest text-emerald-400 font-semibold block mb-1">
            BRAND PERSONA MATRIX • CHOOSE YOUR LENS
          </span>
          <h3 className="text-xl sm:text-2xl md:text-3xl font-bold font-space text-white">
            How Would You Like to Experience Xennials?
          </h3>
        </div>

        {/* Persona Pill Selector matching frame_001.jpg */}
        <div className="flex flex-wrap items-center gap-2">
          {personas.map((p) => {
            const Icon = p.icon;
            const isSelected = activePersona.id === p.id;
            return (
              <button
                key={p.id}
                onClick={() => setActivePersona(p)}
                type="button"
                className={`flex items-center gap-1.5 sm:gap-2 px-3 sm:px-3.5 py-1.5 sm:py-2 rounded-xl text-xs font-mono font-medium transition-all cursor-pointer ${
                  isSelected
                    ? `${p.badgeClass} shadow-lg shadow-black/40 scale-102 font-semibold`
                    : 'bg-slate-950/60 text-slate-400 border border-white/5 hover:text-white hover:border-white/15'
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${isSelected ? 'text-emerald-400 animate-pulse' : 'text-slate-400'}`} />
                <span>{p.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Dynamic Persona Content Pane */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activePersona.id}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.3 }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-start lg:items-center"
        >
          {/* Persona Pitch & Details (Left Column on Desktop, Top on Mobile/Tablet) */}
          <div className="lg:col-span-6 space-y-4 sm:space-y-5">
            <div className="flex items-center gap-3">
              <span className={`text-[10px] sm:text-[11px] font-mono uppercase tracking-wider px-3 py-1 rounded-full border font-bold ${activePersona.badgeClass}`}>
                {activePersona.roleTag}
              </span>
            </div>

            <h4 className="text-2xl sm:text-3xl md:text-4xl font-extrabold font-space text-white tracking-tight leading-tight">
              {activePersona.headline}
            </h4>

            <p className="text-slate-300 text-xs sm:text-sm md:text-base leading-relaxed font-sans">
              {activePersona.subtext}
            </p>

            {/* Blockquote matching frame_001.jpg */}
            <div className="p-3.5 sm:p-4 rounded-xl bg-slate-950/80 border border-white/10 text-xs sm:text-sm font-mono text-slate-300 italic shadow-inner">
              "{activePersona.quote}"
            </div>

            {/* Feature Pills matching frame_001.jpg */}
            <div className="flex flex-wrap gap-2 text-[11px] sm:text-xs font-mono">
              {activePersona.techFocus.map((tech, idx) => (
                <span
                  key={idx}
                  className="px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-lg bg-gradient-to-r from-red-500/10 to-amber-500/10 border border-red-500/30 text-red-300 flex items-center gap-1.5 shadow-sm"
                >
                  <Zap className="w-3 h-3 text-red-400" />
                  <span>{tech}</span>
                </span>
              ))}
            </div>

            {/* Benchmark Quick Summary */}
            <div className="grid grid-cols-3 gap-2 sm:gap-3 pt-2">
              {activePersona.metrics.map((m, idx) => (
                <div key={idx} className="p-2 sm:p-2.5 rounded-xl bg-white/5 border border-white/5 text-center">
                  <div className="text-[10px] text-slate-400 font-mono">{m.label}</div>
                  <div className="text-xs sm:text-sm font-bold font-mono text-white mt-0.5">{m.val}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Persona Interactive Terminal Card (Right Column on Desktop, Bottom on Mobile/Tablet) */}
          <div className="lg:col-span-6 w-full">
            <TerminalSnippet customSnippets={activePersona.snippets} />
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
};

export default PersonaSelector;
