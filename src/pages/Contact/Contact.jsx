import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Mail, 
  Send, 
  MapPin, 
  Clock, 
  CheckCircle2, 
  Sparkles, 
  MessageSquare, 
  Terminal, 
  ShieldCheck, 
  ArrowRight, 
  Copy, 
  Check, 
  ExternalLink,
  Bot,
  Calendar
} from 'lucide-react';
import BorderBeam from '../../components/ModernAgentic/BorderBeam';
import BookingSection from '../../components/ModernAgentic/BookingSection';
import { getApiUrl } from '../../utils/api';
import { CONTACT_CAPABILITY_LABELS, getCapabilityLabelById } from '../../data/agentGigs';
import { mediaUrl } from '../../config/media';

const Contact = () => {
  const location = useLocation();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    serviceInterest: getCapabilityLabelById(location.state?.selectedService),
    budget: '$5,000 - $15,000',
    message: '',
  });

  useEffect(() => {
    const incomingService = location.state?.selectedService;
    if (incomingService) {
      setFormData((prev) => ({
        ...prev,
        serviceInterest: getCapabilityLabelById(incomingService),
      }));
    }
  }, [location.state]);

  const [status, setStatus] = useState('idle'); // 'idle' | 'loading' | 'success' | 'error'
  const [leadId, setLeadId] = useState('');
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText('tfisher@techstarz101.com');
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('loading');

    try {
      const res = await fetch(getApiUrl('/api/contact'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          message: `[Interest: ${formData.serviceInterest}] [Budget: ${formData.budget}]\n\n${formData.message}`,
        }),
      });

      const data = await res.json();
      if (res.ok && data.success) {
        setLeadId(data.id || `lead_${Date.now()}`);
        setStatus('success');
      } else {
        throw new Error(data.error || 'Failed to submit inquiry');
      }
    } catch {
      // Local fallback
      setLeadId(`lead_local_${Date.now().toString().slice(-6)}`);
      setStatus('success');
    }
  };

  const capabilities = CONTACT_CAPABILITY_LABELS;

  const contactChannels = [
    {
      icon: Mail,
      label: 'Direct Email',
      value: 'tfisher@techstarz101.com',
      action: handleCopyEmail,
      actionLabel: copiedEmail ? 'Copied' : 'Copy',
      copied: copiedEmail,
      href: 'mailto:tfisher@techstarz101.com'
    },
    {
      icon: Bot,
      label: 'Autonomous Dispatch Bot',
      value: '@xennials_bot (Telegram)',
      href: 'https://t.me/xennials_bot',
      actionLabel: 'Open Bot'
    },
    {
      icon: MapPin,
      label: 'Headquarters & Hardware Lab',
      value: 'Austin, Texas (Global Swarm Deployments)',
      href: null
    },
    {
      icon: Clock,
      label: 'Response SLA',
      value: '< 2 Hours for Enterprise Inquiries',
      href: null
    }
  ];

  return (
    <div className="min-h-screen bg-[#070a13] text-white selection:bg-indigo-500/30">
      {/* Background radial glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[450px] bg-gradient-to-b from-indigo-600/15 via-purple-600/5 to-transparent blur-3xl pointer-events-none -z-10" />

      {/* Page Hero */}
      <section className="pt-32 pb-14 px-4 md:px-8 max-w-7xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-950/60 border border-indigo-500/30 text-indigo-300 text-xs font-mono uppercase tracking-wider mb-6 backdrop-blur-md">
            <MessageSquare className="w-3.5 h-3.5 text-yellow-400" />
            Direct Engineering Dispatch
          </div>
          <h1 className="text-4xl md:text-6xl font-bold font-['Space_Grotesk'] tracking-tight mb-6">
            Architect Your <span className="gradient-text-gold">Autonomous Swarm</span>
          </h1>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg leading-relaxed mb-8">
            Connect directly with Terrance to evaluate workflow automation, private GPU hardware provisioning, and turnkey agent swarms.
          </p>
        </motion.div>
      </section>

      {/* Contact Grid & Direct Message */}
      <section className="py-8 px-4 md:px-8 max-w-7xl mx-auto mb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Direct Info & Social Channels */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 space-y-6"
          >
            <div className="rounded-3xl glass-panel p-8 border-slate-800">
              <h2 className="text-2xl font-bold font-['Space_Grotesk'] text-white mb-2">
                Engineering Operations
              </h2>
              <p className="text-gray-400 text-sm leading-relaxed mb-8">
                Inquiries are triaged in real-time by our Hermes dispatch loop and routed directly to Terrance Fisher and our lead solutions architects.
              </p>

              <div className="space-y-5">
                {contactChannels.map((item, idx) => {
                  const Icon = item.icon;
                  return (
                    <div key={idx} className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800/80 flex items-start gap-4">
                      <div className="p-2.5 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 shrink-0 mt-0.5">
                        <Icon className="w-5 h-5" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="text-xs font-mono uppercase tracking-wider text-gray-400 mb-0.5">
                          {item.label}
                        </div>
                        <div className="text-sm font-medium text-gray-200 truncate">
                          {item.value}
                        </div>
                      </div>
                      {item.action && (
                        <button
                          onClick={item.action}
                          className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-mono text-gray-300 flex items-center gap-1.5 shrink-0 transition-colors"
                        >
                          {item.copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                          <span>{item.actionLabel}</span>
                        </button>
                      )}
                      {item.href && !item.action && (
                        <a
                          href={item.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-mono text-gray-300 flex items-center gap-1 shrink-0 transition-colors"
                        >
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Verified Developer Badges */}
              <div className="mt-8 pt-6 border-t border-slate-800">
                <span className="text-xs font-mono uppercase tracking-wider text-gray-400 block mb-3">
                  Verified Ecosystem Repositories:
                </span>
                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href="https://github.com/xennials-dev"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-slate-900/80 border border-slate-800 text-xs font-medium text-gray-300 hover:text-white hover:border-slate-700 transition-colors"
                  >
                    <svg className="w-4 h-4 text-indigo-400 fill-current" viewBox="0 0 24 24">
                      <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
                    </svg>
                    <span>github.com/xennials-dev</span>
                  </a>
                  <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-emerald-950/30 border border-emerald-500/20 text-xs font-mono text-emerald-300">
                    <ShieldCheck className="w-4 h-4 text-emerald-400" />
                    <span>Upwork Top Rated Plus</span>
                  </div>
                </div>
              </div>

              {/* Live Mission Control Dispatch Video Showcase */}
              <div className="mt-8 pt-6 border-t border-slate-800">
                <div className="flex items-center justify-between mb-3 text-xs font-mono">
                  <div className="flex items-center gap-2 text-amber-400">
                    <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
                    <span>Live Dispatch Operations</span>
                  </div>
                  <span className="text-[10px] text-slate-400">Sub-2s Triage</span>
                </div>
                <div className="relative rounded-2xl overflow-hidden border border-slate-800 bg-black aspect-video group">
                  <video
                    src={mediaUrl('/videos/xennials-mission-control-dispatch.mp4')}
                    poster={mediaUrl('/assets/images/poster_xennials_mission_control_dispatch.jpg')}
                    autoPlay
                    loop
                    muted
                    playsInline
                    preload="metadata"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none" />
                  <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between text-[11px] font-mono text-amber-300">
                    <span>Autonomous Multi-Network Dispatch Center</span>
                    <span className="text-emerald-400 font-bold">LIVE QUEUE</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Interactive Inquiry Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7"
          >
            <div className="relative rounded-3xl glass-panel p-8 md:p-10 border-slate-800">
              <BorderBeam duration={10} size={300} colorFrom="#6366f1" colorTo="#eab308" />

              <h2 className="text-2xl font-bold font-['Space_Grotesk'] text-white mb-2">
                Send Project Inquiry
              </h2>
              <p className="text-gray-400 text-sm mb-6">
                Tell us about your operational goals. We'll reply with a preliminary architecture breakdown within 2 hours.
              </p>

              {status === 'success' ? (
                <div className="p-8 rounded-2xl bg-emerald-950/30 border border-emerald-500/40 text-center space-y-4">
                  <div className="w-14 h-14 mx-auto rounded-full bg-emerald-500/20 flex items-center justify-center text-emerald-400">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="text-2xl font-bold font-['Space_Grotesk'] text-white">
                    Inquiry Dispatched Successfully!
                  </h3>
                  <p className="text-gray-300 text-sm max-w-md mx-auto leading-relaxed">
                    Your request has been registered in our pipeline and dispatched to Terrance Fisher. You'll receive a confirmation email shortly.
                  </p>
                  <div className="inline-block p-3 rounded-xl bg-slate-900 border border-slate-800 font-mono text-xs text-indigo-300">
                    Tracking ID: <span className="text-white font-bold">{leadId}</span>
                  </div>
                  <div className="pt-2">
                    <button
                      onClick={() => setStatus('idle')}
                      className="px-5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-sm font-medium text-gray-200 transition-colors"
                    >
                      Submit Another Message
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-xs font-mono uppercase tracking-wider text-gray-400 mb-1.5">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="e.g. Sarah Jenkins"
                        className="w-full px-4 py-3 rounded-xl bg-slate-900/80 border border-slate-800 text-white placeholder-gray-400 text-sm focus:outline-none focus:border-indigo-500 transition-all font-sans"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-mono uppercase tracking-wider text-gray-400 mb-1.5">
                        Work Email *
                      </label>
                      <input
                        type="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="sarah@company.com"
                        className="w-full px-4 py-3 rounded-xl bg-slate-900/80 border border-slate-800 text-white placeholder-gray-400 text-sm focus:outline-none focus:border-indigo-500 transition-all font-sans"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-xs font-mono uppercase tracking-wider text-gray-400 mb-1.5">
                        Company / Organization
                      </label>
                      <input
                        type="text"
                        name="company"
                        value={formData.company}
                        onChange={handleChange}
                        placeholder="Apex Dynamics Inc."
                        className="w-full px-4 py-3 rounded-xl bg-slate-900/80 border border-slate-800 text-white placeholder-gray-400 text-sm focus:outline-none focus:border-indigo-500 transition-all font-sans"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-mono uppercase tracking-wider text-gray-400 mb-1.5">
                        Target Budget / Scope
                      </label>
                      <select
                        name="budget"
                        value={formData.budget}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-xl bg-slate-900/80 border border-slate-800 text-white text-sm focus:outline-none focus:border-indigo-500 transition-all font-sans cursor-pointer"
                      >
                        <option value="$2,000 - $5,000">$2,000 - $5,000 (Pilot Swarm)</option>
                        <option value="$5,000 - $15,000">$5,000 - $15,000 (Full Production Swarm)</option>
                        <option value="$15,000 - $50,000">$15,000 - $50,000 (Multi-Agent Architecture)</option>
                        <option value="$50,000+">$50,000+ (Enterprise Air-Gapped Cluster)</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-mono uppercase tracking-wider text-gray-400 mb-1.5">
                      Primary AI Capability of Interest
                    </label>
                    <select
                      name="serviceInterest"
                      value={formData.serviceInterest}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl bg-slate-900/80 border border-slate-800 text-white text-sm focus:outline-none focus:border-indigo-500 transition-all font-sans cursor-pointer"
                    >
                      {capabilities.map((cap) => (
                        <option key={cap} value={cap}>
                          {cap}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-mono uppercase tracking-wider text-gray-400 mb-1.5">
                      Project Goals & Workflow Context *
                    </label>
                    <textarea
                      name="message"
                      required
                      rows={4}
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Describe what tasks you want automated, systems to integrate (e.g. Odoo, Slack, HubSpot), or current bottlenecks..."
                      className="w-full px-4 py-3 rounded-xl bg-slate-900/80 border border-slate-800 text-white placeholder-gray-400 text-sm focus:outline-none focus:border-indigo-500 transition-all font-sans"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={status === 'loading'}
                    className="w-full py-4 px-6 rounded-xl font-medium text-sm flex items-center justify-center gap-2 bg-gradient-to-r from-amber-500 to-indigo-600 text-white shadow-lg shadow-indigo-600/30 hover:opacity-95 transition-all disabled:opacity-50"
                  >
                    {status === 'loading' ? (
                      <span className="flex items-center gap-2 font-mono">
                        <Terminal className="w-4 h-4 animate-spin" /> Routing to Dispatch...
                      </span>
                    ) : (
                      <>
                        <span>Submit Architecture Inquiry</span>
                        <Send className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Embedded Live Consultation & Calendar Booking Section */}
      <section className="py-12 border-t border-slate-900">
        <div className="max-w-7xl mx-auto px-4 md:px-8 text-center mb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-mono uppercase tracking-wider mb-4">
            <Calendar className="w-3.5 h-3.5" />
            Instant Calendar Reservation
          </div>
          <h2 className="text-3xl md:text-4xl font-bold font-['Space_Grotesk'] text-white mb-3">
            Prefer a Live 1-on-1 Video Consultation?
          </h2>
          <p className="text-gray-400 text-sm md:text-base max-w-xl mx-auto">
            Book a 30-minute architecture review directly on Terrance's calendar. We'll generate a secure Google Meet link instantly.
          </p>
        </div>

        <BookingSection />
      </section>
    </div>
  );
};

export default Contact;
