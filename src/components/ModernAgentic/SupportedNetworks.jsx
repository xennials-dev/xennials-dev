import React from 'react';

// ==============================================================================
// 13 SUPPORTED SOCIAL NETWORKS & PLATFORMS
// User can update these URLs once accounts are connected
// ==============================================================================
export const SOCIAL_NETWORKS = [
  {
    id: 'tiktok',
    name: 'TikTok',
    handle: '@techstarz101',
    emailAlias: 'social+tiktok@techstarz101.com',
    url: 'https://www.tiktok.com/@techstarz101',
    hoverColor: 'hover:text-[#00f2fe] hover:border-[#00f2fe]/40',
    icon: (props) => (
      <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
        <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.35 0 .68.07.99.19V8.9a6.38 6.38 0 0 0-.99-.08A6.34 6.34 0 0 0 3 15.16a6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.34-6.34V8.41a8.33 8.33 0 0 0 4.91 1.57V6.53a4.86 4.86 0 0 1-1-.25z" />
      </svg>
    )
  },
  {
    id: 'instagram',
    name: 'Instagram',
    handle: '@techstarz101',
    emailAlias: 'social+instagram@techstarz101.com',
    url: 'https://www.instagram.com/techstarz101',
    hoverColor: 'hover:text-[#e1306c] hover:border-[#e1306c]/40',
    icon: (props) => (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
      </svg>
    )
  },
  {
    id: 'youtube',
    name: 'YouTube',
    handle: '@TechStarz101',
    emailAlias: 'social+youtube@techstarz101.com',
    url: 'https://www.youtube.com/@TechStarz101',
    hoverColor: 'hover:text-[#ff0000] hover:border-[#ff0000]/40',
    icon: (props) => (
      <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
        <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
      </svg>
    )
  },
  {
    id: 'linkedin',
    name: 'LinkedIn',
    handle: 'techstarz101',
    emailAlias: 'social+linkedin@techstarz101.com',
    url: 'https://www.linkedin.com/company/techstarz101',
    hoverColor: 'hover:text-[#0077b5] hover:border-[#0077b5]/40',
    icon: (props) => (
      <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
        <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9v8.37H9.2V10.9H6.46M7.83 6.74c-.95 0-1.72.77-1.72 1.72 0 .96.77 1.73 1.72 1.73s1.73-.77 1.73-1.73c0-.95-.78-1.72-1.73-1.72z" />
      </svg>
    )
  },
  {
    id: 'facebook',
    name: 'Facebook',
    handle: '@techstarz101',
    emailAlias: 'social+facebook@techstarz101.com',
    url: 'https://www.facebook.com/people/techstarz101/61596716728528/',
    hoverColor: 'hover:text-[#1877f2] hover:border-[#1877f2]/40',
    icon: (props) => (
      <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
      </svg>
    )
  },
  {
    id: 'x',
    name: 'X (Twitter)',
    handle: '@techstarz101',
    emailAlias: 'social+x@techstarz101.com',
    url: 'https://x.com/techstarz101',
    hoverColor: 'hover:text-white hover:border-white/40',
    icon: (props) => (
      <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    )
  },
  {
    id: 'threads',
    name: 'Threads',
    handle: '@techstarz101',
    emailAlias: 'social+threads@techstarz101.com',
    url: 'https://www.threads.net/@techstarz101',
    hoverColor: 'hover:text-white hover:border-white/40',
    icon: (props) => (
      <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
        <path d="M12.004 0C5.373 0 0 5.373 0 12.004s5.373 12.004 12.004 12.004c6.627 0 12.004-5.373 12.004-12.004S18.631 0 12.004 0zm5.176 13.916c-.143 1.955-1.196 3.518-3.05 3.518-1.572 0-2.616-.948-2.616-2.585 0-1.745 1.135-2.673 3.125-2.732.898-.027 1.802.08 2.541.229v1.57zm-2.541-3.693c-2.483.072-4.887 1.256-4.887 4.453 0 2.443 1.776 4.316 4.382 4.316 2.457 0 4.195-1.844 4.417-4.484.237-2.825-1.11-5.632-4.04-5.632-3.155 0-5.717 2.656-5.717 6.136 0 3.86 2.872 6.554 6.84 6.554 1.838 0 3.473-.591 4.706-1.688l-1.157-1.467c-.968.793-2.185 1.25-3.549 1.25-2.868 0-4.88-1.952-4.88-4.649 0-2.493 1.835-4.225 3.856-4.225 1.97 0 2.766 1.492 2.628 3.32-.572-.116-1.378-.184-2.599-.148z" />
      </svg>
    )
  },
  {
    id: 'pinterest',
    name: 'Pinterest',
    handle: '@techstarz101',
    emailAlias: 'social+pinterest@techstarz101.com',
    url: 'https://www.pinterest.com/techstarz101',
    hoverColor: 'hover:text-[#bd081c] hover:border-[#bd081c]/40',
    icon: (props) => (
      <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
        <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.162-.105-.949-.199-2.403.041-3.439.219-.937 1.406-5.957 1.406-5.957s-.359-.72-.359-1.781c0-1.663.967-2.911 2.168-2.911 1.024 0 1.518.769 1.518 1.69 0 1.029-.655 2.568-.994 3.995-.283 1.194.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.495 0-2.873-2.064-4.882-5.012-4.882-3.414 0-5.418 2.561-5.418 5.207 0 1.031.397 2.138.893 2.738.098.119.112.224.083.345-.09.375-.293 1.199-.334 1.363-.053.225-.172.271-.401.165-1.495-.69-2.433-2.878-2.433-4.646 0-3.776 2.748-7.252 7.92-7.252 4.158 0 7.392 2.967 7.392 6.923 0 4.135-2.607 7.462-6.233 7.462-1.214 0-2.354-.629-2.758-1.379l-.749 2.848c-.269 1.045-1.004 2.352-1.498 3.146 1.123.345 2.306.535 3.55.535 6.607 0 11.985-5.365 11.985-11.987C23.97 5.39 18.592.026 11.985.026z" />
      </svg>
    )
  },
  {
    id: 'bluesky',
    name: 'Bluesky',
    handle: '@techstarz101.bsky.social',
    emailAlias: 'social+bluesky@techstarz101.com',
    url: 'https://bsky.app/profile/techstarz101.bsky.social',
    hoverColor: 'hover:text-[#1185fe] hover:border-[#1185fe]/40',
    icon: (props) => (
      <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
        <path d="M12 10.8c-1.087-2.114-4.046-6.053-6.798-7.995C2.566.944 1.561 1.266.902 1.565.139 1.908 0 3.08 0 3.768c0 .69.378 5.65.624 6.479.815 2.736 3.713 3.66 6.383 3.364.136-.02.275-.039.415-.056-.138.022-.276.04-.415.056-3.912.58-7.387 2.005-2.83 7.078 5.013 5.19 6.84-1.07 7.823-4.305.983 3.236 2.81 9.495 7.823 4.305 4.557-5.073 1.082-6.498-2.83-7.078-.139-.016-.277-.034-.415-.056.14.017.279.036.415.056 2.67.297 5.568-.628 6.383-3.364.246-.828.624-5.79.624-6.479 0-.689-.139-1.86-.902-2.203-.659-.299-1.664-.621-4.3 1.24C16.046 4.747 13.087 8.686 12 10.8z" />
      </svg>
    )
  },
  {
    id: 'reddit',
    name: 'Reddit',
    handle: 'r/TechStarz101',
    emailAlias: 'social+reddit@techstarz101.com',
    url: 'https://www.reddit.com/r/TechStarz101',
    hoverColor: 'hover:text-[#ff4500] hover:border-[#ff4500]/40',
    icon: (props) => (
      <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
        <path d="M12 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0zm5.01 4.744c.688 0 1.25.561 1.25 1.249a1.25 1.25 0 0 1-2.498.056l-2.597-.547-.8 3.747c1.824.07 3.48.632 4.674 1.488.308-.309.73-.491 1.207-.491.968 0 1.754.786 1.754 1.754 0 .716-.435 1.333-1.01 1.614a3.111 3.111 0 0 1 .042.52c0 2.694-3.13 4.87-7.004 4.87-3.874 0-7.004-2.176-7.004-4.87 0-.183.015-.366.043-.534A1.748 1.748 0 0 1 4.028 12c0-.968.786-1.754 1.754-1.754.463 0 .898.196 1.207.49 1.207-.883 2.878-1.43 4.744-1.487l.885-4.182a.342.342 0 0 1 .14-.197.35.35 0 0 1 .238-.042l2.906.617a1.214 1.214 0 0 1 1.108-.703zM9.25 12C8.561 12 8 13.25c0 .687.561 1.248 1.25 1.248.687 0 1.248-.561 1.248-1.249 0-.688-.561-1.249-1.249-1.249zm5.5 0c-.687 0-1.248.561-1.248 1.25 0 .687.561 1.248 1.249 1.248.688 0 1.249-.561 1.249-1.249 0-.687-.562-1.249-1.25-1.249zm-5.466 3.99a.327.327 0 0 0-.231.094.33.33 0 0 0 0 .463c.842.842 2.484.913 2.961.913.477 0 2.105-.056 2.961-.913a.361.361 0 0 0 .029-.463.33.33 0 0 0-.464 0c-.547.533-1.684.73-2.512.73-.828 0-1.979-.197-2.512-.73a.326.326 0 0 0-.232-.095z" />
      </svg>
    )
  },
  {
    id: 'discord',
    name: 'Discord',
    handle: 'TechStarz101 HQ',
    emailAlias: 'social+discord@techstarz101.com',
    url: 'https://discord.gg/techstarz101',
    hoverColor: 'hover:text-[#5865f2] hover:border-[#5865f2]/40',
    icon: (props) => (
      <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
        <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994.021-.041.001-.09-.041-.106a13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.929 1.793 8.18 1.793 12.061 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.893.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.028zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z" />
      </svg>
    )
  },
  {
    id: 'telegram',
    name: 'Telegram',
    handle: '@techstarz101',
    emailAlias: 'social+telegram@techstarz101.com',
    url: 'https://t.me/techstarz101',
    hoverColor: 'hover:text-[#229ed9] hover:border-[#229ed9]/40',
    icon: (props) => (
      <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
        <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
      </svg>
    )
  },
  {
    id: 'google',
    name: 'Google Business',
    handle: 'TechStarz101',
    emailAlias: 'social@techstarz101.com',
    url: 'https://www.google.com/search?q=TechStarz101+AI+Automation',
    hoverColor: 'hover:text-[#4285f4] hover:border-[#4285f4]/40',
    icon: (props) => (
      <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
        <path d="M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0 5.867 0 .307 5.387.307 12s5.56 12 12.173 12c3.573 0 6.267-1.173 8.373-3.36 2.16-2.16 2.84-5.213 2.84-7.667 0-.76-.053-1.467-.173-2.053H12.48z" />
      </svg>
    )
  }
];

