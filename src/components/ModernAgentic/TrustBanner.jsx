import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Truck, Building2, HeartPulse, Landmark, Cpu, Layers } from 'lucide-react';

const partners = [
  { name: 'Apex Global Freight', category: 'Logistics & Supply Chain', icon: Truck },
  { name: 'Odoo Enterprise Core', category: 'ERP & Accounting', icon: Layers },
  { name: 'MedData Health Mesh', category: 'HIPAA MedTech', icon: HeartPulse },
  { name: 'Titan Freightways', category: 'Intermodal Logistics', icon: Truck },
  { name: 'Vanguard Capital', category: 'Private Equity & CPA', icon: Landmark },
  { name: 'Activepieces Automation', category: 'Open-Source Workflow', icon: Cpu },
  { name: 'Sovereign Cloud VPC', category: 'Air-Gapped Infrastructure', icon: Shield },
  { name: 'Horizon Manufacturing', category: 'Industrial ERP', icon: Building2 },
];

const TrustBanner = () => {
  return (
    <section className="relative py-10 bg-[#070a13] border-y border-white/5 overflow-hidden">
      {/* Edge gradient masks for seamless infinite fade */}
      <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-[#070a13] to-transparent z-10 pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-[#070a13] to-transparent z-10 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-4 text-center">
        <p className="text-[11px] font-mono tracking-widest uppercase text-slate-500 font-semibold">
          Trusted by Enterprise Operators, Logistics Fleets & Sovereign Infrastructure Teams
        </p>
      </div>

      {/* Infinite ticker */}
      <div className="flex w-full overflow-hidden">
        <motion.div
          animate={{ x: ['0%', '-50%'] }}
          transition={{ duration: 25, ease: 'linear', repeat: Infinity }}
          className="flex gap-8 whitespace-nowrap items-center min-w-max"
        >
          {[...partners, ...partners].map((partner, idx) => {
            const IconComponent = partner.icon;
            return (
              <div
                key={idx}
                className="inline-flex items-center gap-3 px-5 py-2.5 rounded-xl bg-slate-900/40 border border-white/5 grayscale hover:grayscale-0 transition-all duration-300 group cursor-default"
              >
                <div className="w-8 h-8 rounded-lg bg-slate-800/80 border border-white/10 flex items-center justify-center text-slate-400 group-hover:text-indigo-400 group-hover:border-indigo-500/30 transition-colors">
                  <IconComponent className="w-4 h-4" />
                </div>
                <div className="text-left">
                  <div className="text-xs font-semibold text-slate-300 group-hover:text-white font-space tracking-tight transition-colors">
                    {partner.name}
                  </div>
                  <div className="text-[10px] font-mono text-slate-500">
                    {partner.category}
                  </div>
                </div>
              </div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};

export default TrustBanner;
