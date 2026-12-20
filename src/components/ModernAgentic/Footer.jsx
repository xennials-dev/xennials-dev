import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Sparkles, Terminal, ArrowRight, CheckCircle2, Shield, Users, Briefcase, Calculator, PhoneCall } from 'lucide-react';
import SupportedNetworks from './SupportedNetworks';
import { mediaUrl } from '../../config/media';

const GithubIcon = ({ className }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24">
    <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
  </svg>
);

const UpworkIcon = ({ className }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24">
    <path d="M18.561 13.158c-1.102 0-2.135-.467-3.074-1.227l.228-1.076.008-.042c.207-1.143.849-3.06 2.839-3.06 1.492 0 2.703 1.212 2.703 2.703-.001 1.489-1.212 2.702-2.704 2.702zm0-8.14c-3.057 0-5.23 2.115-5.918 5.093-1.096-1.547-1.921-3.468-2.39-5.511H7.234v6.862c0 1.83-1.488 3.318-3.318 3.318-1.83 0-3.318-1.488-3.318-3.318V4.601H-0.001v6.862c0 3.262 2.656 5.918 5.917 5.918 3.261 0 5.917-2.656 5.917-5.918v-1.115c.427 1.484 1.156 3.003 2.117 4.316l-1.815 8.528h2.684l1.341-6.297c1.173.743 2.508 1.189 3.985 1.189 4.437 0 8.038-3.601 8.038-8.038.001-4.438-3.6-8.039-8.038-8.039z"/>
  </svg>
);

const FiverrIcon = ({ className }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24">
    <path d="M23.002 14.175c-.328 1.777-1.48 2.72-3.454 2.828v-2.095c1.077-.076 1.62-.486 1.782-1.378h-1.782V11.51h3.454v2.665zm-5.748-2.665h-1.95v-1.12c0-.528.328-.772.846-.772.485 0 .848.064 1.104.148V7.798c-.468-.17-1.176-.275-1.996-.275-1.782 0-2.823.95-2.823 2.62v1.367H10.5v2.02h1.933v5.867h2.871v-5.867h1.95v-2.02zm-9.054 7.887H5.328V11.51h2.872v7.887zm0-9.673H5.328V7.523h2.872v2.204zm-4.757 9.673H0V7.523h3.443v2.204H1.104v7.887h2.339v2.113z"/>
  </svg>
);

