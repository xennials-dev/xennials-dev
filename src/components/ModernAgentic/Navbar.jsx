import React, { useState, useEffect, useMemo } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useTheme } from '../../context/ThemeContext';
import { 
  Users,
  Layers,
  Calculator,
  Mail,
  BookOpen,
  Menu,
  X,
  ArrowRight,
  Sparkles,
  Bot,
  Share2,
  TrendingUp,
  Palette,
  Briefcase,
  ChevronDown,
  Boxes,
  LayoutGrid,
  Globe,
  Compass,
  Database,
  Workflow,
  Mic,
  PhoneCall,
  FileText,
  Coins,
  ShieldCheck
} from 'lucide-react';
import { mediaUrl } from '../../config/media';

// Social SVG Icons
const GithubIcon = ({ className = 'w-3.5 h-3.5' }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
  </svg>
);

const UpworkIcon = ({ className = 'w-3.5 h-3.5' }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M18.561 13.158c-1.102 0-2.135-.467-3.074-1.227l.228-1.076.008-.042c.207-1.143.849-3.06 2.839-3.06 1.492 0 2.703 1.212 2.703 2.703-.001 1.489-1.212 2.702-2.704 2.702zm0-8.14c-3.057 0-5.23 2.115-5.918 5.093-1.096-1.547-1.921-3.468-2.39-5.511H7.234v6.862c0 1.83-1.488 3.318-3.318 3.318-1.83 0-3.318-1.488-3.318-3.318V4.601H-0.001v6.862c0 3.262 2.656 5.918 5.917 5.918 3.261 0 5.917-2.656 5.917-5.918v-1.115c.427 1.484 1.156 3.003 2.117 4.316l-1.815 8.528h2.684l1.341-6.297c1.173.743 2.508 1.189 3.985 1.189 4.437 0 8.038-3.601 8.038-8.038.001-4.438-3.6-8.039-8.038-8.039z"/>
  </svg>
);

const DiscordIcon = ({ className = 'w-3.5 h-3.5' }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994.021-.041.001-.09-.041-.106a13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.929 1.793 8.18 1.793 12.061 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.893.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.028zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z"/>
  </svg>
);

