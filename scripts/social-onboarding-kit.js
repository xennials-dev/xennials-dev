#!/usr/bin/env node
/**
 * ============================================================================
 * TechStarz101 — 13-Platform Social Onboarding & Brand Kit Automation Engine
 * ============================================================================
 * Generates the complete TechStarz101 (@techstarz101 / techstarz101.com)
 * profile manifest, character-validated bios, UTM link-in-bio URLs,
 * Hostinger DNS records (_atproto for Bluesky), SVG/PNG brand assets
 * sized for all 13 platforms, and assisted browser onboarding launcher.
 *
 * Usage:
 *   node scripts/social-onboarding-kit.js                 # Generate full kit + assets
 *   node scripts/social-onboarding-kit.js --brand=MyBrand --handle=myhandle --domain=mybrand.com
 *   node scripts/social-onboarding-kit.js --assist=x      # Copy bio/email + launch signup URL
 *   node scripts/social-onboarding-kit.js --sync-react    # Sync URLs into SupportedNetworks.jsx
 */

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

// Parse CLI flags
const args = process.argv.slice(2).reduce((acc, arg) => {
  if (arg.startsWith('--')) {
    const [k, v] = arg.slice(2).split('=');
    acc[k] = v === undefined ? true : v;
  }
  return acc;
}, {});

const BRAND_NAME = args.brand || 'TechStarz101';
const HANDLE_SLUG = (args.handle || 'techstarz101').replace(/^@/, '').toLowerCase();
const DOMAIN = args.domain || 'techstarz101.com';
const BASE_EMAIL = args.email || `social@${DOMAIN}`;
const WEBSITE_URL = `https://${DOMAIN}`;
const AUDIT_URL = `https://${DOMAIN}/audit`;
const SERVICES_URL = `https://${DOMAIN}/services`;

const OUTPUT_DIR = path.resolve(__dirname, '..', 'public', 'brand-kit', HANDLE_SLUG);
const ASSETS_DIR = path.join(OUTPUT_DIR, 'assets');
const SUPPORTED_NETWORKS_PATH = path.resolve(
  __dirname,
  '..',
  'src',
  'components',
  'ModernAgentic',
  'SupportedNetworks.jsx'
);

