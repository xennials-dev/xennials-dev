import React from 'react';

// Official Technology & Framework Vector Logos
const PythonLogo = () => (
  <svg viewBox="0 0 32 32" className="w-4 h-4" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M15.8 4C10.7 4 11 6.2 11 6.2L11 8.5H16V9.3H9C5.3 9.3 4 11.7 4 15.3C4 19 6.8 19 6.8 19L8.4 19V16.7C8.4 14.1 10.6 14.1 10.6 14.1H15.9C18.3 14.1 18.3 11.8 18.3 11.8V6.5C18.3 4 15.8 4 15.8 4ZM13.4 5.7C14 5.7 14.4 6.2 14.4 6.7C14.4 7.2 14 7.7 13.4 7.7C12.9 7.7 12.4 7.2 12.4 6.7C12.4 6.2 12.9 5.7 13.4 5.7Z" fill="#387EB8" />
    <path d="M16.2 28C21.3 28 21 25.8 21 25.8L21 23.5H16V22.7H23C26.7 22.7 28 20.3 28 16.7C28 13 25.2 13 25.2 13L23.6 13V15.3C23.6 17.9 21.4 17.9 21.4 17.9H16.1C13.7 17.9 13.7 20.2 13.7 20.2V25.5C13.7 28 16.2 28 16.2 28ZM18.6 26.3C18 26.3 17.6 25.8 17.6 25.3C17.6 24.8 18 24.3 18.6 24.3C19.1 24.3 19.6 24.8 19.6 25.3C19.6 25.8 19.1 26.3 18.6 26.3Z" fill="#FFE873" />
  </svg>
);

const DockerLogo = () => (
  <svg viewBox="0 0 32 32" className="w-4 h-4" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="7" y="11" width="3" height="3" rx="0.5" fill="#2496ED" />
    <rect x="11" y="11" width="3" height="3" rx="0.5" fill="#2496ED" />
    <rect x="15" y="11" width="3" height="3" rx="0.5" fill="#2496ED" />
    <rect x="11" y="7" width="3" height="3" rx="0.5" fill="#2496ED" />
    <rect x="15" y="7" width="3" height="3" rx="0.5" fill="#2496ED" />
    <rect x="19" y="11" width="3" height="3" rx="0.5" fill="#2496ED" />
    <path d="M29 15.5C28.2 15.4 27.5 15.8 27.1 16.4C26.1 15.3 24.8 14.6 23.4 14.6V16C24.4 16 25.3 16.5 26 17.3C25.4 18.6 24 21.5 20.6 21.5C15.8 21.5 13.5 18 10 18C7.5 18 5 19.5 4 21C6.2 24.5 11 26 16.5 26C24 26 28.5 21.5 29.5 17.5C29.7 16.8 29.4 16 29 15.5Z" fill="#2496ED" />
  </svg>
);

const FastAPILogo = () => (
  <svg viewBox="0 0 32 32" className="w-4 h-4" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="16" cy="16" r="13" fill="#009688" />
    <path d="M17.5 7L9.5 17.5H16L14.5 25L22.5 14.5H16L17.5 7Z" fill="#FFFFFF" />
  </svg>
);

const N8nLogo = () => (
  <svg viewBox="0 0 32 32" className="w-4 h-4" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="3" y="10" width="7" height="12" rx="3.5" fill="#EA4B71" />
    <rect x="22" y="10" width="7" height="12" rx="3.5" fill="#FF6D5A" />
    <circle cx="16" cy="16" r="4.5" fill="#FF9A62" />
    <path d="M8 16H24" stroke="#FFFFFF" strokeWidth="2" />
  </svg>
);

const NextLogo = () => (
  <svg viewBox="0 0 32 32" className="w-4 h-4" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="16" cy="16" r="14" fill="#000000" stroke="#333333" strokeWidth="1" />
    <path d="M21.5 22L12.5 10.5H10.5V21.5H12.5V13.8L20.1 23.3C20.6 22.9 21.1 22.5 21.5 22Z" fill="#FFFFFF" />
    <rect x="20" y="10.5" width="2" height="6.5" fill="#FFFFFF" />
  </svg>
);