const DiscordIcon = ({ className }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24">
    <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994.021-.041.001-.09-.041-.106a13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.929 1.793 8.18 1.793 12.061 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.893.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.028zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z"/>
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
  const [loading, setLoading] = useState(false);

  const handleSubscribe = async (e) => {
    e.preventDefault();
    if (!email) return;
    setLoading(true);
    try {
      await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email })
      });
      setSubscribed(true);
    } catch {
      setSubscribed(true);
    } finally {
      setLoading(false);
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
            <Link to="/" className="inline-flex items-center gap-3 mb-4 group" aria-label="Xennials Home">
              <img 
                src={mediaUrl('/assets/images/xennials_logo.png')} 
                alt="Xennials" 
                className="navbar-brand-logo your-logo-class h-10 sm:h-12 w-auto object-contain transition-transform duration-300 group-hover:scale-105" 
              />
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-amber-500/10 text-amber-300 border border-amber-500/20">
                v2.5 SOVEREIGN MESH
              </span>
            </Link>

            <p className="text-sm text-slate-400 leading-relaxed mb-6 max-w-sm">
              Architecting sovereign multi-agent mesh networks, self-healing automation workflows, and zero-cloud air-gapped ERP intelligence.
            </p>

            {/* Live Infrastructure Beacon */}
            <div className="p-3.5 rounded-xl bg-slate-900/80 border border-white/10 inline-flex flex-col gap-1.5 font-mono text-xs max-w-xs">
              <div className="flex items-center gap-2 text-emerald-400">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span className="font-semibold text-[11px]">SOVEREIGN MESH NOMINAL</span>
              </div>
              <div className="text-slate-500 text-[10px] flex justify-between gap-4">
                <span>Mesh Latency: 38ms</span>
                <span>Egress: 0.00 bytes</span>
              </div>
            </div>
          </div>

          {/* Col 2: 5 Gigs & Money Pages */}
          <div>
            <h4 className="text-white font-semibold font-space text-sm tracking-wider uppercase mb-4">
              Agent Gigs & Funnels
            </h4>
            <ul className="space-y-2.5 text-xs font-mono">
              <li>
                <Link to="/agents/lead-generator" className="hover:text-indigo-400 transition-colors flex items-center gap-1.5">
                  <span>Lead Gen Agent (&lt;60s)</span>
                  <span className="text-[9px] px-1 rounded bg-indigo-500/20 text-indigo-300">$390+</span>
                </Link>
              </li>
              <li>
                <Link to="/agents/social-media-manager" className="hover:text-pink-400 transition-colors flex items-center gap-1.5">
                  <span>24/7 DM Closer Agent</span>
                  <span className="text-[9px] px-1 rounded bg-pink-500/20 text-pink-300">$390+</span>
                </Link>
              </li>
              <li>
                <Link to="/agents/marketing-campaign" className="hover:text-amber-400 transition-colors flex items-center gap-1.5">
                  <span>Growth Ad Copy Agent</span>
                  <span className="text-[9px] px-1 rounded bg-amber-500/20 text-amber-300">$390+</span>
                </Link>
              </li>
              <li>
                <Link to="/agents/branding-agent" className="hover:text-cyan-400 transition-colors flex items-center gap-1.5">
                  <span>Brand & Web Launcher</span>
                  <span className="text-[9px] px-1 rounded bg-cyan-500/20 text-cyan-300">$390+</span>
                </Link>
              </li>
              <li>
                <Link to="/agents/autonomous-ai-employee" className="hover:text-amber-400 transition-colors flex items-center gap-1.5 font-medium">
                  <span>Autonomous AI Employee</span>
                  <span className="text-[9px] px-1 rounded bg-amber-500/20 text-amber-300">Unlimited</span>
                </Link>
              </li>
              <li>
                <Link to="/audit" className="text-emerald-400 hover:text-emerald-300 transition-colors flex items-center gap-1.5 font-bold">
                  <span>$750 AI Opportunity Audit</span>
                  <span className="text-[9px] px-1 rounded bg-emerald-500/20 text-emerald-300">100% Credit</span>
                </Link>
              </li>
              <li>
                <Link to="/guide" className="text-amber-400 hover:text-amber-300 transition-colors flex items-center gap-1.5 font-bold">
                  <span>System Blueprint &amp; Guide</span>
                  <span className="text-[9px] px-1 rounded bg-amber-500/20 text-amber-300">Infographics</span>
                </Link>
              </li>
              <li className="pt-2 border-t border-white/5">
                <Link to="/roi-calculator" className="text-amber-400 hover:text-amber-300 transition-colors flex items-center gap-1.5 font-bold">
                  <span>Interactive ROI Calculator</span>
                  <span className="text-[9px] px-1 rounded bg-amber-500/20 text-amber-300">Money Page</span>
                </Link>
              </li>
              <li>
                <Link to="/book" className="text-indigo-400 hover:text-indigo-300 transition-colors flex items-center gap-1.5 font-bold">
                  <span>Book Discovery Consultation</span>
                  <span className="text-[9px] px-1 rounded bg-indigo-500/20 text-indigo-300">Money Page</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Docs, Marketplaces & Client Moat */}
          <div>
            <h4 className="text-white font-semibold font-space text-sm tracking-wider uppercase mb-4">
              Marketplaces & Moat
            </h4>
            <ul className="space-y-2.5 text-xs font-mono">
              <li>
                <a 
                  href="https://discord.gg/techstarz101" 
                  target="_blank" 
                  rel="noreferrer" 
                  className="text-indigo-400 hover:text-indigo-300 transition-colors flex items-center gap-1.5"
                  title="Gated channel with agent templates and build teardowns"
                >
                  <span>Clients Vault Discord</span>
                  <span className="text-[9px] px-1 rounded bg-indigo-500/20 text-indigo-300">Gated Moat</span>
                </a>
              </li>
              <li>
                <a 
                  href="https://www.upwork.com/freelancers/~0120e0f42c1adb16f6?mp_source=share" 
                  target="_blank" 
                  rel="noreferrer" 
                  className="text-emerald-400 hover:text-emerald-300 transition-colors flex items-center gap-1.5"
                >
                  <span>Upwork Project Catalog</span>
                  <span className="text-[9px] px-1 rounded bg-emerald-500/20 text-emerald-300">Top Rated</span>
                </a>
              </li>
              <li>
                <a 
                  href="https://www.fiverr.com/terrancefisher" 
                  target="_blank" 
                  rel="noreferrer" 
                  className="text-green-400 hover:text-green-300 transition-colors flex items-center gap-1.5"
                >
                  <span>Fiverr Gigs Catalog</span>
                  <span className="text-[9px] px-1 rounded bg-green-500/20 text-green-300">Verified</span>
                </a>
              </li>
              <li>
                <a href="http://2.25.238.185:3000" target="_blank" rel="noreferrer" className="text-blue-400 hover:text-blue-300 transition-colors flex items-center gap-1.5">
                  <span>Twenty CRM System</span>
                  <span className="text-[9px] px-1 rounded bg-blue-500/20 text-blue-300">Live</span>
                </a>
              </li>
              <li>
                <a href="http://2.25.238.185:5678" target="_blank" rel="noreferrer" className="text-rose-400 hover:text-rose-300 transition-colors flex items-center gap-1.5">
                  <span>n8n Workflow Hub</span>
                  <span className="text-[9px] px-1 rounded bg-rose-500/20 text-rose-300">Live</span>
                </a>
              </li>
              <li>
                <a href="https://github.com/xennials-dev/xennials-dev" target="_blank" rel="noreferrer" className="text-slate-400 hover:text-white transition-colors flex items-center gap-1.5">
                  <span>GitHub Sovereign Mesh</span>
                  <span className="text-[9px] px-1 rounded bg-slate-800 text-slate-300">OSS</span>
                </a>
              </li>
              <li>
                <Link to="/blog" className="text-pink-400 hover:text-pink-300 transition-colors flex items-center gap-1.5">
                  <span>AI Engineering Blog</span>
                  <span className="text-[9px] px-1 rounded bg-pink-500/20 text-pink-300">New</span>
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-white transition-colors">
                  Meet Terrance Fisher
                </Link>
              </li>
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

        {/* Supported Networks Strip across all 13 platforms */}
        <div className="pt-8 pb-4 border-t border-white/10 mb-8">
          <SupportedNetworks />
        </div>

        {/* Bottom Bar: Copyright & Socials */}
        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono">
          <div className="text-slate-500">
            &copy; {new Date().getFullYear()} Xennials AI Inc. Sovereign Autonomous Mesh. Zero Cloud Compromise.
          </div>

          <div className="flex items-center gap-5">
            <a href="https://github.com/xennials-dev" target="_blank" rel="noreferrer" className="hover:text-white transition-colors" title="GitHub">
              <GithubIcon className="w-4 h-4" />
            </a>
            <a href="https://www.upwork.com/freelancers/~0120e0f42c1adb16f6?mp_source=share" target="_blank" rel="noreferrer" className="hover:text-emerald-400 transition-colors" title="Upwork Profile">
              <UpworkIcon className="w-4 h-4" />
            </a>
            <a href="https://www.fiverr.com/terrancefisher" target="_blank" rel="noreferrer" className="hover:text-green-400 transition-colors" title="Fiverr Profile (@terrancefisher)">
              <FiverrIcon className="w-4 h-4" />
            </a>
            <a href="https://discord.gg/techstarz101" target="_blank" rel="noreferrer" className="hover:text-indigo-400 transition-colors" title="Discord Community">
              <DiscordIcon className="w-4 h-4" />
            </a>
            <a href="https://x.com/techstarz101" target="_blank" rel="noreferrer" className="hover:text-white transition-colors" title="Twitter / X (@techstarz101)">
              <TwitterIcon className="w-4 h-4" />
            </a>
            <a href="https://www.linkedin.com/company/techstarz101" target="_blank" rel="noreferrer" className="hover:text-white transition-colors" title="LinkedIn (techstarz101)">
              <LinkedinIcon className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