// ============================================================================
// 13 PLATFORM SPECIFICATIONS & DAISY-CHAIN CLUSTERS
// ============================================================================
const PLATFORMS = [
  {
    id: 'tiktok',
    name: 'TikTok',
    cluster: '4. Standalone Networks',
    handle: `@${HANDLE_SLUG}`,
    emailAlias: `social+tiktok@${DOMAIN}`,
    url: `https://www.tiktok.com/@${HANDLE_SLUG}`,
    signupUrl: 'https://www.tiktok.com/signup/phone-or-email/email',
    settingsUrl: 'https://www.tiktok.com/setting',
    maxBioChars: 80,
    avatarSpec: { width: 800, height: 800, file: 'avatar-800x800.svg' },
    bannerSpec: null,
    oauthProvider: 'Postiz / Upload-Post TikTok App',
    bio: `Autonomous AI Agent Fleet & Workflows. Cut ops cost 70% ⚡`,
    utmLink: `${WEBSITE_URL}/services?utm_source=tiktok&utm_medium=social&utm_campaign=bio`
  },
  {
    id: 'instagram',
    name: 'Instagram',
    cluster: '2. Meta Ecosystem (Link with FB + Threads)',
    handle: `@${HANDLE_SLUG}`,
    emailAlias: `social+instagram@${DOMAIN}`,
    url: `https://www.instagram.com/${HANDLE_SLUG}`,
    signupUrl: 'https://www.instagram.com/accounts/emailsignup/',
    settingsUrl: 'https://www.instagram.com/accounts/edit/',
    maxBioChars: 150,
    avatarSpec: { width: 800, height: 800, file: 'avatar-800x800.svg' },
    bannerSpec: null,
    oauthProvider: 'Meta Graph API (Instagram Professional)',
    bio: `🤖 Autonomous AI Agent Fleet & Workflow Engineering\n⚡ Cut manual ops by 70% with private local & cloud AI\n👇 Book your AI Operational Audit`,
    utmLink: `${AUDIT_URL}?utm_source=instagram&utm_medium=social&utm_campaign=bio`
  },
  {
    id: 'youtube',
    name: 'YouTube',
    cluster: '1. Google Ecosystem (Single Google Brand Account)',
    handle: `@${BRAND_NAME}`,
    emailAlias: `social+youtube@${DOMAIN}`,
    url: `https://www.youtube.com/@${BRAND_NAME}`,
    signupUrl: 'https://studio.youtube.com/',
    settingsUrl: 'https://studio.youtube.com/channel/UC/editing/profile',
    maxBioChars: 1000,
    avatarSpec: { width: 800, height: 800, file: 'avatar-800x800.svg' },
    bannerSpec: { width: 2560, height: 1440, file: 'banner-youtube-2560x1440.svg' },
    oauthProvider: 'Google Cloud Console (YouTube Data API v3)',
    bio: `${BRAND_NAME} engineers autonomous AI agent fleets, voice AI receptionists (Pipecat), self-hosted RAG pipelines (Docling), and end-to-end enterprise automation. Subscribe for daily architectural teardowns, live builds, and ROI benchmarks.\n\nBook an AI Operational Audit: ${AUDIT_URL}\nExplore Live Agent Gigs: ${SERVICES_URL}`,
    utmLink: `${WEBSITE_URL}?utm_source=youtube&utm_medium=social&utm_campaign=channel_links`
  },
  {
    id: 'linkedin',
    name: 'LinkedIn',
    cluster: '4. Standalone Networks',
    handle: HANDLE_SLUG,
    emailAlias: `social+linkedin@${DOMAIN}`,
    url: `https://www.linkedin.com/company/${HANDLE_SLUG}`,
    signupUrl: 'https://www.linkedin.com/company/setup/new/',
    settingsUrl: `https://www.linkedin.com/company/${HANDLE_SLUG}/admin/`,
    maxBioChars: 2000,
    avatarSpec: { width: 800, height: 800, file: 'avatar-800x800.svg' },
    bannerSpec: { width: 1128, height: 191, file: 'banner-linkedin-1128x191.svg' },
    oauthProvider: 'LinkedIn Developer Portal (Community Management API)',
    bio: `${BRAND_NAME} builds production-grade autonomous AI agent fleets for high-growth operators and enterprise teams. From sub-800ms Pipecat voice agents and Browser-Use RPA swarms to self-hosted Docling RAG pipelines and n8n orchestration, we replace brittle manual workflows with auditable, deterministic AI systems that cut operational overhead by up to 70%.`,
    tagline: `Autonomous AI Agent Fleets & Privacy-First Workflow Engineering.`,
    utmLink: `${WEBSITE_URL}?utm_source=linkedin&utm_medium=social&utm_campaign=company_page`
  },
  {
    id: 'facebook',
    name: 'Facebook',
    cluster: '2. Meta Ecosystem (Link with IG + Threads)',
    handle: `@${HANDLE_SLUG}`,
    emailAlias: `social+facebook@${DOMAIN}`,
    url: `https://www.facebook.com/${HANDLE_SLUG}`,
    signupUrl: 'https://www.facebook.com/pages/create/',
    settingsUrl: 'https://business.facebook.com/latest/settings',
    maxBioChars: 255,
    avatarSpec: { width: 800, height: 800, file: 'avatar-800x800.svg' },
    bannerSpec: { width: 820, height: 312, file: 'banner-facebook-820x312.svg' },
    oauthProvider: 'Meta Business Suite / Graph API',
    bio: `${BRAND_NAME} — Autonomous AI Agent Fleets, Voice AI Receptionists & Custom Workflow Automation. Cut manual operations by 70%. Book an AI Audit at ${WEBSITE_URL}`,
    utmLink: `${WEBSITE_URL}?utm_source=facebook&utm_medium=social&utm_campaign=page_bio`
  },
  {
    id: 'x',
    name: 'X (Twitter)',
    cluster: '4. Standalone Networks',
    handle: `@${HANDLE_SLUG}`,
    emailAlias: `social+x@${DOMAIN}`,
    url: `https://x.com/${HANDLE_SLUG}`,
    signupUrl: 'https://x.com/i/flow/signup',
    settingsUrl: 'https://x.com/settings/profile',
    maxBioChars: 160,
    avatarSpec: { width: 800, height: 800, file: 'avatar-800x800.svg' },
    bannerSpec: { width: 1500, height: 500, file: 'banner-x-1500x500.svg' },
    oauthProvider: 'X Developer Portal (OAuth 2.0 + v2 API)',
    bio: `Autonomous AI Agent Fleets & Self-Hosted Workflow Engineering ⚡ Voice AI • Browser RPA • RAG • Multi-Agent Swarms. Cut ops overhead 70% ↓`,
    utmLink: `${WEBSITE_URL}?utm_source=x&utm_medium=social&utm_campaign=profile`
  },
  {
    id: 'threads',
    name: 'Threads',
    cluster: '2. Meta Ecosystem (1-Click Import from Instagram)',
    handle: `@${HANDLE_SLUG}`,
    emailAlias: `social+threads@${DOMAIN}`,
    url: `https://www.threads.net/@${HANDLE_SLUG}`,
    signupUrl: 'https://www.threads.net/login',
    settingsUrl: 'https://www.threads.net/settings',
    maxBioChars: 150,
    avatarSpec: { width: 800, height: 800, file: 'avatar-800x800.svg' },
    bannerSpec: null,
    oauthProvider: 'Meta Threads API',
    bio: `🤖 Autonomous AI Agent Fleet & Workflow Engineering\n⚡ Privacy-first local LLMs, Voice AI & RPA swarms\n👇 Deploy your fleet in 3–7 days`,
    utmLink: `${SERVICES_URL}?utm_source=threads&utm_medium=social&utm_campaign=bio`
  },
  {
    id: 'pinterest',
    name: 'Pinterest',
    cluster: '4. Standalone Networks',
    handle: `@${HANDLE_SLUG}`,
    emailAlias: `social+pinterest@${DOMAIN}`,
    url: `https://www.pinterest.com/${HANDLE_SLUG}`,
    signupUrl: 'https://www.pinterest.com/business/create/',
    settingsUrl: 'https://www.pinterest.com/settings/edit-profile/',
    maxBioChars: 500,
    avatarSpec: { width: 800, height: 800, file: 'avatar-800x800.svg' },
    bannerSpec: { width: 1000, height: 1500, file: 'pin-launch-1000x1500.svg' },
    oauthProvider: 'Pinterest Developers API v5',
    bio: `${BRAND_NAME} | Visual System Architecture Blueprints, Autonomous AI Workflows, n8n Pipelines, and Agentic UI Dashboards. Explore turnkey AI systems at ${WEBSITE_URL}.`,
    utmLink: `${WEBSITE_URL}?utm_source=pinterest&utm_medium=social&utm_campaign=bio`
  },
  {
    id: 'bluesky',
    name: 'Bluesky',
    cluster: '3. API & DNS Native (Custom Domain Handle)',
    handle: `@${DOMAIN}`,
    emailAlias: `social+bluesky@${DOMAIN}`,
    url: `https://bsky.app/profile/${DOMAIN}`,
    signupUrl: 'https://bsky.app/',
    settingsUrl: 'https://bsky.app/settings',
    maxBioChars: 256,
    avatarSpec: { width: 800, height: 800, file: 'avatar-800x800.svg' },
    bannerSpec: { width: 1500, height: 500, file: 'banner-x-1500x500.svg' },
    oauthProvider: 'AT Protocol App Password (No OAuth App Approval Needed)',
    bio: `Autonomous AI Agent Fleet & Privacy-First Workflow Engineering 🤖\nSelf-hosted LLMs • Pipecat Voice • Docling RAG • Browser-Use RPA.\nBook an AI Audit → ${AUDIT_URL}`,
    utmLink: `${AUDIT_URL}?utm_source=bluesky&utm_medium=social&utm_campaign=bio`
  },
  {
    id: 'reddit',
    name: 'Reddit',
    cluster: '4. Standalone Networks',
    handle: `r/${BRAND_NAME}`,
    emailAlias: `social+reddit@${DOMAIN}`,
    url: `https://www.reddit.com/r/${BRAND_NAME}`,
    signupUrl: 'https://www.reddit.com/register/',
    settingsUrl: 'https://www.reddit.com/settings/profile',
    maxBioChars: 500,
    avatarSpec: { width: 800, height: 800, file: 'avatar-800x800.svg' },
    bannerSpec: { width: 1920, height: 384, file: 'banner-reddit-1920x384.svg' },
    oauthProvider: 'Reddit Script/Web App (reddit.com/prefs/apps)',
    bio: `Official community for ${BRAND_NAME} (${WEBSITE_URL}) — open-source AI agent engineering, local LLM benchmarks, n8n workflow blueprints, Browser-Use RPA, and autonomous business operations.`,
    utmLink: `${WEBSITE_URL}?utm_source=reddit&utm_medium=social&utm_campaign=subreddit`
  },
  {
    id: 'discord',
    name: 'Discord',
    cluster: '3. API & DNS Native (Bot + Webhook Native)',
    handle: `${BRAND_NAME} HQ`,
    emailAlias: `social+discord@${DOMAIN}`,
    url: `https://discord.gg/${HANDLE_SLUG}`,
    signupUrl: 'https://discord.com/developers/applications',
    settingsUrl: 'https://discord.com/app',
    maxBioChars: 190,
    avatarSpec: { width: 800, height: 800, file: 'avatar-800x800.svg' },
    bannerSpec: { width: 960, height: 540, file: 'banner-discord-960x540.svg' },
    oauthProvider: 'Discord Webhook + Bot Token',
    bio: `${BRAND_NAME} Autonomous Agent Mesh HQ — Live telemetry, agent blueprints, and community support.`,
    utmLink: `${WEBSITE_URL}?utm_source=discord&utm_medium=social&utm_campaign=server`
  },
  {
    id: 'telegram',
    name: 'Telegram',
    cluster: '3. API & DNS Native (BotFather Native)',
    handle: `@${HANDLE_SLUG}`,
    emailAlias: `social+telegram@${DOMAIN}`,
    url: `https://t.me/${HANDLE_SLUG}`,
    signupUrl: 'https://t.me/BotFather',
    settingsUrl: 'https://web.telegram.org/',
    maxBioChars: 255,
    avatarSpec: { width: 800, height: 800, file: 'avatar-800x800.svg' },
    bannerSpec: null,
    oauthProvider: 'Telegram Bot API (@Xennials_tech_bot)',
    bio: `Official ${BRAND_NAME} Dispatch Channel ⚡ Daily AI agent blueprints, autonomous workflow releases & live ROI case studies. Audit: ${AUDIT_URL}`,
    utmLink: `${AUDIT_URL}?utm_source=telegram&utm_medium=social&utm_campaign=channel_bio`
  },
  {
    id: 'google',
    name: 'Google Business',
    cluster: '1. Google Ecosystem (Single Google Brand Account)',
    handle: BRAND_NAME,
    emailAlias: BASE_EMAIL,
    url: `https://www.google.com/search?q=${encodeURIComponent(BRAND_NAME + ' AI Automation')}`,
    signupUrl: 'https://www.google.com/business/',
    settingsUrl: 'https://business.google.com/locations',
    maxBioChars: 750,
    avatarSpec: { width: 800, height: 800, file: 'avatar-800x800.svg' },
    bannerSpec: { width: 1080, height: 608, file: 'banner-google-1080x608.svg' },
    oauthProvider: 'Google Business Profile API',
    bio: `${BRAND_NAME} is an AI automation and autonomous agent engineering consultancy. We design, deploy, and supervise production AI agent fleets—including 24/7 voice AI receptionists, automated lead-gen swarms, self-hosted document RAG systems, and custom ERP integrations—helping businesses eliminate repetitive overhead and scale operations with 100% data sovereignty.`,
    utmLink: `${WEBSITE_URL}?utm_source=google_business&utm_medium=organic&utm_campaign=gbp`
  }
];

