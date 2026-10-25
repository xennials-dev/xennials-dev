import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  HelpCircle, 
  Search, 
  Sparkles, 
  ChevronDown, 
  ArrowRight, 
  Cpu, 
  ShieldCheck, 
  Share2, 
  Zap, 
  Terminal,
  MessageSquare,
  Compass
} from 'lucide-react';
import BorderBeam from '../../components/ModernAgentic/BorderBeam';

const FAQ = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [openIndex, setOpenIndex] = useState(0);

  const categories = ['All', 'Core Swarms', 'Security & Hardware', 'Integrations & ERP', 'Consulting & Pricing'];

  const allFaqs = [
    {
      category: 'Core Swarms',
      question: 'What specific capabilities do Xennials AI agent swarms automate?',
      answer: 'Our startup specializes in 5 core autonomous systems: 1) Social Media Manager that drafts, schedules, and automatically replies to comments in your brand voice; 2) Autonomous Marketing Agent that generates full multi-channel ad campaigns and copy; 3) Lead Generator that proactively discovers high-intent prospects and orchestrates outreach; 4) Branding Agent that turns initial concepts into brand assets, design systems, and deployment; and 5) AI Business Consulting that performs deep operational audits with an implementation roadmap.'
    },
    {
      category: 'Core Swarms',
      question: 'How do the Social Media Manager comment replies prevent hallucinations or off-brand responses?',
      answer: 'Every incoming comment passes through a three-stage reflection pipeline: sentiment classification, context grounding against your proprietary knowledge base (Qdrant vector store), and a brand-safety guardrail check before any response is dispatched. You can also configure human-in-the-loop approval thresholds for high-stakes customer inquiries.'
    },
    {
      category: 'Core Swarms',
      question: 'What is the Brand-to-Deploy Swarm workflow?',
      answer: 'The Brand-to-Deploy agent swarm accepts raw conceptual prompts or business requirements and produces: brand voice guidelines, color palettes, visual asset renders, copy decks, and a fully functional, containerized web application deployed directly to production infrastructure with automated SSL and telemetry.'
    },
    {
      category: 'Security & Hardware',
      question: 'Can Xennials agents run completely air-gapped with zero cloud egress?',
      answer: 'Yes. We specialize in local on-premise deployments using dedicated hardware (such as dual RTX 4090/6000 Ada or Mac Studio clusters). All neural model weights (DeepSeek R1, Llama 3.3, Mistral NeMo) and vector stores run locally on your internal subnet without transmitting sensitive customer data over the public internet.'
    },
    {
      category: 'Security & Hardware',
      question: 'What compliance standards are supported for enterprise swarms?',
      answer: 'Our architectures are engineered to comply with SOC 2 Type II, HIPAA, and GDPR frameworks. All persistent customer logs are encrypted at rest with AES-256 and in transit via TLS 1.3. We provide verifiable audit trails and automated compliance reports.'
    },
    {
      category: 'Integrations & ERP',
      question: 'How does Xennials integrate with Odoo 18 and our existing CRM/ERP?',
      answer: 'We provide bi-directional JSON-RPC and REST connectors for Odoo 18 Enterprise and Community editions. Our agent swarms can automatically sync qualified leads into CRM pipelines, generate quotations, trigger automated follow-ups, and update inventory balances in real-time.'
    },
    {
      category: 'Integrations & ERP',
      question: 'Which third-party platforms and messaging channels can be connected?',
      answer: 'Out of the box, our swarms connect with Discord, Telegram, Slack, GitHub, LinkedIn, Twitter/X, Instagram, Odoo, PostgreSQL, Supabase, and custom internal REST/GraphQL APIs.'
    },
    {
      category: 'Consulting & Pricing',
      question: 'What does the AI Business Consulting and Audit include?',
      answer: 'Our consulting process begins with a comprehensive audit of your team\'s operational bottlenecks, manual data entry workflows, and marketing funnels. We provide a prioritized Matrix of Automation Opportunities, expected ROI projections, and a hands-on implementation blueprint tailored to your stack.'
    },
    {
      category: 'Consulting & Pricing',
      question: 'How quickly can our team deploy an initial pilot swarm?',
      answer: 'Standard swarms (Social Media Manager & Lead Generation) can be provisioned within 24 to 48 hours. Custom local hardware deployments and deep ERP integrations typically launch in 1 to 2 weeks with continuous testing.'
    },
    {
      category: 'Consulting & Pricing',
      question: 'What are the pricing models and cancellation policies?',
      answer: 'We offer straightforward monthly and discounted annual subscriptions with no long-term lock-in. Custom enterprise on-premise clusters are scoped with flat-rate infrastructure and ongoing maintenance SLA tiers.'
    }
  ];

  const filteredFaqs = allFaqs.filter((faq) => {
    const matchesCategory = activeCategory === 'All' || faq.category === activeCategory;
    const matchesSearch = 
      faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-[#070a13] text-white selection:bg-indigo-500/30">
      {/* Background radial glow effects */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[450px] bg-gradient-to-b from-indigo-600/15 via-purple-600/5 to-transparent blur-3xl pointer-events-none -z-10" />

      {/* Page Hero */}
      <section className="pt-32 pb-16 px-4 md:px-8 max-w-7xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-950/60 border border-indigo-500/30 text-indigo-300 text-xs font-mono uppercase tracking-wider mb-6 backdrop-blur-md">
            <HelpCircle className="w-3.5 h-3.5 text-yellow-400" />
            Knowledge Base & Architecture FAQ
          </div>
          <h1 className="text-4xl md:text-6xl font-bold font-['Space_Grotesk'] tracking-tight mb-6">
            Frequently Asked <span className="gradient-text-gold">Questions</span>
          </h1>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg leading-relaxed mb-10">
            Everything you need to know about our autonomous AI swarms, local zero-cloud-egress hardware, and custom enterprise deployments.
          </p>

          {/* Search Bar */}
          <div className="max-w-xl mx-auto relative mb-10">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-400">
              <Search className="w-5 h-5" />
            </div>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by keyword, hardware, Odoo, or capability..."
              className="w-full pl-12 pr-4 py-3.5 rounded-2xl bg-slate-900/80 border border-slate-800 text-white placeholder-gray-400 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all font-sans text-sm backdrop-blur-md"
            />
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap items-center justify-center gap-2 max-w-3xl mx-auto">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => {
                  setActiveCategory(cat);
                  setOpenIndex(0);
                }}
                className={`px-4 py-2 rounded-xl text-xs md:text-sm font-medium transition-all ${
                  activeCategory === cat
                    ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/25 border border-indigo-400/30'
                    : 'bg-slate-900/80 text-gray-400 hover:text-white border border-slate-800/80 hover:border-slate-700'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </motion.div>
      </section>

      {/* Accordions List Section */}
      <section className="py-12 px-4 md:px-8 max-w-4xl mx-auto">
        <div className="space-y-4">
          {filteredFaqs.length > 0 ? (
            filteredFaqs.map((faq, idx) => {
              const isOpen = openIndex === idx;
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: idx * 0.05 }}
                  className={`rounded-2xl glass-panel border transition-all duration-200 overflow-hidden ${
                    isOpen ? 'border-indigo-500/50 shadow-lg shadow-indigo-500/5' : 'border-slate-800/80 hover:border-slate-700'
                  }`}
                >
                  <button
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="w-full p-6 text-left flex items-start justify-between gap-4 hover:bg-slate-800/30 transition-colors"
                  >
                    <div className="space-y-1">
                      <span className="text-[11px] font-mono uppercase tracking-wider text-amber-400 block">
                        {faq.category}
                      </span>
                      <h3 className="font-['Space_Grotesk'] text-base md:text-lg font-semibold text-gray-100">
                        {faq.question}
                      </h3>
                    </div>
                    <div className={`mt-1 p-1.5 rounded-lg bg-slate-800/60 border border-slate-700/60 text-gray-300 transition-transform duration-200 ${isOpen ? 'rotate-180 text-amber-400' : ''}`}>
                      <ChevronDown className="w-4 h-4" />
                    </div>
                  </button>

                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="px-6 pb-6 pt-2 text-gray-300 text-sm md:text-base leading-relaxed border-t border-slate-800/60"
                      >
                        {faq.answer}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })
          ) : (
            <div className="text-center py-16 p-8 rounded-2xl glass-panel border-slate-800">
              <p className="text-gray-400 text-base mb-4">No matching questions found for "{searchQuery}".</p>
              <button
                onClick={() => { setSearchQuery(''); setActiveCategory('All'); }}
                className="px-4 py-2 rounded-xl bg-slate-800 text-sm text-gray-300 hover:text-white"
              >
                Reset Search
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Still Have Questions CTA */}
      <section className="py-20 px-4 md:px-8 max-w-4xl mx-auto">
        <div className="relative rounded-3xl glass-panel p-8 md:p-12 border-indigo-500/30 text-center overflow-hidden">
          <BorderBeam duration={10} size={300} colorFrom="#eab308" colorTo="#6366f1" />
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/30 text-indigo-300 text-xs font-mono uppercase tracking-wider mb-4">
            <MessageSquare className="w-3.5 h-3.5" />
            Direct Consultation
          </div>
          <h2 className="text-3xl font-bold font-['Space_Grotesk'] text-white mb-4">
            Have a Complex Enterprise Architecture Question?
          </h2>
          <p className="text-gray-400 text-sm md:text-base max-w-xl mx-auto mb-8">
            Speak directly with Terrance about custom hardware builds, latency benchmarks, or private vector store partitioning.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/book"
              className="py-3.5 px-6 rounded-xl font-medium text-sm bg-gradient-to-r from-amber-500 to-indigo-600 text-white shadow-lg shadow-indigo-600/30 hover:opacity-95 transition-all flex items-center gap-2"
            >
              <span>Schedule Architecture Consultation</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href="mailto:tfisher@techstarz101.com"
              className="py-3.5 px-6 rounded-xl font-medium text-sm bg-slate-800/80 hover:bg-slate-800 text-white border border-slate-700 transition-all"
            >
              Email tfisher@techstarz101.com
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default FAQ;
