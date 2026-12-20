import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  CheckCircle2,
  Copy,
  Check,
  ExternalLink,
  Download,
  Sparkles,
  Send,
  Globe,
  ShieldCheck,
  Layers,
  Terminal,
  RefreshCw,
  Image as ImageIcon
} from 'lucide-react';
import { SOCIAL_NETWORKS } from '../../components/ModernAgentic/SupportedNetworks';
import { mediaUrl } from '../../config/media';

const CLUSTER_INFO = [
  {
    id: 'existing-subpages',
    title: 'Cluster 1 — Zero New Signups (Create Inside Your Existing Accounts)',
    subtitle: '7 platforms that spawn directly inside your existing Google, Facebook, LinkedIn, Reddit, Discord & Telegram logins with zero new phone verification.',
    badge: 'Fastest • ~5 Mins Total',
    platforms: ['linkedin', 'facebook', 'reddit', 'youtube', 'google', 'discord', 'telegram']
  },
  {
    id: 'dns-and-import',
    title: 'Cluster 2 — 1-Click Import & Custom Domain DNS',
    subtitle: 'Bluesky uses your @techstarz101.com domain via Hostinger DNS TXT record; Threads imports your handle, avatar, and bio from Instagram in 1 tap.',
    badge: 'Automated Sync',
    platforms: ['bluesky', 'threads']
  },
  {
    id: 'standalone-copilot',
    title: 'Cluster 3 — Standalone Profiles (Copy-Paste Co-Pilot)',
    subtitle: 'Copy your pre-validated bio, plus-addressed email alias, and PNG assets below into each signup tab.',
    badge: 'Assisted Co-Pilot',
    platforms: ['x', 'instagram', 'tiktok', 'pinterest']
  }
];

const BRAND_ASSETS = [
  { name: 'Universal Avatar (All 13)', dim: '800×800', png: mediaUrl('/brand-kit/techstarz101/assets/avatar-800x800.png'), svg: mediaUrl('/brand-kit/techstarz101/assets/avatar-800x800.svg') },
  { name: 'YouTube Channel Banner', dim: '2560×1440', png: mediaUrl('/brand-kit/techstarz101/assets/banner-youtube-2560x1440.png'), svg: mediaUrl('/brand-kit/techstarz101/assets/banner-youtube-2560x1440.svg') },
  { name: 'X (Twitter) & Bluesky Header', dim: '1500×500', png: mediaUrl('/brand-kit/techstarz101/assets/banner-x-1500x500.png'), svg: mediaUrl('/brand-kit/techstarz101/assets/banner-x-1500x500.svg') },
  { name: 'LinkedIn Company Cover', dim: '1128×191', png: mediaUrl('/brand-kit/techstarz101/assets/banner-linkedin-1128x191.png'), svg: mediaUrl('/brand-kit/techstarz101/assets/banner-linkedin-1128x191.svg') },
  { name: 'Facebook Page Cover', dim: '820×312', png: mediaUrl('/brand-kit/techstarz101/assets/banner-facebook-820x312.png'), svg: mediaUrl('/brand-kit/techstarz101/assets/banner-facebook-820x312.svg') },
  { name: 'Reddit Subreddit Banner', dim: '1920×384', png: mediaUrl('/brand-kit/techstarz101/assets/banner-reddit-1920x384.png'), svg: mediaUrl('/brand-kit/techstarz101/assets/banner-reddit-1920x384.svg') },
  { name: 'Discord Server Banner', dim: '960×540', png: mediaUrl('/brand-kit/techstarz101/assets/banner-discord-960x540.png'), svg: mediaUrl('/brand-kit/techstarz101/assets/banner-discord-960x540.svg') },
  { name: 'Google Business Cover', dim: '1080×608', png: mediaUrl('/brand-kit/techstarz101/assets/banner-google-1080x608.png'), svg: mediaUrl('/brand-kit/techstarz101/assets/banner-google-1080x608.svg') },
  { name: 'Pinterest Launch Pin', dim: '1000×1500', png: mediaUrl('/brand-kit/techstarz101/assets/pin-launch-1000x1500.png'), svg: mediaUrl('/brand-kit/techstarz101/assets/pin-launch-1000x1500.svg') }
];