// ============================================================================
// SVG BRAND ASSET GENERATORS (AVATAR + ALL PLATFORM BANNERS)
// ============================================================================
function createAvatarSvg(width = 800, height = 800) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}">
  <defs>
    <linearGradient id="bgGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#070a13"/>
      <stop offset="50%" stop-color="#0f172a"/>
      <stop offset="100%" stop-color="#1e1b4b"/>
    </linearGradient>
    <linearGradient id="accentGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#f59e0b"/>
      <stop offset="50%" stop-color="#6366f1"/>
      <stop offset="100%" stop-color="#22d3ee"/>
    </linearGradient>
    <radialGradient id="glow" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#6366f1" stop-opacity="0.35"/>
      <stop offset="100%" stop-color="#070a13" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="${width}" height="${height}" rx="140" fill="url(#bgGrad)"/>
  <circle cx="400" cy="400" r="340" fill="url(#glow)"/>
  <circle cx="400" cy="400" r="320" fill="none" stroke="url(#accentGrad)" stroke-width="6" stroke-opacity="0.7"/>
  <polygon points="400,135 630,267 630,533 400,665 170,533 170,267" fill="#0b1120" fill-opacity="0.85" stroke="url(#accentGrad)" stroke-width="8"/>
  <text x="400" y="425" text-anchor="middle" font-family="Space Grotesk, Inter, system-ui, sans-serif" font-weight="900" font-size="165" fill="url(#accentGrad)" letter-spacing="-4">TS</text>
  <text x="400" y="525" text-anchor="middle" font-family="JetBrains Mono, monospace" font-weight="700" font-size="52" fill="#f8fafc" letter-spacing="8">101</text>
  <circle cx="400" cy="195" r="10" fill="#10b981"/>
