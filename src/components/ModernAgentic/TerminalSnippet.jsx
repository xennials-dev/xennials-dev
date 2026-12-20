import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Terminal, Copy, Check, Sparkles, Film, Code2 } from 'lucide-react';
import BorderBeam from './BorderBeam';
import { mediaUrl } from '../../config/media';

const defaultSnippets = [
  {
    id: 'cli',
    label: 'Mesh CLI (1-Line)',
    lang: 'bash',
    lines: [
      { type: 'comment', text: '# 1. Install the Xennials Mesh CLI' },
      { type: 'command', text: 'curl -sL https://techstarz101.com/install.sh | bash' },
      { type: 'blank', text: '' },
      { type: 'comment', text: '# 2. Initialize local Ollama engine & FastAPI microservice' },
      { type: 'command', text: '  xennials mesh init --erp=odoo18 --models=qwen2.5' },
      { type: 'code', text: '}' },
      { type: 'blank', text: '' },
      { type: 'comment', text: '# 3. Start the autonomous swarm' },
      { type: 'command', text: '  docker-compose up -d' },
      { type: 'code', text: '}' }
    ],
    raw: `# 1. Install the Xennials Mesh CLI\ncurl -sL https://techstarz101.com/install.sh | bash\n\n# 2. Initialize local Ollama engine & FastAPI microservice\nxennials mesh init --erp=odoo18 --models=qwen2.5\n\n# 3. Start the autonomous swarm\ndocker-compose up -d`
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
];

const TerminalSnippet = ({ customSnippets }) => {
  const snippets = customSnippets || defaultSnippets;
  const [activeTab, setActiveTab] = useState(0);
  const [viewMode, setViewMode] = useState('code'); // 'code' | 'stream'
  const [copied, setCopied] = useState(false);

  const current = snippets[activeTab] || snippets[0];

  const handleCopy = () => {
    navigator.clipboard.writeText(current.raw);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="relative w-full rounded-2xl sm:rounded-3xl bg-[#090d1a]/95 border border-indigo-500/40 shadow-2xl overflow-hidden font-mono text-xs backdrop-blur-2xl transition-all">
      <BorderBeam color="from-cyan-400 via-pink-500 to-emerald-400" duration={8} />

      {/* Top Window Bar matching frame_007 */}
      <div className="flex items-center justify-between px-3 sm:px-4 py-2.5 sm:py-3 bg-slate-950/90 border-b border-white/10 gap-2">
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-[#ff5f56] inline-block shadow-sm" />
            <span className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-[#ffbd2e] inline-block shadow-sm" />
            <span className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-[#27c93f] inline-block shadow-sm" />
          </div>
          <span className="text-[10px] sm:text-xs text-slate-300 ml-1.5 sm:ml-2 font-mono flex items-center gap-1.5">
            xennials-terminal — bash
          </span>
        </div>

        {/* Action Controls: Code vs Live MP4 Stream & Copy */}
        <div className="flex items-center gap-2">
          <div className="flex items-center bg-slate-900 p-0.5 rounded-lg border border-white/10">
            <button
              type="button"
              onClick={() => setViewMode('code')}
              className={`flex items-center gap-1 px-2.5 py-1 rounded-md text-[10px] font-mono transition-all cursor-pointer ${
                viewMode === 'code'
                  ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-bold shadow-sm'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Code2 className="w-3 h-3" />
              <span>Code</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode('stream')}
              className={`flex items-center gap-1 px-2.5 py-1 rounded-md text-[10px] font-mono transition-all cursor-pointer ${
                viewMode === 'stream'
                  ? 'bg-gradient-to-r from-amber-500 to-indigo-600 text-white font-bold shadow-sm'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Film className="w-3 h-3" />
              <span>Live MP4 Stream</span>
            </button>
          </div>

          <button
            onClick={handleCopy}
            type="button"
            aria-label="Copy code snippet"
            className={`flex items-center gap-1.5 px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-lg text-[10px] sm:text-[11px] font-mono transition-all duration-200 cursor-pointer ${
              copied
                ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-400/60 shadow-lg shadow-emerald-500/30'
                : 'bg-gradient-to-r from-purple-900/60 to-pink-900/60 text-purple-200 border border-purple-500/50 hover:border-pink-400 hover:text-white shadow-md'
            }`}
          >
            {copied ? <Check className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-emerald-400" /> : <Copy className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-purple-300" />}
            <span className="hidden xs:inline">{copied ? 'Copied!' : 'Copy Snippet'}</span>
          </button>
        </div>
      </div>

      {/* Window Body: Live MP4 Stream vs Interactive Code Tabs */}
      {viewMode === 'stream' ? (
        <div className="relative aspect-video w-full bg-black overflow-hidden flex items-center justify-center group min-h-[220px]">
          <video
            src={mediaUrl('/videos/007_Solutions-Architecture-System-Integration_a.mp4')}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-102"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-transparent to-slate-950/40 pointer-events-none" />
          <div className="absolute top-3 left-3 flex items-center gap-2">
            <span className="px-2.5 py-1 rounded bg-black/75 backdrop-blur-md border border-cyan-500/40 text-[10px] text-cyan-300 font-mono flex items-center gap-1.5 shadow">
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
              INTEGRATION MESH RUNTIME • 1080P MP4
            </span>
          </div>
          <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-[11px] font-mono text-slate-300 pointer-events-none bg-slate-950/80 backdrop-blur-md p-2 rounded-xl border border-white/10">
            <span className="text-emerald-400 font-bold">&gt; xennials mesh runtime: listening on 0.0.0.0:8787</span>
            <span className="text-amber-300">FastAPI + Odoo 18</span>
          </div>
        </div>
      ) : (
        <>
          {/* Tabs matching frame_007: cyan underlined active state */}
          <div className="flex items-center border-b border-white/10 bg-slate-950/60 px-2 sm:px-4 gap-2 sm:gap-4 overflow-x-auto scrollbar-none">
            {snippets.map((snip, idx) => {
              const isActive = activeTab === idx;
              return (
                <button
                  key={snip.id}
                  onClick={() => setActiveTab(idx)}
                  type="button"
                  className={`relative py-2.5 px-2 sm:px-3 text-[11px] sm:text-xs font-mono font-medium whitespace-nowrap transition-colors cursor-pointer ${
                    isActive ? 'text-cyan-300 font-semibold' : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <span>{snip.label}</span>
                  {isActive && (
                    <motion.div
                      layoutId="terminalTabUnderline"
                      className="absolute bottom-0 left-0 right-0 h-[2px] bg-cyan-400 shadow-[0_0_8px_rgba(34,211,238,0.8)]"
                      transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                    />
                  )}
                </button>
              );
            })}
          </div>

      {/* Code Body with Syntax Highlighting and Blinking Terminal Cursor */}
      <div className="p-3.5 sm:p-5 overflow-x-auto bg-[#070a13]/95 text-slate-100 font-mono text-[11px] sm:text-xs leading-relaxed min-h-[170px] sm:min-h-[190px]">
        <div className="space-y-1">
          {current.lines.map((lineObj, lIdx) => {
            if (lineObj.type === 'blank') {
              return <div key={lIdx} className="h-2" />;
            }
            if (lineObj.type === 'comment') {
              return (
                <div key={lIdx} className="text-cyan-400/90 font-medium">
                  {lineObj.text}
                </div>
              );
            }
            if (lineObj.type === 'command') {
              const isLast = lIdx === current.lines.length - 2 || (lIdx === current.lines.length - 1 && current.lines[lIdx].text.includes('up -d'));
              return (
                <div key={lIdx} className="text-slate-100 flex items-center">
                  <span>{lineObj.text}</span>
                  {isLast && (
                    <span className="inline-block w-2 h-3.5 ml-1 bg-emerald-400 animate-pulse align-middle" />
                  )}
                </div>
              );
            }
            return (
              <div key={lIdx} className="text-slate-400">
                {lineObj.text}
              </div>
            );
          })}
        </div>
      </div>

      {/* Status Footer Indicator with Glowing Progress Bar matching frame_007 */}
      <div className="px-3 sm:px-4 py-2.5 bg-slate-950/95 border-t border-white/10 space-y-2">
        <div className="flex items-center justify-between text-[10px] sm:text-[11px] font-mono">
          <span className="flex items-center gap-1.5 text-emerald-300">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_6px_rgba(52,211,153,0.9)]" />
            Zero Cloud Egress Guaranteed
          </span>
          <span className="text-cyan-300 font-mono">
            Local Execution: &lt; 50ms
          </span>
        </div>

        {/* Animated Gradient Progress Bar */}
        <div className="relative w-full h-1.5 sm:h-2 rounded-full bg-slate-800/80 overflow-hidden">
          <motion.div
            initial={{ width: '0%' }}
            animate={{ width: '92%' }}
            transition={{ duration: 1.2, ease: 'easeOut' }}
            className="h-full rounded-full bg-gradient-to-r from-emerald-400 via-cyan-400 to-indigo-500 shadow-[0_0_12px_rgba(34,211,238,0.8)]"
          />
        </div>
      </div>
        </>
      )}
    </div>
  );
};

export default TerminalSnippet;
