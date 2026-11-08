#!/usr/bin/env node
/**
 * ============================================================================
 * TechStarz101 — 13-Platform Browser Co-Pilot & Sub-Page Launcher
 * ============================================================================
 * Automates the profile population workflow across all 13 supported social
 * networks without triggering anti-bot blocks:
 *   1. Opens the local PNG/SVG Brand Assets folder in Windows Explorer for
 *      instant drag-and-drop of avatar-800x800.png and platform banners.
 *   2. Launches the live Interactive Social Co-Pilot Hub (/social-kit) or
 *      steps through platforms one-by-one (--interactive), copying each
 *      platform's validated bio to the clipboard and opening the exact
 *      sub-page/profile creation URL in your visible default browser.
 *
 * Usage:
 *   node scripts/social-copilot.js                  # Open Assets Folder + Co-Pilot Hub + Cluster 1 summary
 *   node scripts/social-copilot.js --interactive    # Step through all 13 platforms one-by-one on Press Enter
 *   node scripts/social-copilot.js --cluster=1      # Launch Cluster 1 (Existing-Account Sub-Pages)
 *   node scripts/social-copilot.js --cluster=2      # Launch Cluster 2 (Bluesky + Threads)
 *   node scripts/social-copilot.js --cluster=3      # Launch Cluster 3 (X, Instagram, TikTok, Pinterest)
 *   node scripts/social-copilot.js --platform=linkedin
 */

const fs = require('fs');
const path = require('path');
const readline = require('readline');
const { execSync } = require('child_process');

const args = process.argv.slice(2).reduce((acc, arg) => {
  if (arg.startsWith('--')) {
    const [k, v] = arg.slice(2).split('=');
    acc[k] = v === undefined ? true : v;
  }
  return acc;
}, {});

const HANDLE_SLUG = (args.handle || 'techstarz101').replace(/^@/, '').toLowerCase();
const KIT_DIR = path.resolve(__dirname, '..', 'public', 'brand-kit', HANDLE_SLUG);
const ASSETS_DIR = path.join(KIT_DIR, 'assets');
const MANIFEST_PATH = path.join(KIT_DIR, 'accounts-manifest.json');
const BIOS_PATH = path.join(KIT_DIR, 'bios.json');

if (!fs.existsSync(MANIFEST_PATH)) {
  console.log('⚙️ Generating onboarding kit first...');
  execSync('node scripts/social-onboarding-kit.js --sync-react', { stdio: 'inherit' });
}

const manifest = JSON.parse(fs.readFileSync(MANIFEST_PATH, 'utf8'));
const bios = JSON.parse(fs.readFileSync(BIOS_PATH, 'utf8'));

// Exact sub-page / creation URLs optimized for logged-in browsers
const DIRECT_CREATE_URLS = {
  linkedin: 'https://www.linkedin.com/company/setup/new/',
  facebook: 'https://www.facebook.com/pages/create/',
  reddit: 'https://www.reddit.com/subreddits/create',
  youtube: 'https://studio.youtube.com/',
  google: 'https://business.google.com/create',
  discord: 'https://discord.com/app',
  telegram: 'https://web.telegram.org/',
  bluesky: 'https://bsky.app/settings',
  threads: 'https://www.threads.net/login',
  x: 'https://x.com/i/flow/signup',
  instagram: 'https://www.instagram.com/accounts/emailsignup/',
  tiktok: 'https://www.tiktok.com/signup/phone-or-email/email',
  pinterest: 'https://www.pinterest.com/business/create/'
};

const CLUSTERS = {
  '1': {
    name: 'Cluster 1 — Zero New Signups (Create Sub-Pages Inside Your Existing Accounts)',
    ids: ['linkedin', 'facebook', 'reddit', 'youtube', 'google', 'discord', 'telegram']
  },
  '2': {
    name: 'Cluster 2 — DNS Domain Handle & 1-Click Instagram Import',
    ids: ['bluesky', 'threads']
  },
  '3': {
    name: 'Cluster 3 — Standalone Profiles (Assisted Copy-Paste)',
    ids: ['x', 'instagram', 'tiktok', 'pinterest']
  }
};

function copyToClipboard(text) {
  try {
    if (process.platform === 'win32') {
      execSync('clip', { input: text, stdio: ['pipe', 'ignore', 'ignore'] });
      return true;
    } else if (process.platform === 'darwin') {
      execSync('pbcopy', { input: text });
      return true;
    }
  } catch {}
  return false;
}

function openUrl(url) {
  try {
    if (process.platform === 'win32') {
      execSync(`start "" "${url}"`);
    } else if (process.platform === 'darwin') {
      execSync(`open "${url}"`);
    } else {
      execSync(`xdg-open "${url}"`);
    }
  } catch (err) {
    console.log(`   👉 Open URL: ${url}`);
  }
}

function openAssetsFolder() {
  try {
    if (process.platform === 'win32') {
      execSync(`explorer "${ASSETS_DIR}"`);
    } else if (process.platform === 'darwin') {
      execSync(`open "${ASSETS_DIR}"`);
    }
  } catch {}
}