</svg>`;
}

function createBannerSvg(width, height, subtitle = 'AUTONOMOUS AI AGENT FLEETS &amp; WORKFLOW ENGINEERING') {
  const safeSub = subtitle.replace(/&(?!amp;|lt;|gt;|quot;|apos;)/g, '&amp;');
  const titleSize = Math.max(24, Math.min(84, Math.round(width * 0.042)));
  const subSize = Math.max(12, Math.min(28, Math.round(width * 0.014)));
  const badgeSize = Math.max(10, Math.min(20, Math.round(width * 0.011)));
  const centerY = Math.round(height / 2);

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}">
  <defs>
    <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#070a13"/>
      <stop offset="55%" stop-color="#0f172a"/>
      <stop offset="100%" stop-color="#1e1b4b"/>
    </linearGradient>
    <linearGradient id="accent" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#f59e0b"/>
      <stop offset="50%" stop-color="#6366f1"/>
      <stop offset="100%" stop-color="#22d3ee"/>
    </linearGradient>
    <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
      <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#ffffff" stroke-width="1" stroke-opacity="0.04"/>
    </pattern>
  </defs>
  <rect width="${width}" height="${height}" fill="url(#bg)"/>
  <rect width="${width}" height="${height}" fill="url(#grid)"/>
  <rect x="0" y="${height - 6}" width="${width}" height="6" fill="url(#accent)"/>
  <text x="${Math.round(width * 0.5)}" y="${centerY - Math.round(titleSize * 0.85)}" text-anchor="middle" font-family="JetBrains Mono, monospace" font-weight="600" font-size="${badgeSize}" fill="#10b981" letter-spacing="4">LIVE AGENT MESH - ${DOMAIN.toUpperCase()}</text>
  <text x="${Math.round(width * 0.5)}" y="${centerY + Math.round(titleSize * 0.15)}" text-anchor="middle" font-family="Space Grotesk, Inter, system-ui, sans-serif" font-weight="800" font-size="${titleSize}" fill="#ffffff" letter-spacing="-1">${BRAND_NAME}</text>
  <text x="${Math.round(width * 0.5)}" y="${centerY + Math.round(titleSize * 0.15) + Math.round(subSize * 1.8)}" text-anchor="middle" font-family="JetBrains Mono, monospace" font-weight="500" font-size="${subSize}" fill="#94a3b8" letter-spacing="2">${safeSub}</text>
</svg>`;
}

