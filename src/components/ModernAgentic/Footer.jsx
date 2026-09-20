import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Terminal, ArrowRight, CheckCircle2, Shield } from 'lucide-react';

const GithubIcon = ({ className }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24">
    <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
  </svg>
);

const TwitterIcon = ({ className }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

const LinkedinIcon = ({ className }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24">
    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9v8.37H9.2V10.9H6.46M7.83 6.74c-.95 0-1.72.77-1.72 1.72 0 .96.77 1.73 1.72 1.73s1.73-.77 1.73-1.73c0-.95-.78-1.72-1.73-1.72z" />
  </svg>
);

const Footer = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
    }
  };

  return (
    <footer className="relative bg-slate-950 border-t border-white/10 pt-20 pb-12 overflow-hidden text-slate-400 font-sans">
      {/* Background ambient lighting */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-px bg-gradient-to-r from-transparent via-indigo-500/50 to-transparent" />
      <div className="absolute -top-40 left-1/4 w-96 h-96 bg-indigo-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-16">
          
          {/* Col 1: Brand & Status */}
          <div className="lg:col-span-2">
            <a href="#" className="inline-flex items-center gap-2.5 text-white font-space font-bold text-xl tracking-tight mb-4">
              <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center text-white shadow-lg shadow-indigo-600/30">
                <Sparkles className="w-4 h-4" />
              </div>
              <span className="gradient-text">XENNIALS</span>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                v2.5 MESH
              </span>
            </a>

            <p className="text-sm text-slate-400 leading-relaxed mb-6 max-w-sm">
              Architecting sovereign multi-agent mesh networks, self-healing automation workflows, and zero-downtime enterprise integrations.
            </p>

            {/* Live Infrastructure Beacon */}
            <div className="p-3.5 rounded-xl bg-slate-900/80 border border-white/10 inline-flex flex-col gap-1.5 font-mono text-xs max-w-xs">
              <div className="flex items-center gap-2 text-emerald-400">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span className="font-semibold text-[11px]">ALL SYSTEMS NOMINAL</span>
              </div>
              <div className="text-slate-500 text-[10px] flex justify-between">
                <span>Mesh Latency: 42ms</span>
                <span>Uptime: 99.99%</span>
              </div>
            </div>
          </div>

          {/* Col 2: Platform Links */}
          <div>
            <h4 className="text-white font-semibold font-space text-sm tracking-wider uppercase mb-4">
              Platform
            </h4>
            <ul className="space-y-2.5 text-xs font-mono">
              <li><a href="#hero" className="hover:text-white transition-colors">Neural Fleet</a></li>
              <li><a href="#fleet" className="hover:text-white transition-colors">Agent Catalog</a></li>
              <li><a href="#workflows" className="hover:text-white transition-colors">Workflow Engine</a></li>
              <li><a href="#model-router" className="hover:text-white transition-colors">Multi-LLM Router</a></li>
              <li><a href="#roi-calculator" className="hover:text-white transition-colors">ROI Calculator</a></li>
              <li><a href="#enterprise" className="hover:text-white transition-colors">Enterprise Trust</a></li>
            </ul>
          </div>

          {/* Col 3: Integrations & Docs */}
          <div>
            <h4 className="text-white font-semibold font-space text-sm tracking-wider uppercase mb-4">
              Ecosystem
            </h4>
            <ul className="space-y-2.5 text-xs font-mono">
              <li><a href="#workflows" className="hover:text-white transition-colors">Activepieces & n8n</a></li>
              <li><a href="#workflows" className="hover:text-white transition-colors">Odoo 18 Community & Ent</a></li>
              <li><a href="#model-router" className="hover:text-white transition-colors">Gemini 1.5 & Groq LPU</a></li>
              <li><a href="#model-router" className="hover:text-white transition-colors">Ollama Sovereign Edge</a></li>
              <li><a href="#faq" className="hover:text-white transition-colors">Documentation</a></li>
              <li><a href="#booking" className="hover:text-white transition-colors">Security Whitepaper</a></li>
            </ul>
          </div>

          {/* Col 4: Newsletter & Dispatch */}
          <div>
            <h4 className="text-white font-semibold font-space text-sm tracking-wider uppercase mb-4">
              Agentic Dispatch
            </h4>
            <p className="text-xs text-slate-400 mb-3 leading-relaxed">
              Weekly teardowns of multi-agent architectures, benchmark evaluations, and workflow blueprints.
            </p>

            {subscribed ? (
              <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 text-xs font-mono flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                <span>Subscribed to Agentic Dispatch</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="space-y-2">
                <input
                  type="email"
                  required
                  placeholder="engineer@company.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-white/10 text-xs font-mono text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
                />
                <button
                  type="submit"
                  className="w-full py-2.5 px-4 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold font-mono flex items-center justify-center gap-1.5 transition-all shadow-md shadow-indigo-600/20"
                >
                  <span>Subscribe</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Bottom Bar: Copyright & Socials */}
        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono">
          <div className="text-slate-500">
            &copy; {new Date().getFullYear()} Xennials AI Inc. All rights reserved. Sovereign Autonomous Mesh.
          </div>

          <div className="flex items-center gap-6">
            <a href="https://github.com/xennials-dev" target="_blank" rel="noreferrer" className="hover:text-white transition-colors" aria-label="GitHub">
              <GithubIcon className="w-4 h-4" />
            </a>
            <a href="https://twitter.com" target="_blank" rel="noreferrer" className="hover:text-white transition-colors" aria-label="Twitter">
              <TwitterIcon className="w-4 h-4" />
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="hover:text-white transition-colors" aria-label="LinkedIn">
              <LinkedinIcon className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
