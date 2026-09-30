import React, { useState, useEffect, useMemo } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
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
  LayoutGrid
} from 'lucide-react';

// Social SVG Icons
const GithubIcon = ({ className = 'w-4 h-4' }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
  </svg>
);

const UpworkIcon = ({ className = 'w-4 h-4' }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M18.561 13.158c-1.102 0-2.135-.467-3.074-1.227l.228-1.076.008-.042c.207-1.143.849-3.06 2.839-3.06 1.492 0 2.703 1.212 2.703 2.703-.001 1.489-1.212 2.702-2.704 2.702zm0-8.14c-3.057 0-5.23 2.115-5.918 5.093-1.096-1.547-1.921-3.468-2.39-5.511H7.234v6.862c0 1.83-1.488 3.318-3.318 3.318-1.83 0-3.318-1.488-3.318-3.318V4.601H-0.001v6.862c0 3.262 2.656 5.918 5.917 5.918 3.261 0 5.917-2.656 5.917-5.918v-1.115c.427 1.484 1.156 3.003 2.117 4.316l-1.815 8.528h2.684l1.341-6.297c1.173.743 2.508 1.189 3.985 1.189 4.437 0 8.038-3.601 8.038-8.038.001-4.438-3.6-8.039-8.038-8.039z"/>
  </svg>
);

const DiscordIcon = ({ className = 'w-4 h-4' }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994.021-.041.001-.09-.041-.106a13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.929 1.793 8.18 1.793 12.061 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.893.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.028zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z"/>
  </svg>
);