// ============================================================================
// GENERATE MANIFESTS, DNS CONFIG, AND BRAND ASSETS
// ============================================================================
async function generateOnboardingKit() {
  fs.mkdirSync(ASSETS_DIR, { recursive: true });

  // 1. Validate bio character counts and build bios.json
  const biosManifest = {};
  for (const p of PLATFORMS) {
    const charCount = p.bio.length;
    const withinLimit = charCount <= p.maxBioChars;
    biosManifest[p.id] = {
      platform: p.name,
      handle: p.handle,
      emailAlias: p.emailAlias,
      bio: p.bio,
      charCount,
      maxBioChars: p.maxBioChars,
      withinLimit,
      websiteLink: p.utmLink,
      pinnedPost: `🚀 Welcome to the official ${BRAND_NAME} ${p.name} channel.\n\nWe engineer autonomous AI agent fleets (Voice AI, Browser RPA, Self-Hosted RAG & Multi-Agent Workflows) that cut manual operational overhead by up to 70%.\n\n👉 Calculate your ROI & book an AI Operational Audit: ${p.utmLink}`
    };
  }

  fs.writeFileSync(
    path.join(OUTPUT_DIR, 'bios.json'),
    JSON.stringify(biosManifest, null, 2),
    'utf8'
  );

  // 2. Write accounts-manifest.json
  const accountsManifest = {
    brandName: BRAND_NAME,
    primaryHandle: `@${HANDLE_SLUG}`,
    domain: DOMAIN,
    baseInbox: BASE_EMAIL,
    generatedAt: new Date().toISOString(),
    totalPlatforms: PLATFORMS.length,
    platforms: PLATFORMS
  };

  fs.writeFileSync(
    path.join(OUTPUT_DIR, 'accounts-manifest.json'),
    JSON.stringify(accountsManifest, null, 2),
    'utf8'
  );

  // 3. Write Hostinger DNS & Email Forwarding Config (dns-records.json)
  const dnsRecords = {
    domain: DOMAIN,
    instructions: 'Add these records in Hostinger DNS Zone Editor (or via hostinger-dns MCP) to enable Bluesky custom domain verification and catch-all social plus-addressing.',
    records: [
      {
        type: 'TXT',
        name: '_atproto',
        fullHost: `_atproto.${DOMAIN}`,
        value: 'did=did:plc:REPLACE_WITH_YOUR_BLUESKY_DID_FROM_SETTINGS',
        ttl: 3600,
        purpose: `Verifies @${DOMAIN} as your official Bluesky handle (Settings -> Change Handle -> I have my own domain)`
      }
    ],
    emailAliases: PLATFORMS.map((p) => ({
      platform: p.name,
      alias: p.emailAlias,
      forwardsTo: BASE_EMAIL
    }))
  };

  fs.writeFileSync(
    path.join(OUTPUT_DIR, 'dns-records.json'),
    JSON.stringify(dnsRecords, null, 2),
    'utf8'
  );

  // 4. Generate Avatar + Platform Banner SVGs (and raster PNGs via sharp if available)
  let sharpLib = null;
  try {
    sharpLib = require('sharp');
  } catch {
    // sharp optional fallback
  }

  const avatarSvgContent = createAvatarSvg(800, 800);
  fs.writeFileSync(path.join(ASSETS_DIR, 'avatar-800x800.svg'), avatarSvgContent, 'utf8');
  if (sharpLib) {
    await sharpLib(Buffer.from(avatarSvgContent))
      .png()
      .toFile(path.join(ASSETS_DIR, 'avatar-800x800.png'))
      .catch(() => {});
  }

  const bannerTargets = [
    { file: 'banner-youtube-2560x1440.svg', width: 2560, height: 1440 },
    { file: 'banner-x-1500x500.svg', width: 1500, height: 500 },
    { file: 'banner-linkedin-1128x191.svg', width: 1128, height: 191 },
    { file: 'banner-facebook-820x312.svg', width: 820, height: 312 },
    { file: 'banner-reddit-1920x384.svg', width: 1920, height: 384 },
    { file: 'banner-discord-960x540.svg', width: 960, height: 540 },
    { file: 'banner-google-1080x608.svg', width: 1080, height: 608 },
    { file: 'pin-launch-1000x1500.svg', width: 1000, height: 1500 }
  ];

  for (const b of bannerTargets) {
    const svgStr = createBannerSvg(b.width, b.height);
    fs.writeFileSync(path.join(ASSETS_DIR, b.file), svgStr, 'utf8');
    if (sharpLib) {
      const pngFile = b.file.replace(/\.svg$/, '.png');
      await sharpLib(Buffer.from(svgStr))
        .png()
        .toFile(path.join(ASSETS_DIR, pngFile))
        .catch(() => {});
    }
  }

  // 5. Generate Interactive Markdown Checklist (ONBOARDING_CHECKLIST.md)
  const clusters = {};
  for (const p of PLATFORMS) {
    if (!clusters[p.cluster]) clusters[p.cluster] = [];
    clusters[p.cluster].push(p);
  }

  let md = `# ${BRAND_NAME} — 13-Platform Social Onboarding Checklist\n\n`;
  md += `- **Primary Handle:** \`@${HANDLE_SLUG}\` (Bluesky: \`@${DOMAIN}\`)\n`;
  md += `- **Base Catch-All Inbox:** \`${BASE_EMAIL}\` (Plus-addressing enabled)\n`;
  md += `- **Assets Directory:** \`public/brand-kit/${HANDLE_SLUG}/assets/\`\n`;
  md += `- **Bios Manifest:** \`public/brand-kit/${HANDLE_SLUG}/bios.json\`\n\n`;
  md += `## Quick CLI Assisted Launcher\n`;
  md += `Run any command below to automatically copy the platform's bio to your clipboard and open its registration/profile page:\n\n`;
  md += `\`\`\`bash\n`;
  for (const p of PLATFORMS) {
    md += `node scripts/social-onboarding-kit.js --assist=${p.id.padEnd(10)} # ${p.name} (${p.handle})\n`;
  }
  md += `\`\`\`\n\n---\n\n`;

  for (const [clusterName, items] of Object.entries(clusters)) {
    md += `## ${clusterName}\n\n`;
    md += `| Status | Platform | Handle | Email Alias | Signup / Setup Link | Banner Asset | OAuth Integration |\n`;
    md += `| :---: | :--- | :--- | :--- | :--- | :--- | :--- |\n`;
    for (const item of items) {
      const bannerName = item.bannerSpec ? `\`${item.bannerSpec.file}\`` : '*(Avatar Only)*';
      md += `| [ ] | **${item.name}** | \`${item.handle}\` | \`${item.emailAlias}\` | [Launch Setup](${item.signupUrl}) | ${bannerName} | ${item.oauthProvider} |\n`;
    }
    md += `\n`;
  }

  md += `## Bluesky Custom Domain Handle Verification (\`@${DOMAIN}\`)\n`;
  md += `1. Create your Bluesky account using \`social+bluesky@${DOMAIN}\`.\n`;
  md += `2. Go to **Settings -> Advanced -> Change Handle -> I have my own domain**.\n`;
  md += `3. Enter \`${DOMAIN}\` and copy the \`did=did:plc:...\` value.\n`;
  md += `4. Add a \`TXT\` record in Hostinger DNS for \`_atproto.${DOMAIN}\` with that value and click **Verify DNS Record**.\n`;

  fs.writeFileSync(path.join(OUTPUT_DIR, 'ONBOARDING_CHECKLIST.md'), md, 'utf8');

  console.log(`✅ [${BRAND_NAME}] Onboarding kit generated in: ${OUTPUT_DIR}`);
  console.log(`   • bios.json (${PLATFORMS.length} character-validated bios & UTM links)`);
  console.log(`   • accounts-manifest.json (13 platform specs & daisy-chain clusters)`);
  console.log(`   • dns-records.json (_atproto.${DOMAIN} TXT record + 13 email aliases)`);
  console.log(`   • ONBOARDING_CHECKLIST.md (Clustered execution guide)`);
  console.log(`   • assets/ (1 avatar + ${bannerTargets.length} platform banners)`);
}

