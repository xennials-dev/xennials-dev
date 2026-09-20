import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HelpCircle, ChevronDown, Sparkles, MessageSquare } from 'lucide-react';

const faqs = [
  {
    q: 'How does the Autonomous Agent Mesh differ from traditional Zapier / Make automations?',
    a: 'Traditional workflow tools rely on rigid, deterministic if/then logic that breaks when unstructured data or edge cases occur. The Xennials Agent Mesh utilizes probabilistic multi-agent reasoning, self-healing retries, and dynamic tool orchestration. When an anomaly occurs, agents analyze the context, synthesize solutions, and proceed autonomously without failing the pipeline.',
  },
  {
    q: 'Is our proprietary enterprise data ever retained or used to train third-party models?',
    a: 'Never. We enforce Zero Data Retention (ZDR) agreements with all enterprise foundation model providers (Google Cloud, Anthropic, Groq). For highly regulated environments (healthcare, defense, finance), we deploy fully air-gapped SLMs via Ollama and vLLM inside your private VPC where no telemetry ever leaves your perimeter.',
  },
  {
    q: 'How quickly can we deploy our first autonomous fleet into live production?',
    a: 'Standard production deployments typically go live within 7 to 14 business days. We begin with a rapid technical audit, connect our pre-built Activepieces & Odoo 18 middleware connectors, configure custom agent prompts with sandboxed testing, and execute phased rollouts with human approval gates.',
  },
  {
    q: 'What happens when an upstream LLM provider suffers an outage or severe rate limits?',
    a: 'Our intelligent Multi-LLM Failover Router monitors API health in real-time. If your primary model (e.g. Gemini 1.5 Pro) returns a 503 or latency exceeds 800ms, workloads are instantly redirected within 38ms to secondary LPUs (Groq Llama 3.3) or sovereign local instances with zero data loss.',
  },
  {
    q: 'Can Xennials integrate with legacy ERPs, on-prem SQL databases, and internal APIs?',
    a: 'Yes. Our agents communicate via standard REST, GraphQL, gRPC, direct PostgreSQL/MySQL connections, SSH tunnels, and webhook listeners. We specialize in modernizing legacy Odoo, SAP, Oracle, and Salesforce installations without requiring core infrastructure rebuilds.',
  },
  {
    q: 'How are human-in-the-loop safeguards enforced for high-stakes actions?',
    a: 'You define granular policy guardrails. Actions exceeding specified risk thresholds (e.g., invoices over $10,000, sensitive customer database updates, or contract dispatches) automatically pause execution and dispatch interactive Slack, Teams, or email approvals before executing the final step.',
  },
];

const FAQSection = () => {
  const [openIndex, setOpenIndex] = useState(0);

  const toggleFaq = (idx) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <section id="faq" className="relative py-28 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
      {/* Background ambient glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl pointer-events-none" />

      {/* Header */}
      <div className="text-center max-w-3xl mx-auto mb-16">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-300 text-xs font-mono uppercase tracking-wider mb-4"
        >
          <HelpCircle className="w-3.5 h-3.5" />
          Technical & Operational Clarity
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-3xl sm:text-4xl lg:text-5xl font-bold font-space tracking-tight text-white mb-6"
        >
          Frequently Asked <br className="hidden sm:inline" />
          <span className="gradient-text-cyan">Architectural Questions</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-slate-400 text-base sm:text-lg leading-relaxed"
        >
          Everything you need to know about autonomous agent deployment, security compliance, and failover mechanics.
        </motion.p>
      </div>

      {/* Accordion Container */}
      <div className="space-y-4">
        {faqs.map((faq, idx) => {
          const isOpen = openIndex === idx;

          return (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              className="rounded-2xl bg-slate-900/60 backdrop-blur-xl border border-white/10 overflow-hidden transition-all duration-300 hover:border-white/20 shadow-lg"
            >
              <button
                onClick={() => toggleFaq(idx)}
                className="w-full p-6 text-left flex items-center justify-between gap-4 focus:outline-none"
              >
                <span className="text-base sm:text-lg font-semibold text-white font-space">
                  {faq.q}
                </span>
                <motion.div
                  animate={{ rotate: isOpen ? 180 : 0 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                  className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-slate-400 flex-shrink-0"
                >
                  <ChevronDown className="w-4 h-4" />
                </motion.div>
              </button>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <div className="px-6 pb-6 pt-2 text-slate-400 text-sm sm:text-base leading-relaxed border-t border-white/5 font-sans">
                      {faq.a}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          );
        })}
      </div>

      {/* Still have questions banner */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.3 }}
        className="mt-12 p-6 rounded-2xl bg-gradient-to-r from-indigo-900/30 via-slate-900/60 to-cyan-900/30 border border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left"
      >
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 flex-shrink-0">
            <MessageSquare className="w-5 h-5" />
          </div>
          <div>
            <h4 className="text-white font-semibold text-sm">Have a unique enterprise integration requirement?</h4>
            <p className="text-xs text-slate-400">Our Principal AI Architects are available for technical discovery calls.</p>
          </div>
        </div>

        <a
          href="#booking"
          className="px-5 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 text-white text-xs font-semibold font-mono border border-white/15 transition-all flex-shrink-0"
        >
          Schedule Architectural Review
        </a>
      </motion.div>
    </section>
  );
};

export default FAQSection;