export const Navbar = ({ onOpenBooking }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesDropdownOpen, setServicesDropdownOpen] = useState(false);
  const [ecosystemDropdownOpen, setEcosystemDropdownOpen] = useState(false);
  const { currentTheme, switchVersion, versions } = useTheme();
  const location = useLocation();
  const navigate = useNavigate();

  // Scroll threshold detection for floating pill saturation
  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          setScrolled(window.scrollY > 15);
          ticking = false;
        });
        ticking = true;
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close menus on route change
  useEffect(() => {
    setMobileMenuOpen(false);
    setServicesDropdownOpen(false);
    setEcosystemDropdownOpen(false);
  }, [location.pathname]);

  // 15 Core Capabilities: Flagship Agents & Packaged Open-Source Solutions
  const coreStartupServices = useMemo(() => [
    { name: 'Lead Generator (<60s)', path: '/agents/lead-generator', icon: Users, desc: 'Enrich 250+ ICP prospects & auto-book', color: 'text-amber-400' },
    { name: 'Social Media Closer', path: '/agents/social-media-manager', icon: Share2, desc: 'Auto posts & 24/7 DM sales replies', color: 'text-pink-400' },
    { name: 'Marketing Campaigns', path: '/agents/marketing-campaign', icon: TrendingUp, desc: 'Autonomous growth & multi-angle A/B ads', color: 'text-amber-400' },
    { name: 'Brand & Web Launch', path: '/agents/branding-agent', icon: Palette, desc: 'From initial idea to live deployed web', color: 'text-cyan-400' },
    { name: 'Autonomous AI Employee', path: '/agents/autonomous-ai-employee', icon: Bot, desc: 'Full-stack AI teammate & executive orchestrator', color: 'text-emerald-400' },
    { name: 'AI Opportunity Audit ($750)', path: '/audit', icon: Briefcase, desc: '360° operational audit & 100% credited', color: 'text-emerald-400' },
    { name: 'Listmonk Email Marketing', path: '/agents/listmonk-email', icon: Mail, desc: 'Self-hosted email engine; zero contact tax', color: 'text-blue-400' },
    { name: 'Postiz Social Hub', path: '/agents/postiz-social', icon: Share2, desc: 'Buffer alternative for 30+ networks with AI', color: 'text-pink-400' },
    { name: 'WhisperX Speech AI', path: '/agents/whisperx-transcription', icon: Mic, desc: '70x real-time diarization & timestamps', color: 'text-purple-400' },
    { name: 'Pipecat 24/7 Voice AI', path: '/agents/pipecat-voice', icon: PhoneCall, desc: 'Sub-800ms phone receptionist & booking', color: 'text-emerald-400' },
    { name: 'Docling Document RAG', path: '/agents/docling-document-rag', icon: FileText, desc: '93.6% table accuracy & layout parser', color: 'text-amber-400' },
    { name: 'ComfyUI Creative Engine', path: '/agents/comfyui-visual', icon: Palette, desc: 'Automated product visual & video pipeline', color: 'text-cyan-400' },
    { name: 'Browser-Use Web Agent', path: '/agents/browser-use-agent', icon: Globe, desc: 'Zero-API web automation & portal RPA', color: 'text-indigo-400' },
    { name: 'Claude Finance Agent Suite', path: '/agents/claude-finance-agents', icon: Coins, desc: 'Official 10-agent IB, PE & KYC architecture', color: 'text-emerald-400' },
    { name: 'Cyber Security Package', path: '/agents/cyber-security-package', icon: ShieldCheck, desc: 'Every Offense Needs a Good Defense: 7 OSINT suites & threat armor', color: 'text-red-400' },
  ], []);

  // Consolidated Ecosystem Menu Items (Playground, Tools, Blog, Gigs)
  const ecosystemItems = useMemo(() => [
    { 
      name: 'Twenty CRM', 
      path: 'http://2.25.238.185:3000', 
      icon: Database, 
      color: 'text-blue-400', 
      desc: 'Autonomous CRM system, customer ledger & pipeline', 
      badge: 'Port 3000',
      isExternal: true 
    },
    { 
      name: 'n8n Workflow Hub', 
      path: 'http://2.25.238.185:5678', 
      icon: Workflow, 
      color: 'text-rose-400', 
      desc: 'Event-driven orchestration & multi-agent mesh pipelines', 
      badge: 'Port 5678',
      isExternal: true 
    },
    { 
      name: 'App Playground', 
      path: '/playground.html', 
      icon: Boxes, 
      color: 'text-amber-400', 
      desc: '150+ interactive utilities, AI testbed & sandbox', 
      badge: 'Interactive',
      isExternal: true 
    },
    { 
      name: 'Tools Suite', 
      path: '/tools.html', 
      icon: LayoutGrid, 
      color: 'text-amber-400', 
      desc: 'Generative AI tools, OCR & model router', 
      badge: 'Utilities',
      isExternal: true 
    },
    { 
      name: 'Engineering Blog', 
      path: '/blog', 
      icon: BookOpen, 
      color: 'text-amber-400', 
      desc: 'Sovereign agent mesh & architecture insights', 
      badge: 'Articles',
      isExternal: false 
    },
    { 
      name: 'Agent Fleet Directory', 
      path: '/agents', 
      icon: Bot, 
      color: 'text-amber-400', 
      desc: '6 productized agents & autonomous fleets', 
      badge: 'Directory',
      isExternal: false 
    },
    { 
      name: 'System Blueprint Guide', 
      path: '/guide', 
      icon: Compass, 
      color: 'text-amber-400', 
      desc: 'Interactive visual workflow infographics & architecture', 
      badge: 'Visual Guide',
      isExternal: false 
    },
  ], []);

  // External Community Links & Client Moat
  const socialProfiles = useMemo(() => [
    {
      name: 'GitHub',
      href: 'https://github.com/xennials-dev/xennials-dev',
      title: 'GitHub Open-Source Sovereign Mesh',
      icon: GithubIcon,
      hoverColor: 'hover:text-amber-300 hover:border-amber-500/50'
    },
    {
      name: 'Upwork',
      href: 'https://www.upwork.com/freelancers/~0120e0f42c1adb16f6?mp_source=share',
      title: 'Hire on Upwork (Top Rated Freelancer)',
      icon: UpworkIcon,
      hoverColor: 'hover:text-amber-300 hover:border-amber-500/50'
    },
    {
      name: 'Discord',
      href: 'https://discord.gg/techstarz101',
      title: 'Operators & Clients Vault: Gated Agent Templates & Build Teardowns',
      icon: DiscordIcon,
      hoverColor: 'hover:text-amber-300 hover:border-amber-500/50'
    }
  ], []);

  const handleBookingClick = () => {
    if (onOpenBooking) {
      onOpenBooking();
      return;
    }
    navigate('/book');
  };

  const handleLinkClick = (path) => {
    if (path === '/' && location.pathname === '/') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    setMobileMenuOpen(false);
    setServicesDropdownOpen(false);
    setEcosystemDropdownOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 w-full flex justify-center px-2 sm:px-4 md:px-6 pt-2 sm:pt-3.5 pb-2 pointer-events-none transition-all duration-300">
      {/* ── Floating Island UI Pill Container ── */}
      <div 
        className={`pointer-events-auto w-full max-w-[1400px] 2xl:max-w-[1440px] mx-auto rounded-2xl md:rounded-full transition-all duration-300 relative border backdrop-blur-xl ${
          scrolled
            ? 'bg-[#070a13]/95 border-amber-500/30 shadow-[0_12px_40px_rgba(0,0,0,0.85),0_0_24px_rgba(245,158,11,0.15)] px-3 sm:px-5 py-2'
            : 'bg-[#070a13]/85 border-slate-800/80 shadow-[0_8px_32px_rgba(0,0,0,0.6)] px-3 sm:px-6 py-2 sm:py-2.5'
        }`}
      >
        {/* Subtle Ambient Gold Rim Lighting Accent */}
        <div className="absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-amber-400/40 to-transparent pointer-events-none" />

        <div className="flex items-center justify-between gap-2 md:gap-3 lg:gap-4 min-w-0">
          
          {/* ── 1. Brand Logo & Futuristic Geometric Typography Lockup ── */}
          <Link 
            to="/" 
            onClick={() => handleLinkClick('/')}
            className="flex items-center gap-2.5 sm:gap-3 group focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 rounded-xl flex-shrink-0 py-1"
            aria-label="Xennials Home"
          >
            {/* Metallic Gold Logo with Contoured Pulsing Glow */}
            <img 
              src={mediaUrl('/assets/images/xennials_logo.png')} 
              alt="Xennials" 
              className="navbar-brand-logo your-logo-class h-8 sm:h-10 md:h-11 w-auto object-contain transition-transform duration-300 group-hover:scale-105" 
            />

            {/* Geometric Tech Typography Pairing (Exo 2 + Alegreya / Mono) */}
            <div className="flex flex-col text-left">
              <span className="font-exo text-sm sm:text-base md:text-lg font-extrabold tracking-[0.16em] text-white group-hover:text-amber-300 transition-colors uppercase leading-none">
                Xennials
              </span>
              <span className="font-mono text-[8px] sm:text-[9px] text-amber-400/90 tracking-widest uppercase leading-tight font-medium mt-0.5">
                Sovereign Mesh
              </span>
            </div>
          </Link>

          {/* ── 2. Streamlined Desktop Navigation Links (Unified Gold Accent) ── */}
          <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-0.5 xl:gap-1.5 flex-shrink min-w-0">
            
            {/* 1. Services Dropdown */}
            <div 
              className="relative"
              onMouseEnter={() => { setServicesDropdownOpen(true); setEcosystemDropdownOpen(false); }}
              onMouseLeave={() => setServicesDropdownOpen(false)}
            >
              <Link
                to="/services"
                onClick={() => handleLinkClick('/services')}
                className={`px-2.5 xl:px-3 py-1.5 rounded-full text-xs font-space font-medium transition-all duration-200 flex items-center gap-1.5 relative ${
                  location.pathname === '/services'
                    ? 'text-amber-300 bg-amber-500/15 border border-amber-500/40 shadow-sm shadow-amber-500/10 font-semibold'
                    : 'text-slate-300 hover:text-amber-300 hover:bg-amber-500/10 border border-transparent'
                }`}
                title="5 Core Autonomous AI Agents & Suites"
              >
                <Layers className="w-3.5 h-3.5 text-amber-400" />
                <span>Services</span>
                <ChevronDown className={`w-3 h-3 text-slate-400 transition-transform duration-200 ${servicesDropdownOpen ? 'rotate-180 text-amber-400' : ''}`} />
              </Link>

              {/* Services Dropdown Card */}
              <AnimatePresence>
                {servicesDropdownOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    transition={{ duration: 0.15 }}
                    className="absolute left-0 top-full pt-2 w-[340px] sm:w-[620px] z-50 pointer-events-auto"
                  >
                    <div className="rounded-2xl bg-[#080c18] border border-slate-800 shadow-2xl p-3 space-y-2 backdrop-blur-2xl">
                      <div className="px-3 py-1 text-[10px] font-mono text-amber-300 uppercase tracking-wider border-b border-slate-800 flex items-center justify-between">
                        <span>Core AI Capabilities (14 Active)</span>
                        <span className="text-amber-400">Production Ready</span>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 max-h-[62vh] overflow-y-auto pr-1">
                        {coreStartupServices.map((srv, idx) => {
                          const SrvIcon = srv.icon;
                          return (
                            <Link
                              key={idx}
                              to={srv.path}
                              onClick={() => handleLinkClick(srv.path)}
                              className="flex items-start gap-2.5 p-2 rounded-xl bg-slate-900/40 hover:bg-slate-800/80 border border-transparent hover:border-amber-500/30 transition-all group/item"
                            >
                              <div className="p-1.5 rounded-lg bg-slate-900 border border-amber-500/20 text-amber-400 group-hover/item:scale-105 transition-transform mt-0.5">
                                <SrvIcon className="w-3.5 h-3.5" />
                              </div>
                              <div className="flex flex-col min-w-0">
                                <span className="text-xs font-medium text-white group-hover/item:text-amber-300 transition-colors truncate">
                                  {srv.name}
                                </span>
                                <span className="text-[10px] text-slate-400 leading-tight line-clamp-1">
                                  {srv.desc}
                                </span>
                              </div>
                            </Link>
                          );
                        })}
                      </div>

                      <div className="pt-2 border-t border-slate-800">
                        <Link
                          to="/services"
                          onClick={() => handleLinkClick('/services')}
                          className="flex items-center justify-between px-3 py-1.5 rounded-lg bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 text-xs font-semibold transition-colors border border-amber-500/40"
                        >
                          <span>Explore Full 14-Capability Architecture</span>
                          <ArrowRight className="w-3 h-3 text-amber-400" />
                        </Link>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* 2. Consolidated Ecosystem Mega-Dropdown */}
            <div 
              className="relative"
              onMouseEnter={() => { setEcosystemDropdownOpen(true); setServicesDropdownOpen(false); }}
              onMouseLeave={() => setEcosystemDropdownOpen(false)}
            >
              <button
                className={`px-2.5 xl:px-3 py-1.5 rounded-full text-xs font-space font-medium transition-all duration-200 flex items-center gap-1.5 cursor-pointer ${
                  ecosystemDropdownOpen
                    ? 'text-amber-300 bg-amber-500/15 border border-amber-500/40 font-semibold'
                    : 'text-slate-300 hover:text-amber-300 hover:bg-amber-500/10 border border-transparent'
                }`}
                title="Consolidated AI Ecosystem: Playground, Tools, Blog & Gigs"
              >
                <Globe className="w-3.5 h-3.5 text-amber-400" />
                <span>Ecosystem</span>
                <ChevronDown className={`w-3 h-3 text-slate-400 transition-transform duration-200 ${ecosystemDropdownOpen ? 'rotate-180 text-amber-400' : ''}`} />
              </button>

              {/* Ecosystem Dropdown Card */}
              <AnimatePresence>
                {ecosystemDropdownOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    transition={{ duration: 0.15 }}
                    className="absolute left-0 top-full pt-2 w-84 z-50 pointer-events-auto"
                  >
                    <div className="rounded-2xl bg-[#080c18] border border-slate-800 shadow-2xl p-3 space-y-1 backdrop-blur-2xl">
                      <div className="px-3 py-1 text-[10px] font-mono text-amber-300 uppercase tracking-wider border-b border-slate-800 flex items-center justify-between">
                        <span>Platform Suites &amp; Resources</span>
                        <span className="text-emerald-400 font-mono text-[9px]">Live Online</span>
                      </div>

                      {ecosystemItems.map((item, idx) => {
                        const ItemIcon = item.icon;
                        const content = (
                          <div className="flex items-start gap-2.5 p-2 rounded-xl bg-slate-900/40 hover:bg-slate-800/80 border border-transparent hover:border-amber-500/30 transition-all group/eco">
                            <div className="p-1.5 rounded-lg bg-slate-900 border border-amber-500/20 text-amber-400 group-hover/eco:scale-105 transition-transform mt-0.5">
                              <ItemIcon className="w-3.5 h-3.5" />
                            </div>
                            <div className="flex flex-col flex-1">
                              <div className="flex items-center justify-between">
                                <span className="text-xs font-medium text-white group-hover/eco:text-amber-300 transition-colors">
                                  {item.name}
                                </span>
                                <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-amber-500/10 text-amber-300 border border-amber-500/20">
                                  {item.badge}
                                </span>
                              </div>
                              <span className="text-[10px] text-slate-400 leading-tight mt-0.5">
                                {item.desc}
                              </span>
                            </div>
                          </div>
                        );

                        if (item.isExternal) {
                          return (
                            <a key={idx} href={item.path} className="block">
                              {content}
                            </a>
                          );
                        }

                        return (
                          <Link 
                            key={idx} 
                            to={item.path} 
                            onClick={() => handleLinkClick(item.path)} 
                            className="block"
                          >
                            {content}
                          </Link>
                        );
                      })}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* 3. Agents Directory */}
            <Link
              to="/agents"
              onClick={() => handleLinkClick('/agents')}
              className={`px-2.5 xl:px-3 py-1.5 rounded-full text-xs font-space font-medium transition-all ${
                location.pathname.startsWith('/agents')
                  ? 'text-amber-300 bg-amber-500/15 border border-amber-500/40 font-semibold shadow-sm'
                  : 'text-slate-300 hover:text-amber-300 hover:bg-amber-500/10'
              }`}
              title="5 Productized Agent Gigs mirrored on Fiverr & Upwork"
            >
              <span>Agents</span>
            </Link>

            {/* 4. ROI Calculator */}
            <Link
              to="/roi"
              onClick={() => handleLinkClick('/roi')}
              className={`px-2.5 xl:px-3 py-1.5 rounded-full text-xs font-space font-medium transition-all flex items-center gap-1 ${
                location.pathname === '/roi' || location.pathname === '/roi-calculator'
                  ? 'text-amber-300 bg-amber-500/15 border border-amber-500/40 font-semibold shadow-sm'
                  : 'text-slate-300 hover:text-amber-300 hover:bg-amber-500/10'
              }`}
              title="Interactive Enterprise AI ROI Calculator"
            >
              <Calculator className="w-3 h-3 text-amber-400" />
              <span>ROI</span>
            </Link>

            {/* 5. $750 Audit (High-Converting Funnel Pill) */}
            <Link
              to="/audit"
              onClick={() => handleLinkClick('/audit')}
              className={`px-2.5 xl:px-3 py-1.5 rounded-full text-xs font-space font-medium transition-all flex items-center gap-1 ${
                location.pathname === '/audit'
                  ? 'text-amber-300 bg-amber-500/20 border border-amber-500/50 font-bold'
                  : 'text-amber-400/90 hover:text-amber-300 hover:bg-amber-500/10 border border-amber-500/30'
              }`}
              title="$750 AI Opportunity Audit (100% Credited to Deployments)"
            >
              <Sparkles className="w-3 h-3 text-amber-400 animate-pulse" />
              <span>Audit</span>
            </Link>

            {/* 6. Pricing */}
            <Link
              to="/pricing"
              onClick={() => handleLinkClick('/pricing')}
              className={`px-2.5 xl:px-3 py-1.5 rounded-full text-xs font-space font-medium transition-all ${
                location.pathname === '/pricing'
                  ? 'text-amber-300 bg-amber-500/15 border border-amber-500/40 font-semibold shadow-sm'
                  : 'text-slate-300 hover:text-amber-300 hover:bg-amber-500/10'
              }`}
            >
              Pricing
            </Link>

            {/* 7. About */}
            <Link
              to="/about"
              onClick={() => handleLinkClick('/about')}
              className={`px-2.5 xl:px-3 py-1.5 rounded-full text-xs font-space font-medium transition-all ${
                location.pathname === '/about'
                  ? 'text-amber-300 bg-amber-500/15 border border-amber-500/40 font-semibold shadow-sm'
                  : 'text-slate-300 hover:text-amber-300 hover:bg-amber-500/10'
              }`}
            >
              About
            </Link>

            {/* 8. Contact */}
            <Link
              to="/contact"
              onClick={() => handleLinkClick('/contact')}
              className={`px-2.5 xl:px-3 py-1.5 rounded-full text-xs font-space font-medium transition-all ${
                location.pathname === '/contact'
                  ? 'text-amber-300 bg-amber-500/15 border border-amber-500/40 font-semibold shadow-sm'
                  : 'text-slate-300 hover:text-amber-300 hover:bg-amber-500/10'
              }`}
            >
              Contact
            </Link>
          </nav>

          {/* ── 3. Right Action Bar ── */}
          <div className="flex items-center gap-1.5 sm:gap-2 xl:gap-2.5 flex-shrink-0">
            
            {/* Social Links (GitHub, Upwork, Discord) */}
            <div className="hidden xl:flex items-center gap-1 border-r border-slate-800 pr-2 flex-shrink-0">
              {socialProfiles.map((item, idx) => {
                const IconComponent = item.icon;
                return (
                  <a
                    key={idx}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={item.title}
                    className={`p-1.5 rounded-full bg-slate-900 border border-slate-800 text-slate-400 transition-all ${item.hoverColor}`}
                  >
                    <IconComponent className="w-3.5 h-3.5" />
                  </a>
                );
              })}
            </div>

            {/* 4-Circle Version Capsule */}
            <div className="hidden md:flex items-center gap-1.5 bg-[#090d19]/90 backdrop-blur-md px-2 xl:px-2.5 py-1 rounded-full border border-slate-800 shadow-inner flex-shrink-0">
              {versions.map((ver) => {
                const isActive = currentTheme === ver.id;
                return (
                  <button
                    key={ver.id}
                    onClick={() => switchVersion(ver.id)}
                    className={`w-3.5 h-3.5 rounded-full transition-all duration-300 transform hover:scale-125 cursor-pointer relative ${ver.dotClass} ${
                      isActive 
                        ? `ring-2 ring-offset-2 ring-offset-[#070a13] ${ver.ringClass} scale-110` 
                        : 'opacity-70 hover:opacity-100'
                    }`}
                    title={`${ver.name} — ${ver.description}`}
                    aria-label={ver.name}
                  />
                );
              })}
            </div>

            {/* Interactive System Blueprint Trigger Button */}
            <button
              onClick={() => window.dispatchEvent(new CustomEvent('open-system-guide'))}
              className="hidden xl:inline-flex items-center gap-1.5 px-2.5 xl:px-3 py-1.5 rounded-full bg-slate-900 border border-amber-500/30 hover:border-amber-400 text-amber-300 text-xs font-mono transition-all hover:bg-slate-800 cursor-pointer shadow-sm flex-shrink-0"
              title="Interactive System Blueprint & Infographics Guide (Press ?)"
            >
              <Compass className="w-3.5 h-3.5 text-amber-400 animate-spin-slow" />
              <span>Blueprint Guide</span>
            </button>

            {/* Primary Booking / Deploy CTA Button */}
            <button
              onClick={handleBookingClick}
              className="relative group overflow-hidden rounded-full p-px font-semibold text-xs transition-all duration-300 shadow-md shadow-amber-500/20 active:scale-95 cursor-pointer flex-shrink-0"
            >
              <span className="absolute inset-0 bg-gradient-to-r from-amber-500 via-amber-400 to-amber-600 group-hover:opacity-90 transition-opacity" />
              <div className="relative px-3 sm:px-4 py-1.5 sm:py-2 rounded-full bg-[#070a13] group-hover:bg-opacity-0 transition-all flex items-center gap-1.5">
                <span className="text-white font-space tracking-tight text-xs">Deploy Mesh</span>
                <ArrowRight className="w-3.5 h-3.5 text-amber-400 group-hover:translate-x-0.5 transition-transform" />
              </div>
            </button>

            {/* Mobile Hamburger Toggle Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-full bg-slate-900 border border-slate-800 text-slate-300 hover:text-amber-400 focus:outline-none cursor-pointer"
              aria-label="Toggle Mobile Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5 text-amber-400" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

        </div>

        {/* ── Mobile Navigation Drawer (Integrated with Floating Pill) ── */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="lg:hidden mt-3 rounded-2xl bg-[#070a13]/95 border border-slate-800 p-4 space-y-4 shadow-2xl backdrop-blur-2xl"
            >
              {/* Quick Actions / 4-Circle Version Capsule on Mobile */}
              <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                <div className="flex flex-col">
                  <span className="text-xs font-mono text-slate-300 font-semibold">Active Theme</span>
                  <span className="text-[10px] font-mono text-amber-400">
                    {versions.find(v => v.id === currentTheme)?.name.split(':')[1]?.trim() || 'Prestige Gold'}
                  </span>
                </div>
                <div className="flex items-center gap-2.5 bg-[#090d19] px-3 py-1.5 rounded-full border border-slate-800 shadow-inner">
                  {versions.map((ver) => {
                    const isActive = currentTheme === ver.id;
                    return (
                      <button
                        key={ver.id}
                        onClick={() => switchVersion(ver.id)}
                        className={`w-4 h-4 rounded-full transition-all duration-300 cursor-pointer relative ${ver.dotClass} ${
                          isActive 
                            ? `ring-2 ring-offset-2 ring-offset-[#070a13] ${ver.ringClass} scale-110` 
                            : 'opacity-60 hover:opacity-100'
                        }`}
                        title={ver.name}
                        aria-label={ver.name}
                      />
                    );
                  })}
                </div>
              </div>

              {/* Primary Mobile Navigation Links */}
              <div className="text-[10px] font-mono text-amber-400 uppercase tracking-widest px-1">
                Navigation
              </div>

              <div className="grid grid-cols-2 gap-2">
                <Link
                  to="/services"
                  onClick={() => handleLinkClick('/services')}
                  className={`flex items-center gap-2 p-2.5 rounded-xl border text-xs font-semibold ${
                    location.pathname === '/services'
                      ? 'bg-amber-500/20 border-amber-500 text-amber-300 shadow-md'
                      : 'bg-slate-900 border-slate-800 text-slate-200 hover:border-amber-500/40'
                  }`}
                >
                  <Layers className="w-4 h-4 text-amber-400" />
                  <span>Services</span>
                </Link>

                <Link
                  to="/agents"
                  onClick={() => handleLinkClick('/agents')}
                  className={`flex items-center gap-2 p-2.5 rounded-xl border text-xs font-semibold ${
                    location.pathname === '/agents'
                      ? 'bg-amber-500/20 border-amber-500 text-amber-300 shadow-md'
                      : 'bg-slate-900 border-slate-800 text-slate-200 hover:border-amber-500/40'
                  }`}
                >
                  <Bot className="w-4 h-4 text-amber-400" />
                  <span>Agents</span>
                </Link>

                <Link
                  to="/roi"
                  onClick={() => handleLinkClick('/roi')}
                  className={`flex items-center gap-2 p-2.5 rounded-xl border text-xs font-semibold ${
                    location.pathname === '/roi'
                      ? 'bg-amber-500/20 border-amber-500 text-amber-300 shadow-md'
                      : 'bg-slate-900 border-slate-800 text-slate-200 hover:border-amber-500/40'
                  }`}
                >
                  <Calculator className="w-4 h-4 text-amber-400" />
                  <span>ROI Calc</span>
                </Link>

                <Link
                  to="/audit"
                  onClick={() => handleLinkClick('/audit')}
                  className={`flex items-center gap-2 p-2.5 rounded-xl border text-xs font-semibold ${
                    location.pathname === '/audit'
                      ? 'bg-amber-500/20 border-amber-500 text-amber-300 shadow-md'
                      : 'bg-slate-900 border-slate-800 text-slate-200 hover:border-amber-500/40'
                  }`}
                >
                  <Sparkles className="w-4 h-4 text-amber-400" />
                  <span>$750 Audit</span>
                </Link>

                <Link
                  to="/pricing"
                  onClick={() => handleLinkClick('/pricing')}
                  className="flex items-center gap-2 p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-xs font-medium text-white hover:border-amber-500/40"
                >
                  <Calculator className="w-4 h-4 text-gray-400" />
                  <span>Pricing</span>
                </Link>

                <Link
                  to="/guide"
                  onClick={() => handleLinkClick('/guide')}
                  className="flex items-center gap-2 p-2.5 rounded-xl bg-slate-900 border border-amber-500/30 text-xs font-semibold text-amber-300 hover:border-amber-500/60"
                >
                  <Compass className="w-4 h-4 text-amber-400" />
                  <span>Blueprint</span>
                </Link>

                <Link
                  to="/contact"
                  onClick={() => handleLinkClick('/contact')}
                  className="flex items-center gap-2 p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-xs font-medium text-white hover:border-amber-500/40"
                >
                  <Mail className="w-4 h-4 text-gray-400" />
                  <span>Contact</span>
                </Link>
              </div>

              {/* Consolidated Ecosystem Mobile Section */}
              <div className="pt-3 border-t border-slate-800">
                <div className="text-[10px] font-mono text-amber-400 uppercase tracking-widest px-1 mb-2">
                  Ecosystem &amp; Suites
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <a
                    href="http://2.25.238.185:3000"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 p-2 rounded-lg bg-slate-900/60 border border-slate-800 text-xs text-blue-300 hover:text-white hover:border-blue-500/40"
                  >
                    <Database className="w-3.5 h-3.5 text-blue-400" />
                    <span>Twenty CRM</span>
                  </a>

                  <a
                    href="http://2.25.238.185:5678"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 p-2 rounded-lg bg-slate-900/60 border border-slate-800 text-xs text-rose-300 hover:text-white hover:border-rose-500/40"
                  >
                    <Workflow className="w-3.5 h-3.5 text-rose-400" />
                    <span>n8n Workflows</span>
                  </a>

                  <a
                    href="/playground.html"
                    className="flex items-center gap-2 p-2 rounded-lg bg-slate-900/60 border border-slate-800 text-xs text-slate-300 hover:text-white hover:border-amber-500/40"
                  >
                    <Boxes className="w-3.5 h-3.5 text-amber-400" />
                    <span>Playground</span>
                  </a>

                  <a
                    href="/tools.html"
                    className="flex items-center gap-2 p-2 rounded-lg bg-slate-900/60 border border-slate-800 text-xs text-slate-300 hover:text-white hover:border-amber-500/40"
                  >
                    <LayoutGrid className="w-3.5 h-3.5 text-amber-400" />
                    <span>Tools Suite</span>
                  </a>

                  <Link
                    to="/blog"
                    className="flex items-center gap-2 p-2 rounded-lg bg-slate-900/60 border border-slate-800 text-xs text-slate-300 hover:text-white hover:border-amber-500/40 col-span-2"
                  >
                    <BookOpen className="w-3.5 h-3.5 text-amber-400" />
                    <span>Engineering Blog &amp; Case Studies</span>
                  </Link>
                </div>
              </div>

              {/* Mobile Deploy CTA */}
              <div className="pt-2">
                <button
                  onClick={handleBookingClick}
                  className="w-full py-3 rounded-full bg-gradient-to-r from-amber-500 via-amber-400 to-amber-600 text-slate-950 font-space font-bold text-sm shadow-xl shadow-amber-500/25 flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>Deploy Sovereign Mesh</span>
                  <ArrowRight className="w-4 h-4 text-slate-950" />
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
};

export default Navbar;