export const Navbar = ({ onOpenBooking }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesDropdownOpen, setServicesDropdownOpen] = useState(false);
  const [currentTheme, setCurrentTheme] = useState('default');
  const location = useLocation();
  const navigate = useNavigate();

  // Scroll threshold detection for backdrop saturation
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
  }, [location.pathname]);

  // Handle Theme switching
  const handleThemeChange = (themeName) => {
    setCurrentTheme(themeName);
    if (themeName === 'default') {
      document.body.removeAttribute('data-theme');
      document.documentElement.removeAttribute('data-theme');
    } else {
      document.body.setAttribute('data-theme', themeName);
      document.documentElement.setAttribute('data-theme', themeName);
    }
  };

  // 5 Startup Core Capabilities with Direct Landing Page Routes
  const coreStartupServices = useMemo(() => [
    { name: 'Lead Generator (<60s)', path: '/agents/lead-generator', icon: Users, desc: 'Enrich 250+ ICP prospects & auto-book', color: 'text-indigo-400' },
    { name: 'Social Media Closer', path: '/agents/social-media-manager', icon: Share2, desc: 'Auto posts & 24/7 DM sales replies', color: 'text-pink-400' },
    { name: 'Marketing Campaigns', path: '/agents/marketing-campaign', icon: TrendingUp, desc: 'Autonomous growth & multi-angle A/B ads', color: 'text-amber-400' },
    { name: 'Brand & Web Launch', path: '/agents/branding-agent', icon: Palette, desc: 'From initial idea to live deployed web', color: 'text-cyan-400' },
    { name: 'AI Opportunity Audit ($750)', path: '/audit', icon: Briefcase, desc: '360° operational audit & 100% credited', color: 'text-emerald-400' },
  ], []);

  // Ecosystem Suites for Services dropdown
  const ecosystemSuites = useMemo(() => [
    { name: 'App Playground', path: '/playground.html', icon: Boxes, color: 'text-cyan-400', desc: '150+ Interactive utilities & Odoo testbed', isExternal: true },
    { name: 'Tools Directory', path: '/tools.html', icon: LayoutGrid, color: 'text-indigo-400', desc: 'OCR, Compilers & Model Routers', isExternal: true },
    { name: 'Engineering Blog', path: '/blog.html', icon: BookOpen, color: 'text-pink-400', desc: 'Sovereign AI & local hardware insights', isExternal: true },
    { name: 'All 5 Agent Gigs', path: '/agents', icon: Bot, color: 'text-amber-400', desc: 'Mirrored on Fiverr & Upwork', isExternal: false },
  ], []);

  // External Community Links & Client Moat
  const socialProfiles = useMemo(() => [
    {
      name: 'GitHub',
      href: 'https://github.com/xennials-dev/xennials-dev',
      title: 'GitHub Open-Source Sovereign Mesh',
      icon: GithubIcon,
      hoverColor: 'hover:text-white hover:border-indigo-500'
    },
    {
      name: 'Upwork',
      href: 'https://www.upwork.com/freelancers/~0120e0f42c1adb16f6?mp_source=share',
      title: 'Hire on Upwork (Top Rated Freelancer)',
      icon: UpworkIcon,
      hoverColor: 'hover:text-emerald-400 hover:border-emerald-500/80 text-emerald-400'
    },
    {
      name: 'Discord',
      href: 'https://discord.gg/xennials-mesh',
      title: 'Operators & Clients Vault: Gated Agent Templates & Build Teardowns',
      icon: DiscordIcon,
      hoverColor: 'hover:text-indigo-400 hover:border-indigo-500 text-indigo-400'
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
  };

  return (
    <header className={`sticky top-0 z-50 w-full transition-all duration-300 bg-[#070a13] border-b ${
      scrolled 
        ? 'border-slate-800 shadow-2xl shadow-black/80' 
        : 'border-slate-800/80 shadow-lg'
    }`}>
      {/* Top Ambient Glow Line */}
      <div className="h-[2px] w-full bg-gradient-to-r from-transparent via-indigo-500/60 via-amber-400/40 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20 gap-2 md:gap-4">
          
          {/* ── 1. Brand Title & Logo ── */}
          <Link 
            to="/" 
            onClick={() => handleLinkClick('/')}
            className="flex items-center gap-2.5 group focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 rounded-xl flex-shrink-0"
            aria-label="Xennials Home"
          >
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500 via-purple-500 to-amber-500 p-0.5 shadow-lg shadow-indigo-500/20 group-hover:scale-105 transition-transform flex-shrink-0">
              <div className="w-full h-full bg-[#070a13] rounded-[10px] flex items-center justify-center">
                <span className="font-space font-bold text-amber-400 text-base">X</span>
              </div>
            </div>

            <div className="flex flex-col">
              <div className="flex items-center gap-1.5">
                <span className="font-space font-bold text-white text-base md:text-lg tracking-tight group-hover:text-amber-400 transition-colors">
                  Xennials
                </span>
                <span className="hidden xs:inline-flex px-1.5 py-0.2 rounded text-[8px] font-mono font-semibold bg-indigo-500/10 text-indigo-300 border border-indigo-500/20">
                  AI
                </span>
              </div>
              <span className="text-[9px] font-mono text-slate-400 uppercase tracking-widest leading-none">
                Autonomous Fleet
              </span>
            </div>
          </Link>

          {/* ── 2. Desktop Navigation ── */}
          <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-1 xl:gap-2">
            
            {/* Services with Dropdown Chevron & Layers Icon (Solid Non-Transparent Pill & Menu) */}
            <div 
              className="relative"
              onMouseEnter={() => setServicesDropdownOpen(true)}
              onMouseLeave={() => setServicesDropdownOpen(false)}
            >
              <Link
                to="/services"
                onClick={() => handleLinkClick('/services')}
                className={`px-3 py-1.5 rounded-xl text-xs font-medium transition-all duration-200 flex items-center gap-1.5 relative ${
                  location.pathname === '/services'
                    ? 'text-white bg-indigo-600 border border-indigo-400 shadow-md shadow-indigo-600/30 font-semibold'
                    : 'text-slate-200 hover:text-white bg-slate-900 hover:bg-slate-800 border border-slate-700/80 shadow-sm'
                }`}
                title="5 Core Autonomous AI Agents & Suites"
              >
                <Layers className={`w-3.5 h-3.5 ${location.pathname === '/services' ? 'text-amber-300' : 'text-indigo-400'}`} />
                <span>Services</span>
                <ChevronDown className={`w-3 h-3 text-slate-400 transition-transform duration-200 ${servicesDropdownOpen ? 'rotate-180 text-amber-400' : ''}`} />
              </Link>

              {/* Services Mega Dropdown Menu - 100% Solid Non-Transparent */}
              <AnimatePresence>
                {servicesDropdownOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    transition={{ duration: 0.15 }}
                    className="absolute left-0 top-full pt-2 w-80 z-50 pointer-events-auto"
                  >
                    <div className="rounded-2xl bg-[#0a0f1d] border border-slate-700 shadow-2xl p-3 space-y-1">
                      
                      {/* Section 1: 5 Core Startup Services */}
                      <div className="px-3 py-1 text-[10px] font-mono text-indigo-300 uppercase tracking-wider border-b border-slate-800 flex items-center justify-between">
                        <span>5 Core AI Capabilities</span>
                        <span className="text-amber-400">Production</span>
                      </div>

                      {coreStartupServices.map((srv, idx) => {
                        const SrvIcon = srv.icon;
                        return (
                          <Link
                            key={idx}
                            to={srv.path}
                            onClick={() => handleLinkClick(srv.path)}
                            className="flex items-start gap-2.5 p-2 rounded-xl bg-slate-900/60 hover:bg-slate-800 border border-transparent hover:border-slate-700/60 transition-colors group/item"
                          >
                            <div className={`p-1.5 rounded-lg bg-slate-900 border border-white/10 ${srv.color} group-hover/item:scale-105 transition-transform mt-0.5`}>
                              <SrvIcon className="w-3.5 h-3.5" />
                            </div>
                            <div className="flex flex-col">
                              <span className="text-xs font-medium text-white group-hover/item:text-amber-300 transition-colors">
                                {srv.name}
                              </span>
                              <span className="text-[10px] text-slate-400 leading-tight">
                                {srv.desc}
                              </span>
                            </div>
                          </Link>
                        );
                      })}

                      {/* Section 2: Platform Suites (Playground, Tools, Blog) */}
                      <div className="pt-2 border-t border-slate-800">
                        <div className="px-3 py-1 text-[10px] font-mono text-cyan-300 uppercase tracking-wider flex items-center justify-between">
                          <span>Interactive Ecosystem</span>
                          <span className="text-emerald-400">Live</span>
                        </div>
                        <div className="grid grid-cols-2 gap-1 mt-1">
                          {ecosystemSuites.map((suite, idx) => {
                            const SuiteIcon = suite.icon;
                            if (suite.isExternal) {
                              return (
                                <a
                                  key={idx}
                                  href={suite.path}
                                  className="flex items-center gap-1.5 p-1.5 rounded-lg bg-slate-900/40 hover:bg-slate-800 text-[11px] text-gray-300 hover:text-white transition-colors"
                                >
                                  <SuiteIcon className={`w-3 h-3 ${suite.color}`} />
                                  <span className="truncate">{suite.name}</span>
                                </a>
                              );
                            }
                            return (
                              <Link
                                key={idx}
                                to={suite.path}
                                onClick={() => handleLinkClick(suite.path)}
                                className="flex items-center gap-1.5 p-1.5 rounded-lg bg-slate-900/40 hover:bg-slate-800 text-[11px] text-gray-300 hover:text-white transition-colors"
                              >
                                <SuiteIcon className={`w-3 h-3 ${suite.color}`} />
                                <span className="truncate">{suite.name}</span>
                              </Link>
                            );
                          })}
                        </div>
                      </div>

                      {/* View All Services Footer */}
                      <div className="pt-2 border-t border-slate-800">
                        <Link
                          to="/services"
                          onClick={() => handleLinkClick('/services')}
                          className="flex items-center justify-between px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold transition-colors shadow-md shadow-indigo-600/30"
                        >
                          <span>Explore Services Architecture</span>
                          <ArrowRight className="w-3 h-3" />
                        </Link>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* 📖 Blog */}
            <a
              href="/blog.html"
              className="px-3 py-1.5 rounded-xl text-xs font-semibold text-pink-400 hover:text-pink-300 hover:bg-pink-500/10 transition-all flex items-center gap-1.5"
              title="Autonomous AI Engineering Insights"
            >
              <BookOpen className="w-3.5 h-3.5 text-pink-400" />
              <span>Blog</span>
            </a>

            {/* 🧊 App Playground */}
            <a
              href="/playground.html"
              className="px-3 py-1.5 rounded-xl text-xs font-semibold text-cyan-400 hover:text-cyan-300 hover:bg-cyan-500/10 transition-all flex items-center gap-1.5"
              title="150+ Interactive Utilities & App Sandbox"
            >
              <Boxes className="w-3.5 h-3.5 text-cyan-400" />
              <span>App Playground</span>
            </a>

            {/* ⊞ Tools */}
            <a
              href="/tools.html"
              className="px-3 py-1.5 rounded-xl text-xs font-semibold text-indigo-400 hover:text-indigo-300 hover:bg-indigo-500/10 transition-all flex items-center gap-1.5"
              title="Generative AI Tools & Model Router"
            >
              <LayoutGrid className="w-3.5 h-3.5 text-indigo-400" />
              <span>Tools</span>
            </a>

            {/* All 5 Gigs / Agents */}
            <Link
              to="/agents"
              onClick={() => handleLinkClick('/agents')}
              className={`px-2.5 py-1.5 rounded-xl text-xs font-medium transition-all ${
                location.pathname.startsWith('/agents') || location.pathname.startsWith('/gigs')
                  ? 'text-white bg-indigo-600/20 border border-indigo-500/40 font-semibold'
                  : 'text-slate-300 hover:text-white hover:bg-white/5'
              }`}
              title="5 Productized Agent Gigs mirrored on Fiverr & Upwork"
            >
              <span>Gigs</span>
            </Link>

            {/* High-Converting Paid Funnel: $750 Audit */}
            <Link
              to="/audit"
              onClick={() => handleLinkClick('/audit')}
              className={`px-2.5 py-1.5 rounded-xl text-xs font-medium transition-all flex items-center gap-1 ${
                location.pathname === '/audit'
                  ? 'text-amber-300 bg-amber-500/20 border border-amber-500/50 font-bold'
                  : 'text-amber-400/90 hover:text-amber-300 hover:bg-amber-500/10 border border-amber-500/30'
              }`}
              title="$750 AI Opportunity Audit (100% Credited to Deployments)"
            >
              <Sparkles className="w-3 h-3 text-amber-400 animate-pulse" />
              <span>Audit</span>
            </Link>

            {/* Money Page: ROI Calculator */}
            <Link
              to="/roi"
              onClick={() => handleLinkClick('/roi')}
              className={`px-2.5 py-1.5 rounded-xl text-xs font-medium transition-all flex items-center gap-1 ${
                location.pathname === '/roi' || location.pathname === '/roi-calculator'
                  ? 'text-white bg-indigo-600/20 border border-indigo-500/40 font-semibold'
                  : 'text-slate-300 hover:text-white hover:bg-white/5'
              }`}
              title="Interactive Enterprise AI ROI Calculator"
            >
              <Calculator className="w-3 h-3 text-emerald-400" />
              <span>ROI</span>
            </Link>

            {/* About */}
            <Link
              to="/about"
              onClick={() => handleLinkClick('/about')}
              className={`px-2.5 py-1.5 rounded-xl text-xs font-medium transition-all ${
                location.pathname === '/about'
                  ? 'text-white bg-indigo-600/20 border border-indigo-500/40 font-semibold'
                  : 'text-slate-300 hover:text-white hover:bg-white/5'
              }`}
            >
              About
            </Link>

            {/* Pricing */}
            <Link
              to="/pricing"
              onClick={() => handleLinkClick('/pricing')}
              className={`px-2.5 py-1.5 rounded-xl text-xs font-medium transition-all ${
                location.pathname === '/pricing'
                  ? 'text-white bg-indigo-600/20 border border-indigo-500/40 font-semibold'
                  : 'text-slate-300 hover:text-white hover:bg-white/5'
              }`}
            >
              Pricing
            </Link>

            {/* Contact */}
            <Link
              to="/contact"
              onClick={() => handleLinkClick('/contact')}
              className={`px-2.5 py-1.5 rounded-xl text-xs font-medium transition-all ${
                location.pathname === '/contact'
                  ? 'text-white bg-indigo-600/20 border border-indigo-500/40 font-semibold'
                  : 'text-slate-300 hover:text-white hover:bg-white/5'
              }`}
            >
              Contact
            </Link>
          </nav>

          {/* ── 3. Right Action Bar ── */}
          <div className="flex items-center gap-2 sm:gap-3">
            
            {/* Social Links (GitHub, Upwork, Discord) */}
            <div className="hidden sm:flex items-center gap-1.5 border-r border-slate-800 pr-2.5">
              {socialProfiles.map((item, idx) => {
                const IconComponent = item.icon;
                return (
                  <a
                    key={idx}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={item.title}
                    className={`p-1.5 rounded-lg bg-slate-900 border border-slate-800 text-slate-400 transition-all ${item.hoverColor}`}
                  >
                    <IconComponent className="w-3.5 h-3.5" />
                  </a>
                );
              })}
            </div>

            {/* Interactive Theme Selector */}
            <div className="hidden xl:flex items-center gap-1 bg-slate-900/80 p-1 rounded-xl border border-slate-800">
              <button
                onClick={() => handleThemeChange('default')}
                className={`w-3.5 h-3.5 rounded-full bg-indigo-500 ${currentTheme === 'default' ? 'ring-2 ring-indigo-400' : 'opacity-60 hover:opacity-100'} transition-all`}
                title="Default Indigo Theme"
              />
              <button
                onClick={() => handleThemeChange('emerald')}
                className={`w-3.5 h-3.5 rounded-full bg-emerald-500 ${currentTheme === 'emerald' ? 'ring-2 ring-emerald-400' : 'opacity-60 hover:opacity-100'} transition-all`}
                title="Emerald Matrix Theme"
              />
              <button
                onClick={() => handleThemeChange('amber')}
                className={`w-3.5 h-3.5 rounded-full bg-amber-500 ${currentTheme === 'amber' ? 'ring-2 ring-amber-400' : 'opacity-60 hover:opacity-100'} transition-all`}
                title="Amber Sovereign Theme"
              />
              <button
                onClick={() => handleThemeChange('purple')}
                className={`w-3.5 h-3.5 rounded-full bg-purple-500 ${currentTheme === 'purple' ? 'ring-2 ring-purple-400' : 'opacity-60 hover:opacity-100'} transition-all`}
                title="Deep Purple & Cyber Theme"
              />
            </div>

            {/* Primary Booking / Deploy CTA Button */}
            <button
              onClick={handleBookingClick}
              className="relative group overflow-hidden rounded-xl p-px font-semibold text-xs transition-all duration-300 shadow-md shadow-indigo-600/20 active:scale-95 cursor-pointer"
            >
              <span className="absolute inset-0 bg-gradient-to-r from-amber-500 via-indigo-600 to-purple-600 group-hover:opacity-90 transition-opacity" />
              <div className="relative px-3 sm:px-4 py-2 rounded-[11px] bg-[#070a13] group-hover:bg-opacity-0 transition-all flex items-center gap-1.5 sm:gap-2">
                <span className="text-white font-space tracking-tight">Deploy Mesh</span>
                <ArrowRight className="w-3.5 h-3.5 text-amber-400 group-hover:translate-x-0.5 transition-transform" />
              </div>
            </button>

            {/* Mobile Hamburger Toggle Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 hover:text-white focus:outline-none cursor-pointer"
              aria-label="Toggle Mobile Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5 text-amber-400" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

        </div>
      </div>

      {/* ── Mobile Navigation Drawer ── */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden bg-[#070a13] border-b border-slate-800 px-4 pt-3 pb-6 space-y-4 shadow-2xl"
          >
            {/* Quick Actions / Theme Selector on Mobile */}
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <span className="text-xs font-mono text-slate-400">Palette Theme</span>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => handleThemeChange('default')}
                  className={`w-5 h-5 rounded-full bg-indigo-500 ${currentTheme === 'default' ? 'ring-2 ring-indigo-400' : ''}`}
                  title="Default Indigo"
                />
                <button
                  onClick={() => handleThemeChange('emerald')}
                  className={`w-5 h-5 rounded-full bg-emerald-500 ${currentTheme === 'emerald' ? 'ring-2 ring-emerald-400' : ''}`}
                  title="Emerald Matrix"
                />
                <button
                  onClick={() => handleThemeChange('amber')}
                  className={`w-5 h-5 rounded-full bg-amber-500 ${currentTheme === 'amber' ? 'ring-2 ring-amber-400' : ''}`}
                  title="Amber Sovereign"
                />
                <button
                  onClick={() => handleThemeChange('purple')}
                  className={`w-5 h-5 rounded-full bg-purple-500 ${currentTheme === 'purple' ? 'ring-2 ring-purple-400' : ''}`}
                  title="Deep Purple & Amber"
                />
              </div>
            </div>

            {/* Nav Links on Mobile */}
            <div className="text-[10px] font-mono text-slate-400 uppercase tracking-widest px-2">
              Primary Navigation
            </div>

            <div className="grid grid-cols-2 gap-2">
              <Link
                to="/services"
                onClick={() => handleLinkClick('/services')}
                className={`flex items-center gap-2.5 p-3 rounded-xl border text-xs font-semibold ${
                  location.pathname === '/services'
                    ? 'bg-indigo-600 border-indigo-400 text-white shadow-md'
                    : 'bg-slate-900 border-slate-800 text-slate-200 hover:border-indigo-500'
                }`}
              >
                <Layers className="w-4 h-4 text-amber-400" />
                <span>Services</span>
              </Link>

              <a
                href="/blog.html"
                className="flex items-center gap-2.5 p-3 rounded-xl bg-pink-950/20 border border-pink-500/30 text-xs font-semibold text-pink-300 hover:border-pink-500"
              >
                <BookOpen className="w-4 h-4 text-pink-400" />
                <span>Blog</span>
              </a>

              <a
                href="/playground.html"
                className="flex items-center gap-2.5 p-3 rounded-xl bg-cyan-950/20 border border-cyan-500/30 text-xs font-semibold text-cyan-300 hover:border-cyan-500"
              >
                <Boxes className="w-4 h-4 text-cyan-400" />
                <span>Playground</span>
              </a>

              <a
                href="/tools.html"
                className="flex items-center gap-2.5 p-3 rounded-xl bg-indigo-950/20 border border-indigo-500/30 text-xs font-semibold text-indigo-300 hover:border-indigo-500"
              >
                <LayoutGrid className="w-4 h-4 text-indigo-400" />
                <span>Tools</span>
              </a>

              <Link
                to="/contact"
                onClick={() => handleLinkClick('/contact')}
                className="flex items-center gap-2.5 p-3 rounded-xl bg-slate-900 border border-slate-800 text-xs font-medium text-white hover:border-indigo-500"
              >
                <Mail className="w-4 h-4 text-emerald-400" />
                <span>Contact</span>
              </Link>

              <Link
                to="/about"
                onClick={() => handleLinkClick('/about')}
                className="flex items-center gap-2.5 p-3 rounded-xl bg-slate-900 border border-slate-800 text-xs font-medium text-white hover:border-indigo-500"
              >
                <Users className="w-4 h-4 text-gray-400" />
                <span>About</span>
              </Link>

              <Link
                to="/pricing"
                onClick={() => handleLinkClick('/pricing')}
                className="flex items-center gap-2.5 p-3 rounded-xl bg-slate-900 border border-slate-800 text-xs font-medium text-white hover:border-indigo-500"
              >
                <Calculator className="w-4 h-4 text-gray-400" />
                <span>Pricing</span>
              </Link>
            </div>

            {/* 5 Core Services Quick Links in Mobile Menu */}
            <div className="pt-3 border-t border-slate-800">
              <div className="text-[10px] font-mono text-indigo-400 uppercase tracking-widest px-2 mb-2">
                5 Core Autonomous Services
              </div>
              <div className="grid grid-cols-1 gap-1.5">
                {coreStartupServices.map((srv, idx) => {
                  const SrvIcon = srv.icon;
                  return (
                    <Link
                      key={idx}
                      to="/services"
                      onClick={() => handleLinkClick('/services')}
                      className="flex items-center gap-2.5 p-2 rounded-lg hover:bg-slate-900 text-xs text-slate-300 hover:text-white transition-colors"
                    >
                      <SrvIcon className={`w-3.5 h-3.5 ${srv.color}`} />
                      <span>{srv.name}</span>
                    </Link>
                  );
                })}
              </div>
            </div>

            {/* Mobile Deploy CTA */}
            <div className="pt-2">
              <button
                onClick={handleBookingClick}
                className="w-full py-3 rounded-xl bg-gradient-to-r from-amber-500 via-indigo-600 to-purple-600 text-white font-space font-bold text-sm shadow-xl shadow-indigo-600/30 flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Deploy Sovereign Mesh</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