const SocialKitPage = () => {
  const [manifest, setManifest] = useState(null);
  const [bios, setBios] = useState({});
  const [copiedKey, setCopiedKey] = useState('');
  const [completedIds, setCompletedIds] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('techstarz101_social_done') || '[]');
    } catch {
      return [];
    }
  });
  const [broadcastText, setBroadcastText] = useState(
    '🚀 Welcome to the official TechStarz101 Autonomous Agent Network.\n\nWe engineer production AI agent fleets (Voice AI, Browser RPA, Self-Hosted RAG & Multi-Agent Workflows) that cut manual operational overhead by up to 70%.\n\n👉 Calculate your ROI & book an AI Operational Audit: https://techstarz101.com/audit'
  );
  const [broadcastStatus, setBroadcastStatus] = useState(null);
  const [isBroadcasting, setIsBroadcasting] = useState(false);

  useEffect(() => {
    Promise.all([
      fetch('/brand-kit/techstarz101/accounts-manifest.json').then((r) => r.json()),
      fetch('/brand-kit/techstarz101/bios.json').then((r) => r.json())
    ])
      .then(([manifestData, biosData]) => {
        setManifest(manifestData);
        setBios(biosData);
      })
      .catch(() => {});
  }, []);

  const copyToClipboard = (text, key) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(''), 2000);
  };

  const toggleCompleted = (id) => {
    setCompletedIds((prev) => {
      const next = prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id];
      try {
        localStorage.setItem('techstarz101_social_done', JSON.stringify(next));
      } catch {}
      return next;
    });
  };

  const handleLaunchCoPilotTab = (platform) => {
    const bioObj = bios[platform.id];
    if (bioObj?.bio) {
      navigator.clipboard.writeText(bioObj.bio);
      setCopiedKey(`launch-${platform.id}`);
      setTimeout(() => setCopiedKey(''), 3000);
    }
    window.open(platform.signupUrl || platform.url, '_blank', 'noopener,noreferrer');
  };

  const handleBroadcastAll = async () => {
    if (!broadcastText.trim()) return;
    setIsBroadcasting(true);
    setBroadcastStatus(null);
    try {
      const res = await fetch('/api/social/publish', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: 'TechStarz101 Official Launch',
          content: broadcastText
        })
      });
      const data = await res.json();
      setBroadcastStatus(data);
    } catch (err) {
      setBroadcastStatus({ success: false, message: err.message });
    } finally {
      setIsBroadcasting(false);
    }
  };

  const platformsMap = {};
  if (manifest?.platforms) {
    manifest.platforms.forEach((p) => {
      platformsMap[p.id] = p;
    });
  }

  const progressPct = Math.round((completedIds.length / 13) * 100);

  return (
    <div className="min-h-screen bg-[#070a13] text-slate-100 pt-28 pb-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-12">
        {/* Header */}
        <div className="glass-panel rounded-3xl p-8 border border-indigo-500/30 relative overflow-hidden">
          <div className="flex flex-wrap items-center justify-between gap-6">
            <div className="space-y-3 max-w-3xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-950/60 border border-emerald-500/40 text-emerald-300 text-xs font-mono uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5" />
                <span>TechStarz101 • 13-Platform Provisioning Co-Pilot</span>
              </div>
              <h1 className="text-3xl sm:text-4xl font-bold font-space text-white tracking-tight">
                Autonomous Social Onboarding &amp; Brand Kit Hub
              </h1>
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                Click <strong>Launch &amp; Auto-Copy Bio</strong> on any network below to automatically copy its character-validated bio to your clipboard and open the exact sub-page or profile creation screen.
              </p>
            </div>

            {/* Progress Card */}
            <div className="p-5 rounded-2xl bg-slate-900/90 border border-white/10 min-w-[240px]">
              <div className="flex items-center justify-between text-xs font-mono text-slate-400 mb-2">
                <span>PROVISIONING PROGRESS</span>
                <span className="text-emerald-400 font-bold">{completedIds.length} / 13 LIVE</span>
              </div>
              <div className="w-full h-2.5 bg-slate-800 rounded-full overflow-hidden mb-2">
                <div
                  className="h-full bg-gradient-to-r from-amber-500 via-indigo-500 to-emerald-400 transition-all duration-300"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
              <span className="text-[11px] font-mono text-slate-400">
                {progressPct}% Complete • Saved locally
              </span>
            </div>
          </div>
        </div>

        {/* Clustered Platform Co-Pilot Cards */}
        {CLUSTER_INFO.map((cluster) => (
          <section key={cluster.id} className="space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
              <div>
                <h2 className="text-xl sm:text-2xl font-bold font-space text-white">
                  {cluster.title}
                </h2>
                <p className="text-xs sm:text-sm text-slate-400 mt-1">
                  {cluster.subtitle}
                </p>
              </div>
              <span className="px-3 py-1 rounded-full bg-indigo-500/20 border border-indigo-500/40 text-indigo-300 text-xs font-mono">
                {cluster.badge}
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {cluster.platforms.map((pid) => {
                const net = SOCIAL_NETWORKS.find((n) => n.id === pid);
                const spec = platformsMap[pid] || {};
                const bioObj = bios[pid] || {};
                const Icon = net?.icon;
                const isDone = completedIds.includes(pid);

                return (
                  <motion.div
                    key={pid}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`rounded-2xl p-6 border transition-all flex flex-col justify-between gap-5 ${
                      isDone
                        ? 'bg-emerald-950/20 border-emerald-500/40'
                        : 'bg-slate-900/75 border-slate-800 hover:border-indigo-500/40'
                    }`}
                  >
                    <div className="space-y-4">
                      {/* Top Bar */}
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex items-center gap-3">
                          <div className="p-2.5 rounded-xl bg-slate-950 border border-white/10 text-white">
                            {Icon && <Icon className="w-5 h-5" />}
                          </div>
                          <div>
                            <div className="flex items-center gap-2">
                              <h3 className="text-lg font-bold font-space text-white">
                                {net?.name || pid}
                              </h3>
                              <span className="text-xs font-mono text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/20">
                                {spec.handle || net?.handle}
                              </span>
                            </div>
                            <span className="text-[11px] font-mono text-slate-400 block mt-0.5">
                              {spec.oauthProvider || 'OAuth / API Sync'}
                            </span>
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={() => toggleCompleted(pid)}
                          className={`px-3 py-1.5 rounded-xl text-xs font-mono flex items-center gap-1.5 border cursor-pointer transition-all ${
                            isDone
                              ? 'bg-emerald-500/20 border-emerald-500/50 text-emerald-300'
                              : 'bg-slate-950 border-white/10 text-slate-400 hover:text-white'
                          }`}
                        >
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          <span>{isDone ? 'Connected' : 'Mark Done'}</span>
                        </button>
                      </div>

                      {/* Quick Copy Pills: Email Alias, Handle, UTM Link */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-mono">
                        <button
                          type="button"
                          onClick={() => copyToClipboard(spec.emailAlias || net?.emailAlias, `email-${pid}`)}
                          className="p-2.5 rounded-xl bg-slate-950/90 border border-white/5 hover:border-indigo-500/40 flex items-center justify-between text-left group cursor-pointer"
                        >
                          <span className="truncate text-slate-300">
                            {spec.emailAlias || net?.emailAlias}
                          </span>
                          {copiedKey === `email-${pid}` ? (
                            <Check className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0" />
                          ) : (
                            <Copy className="w-3.5 h-3.5 text-slate-500 group-hover:text-indigo-400 flex-shrink-0" />
                          )}
                        </button>

                        <button
                          type="button"
                          onClick={() => copyToClipboard(spec.utmLink || 'https://techstarz101.com', `utm-${pid}`)}
                          className="p-2.5 rounded-xl bg-slate-950/90 border border-white/5 hover:border-indigo-500/40 flex items-center justify-between text-left group cursor-pointer"
                        >
                          <span className="truncate text-cyan-300">
                            Copy UTM Bio Link
                          </span>
                          {copiedKey === `utm-${pid}` ? (
                            <Check className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0" />
                          ) : (
                            <Copy className="w-3.5 h-3.5 text-slate-500 group-hover:text-cyan-400 flex-shrink-0" />
                          )}
                        </button>
                      </div>

                      {/* Bio Box */}
                      <div className="p-3.5 rounded-xl bg-slate-950/90 border border-white/5 space-y-2">
                        <div className="flex items-center justify-between text-[11px] font-mono text-slate-400">
                          <span>
                            VALIDATED BIO ({bioObj.charCount || 0}/{bioObj.maxBioChars || 160} CHARS)
                          </span>
                          <button
                            type="button"
                            onClick={() => copyToClipboard(bioObj.bio || '', `bio-${pid}`)}
                            className="text-indigo-400 hover:text-indigo-300 flex items-center gap-1 cursor-pointer"
                          >
                            {copiedKey === `bio-${pid}` ? (
                              <>
                                <Check className="w-3 h-3 text-emerald-400" />
                                <span className="text-emerald-400">Copied!</span>
                              </>
                            ) : (
                              <>
                                <Copy className="w-3 h-3" />
                                <span>Copy Bio</span>
                              </>
                            )}
                          </button>
                        </div>
                        <p className="text-xs text-slate-200 whitespace-pre-line font-sans leading-relaxed">
                          {bioObj.bio || 'Loading bio...'}
                        </p>
                      </div>
                    </div>

                    {/* Action Footer */}
                    <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-white/5">
                      <button
                        type="button"
                        onClick={() => handleLaunchCoPilotTab(spec)}
                        className="flex-1 py-2.5 px-4 rounded-xl bg-gradient-to-r from-indigo-600 to-amber-500 hover:opacity-95 text-white font-space font-semibold text-xs flex items-center justify-center gap-2 shadow-lg cursor-pointer"
                      >
                        <span>
                          {copiedKey === `launch-${pid}`
                            ? 'Bio Copied! Opening Setup...'
                            : `Launch ${net?.name} Setup & Copy Bio`}
                        </span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </button>

                      {spec.bannerSpec && (
                        <a
                          href={mediaUrl(`/brand-kit/techstarz101/assets/${spec.bannerSpec.file.replace('.svg', '.png')}`)}
                          download
                          className="py-2.5 px-3 rounded-xl bg-slate-950 hover:bg-slate-800 border border-white/10 text-slate-300 text-xs font-mono flex items-center gap-1.5"
                          title="Download Exact-Sized PNG Banner"
                        >
                          <Download className="w-3.5 h-3.5 text-amber-400" />
                          <span>PNG Banner</span>
                        </a>
                      )}
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </section>
        ))}

        {/* Ready-to-Upload PNG & SVG Brand Asset Pack */}
        <section className="glass-panel rounded-3xl p-8 border border-slate-800 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="text-2xl font-bold font-space text-white flex items-center gap-2">
                <ImageIcon className="w-6 h-6 text-amber-400" />
                <span>Ready-to-Upload PNG &amp; SVG Brand Asset Pack</span>
              </h2>
              <p className="text-xs sm:text-sm text-slate-400 mt-1">
                Pre-rendered in exact pixel dimensions for all 13 social networks. Click PNG to download for immediate upload.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {BRAND_ASSETS.map((asset, idx) => (
              <div
                key={idx}
                className="p-4 rounded-2xl bg-slate-900/90 border border-white/10 flex flex-col justify-between gap-4"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-bold text-white font-space">{asset.name}</span>
                    <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-indigo-500/20 text-indigo-300">
                      {asset.dim}
                    </span>
                  </div>
                  <div className="w-full h-28 rounded-xl bg-slate-950 border border-white/5 overflow-hidden flex items-center justify-center p-2">
                    <img
                      src={asset.png}
                      alt={asset.name}
                      className="max-h-full max-w-full object-contain rounded"
                      loading="lazy"
                    />
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <a
                    href={asset.png}
                    download
                    className="flex-1 py-2 px-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-mono font-semibold flex items-center justify-center gap-1.5"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Download PNG</span>
                  </a>
                  <a
                    href={asset.svg}
                    download
                    className="py-2 px-3 rounded-xl bg-slate-950 hover:bg-slate-800 border border-white/10 text-slate-300 text-xs font-mono flex items-center justify-center gap-1"
                  >
                    <span>SVG</span>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Multi-Platform First-Post Broadcaster */}
        <section className="glass-panel rounded-3xl p-8 border border-emerald-500/30 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <span className="text-xs font-mono text-emerald-400 uppercase tracking-widest block mb-1">
                ● Upload-Post + Postiz + Telegram Broadcaster
              </span>
              <h2 className="text-2xl font-bold font-space text-white">
                1-Click Multi-Platform Launch Post Dispatch
              </h2>
            </div>
          </div>

          <textarea
            rows={4}
            value={broadcastText}
            onChange={(e) => setBroadcastText(e.target.value)}
            className="w-full rounded-2xl bg-slate-950 border border-white/10 p-4 text-sm text-slate-100 font-sans focus:outline-none focus:border-indigo-500"
          />

          <div className="flex flex-wrap items-center justify-between gap-4">
            <span className="text-xs font-mono text-slate-400">
              Length: {broadcastText.length} chars • Dispatches to connected OAuth channels &amp; @Xennials_tech_bot
            </span>
            <button
              type="button"
              onClick={handleBroadcastAll}
              disabled={isBroadcasting}
              className="py-3 px-6 rounded-xl bg-gradient-to-r from-emerald-500 to-indigo-600 hover:opacity-95 text-white font-space font-semibold text-sm flex items-center gap-2 shadow-lg cursor-pointer disabled:opacity-50"
            >
              <Send className="w-4 h-4" />
              <span>{isBroadcasting ? 'Dispatching...' : 'Broadcast Launch Post Now'}</span>
            </button>
          </div>

          {broadcastStatus && (
            <div className="p-4 rounded-xl bg-slate-950 border border-emerald-500/40 text-xs font-mono text-emerald-300">
              {broadcastStatus.message || JSON.stringify(broadcastStatus)}
            </div>
          )}
        </section>
      </div>
    </div>
  );
};

export default SocialKitPage;
