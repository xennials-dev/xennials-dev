---
name: social-account-onboarding
description: >-
  Proactive end-to-end workflow for provisioning and branding 13 social media accounts
  (TikTok, Instagram, YouTube, LinkedIn, Facebook, X, Threads, Pinterest, Bluesky,
  Reddit, Discord, Telegram, and Google Business). Generates character-validated bios,
  plus-addressed email aliases, Bluesky _atproto DNS records, SVG+PNG avatars/banners,
  and syncs live URLs into src/components/ModernAgentic/SupportedNetworks.jsx.
---

# 13-Platform Social Account Onboarding & Brand Kit Workflow

Use this skill whenever the user asks to create, provision, rebrand, or sync social media accounts across the 13 networks displayed in the **Supported Networks & Multi-Platform Sync** bar.

---

## ⚡ Step 1: Generate the Brand Kit, Manifests & Sync React

Run the onboarding generator CLI from the project root:

```bash
node scripts/social-onboarding-kit.js --brand="TechStarz101" --handle="techstarz101" --domain="techstarz101.com" --sync-react
```

This single command automatically produces:
1. **`public/brand-kit/<handle>/bios.json`**:
   - Character-validated bios for all 13 platforms (`<=80` TikTok, `<=150` Instagram/Threads, `<=160` X, `<=256` Bluesky, `<=500` Pinterest/Reddit, `<=750` Google Business, `<=2000` LinkedIn).
   - UTM-tagged bio links (`?utm_source=<platform>&utm_medium=social&utm_campaign=bio`) and pinned launch post copy.
2. **`public/brand-kit/<handle>/accounts-manifest.json`**:
   - Grouped into 4 daisy-chain clusters so the operator only performs minimal signups:
     - **Cluster 1 — Google Ecosystem:** YouTube + Google Business (1 Google Brand login)
     - **Cluster 2 — Meta Ecosystem:** Facebook Page + Instagram Pro + Threads (1-click Threads import from Instagram)
     - **Cluster 3 — API & DNS Native:** Bluesky (`@techstarz101.com` via `_atproto` TXT record), Telegram (`@BotFather`), Discord (Server Template + Webhook)
     - **Cluster 4 — Standalone Networks:** TikTok, LinkedIn Company Page, X, Pinterest Business, Reddit (`r/TechStarz101`)
3. **`public/brand-kit/<handle>/dns-records.json`**:
   - Ready-to-apply `_atproto.<domain>` TXT record for Bluesky custom domain verification and 13 plus-addressed aliases (`social+<platform>@<domain>`).
4. **`public/brand-kit/<handle>/assets/`**:
   - Both `.svg` and raster `.png` avatars (`800x800`) and platform-exact banners (`2560x1440` YouTube, `1500x500` X/Bluesky, `1128x191` LinkedIn, `820x312` Facebook, `1920x384` Reddit, `960x540` Discord, `1080x608` Google Business, `1000x1500` Pinterest).
5. **Updates [`src/components/ModernAgentic/SupportedNetworks.jsx`](file:///c:/Users/tee/.gemini/antigravity-ide/scratch/xennials-dev/src/components/ModernAgentic/SupportedNetworks.jsx)**:
   - Rewrites all 13 `SOCIAL_NETWORKS` URLs and tooltips to match the brand's live handles.

---

## 🖥️ Step 2: Assisted Human-in-the-Loop (HITL) Account Setup

To assist the user through account creation without triggering anti-bot blocks (and strictly respecting CAPTCHA/verification boundaries):

```bash
# Copies the platform-compliant bio to clipboard and opens the signup/profile page in the default browser:
node scripts/social-onboarding-kit.js --assist=x
node scripts/social-onboarding-kit.js --assist=youtube
node scripts/social-onboarding-kit.js --assist=instagram
node scripts/social-onboarding-kit.js --assist=linkedin
node scripts/social-onboarding-kit.js --assist=tiktok
node scripts/social-onboarding-kit.js --assist=bluesky
```

---

## 🔗 Step 3: Connect to Postiz / Upload-Post & Deploy

1. Connect the created accounts via OAuth in **Postiz** or **Upload-Post API**.
2. Verify the React frontend build (`npm run build`) and deploy updated handle links to GitHub, Vercel (`vercel --prod --yes`), and the Hostinger VPS (`/opt/xennials`).