export const SupportedNetworks = ({ className = '', title = 'SUPPORTED NETWORKS' }) => {
  return (
    <div className={`w-full ${className}`}>
      {/* Network Header */}
      {title && (
        <div className="flex items-center gap-3 mb-4">
          <span className="text-[11px] font-mono font-bold tracking-[0.2em] text-slate-400 uppercase">
            {title}
          </span>
          <div className="h-px flex-1 bg-gradient-to-r from-slate-800 via-slate-800/60 to-transparent" />
          <span className="text-[10px] font-mono text-emerald-400/90 flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            <span>Autonomous Multi-Platform Sync</span>
          </span>
        </div>
      )}

      {/* Row of 13 Network Icons matching user reference image */}
      <div className="relative rounded-2xl bg-slate-900/60 border border-slate-800/80 p-3 sm:p-4 backdrop-blur-xl shadow-inner">
        {/* Subtle diagonal grid pattern like in reference image */}
        <div
          className="absolute inset-0 opacity-[0.03] pointer-events-none rounded-2xl"
          style={{
            backgroundImage: `repeating-linear-gradient(45deg, #fff 0, #fff 1px, transparent 0, transparent 20px)`
          }}
        />

        <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 sm:gap-3">
          {SOCIAL_NETWORKS.map((network) => {
            const Icon = network.icon;
            return (
              <a
                key={network.id}
                href={network.url}
                target="_blank"
                rel="noopener noreferrer"
                title={`${network.name} — ${network.handle}`}
                className={`group relative p-2.5 rounded-xl bg-slate-950/60 border border-white/5 text-slate-400 hover:text-white transition-all duration-300 hover:scale-110 hover:-translate-y-0.5 hover:shadow-lg ${network.hoverColor} flex items-center justify-center`}
                aria-label={network.name}
              >
                <Icon className="w-4 h-4 sm:w-5 sm:h-5 transition-transform duration-300 group-hover:scale-110" />

                {/* Floating Tooltip */}
                <span className="absolute -top-8 left-1/2 -translate-x-1/2 px-2 py-0.5 rounded bg-slate-950 border border-white/10 text-[9px] font-mono text-slate-200 whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none shadow-xl z-20">
                  {network.name} • {network.handle}
                </span>
              </a>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default SupportedNetworks;