function printPlatformCard(p, index, total) {
  const bioObj = bios[p.id] || {};
  const createUrl = DIRECT_CREATE_URLS[p.id] || p.signupUrl;
  const pngBanner = p.bannerSpec ? p.bannerSpec.file.replace(/\.svg$/, '.png') : null;

  console.log(`\n╔══════════════════════════════════════════════════════════════════════════╗`);
  console.log(`║ [${index}/${total}] ${p.name.toUpperCase()} — ${p.handle.padEnd(46)} ║`);
  console.log(`╚══════════════════════════════════════════════════════════════════════════╝`);
  console.log(`  • Creation URL : ${createUrl}`);
  console.log(`  • Email Alias  : ${p.emailAlias}`);
  console.log(`  • Handle       : ${p.handle}`);
  console.log(`  • Website Link : ${p.utmLink}`);
  console.log(`  • Avatar PNG   : ${path.join(ASSETS_DIR, 'avatar-800x800.png')}`);
  if (pngBanner) {
    console.log(`  • Banner PNG   : ${path.join(ASSETS_DIR, pngBanner)} (${p.bannerSpec.width}x${p.bannerSpec.height})`);
  }
  console.log(`  • Bio (${bioObj.charCount}/${p.maxBioChars} chars) [COPIED TO CLIPBOARD]:`);
  console.log(`    "${p.bio.replace(/\n/g, ' | ')}"`);
}

async function runInteractiveLoop(platformIds) {
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
  });
  const ask = (q) => new Promise((res) => rl.question(q, res));

  console.log(`\n🚀 Starting Interactive Browser Co-Pilot (${platformIds.length} platforms)...`);
  openAssetsFolder();

  for (let i = 0; i < platformIds.length; i++) {
    const pid = platformIds[i];
    const p = manifest.platforms.find((x) => x.id === pid);
    if (!p) continue;

    printPlatformCard(p, i + 1, platformIds.length);
    copyToClipboard(p.bio);
    openUrl(DIRECT_CREATE_URLS[p.id] || p.signupUrl);

    if (i < platformIds.length - 1) {
      const ans = await ask(`\n⏸️  Bio is in your clipboard! Paste it into ${p.name}, drag in your PNG avatar/banner, and press [ENTER] for next platform (or 'q' to quit): `);
      if (ans.trim().toLowerCase() === 'q') break;
    } else {
      console.log(`\n🎉 All ${platformIds.length} platforms launched!`);
    }
  }
  rl.close();
}

async function main() {
  if (args.platform) {
    const p = manifest.platforms.find((x) => x.id === args.platform.toLowerCase());
    if (!p) {
      console.error(`❌ Unknown platform "${args.platform}".`);
      process.exit(1);
    }
    openAssetsFolder();
    printPlatformCard(p, 1, 1);
    copyToClipboard(p.bio);
    openUrl(DIRECT_CREATE_URLS[p.id] || p.signupUrl);
    return;
  }

  if (args.interactive) {
    const ids = args.cluster && CLUSTERS[args.cluster]
      ? CLUSTERS[args.cluster].ids
      : manifest.platforms.map((p) => p.id);
    await runInteractiveLoop(ids);
    return;
  }

  if (args.cluster && CLUSTERS[args.cluster]) {
    const cluster = CLUSTERS[args.cluster];
    console.log(`\n🚀 Launching ${cluster.name}...`);
    openAssetsFolder();
    cluster.ids.forEach((pid, idx) => {
      const p = manifest.platforms.find((x) => x.id === pid);
      if (p) {
        printPlatformCard(p, idx + 1, cluster.ids.length);
        if (idx === 0) copyToClipboard(p.bio);
        openUrl(DIRECT_CREATE_URLS[p.id] || p.signupUrl);
      }
    });
    return;
  }

  // Default: Open Assets folder in Windows Explorer + Open Live Co-Pilot Hub + Copy first bio
  console.log(`\n============================================================================`);
  console.log(`🤖 TECHSTARZ101 — 13-PLATFORM SOCIAL CO-PILOT ACTIVE`);
  console.log(`============================================================================`);
  console.log(`📂 Opening PNG/SVG Brand Assets folder in Explorer:`);
  console.log(`   ${ASSETS_DIR}`);
  openAssetsFolder();

  const firstPlatform = manifest.platforms.find((p) => p.id === 'linkedin');
  if (firstPlatform) {
    copyToClipboard(firstPlatform.bio);
    console.log(`📋 Pre-copied LinkedIn Company bio to your clipboard!`);
  }

  const hubUrl = args.local ? 'http://localhost:3000/social-kit' : 'https://techstarz101.com/social-kit';
  console.log(`🌐 Opening Interactive Co-Pilot Command Center in your browser:`);
  console.log(`   ${hubUrl}`);
  openUrl(hubUrl);

  console.log(`\n💡 Tip: You can also step through platforms via CLI:`);
  console.log(`   npm run social:copilot -- --cluster=1       # Open all 7 zero-signup sub-page creators`);
  console.log(`   npm run social:copilot -- --interactive     # Step through 1-by-1 on [ENTER]`);
  console.log(`   npm run social:copilot -- --platform=x      # Launch single platform + copy bio`);
}

main();
