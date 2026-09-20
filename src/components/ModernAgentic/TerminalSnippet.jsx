import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Terminal, Copy, Check, Sparkles, Code2, Server, Play } from 'lucide-react';
import BorderBeam from './BorderBeam';

const snippets = [
  {
    id: 'cli',
    label: 'Mesh CLI (1-Line)',
    lang: 'bash',
    code: `# 1. Install the Xennials Mesh CLI
curl -sL https://xennials.tech/install.sh | bash

# 2. Initialize local Ollama engine & FastAPI microservices
xennials mesh init --erp=odoo18 --models=qwen2.5

# 3. Start the autonomous swarm
docker-compose up -d`
  },
  {
    id: 'python',
    label: 'Python SDK',
    lang: 'python',
    code: `from xennials import SovereignMesh, OdooConnector

# Initialize zero-cloud local mesh
mesh = SovereignMesh(
    engine="ollama",
    model="qwen2.5:32b",
    erp=OdooConnector(url="http://localhost:8069", db="xennials_crm")
)

# Dispatch autonomous ledger reconciliation
result = mesh.dispatch(task="reconcile_invoices", confidence_threshold=0.99)
print(f"Reconciled {result.count} records in {result.latency_ms}ms")`
  },
  {
    id: 'docker',
    label: 'docker-compose.yml',
    lang: 'yaml',
    code: `version: '3.8'
services:
  hermes-mesh:
    image: xennials/hermes-router:latest
    ports: ["8787:8787"]
    environment:
      - OLLAMA_HOST=http://ollama:11434
      - ODOO_URL=http://odoo:8069
    deploy:
      resources:
        reservations:
          devices: [{ capabilities: ["gpu"] }]`
  }
];

const TerminalSnippet = () => {
  const [activeTab, setActiveTab] = useState(0);
  const [copied, setCopied] = useState(false);

  const current = snippets[activeTab];

  const handleCopy = () => {
    navigator.clipboard.writeText(current.code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="relative rounded-2xl bg-[#090d1a] border border-indigo-500/30 shadow-2xl overflow-hidden font-mono text-xs">
      <BorderBeam color="from-indigo-500 via-amber-400 to-cyan-400" duration={6} />

      {/* Terminal Top Window Bar */}
      <div className="flex items-center justify-between px-4 py-3 bg-slate-950/80 border-b border-white/10">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-rose-500/80" />
          <div className="w-3 h-3 rounded-full bg-amber-500/80" />
          <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
          <span className="text-[11px] text-slate-400 ml-2 flex items-center gap-1.5 font-mono">
            <Terminal className="w-3.5 h-3.5 text-indigo-400" />
            xennials-terminal — bash
          </span>
        </div>

        {/* Copy Button */}
        <button
          onClick={handleCopy}
          className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] transition-all duration-200 border ${
            copied
              ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40 shadow-sm shadow-emerald-500/30'
              : 'bg-white/5 hover:bg-white/10 text-slate-300 border-white/10'
          }`}
        >
          {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
          <span>{copied ? 'Copied to Clipboard!' : 'Copy Snippet'}</span>
        </button>
      </div>

      {/* Language / Tab Selector */}
      <div className="flex border-b border-white/5 bg-slate-950/40 px-3 pt-2 gap-1 overflow-x-auto">
        {snippets.map((snip, idx) => (
          <button
            key={snip.id}
            onClick={() => setActiveTab(idx)}
            className={`px-3 py-1.5 text-[11px] rounded-t-lg transition-colors flex items-center gap-1.5 ${
              activeTab === idx
                ? 'bg-[#090d1a] text-indigo-300 border-t border-x border-indigo-500/30 font-semibold'
                : 'text-slate-500 hover:text-slate-300'
            }`}
          >
            <span>{snip.label}</span>
          </button>
        ))}
      </div>

      {/* Code Block Container */}
      <div className="p-4 sm:p-6 overflow-x-auto bg-[#070a13]/90 text-slate-200 leading-relaxed min-h-[160px]">
        <pre className="text-xs sm:text-[13px] font-mono">
          <code>
            {current.code.split('\n').map((line, idx) => {
              const isComment = line.trim().startsWith('#');
              const isCommand = line.trim().startsWith('curl') || line.trim().startsWith('xennials') || line.trim().startsWith('docker');
              return (
                <div key={idx} className="table-row">
                  <span className="table-cell select-none text-slate-600 pr-4 text-right">{idx + 1}</span>
                  <span className={`table-cell ${isComment ? 'text-slate-500 italic' : isCommand ? 'text-indigo-300 font-semibold' : 'text-slate-200'}`}>
                    {line}
                  </span>
                </div>
              );
            })}
          </code>
        </pre>
      </div>

      {/* Terminal Footer Indicator */}
      <div className="flex items-center justify-between px-4 py-2 bg-slate-950/90 border-t border-white/5 text-[10px] text-slate-500">
        <span className="flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
          Zero Cloud Egress Guaranteed
        </span>
        <span>Local Execution: &lt; 50ms</span>
      </div>
    </div>
  );
};

export default TerminalSnippet;
