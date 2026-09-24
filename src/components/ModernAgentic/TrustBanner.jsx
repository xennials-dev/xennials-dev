import React from 'react';
import { motion } from 'framer-motion';

// Official Brand Vector Logos
const ApexLogo = () => (
  <svg viewBox="0 0 32 32" className="w-5 h-5" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M4 23L16 5L28 23H21L16 13.5L11 23H4Z" fill="#E63946" />
    <path d="M12 25L16 18.5L20 25H12Z" fill="#2563EB" />
    <path d="M16 5L28 23H22L16 11V5Z" fill="#DC2626" opacity="0.85" />
    <path d="M16 13.5L18.5 19.5H13.5L16 13.5Z" fill="#FFFFFF" />
  </svg>
);

const OdooLogo = () => (
  <svg viewBox="0 0 54 22" className="w-7 h-3.5" fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* o */}
    <circle cx="8" cy="13" r="5" stroke="#714B67" strokeWidth="2.8" />
    {/* d */}
    <path d="M21 4V18" stroke="#714B67" strokeWidth="2.8" strokeLinecap="round" />
    <circle cx="17.5" cy="13" r="5" stroke="#714B67" strokeWidth="2.8" />
    {/* o */}
    <circle cx="33" cy="13" r="5" stroke="#714B67" strokeWidth="2.8" />
    {/* o */}
    <circle cx="46" cy="13" r="5" stroke="#00A09D" strokeWidth="2.8" />
  </svg>
);

const MedDataLogo = () => (
  <svg viewBox="0 0 32 32" className="w-5 h-5" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="3" y="3" width="26" height="26" rx="7" fill="#005A9C" fillOpacity="0.25" stroke="#00A3E0" strokeWidth="1.5" />
    <path d="M6 16H10L12.5 10L16.5 22L19 12.5L21.5 16H26" stroke="#00A3E0" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    <circle cx="16.5" cy="22" r="1.5" fill="#38BDF8" />
  </svg>
);

const TitanLogo = () => (
  <svg viewBox="0 0 32 32" className="w-5 h-5" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M16 3L28 8V16C28 22.8 22.8 28.5 16 30C9.2 28.5 4 22.8 4 16V8L16 3Z" fill="#0F172A" stroke="#EA580C" strokeWidth="1.5" />
    <path d="M8.5 10H23.5V14H18.5V23.5H13.5V14H8.5V10Z" fill="#EA580C" />
    <path d="M16 6.5L24 10V13L16 10L8 13V10L16 6.5Z" fill="#FDBA74" opacity="0.9" />
  </svg>
);

const VanguardLogo = () => (
  <svg viewBox="0 0 32 32" className="w-5 h-5" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="16" cy="16" r="14" fill="#8B1D24" />
    <path d="M7 21C11 23 21 23 25 21C24 22.5 20 24 16 24C12 24 8 22.5 7 21Z" fill="#FFFFFF" />
    <path d="M15 8V20M15 9L11 13H15M15 14L10 18H15" stroke="#FFFFFF" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M17 10V20M17 11L21 14H17M17 15L22 19H17" stroke="#FFFFFF" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M16 6L14 8H18L16 6Z" fill="#FCD34D" />
  </svg>
);

const ActivepiecesLogo = () => (
  <svg viewBox="0 0 32 32" className="w-5 h-5" fill="none" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="ap-grad-trust" x1="4" y1="4" x2="28" y2="28" gradientUnits="userSpaceOnUse">
        <stop stopColor="#6366F1" />
        <stop offset="0.5" stopColor="#EC4899" />
        <stop offset="1" stopColor="#F43F5E" />
      </linearGradient>
    </defs>
    <rect x="5" y="5" width="22" height="22" rx="6" fill="url(#ap-grad-trust)" />
    <circle cx="16" cy="11" r="2.5" fill="#FFFFFF" />
    <circle cx="11" cy="20" r="2.5" fill="#FFFFFF" />
    <circle cx="21" cy="20" r="2.5" fill="#FFFFFF" />
    <path d="M16 13.5V17.5M13.5 19H18.5" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" />
  </svg>
);