// ============================================================================
// SYNC REACT COMPONENT (SupportedNetworks.jsx)
// ============================================================================
function syncReactSupportedNetworks() {
  if (!fs.existsSync(SUPPORTED_NETWORKS_PATH)) {
    console.error(`❌ Could not find ${SUPPORTED_NETWORKS_PATH}`);
    return;
  }
  let content = fs.readFileSync(SUPPORTED_NETWORKS_PATH, 'utf8');
  for (const p of PLATFORMS) {
    const idRegex = new RegExp(
      `(id:\\s*'${p.id}'[\\s\\S]*?url:\\s*')([^']+)(')`,
      'm'
    );
    content = content.replace(idRegex, `$1${p.url}$3`);
  }
  fs.writeFileSync(SUPPORTED_NETWORKS_PATH, content, 'utf8');
  console.log(`✅ Synced all ${PLATFORMS.length} platform URLs into src/components/ModernAgentic/SupportedNetworks.jsx`);
}

// ============================================================================
// ASSISTED SIGNUP LAUNCHER (--assist=<platform_id>)
// ============================================================================
function launchAssistedSignup(platformId) {
  const target = PLATFORMS.find((p) => p.id === platformId.toLowerCase());
  if (!target) {
    console.error(`❌ Unknown platform "${platformId}". Valid IDs: ${PLATFORMS.map((p) => p.id).join(', ')}`);
    process.exit(1);
  }

  const clipboardPayload = [
    `=== ${target.name.toUpperCase()} (${target.handle}) ===`,
    `Email: ${target.emailAlias}`,
    `Handle: ${target.handle}`,
    `Website: ${target.utmLink}`,
    `Bio (${target.bio.length}/${target.maxBioChars} chars):`,
    target.bio
  ].join('\n');

  console.log(`\n🚀 Launching Assisted Onboarding for ${target.name} (${target.handle})`);
  console.log(`──────────────────────────────────────────────────────────────────`);
  console.log(clipboardPayload);
  console.log(`──────────────────────────────────────────────────────────────────`);
  console.log(`Avatar Asset: ${path.join(ASSETS_DIR, target.avatarSpec.file)}`);
  if (target.bannerSpec) {
    console.log(`Banner Asset: ${path.join(ASSETS_DIR, target.bannerSpec.file)}`);
  }

  try {
    if (process.platform === 'win32') {
      execSync('clip', { input: target.bio, stdio: ['pipe', 'ignore', 'ignore'] });
      execSync(`start "" "${target.signupUrl}"`);
      console.log(`📋 Bio copied to Windows clipboard & opened ${target.signupUrl} in default browser!`);
    } else if (process.platform === 'darwin') {
      execSync('pbcopy', { input: target.bio });
      execSync(`open "${target.signupUrl}"`);
    } else {
      execSync(`xdg-open "${target.signupUrl}"`);
    }
  } catch (err) {
    console.log(`ℹ️ Open manually: ${target.signupUrl}`);
  }
}

// Run CLI
(async () => {
  await generateOnboardingKit();
  if (args['sync-react']) {
    syncReactSupportedNetworks();
  }
  if (args.assist) {
    launchAssistedSignup(args.assist);
  }
})();