const SemgrepLogo = () => (
  <svg viewBox="0 0 32 32" className="w-4 h-4" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M16 4L6 9V17C6 23.5 10.3 29.5 16 31C21.7 29.5 26 23.5 26 17V9L16 4Z" fill="#132B23" stroke="#2B8753" strokeWidth="1.5" />
    <path d="M12 16L15 19L20 13" stroke="#5CEB8E" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const HermesLogo = () => (
  <svg viewBox="0 0 32 32" className="w-4 h-4" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M6 14C6 8.5 10.5 4 16 4C21.5 4 26 8.5 26 14C26 20 20 23 16 27C12 23 6 20 6 14Z" fill="#0A1E17" stroke="#10B981" strokeWidth="1.5" />
    <path d="M16 8V18M11 12L16 15L21 12" stroke="#34D399" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    <circle cx="16" cy="18" r="2" fill="#10B981" />
  </svg>
);

const ActivepiecesMarqueeLogo = () => (
  <svg viewBox="0 0 32 32" className="w-4 h-4" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="4" y="4" width="24" height="24" rx="6" fill="#9333EA" />
    <circle cx="16" cy="10" r="2.5" fill="#FFFFFF" />
    <circle cx="10" cy="20" r="2.5" fill="#FFFFFF" />
    <circle cx="22" cy="20" r="2.5" fill="#FFFFFF" />
    <path d="M16 12.5V17.5M12.5 20H19.5" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" />
  </svg>
);

const OdooMarqueeLogo = () => (
  <svg viewBox="0 0 54 22" className="w-5 h-3" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="8" cy="13" r="5" stroke="#A855F7" strokeWidth="2.8" />
    <path d="M21 4V18" stroke="#A855F7" strokeWidth="2.8" strokeLinecap="round" />
    <circle cx="17.5" cy="13" r="5" stroke="#A855F7" strokeWidth="2.8" />
    <circle cx="33" cy="13" r="5" stroke="#A855F7" strokeWidth="2.8" />
    <circle cx="46" cy="13" r="5" stroke="#06B6D4" strokeWidth="2.8" />
  </svg>
);

export const Marquee = () => {
  const stack = [
    { name: 'n8n Workflows', Logo: N8nLogo },
    { name: 'Activepieces', Logo: ActivepiecesMarqueeLogo },
    { name: 'Odoo 18 ERP', Logo: OdooMarqueeLogo },
    { name: 'Next.js 15', Logo: NextLogo },
    { name: 'Python 3.12 Engine', Logo: PythonLogo },
    { name: 'Hermes Agent Swarm', Logo: HermesLogo },
    { name: 'Docker Isolation', Logo: DockerLogo },
    { name: 'Semgrep SAST Audit', Logo: SemgrepLogo },
    { name: 'FastAPI Microservices', Logo: FastAPILogo },
  ];

  return (
    <section className="py-12 border-y border-slate-800/80 bg-slate-950/40 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 text-center mb-6">
        <p className="text-xs font-mono uppercase tracking-widest text-gray-500">
          Native Integrations &amp; Enterprise Execution Stack
        </p>
      </div>

      <div className="marquee-container overflow-hidden relative">
        <div className="marquee-track flex items-center font-mono text-sm text-gray-300">
          {stack.concat(stack).map((item, index) => {
            const LogoComponent = item.Logo;
            return (
              <div
                key={index}
                className="flex items-center gap-2.5 px-4 py-2 rounded-xl bg-slate-900/60 border border-slate-800 shrink-0 hover:border-indigo-500/40 hover:bg-slate-900 transition-all cursor-default"
              >
                <div className="w-4 h-4 flex items-center justify-center shrink-0">
                  <LogoComponent />
                </div>
                <span className="font-medium text-xs text-gray-200">{item.name}</span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Marquee;
