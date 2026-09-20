import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Lock, FileText, Server, Users, Award, CheckCircle2, Activity } from 'lucide-react';
import BorderBeam from './BorderBeam';

const enterpriseFeatures = [
  {
    icon: Lock,
    title: 'Zero-Knowledge Encryption',
    tag: 'AES-256-GCM',
    desc: 'Customer payload data is encrypted in-transit and at-rest. Keys are managed exclusively in your dedicated KMS with zero vendor persistence.',
    color: 'emerald',
  },
  {
    icon: ShieldCheck,
    title: 'SOC 2 Type II & ISO 27001',
    tag: 'AUDITED ANNUALLY',
    desc: 'Rigorous independent third-party audits ensure bulletproof operational controls, continuous compliance monitoring, and strict data confidentiality.',
    color: 'indigo',
  },
  {
    icon: FileText,
    title: 'Immutable Cryptographic Audit Trails',
    tag: 'TAMPER-PROOF',
    desc: 'Every autonomous tool execution, model decision, and human intervention is logged with SHA-256 hash chains for unalterable regulatory compliance.',
    color: 'cyan',
  },
  {
    icon: Server,
    title: 'VPC & Air-Gapped Deployment',
    tag: 'SELF-HOSTED / AWS / GCP',
    desc: 'Deploy full sovereign agent fleets inside your private cloud or on-premises Kubernetes infrastructure with zero external egress dependencies.',
    color: 'amber',
  },
  {
    icon: Users,
    title: 'Granular Role-Based Access Control',
    tag: 'OIDC / SAML SSO',
    desc: 'Integrate directly with Okta, Azure AD, and Google Workspace. Configure dynamic permission gates and tiered approval hierarchies.',
    color: 'purple',
  },
  {
    icon: Award,
    title: '99.99% Uptime Enterprise SLA',
    tag: 'MISSION-CRITICAL',
    desc: 'Multi-region mesh redundancy guarantees continuous execution with automated failover and 15-minute dedicated engineering response times.',
    color: 'rose',
  },
];

const EnterpriseGrid = () => {
  return (
    <section id="enterprise" className="relative py-28 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Ambient background glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-indigo-500/5 rounded-full blur-3xl pointer-events-none" />

      {/* Header */}
      <div className="text-center max-w-3xl mx-auto mb-16">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 text-xs font-mono uppercase tracking-wider mb-4"
        >
          <ShieldCheck className="w-3.5 h-3.5" />
          Enterprise Trust & Compliance
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-3xl sm:text-4xl lg:text-5xl font-bold font-space tracking-tight text-white mb-6"
        >
          Engineered for <br className="hidden sm:inline" />
          <span className="gradient-text-indigo">Fortune 500 Security Standards</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-slate-400 text-base sm:text-lg leading-relaxed"
        >
          Enterprise autonomy without compromised boundaries. Every agent operates within strict guardrails, zero data retention agreements, and sovereign architecture.
        </motion.p>
      </div>

      {/* Feature Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
        {enterpriseFeatures.map((feat, idx) => {
          const Icon = feat.icon;
          return (
            <motion.div
              key={feat.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              whileHover={{ y: -4 }}
              className="relative p-7 rounded-2xl bg-slate-900/60 backdrop-blur-xl border border-white/10 hover:border-indigo-500/40 transition-all duration-300 flex flex-col justify-between group shadow-xl"
            >
              <div>
                <div className="flex items-center justify-between mb-5">
                  <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-indigo-400 group-hover:scale-110 group-hover:bg-indigo-500/10 transition-all duration-300">
                    <Icon className="w-6 h-6" />
                  </div>
                  <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400 bg-white/5 px-2.5 py-1 rounded border border-white/5">
                    {feat.tag}
                  </span>
                </div>

                <h3 className="text-white font-bold text-lg font-space mb-2 group-hover:text-indigo-300 transition-colors">
                  {feat.title}
                </h3>
                <p className="text-slate-400 text-sm leading-relaxed mb-6">
                  {feat.desc}
                </p>
              </div>

              <div className="pt-4 border-t border-white/5 flex items-center gap-2 text-xs font-mono text-emerald-400">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Enterprise Verified</span>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Live System Status Beacon Bar */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="relative rounded-2xl bg-slate-950/80 border border-white/10 p-6 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-xs"
      >
        <div className="flex items-center gap-3">
          <div className="relative flex items-center justify-center">
            <span className="w-3 h-3 rounded-full bg-emerald-500 animate-ping absolute" />
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
          </div>
          <div>
            <span className="text-white font-semibold">ALL AUTONOMOUS MESH NODES OPERATIONAL</span>
            <span className="text-slate-500 block text-[11px]">Global Uptime: 99.994% across US-East, EU-Central, AP-South</span>
          </div>
        </div>

        <div className="flex items-center gap-4 text-slate-400">
          <div className="flex items-center gap-1.5">
            <Activity className="w-3.5 h-3.5 text-indigo-400" />
            <span>Avg Response: 42ms</span>
          </div>
          <span className="text-slate-700">|</span>
          <a
            href="#booking"
            className="text-indigo-400 hover:text-indigo-300 font-semibold underline underline-offset-4"
          >
            Download Compliance Whitepaper
          </a>
        </div>
      </motion.div>
    </section>
  );
};

export default EnterpriseGrid;
