import React from 'react';
import { 
  Workflow, 
  Puzzle, 
  Briefcase, 
  Layers, 
  Terminal, 
  ShieldCheck, 
  Cpu, 
  Database, 
  Zap 
} from 'lucide-react';

export const Marquee = () => {
  const stack = [
    { name: 'n8n Workflows', icon: Workflow, color: 'text-indigo-400' },
    { name: 'Activepieces', icon: Puzzle, color: 'text-pink-400' },
    { name: 'Odoo 18 ERP', icon: Briefcase, color: 'text-amber-400' },
    { name: 'Next.js 15', icon: Layers, color: 'text-cyan-400' },
    { name: 'Python 3.12 Engine', icon: Terminal, color: 'text-yellow-400' },
    { name: 'Hermes Agent Swarm', icon: Cpu, color: 'text-emerald-400' },
    { name: 'Docker Isolation', icon: Database, color: 'text-blue-400' },
    { name: 'Semgrep SAST Audit', icon: ShieldCheck, color: 'text-purple-400' },
    { name: 'FastAPI Microservices', icon: Zap, color: 'text-teal-400' },
  ];

  return (
    <section className="py-12 border-y border-slate-800/80 bg-slate-950/40 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 text-center mb-6">
        <p className="text-xs font-mono uppercase tracking-widest text-gray-500">
          Native Integrations &amp; Enterprise Execution Stack
        </p>
      </div>

      <div className="marquee-container overflow-hidden relative">
        <div className="marquee-track flex items-center font-mono text-sm text-gray-300">
          {stack.concat(stack).map((item, index) => {
            const Icon = item.icon;
            return (
              <div
                key={index}
                className="flex items-center gap-2.5 px-4 py-2 rounded-xl bg-slate-900/60 border border-slate-800 shrink-0 hover:border-indigo-500/40 hover:bg-slate-900 transition-all cursor-default"
              >
                <Icon className={`w-4 h-4 ${item.color}`} />
                <span className="font-medium text-xs text-gray-200">{item.name}</span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Marquee;
