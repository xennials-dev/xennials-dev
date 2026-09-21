I want you to:
1. save this code
2. stage
3. commit
4. push
5. stash the changes
6. check the upstream for any updates
7. pull back
8. add the stash back onto the project
9. checkimport React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Bot, 
  Layers, 
  Calculator, 
  Workflow, 
  ShieldCheck, 
  Sparkles, 
  Menu, 
  X, 
  ArrowRight
} from 'lucide-react';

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

export const Navbar = ({ onOpenBooking }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Topology', href: '#mesh-visualizer', icon: Workflow },
    { name: 'Solutions', href: '#solutions', icon: Layers },
    { name: 'Fleet', href: '#agents', icon: Bot },
    { name: 'Terminal', href: '#agent-terminal', icon: Sparkles },
    { name: 'Hardware', href: '#infra-specs', icon: ShieldCheck },
    { name: 'ROI', href: '#calculator', icon: Calculator },
  ];

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ type: 'spring', stiffness: 260, damping: 20 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'py-3' : 'py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <nav className="glass-nav rounded-2xl px-4 sm:px-6 py-3 flex items-center justify-between shadow-2xl border border-slate-800/80 backdrop-blur-xl">
          
          {/* Logo & Status Badge */}
          <div className="flex items-center gap-4">
            <a href="#hero" className="flex items-center gap-2 group">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 flex items-center justify-center p-0.5 shadow-lg shadow-indigo-500/20 group-hover:scale-105 transition-transform">
                <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center">
                  <span className="font-space font-bold text-amber-400 text-lg">X</span>
                </div>
              </div>
              <div className="flex flex-col">
                <span className="font-space font-bold text-white text-base tracking-tight leading-none group-hover:text-amber-400 transition-colors">
                  Xennials
                </span>
                <span className="text-[10px] font-mono text-gray-400 uppercase tracking-widest leading-none mt-1">
                  Sovereign Mesh
                </span>
              </div>
            </a>

            {/* Health Beacon Pill */}
            <div className="hidden lg:flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-950/60 border border-emerald-500/30 text-emerald-400 text-[11px] font-mono">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span>Sub-50ms Mesh Active</span>
            </div>
          </div>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center gap-5">
            {navLinks.map((link) => {
              const Icon = link.icon;
              return (
                <motion.a
                  key={link.name}
                  href={link.href}
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.96 }}
                  className="text-xs font-medium text-gray-300 hover:text-white transition-colors flex items-center gap-1.5 py-1"
                >
                  <Icon className="w-3.5 h-3.5 text-indigo-400" />
                  <span>{link.name}</span>
                </motion.a>
              );
            })}
          </div>

          {/* CTAs & Open Source + Freelance Profile Icons */}
          <div className="flex items-center gap-2">
            <a
              href="https://github.com/xennials-dev/xennials-dev"
              target="_blank"
              rel="noopener noreferrer"
              title="GitHub Open-Source Mesh (Hermes & Odoo Connectors)"
              className="hidden sm:flex items-center justify-center w-8 h-8 rounded-xl bg-slate-900/80 border border-slate-700/80 text-gray-300 hover:text-white hover:border-indigo-500 transition-all"
            >
              <GithubIcon className="w-4 h-4" />
            </a>

            <a
              href="https://www.upwork.com/freelancers/~0120e0f42c1adb16f6?mp_source=share"
              target="_blank"
              rel="noopener noreferrer"
              title="Hire on Upwork (Top Rated Freelancer Profile)"
              className="hidden sm:flex items-center justify-center w-8 h-8 rounded-xl bg-slate-900/80 border border-slate-700/80 text-gray-300 hover:text-emerald-400 hover:border-emerald-500/80 transition-all"
            >
              <UpworkIcon className="w-4 h-4" />
            </a>

            <a
              href="https://www.fiverr.com/terrancefisher"
              target="_blank"
              rel="noopener noreferrer"
              title="Hire on Fiverr (@terrancefisher)"
              className="hidden sm:flex items-center justify-center w-8 h-8 rounded-xl bg-slate-900/80 border border-slate-700/80 text-gray-300 hover:text-green-400 hover:border-green-500/80 transition-all"
            >
              <FiverrIcon className="w-4 h-4" />
            </a>

            <a
              href="https://discord.gg/xennials-mesh"
              target="_blank"
              rel="noopener noreferrer"
              title="Join Mesh Operators Community (Discord)"
              className="hidden sm:flex items-center justify-center w-8 h-8 rounded-xl bg-slate-900/80 border border-slate-700/80 text-gray-300 hover:text-indigo-400 hover:border-indigo-500 transition-all"
            >
              <DiscordIcon className="w-4 h-4" />
            </a>

            <motion.button
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              onClick={onOpenBooking}
              className="px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 text-white text-xs font-semibold shadow-lg shadow-indigo-600/30 flex items-center gap-1.5 hover:opacity-95 transition-all"
            >
              <span>Deploy Sovereign Mesh</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </motion.button>

            {/* Mobile Hamburger Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 text-gray-400 hover:text-white focus:outline-none"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </nav>

        {/* Mobile Slide-down Drawer */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25 }}
              className="md:hidden mt-3 p-5 rounded-2xl bg-slate-950/95 border border-slate-800 shadow-2xl backdrop-blur-2xl overflow-hidden space-y-3"
            >
              {navLinks.map((link) => {
                const Icon = link.icon;
                return (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center gap-3 p-2.5 rounded-xl text-gray-300 hover:text-white hover:bg-slate-900 transition-all text-sm font-medium"
                  >
                    <Icon className="w-4 h-4 text-indigo-400" />
                    <span>{link.name}</span>
                  </a>
                );
              })}

              {/* Mobile Social / Freelance Links */}
              <div className="pt-3 border-t border-slate-800/80 grid grid-cols-4 gap-2">
                <a
                  href="https://github.com/xennials-dev/xennials-dev"
                  target="_blank"
                  rel="noreferrer"
                  className="flex flex-col items-center justify-center p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-gray-300 hover:text-white text-xs font-mono"
                >
                  <GithubIcon className="w-4 h-4 mb-1" />
                  <span>GitHub</span>
                </a>
                <a
                  href="https://www.upwork.com/freelancers/~0120e0f42c1adb16f6?mp_source=share"
                  target="_blank"
                  rel="noreferrer"
                  className="flex flex-col items-center justify-center p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-gray-300 hover:text-emerald-400 text-xs font-mono"
                >
                  <UpworkIcon className="w-4 h-4 mb-1 text-emerald-400" />
                  <span>Upwork</span>
                </a>
                <a
                  href="https://www.fiverr.com/terrancefisher"
                  target="_blank"
                  rel="noreferrer"
                  className="flex flex-col items-center justify-center p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-gray-300 hover:text-green-400 text-xs font-mono"
                >
                  <FiverrIcon className="w-4 h-4 mb-1 text-green-400" />
                  <span>Fiverr</span>
                </a>
                <a
                  href="https://discord.gg/xennials-mesh"
                  target="_blank"
                  rel="noreferrer"
                  className="flex flex-col items-center justify-center p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-gray-300 hover:text-indigo-400 text-xs font-mono"
                >
                  <DiscordIcon className="w-4 h-4 mb-1 text-indigo-400" />
                  <span>Discord</span>
                </a>
              </div>

              <div className="pt-2">
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenBooking();
                  }}
                  className="w-full py-3 rounded-xl bg-gradient-to-r from-indigo-600 to-pink-600 text-white text-xs font-bold text-center flex items-center justify-center gap-2 shadow-lg"
                >
                  <span>Book Architecture Discovery</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.header>
  );
};

export default Navbar;