const SovereignLogo = () => (
  <svg viewBox="0 0 32 32" className="w-5 h-5" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M16 3L27 7V16C27 22.5 22.2 27.8 16 30C9.8 27.8 5 22.5 5 16V7L16 3Z" fill="#0B132B" stroke="#3B82F6" strokeWidth="1.5" />
    <path d="M12 19C10.3 19 9 17.7 9 16C9 14.5 10.1 13.3 11.5 13.1C12.1 11.3 13.9 10 16 10C18.4 10 20.3 11.6 20.8 13.8C22.1 14.1 23 15.2 23 16.5C23 17.9 21.9 19 20.5 19H12Z" fill="#3B82F6" />
    <circle cx="16" cy="14.8" r="1.5" fill="#FCD34D" />
  </svg>
);

const HorizonLogo = () => (
  <svg viewBox="0 0 32 32" className="w-5 h-5" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="16" cy="16" r="13" fill="#0F172A" stroke="#F97316" strokeWidth="1.5" />
    <path d="M16 7V10M22.5 9.5L20.5 11.5M9.5 9.5L11.5 11.5M7 16H10M22 16H25" stroke="#F97316" strokeWidth="1.8" strokeLinecap="round" />
    <path d="M11 16C11 13.2 13.2 11 16 11C18.8 11 21 13.2 21 16H11Z" fill="#F97316" />
    <path d="M6 19H26M9 22H23M12 25H20" stroke="#38BDF8" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
);

const partners = [
  { name: 'Apex Global Freight', category: 'Logistics & Supply Chain', Logo: ApexLogo },
  { name: 'Odoo Enterprise Core', category: 'ERP & Accounting', Logo: OdooLogo },
  { name: 'MedData Health Mesh', category: 'HIPAA MedTech', Logo: MedDataLogo },
  { name: 'Titan Freightways', category: 'Intermodal Logistics', Logo: TitanLogo },
  { name: 'Vanguard Capital', category: 'Private Equity & CPA', Logo: VanguardLogo },
  { name: 'Activepieces Automation', category: 'Open-Source Workflow', Logo: ActivepiecesLogo },
  { name: 'Sovereign Cloud VPC', category: 'Air-Gapped Infrastructure', Logo: SovereignLogo },
  { name: 'Horizon Manufacturing', category: 'Industrial ERP', Logo: HorizonLogo },
];

const TrustBanner = () => {
  return (
    <section className="relative py-10 bg-[#070a13] border-y border-white/5 overflow-hidden">
      {/* Edge gradient masks for seamless infinite fade */}
      <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-[#070a13] to-transparent z-10 pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-[#070a13] to-transparent z-10 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-4 text-center">
        <p className="text-[11px] font-mono tracking-widest uppercase text-slate-500 font-semibold">
          Trusted by Enterprise Operators, Logistics Fleets &amp; Sovereign Infrastructure Teams
        </p>
      </div>

      {/* Infinite ticker */}
      <div className="flex w-full overflow-hidden">
        <motion.div
          animate={{ x: ['0%', '-50%'] }}
          transition={{ duration: 28, ease: 'linear', repeat: Infinity }}
          className="flex gap-8 whitespace-nowrap items-center min-w-max"
        >
          {[...partners, ...partners].map((partner, idx) => {
            const LogoComponent = partner.Logo;
            return (
              <div
                key={idx}
                className="inline-flex items-center gap-3.5 px-5 py-2.5 rounded-xl bg-slate-900/50 border border-white/10 hover:border-indigo-500/40 hover:bg-slate-900/80 transition-all duration-300 group cursor-default shadow-sm"
              >
                <div className="w-9 h-9 rounded-lg bg-slate-950/80 border border-white/10 flex items-center justify-center p-1 group-hover:scale-105 group-hover:border-indigo-500/30 transition-transform shrink-0">
                  <LogoComponent />
                </div>
                <div className="text-left">
                  <div className="text-xs font-semibold text-slate-200 group-hover:text-white font-space tracking-tight transition-colors">
                    {partner.name}
                  </div>
                  <div className="text-[10px] font-mono text-slate-400 group-hover:text-slate-300 transition-colors">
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
