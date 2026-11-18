# ⚡ Techstarz 101 / Xennials — Sovereign Multi-Agent Mesh & 35-Platform Social Automation Engine

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](https://opensource.org/licenses/MIT)
[![Sovereign Infrastructure](https://img.shields.io/badge/Infrastructure-Self--Hosted%20VPS-00dc82.svg)](http://2.25.238.185:4200)
[![Supported Platforms](https://img.shields.io/badge/Supported%20Networks-35%20Platforms-38bdf8.svg)](#-the-35-platform-matrix)
[![Zero SaaS Tax](https://img.shields.io/badge/SaaS%20Tax-0%25%20Eliminated-f43f5e.svg)](#-commercialization--resellable-packaging-tiers)
[![Autonomous AI](https://img.shields.io/badge/Autonomous%20Mesh-Hermes%20%2B%20n8n-8b5cf6.svg)](https://techstarz101.com)

> **Enterprise-grade, self-hosted social distribution and multi-agent operations engine.** Eliminates $1,850/month in third-party SaaS subscriptions (Hootsuite, Sprout Social, Buffer, Zapier) by running a private, sovereign multi-tenant publishing stack across 35 networks with local LLM adaptation, character-locked video generation, and 1-click human-in-the-loop approval gates.

---

## 🏛️ Autonomous System Architecture

```mermaid
sequenceDiagram
    autonumber
    actor Operator as 👤 Operator / Client
    participant Telegram as 📱 Telegram Bot (@Xennials_tech_bot)
    participant Agent as 🤖 Hermes / Social Media Agent
    participant Router as 🧠 Local Model Router (Ollama/Qwen)
    participant Studio as 🎬 HyperFrames & FFmpeg Studio
    participant Postiz as 🚀 Sovereign Postiz API (VPS :4200)
    participant Mesh as 🌐 35-Platform Social Matrix

    Operator->>Agent: Ingest content (Blog / Offer / Video / Markdown)
    Agent->>Router: Synthesize 35 platform-native copy variants
    Router-->>Agent: Returns character-limited, hook-tailored text
    alt Media Post
        Agent->>Studio: Fetch Character-Locked Asset & Render MP4
        Studio-->>Agent: Returns staged media artifact URL
    end
    Agent->>Telegram: Send preview card + 1-Click Approve / Reject
    Operator->>Telegram: Clicks "Approve & Broadcast"
    Telegram->>Postiz: Trigger /api/public/v1/posts with target array
    Postiz->>Mesh: Parallel dispatch across all active integrations
    Mesh-->>Postiz: Returns platform post URLs & timestamps
    Postiz-->>Operator: Telemetry log & analytics confirmed
```

---

## 📊 Visual System Blueprint & Pipeline

### End-to-End Autonomous Pipeline & 35-Platform Dispatch Matrix
![Sovereign Architecture Pipeline](public/assets/infographics/architecture_pipeline_infographic.svg)

---

## 📦 Commercialization & Resellable Packaging Tiers

Transform this codebase into a turnkey B2B agency offering for HVAC contractors, legal practices, medical clinics, and local enterprises:

![Commercial Packaging Tiers](public/assets/infographics/packaging_tiers_infographic.svg)

| Tier | Price | Scope | Target ROI | Deliverables |
| :--- | :--- | :--- | :--- | :--- |
| **Tier 1: Starter Sprint** | **$390 Flat** | Core 5-Platform Setup (X, Meta, LinkedIn, Instagram, Google Business) | Immediate $450/mo SaaS elimination | 48-hour deployment, initial brand kit, local model routing |
| **Tier 2: Growth Retainer** | **$490 / Month** | 15-Platform Sync + Autonomous n8n RSS/Blog syndication | 70% reduction in client social ops | Weekly video shorts, auto-hashtag optimization, Telegram approvals |
| **Tier 3: Sovereign Stack** | **$1,480 Flat + $290/mo** | Dedicated KVM VPS instance + Full 35-Platform Provisioning | 100% data sovereignty & zero third-party leakage | White-labeled dashboard, private Docker swarm, custom character asset pipeline |

---

## 🌐 The 35-Platform Matrix

Postiz natively connects to 35 high-impact publishing destinations, orchestrated through a single unified API payload:

| Category | Platforms Supported | Target Demographics & Strategy |
| :--- | :--- | :--- |
| **Social & Micro** | `x`, `bluesky`, `threads`, `mastodon`, `farcaster`, `nostr`, `vk`, `mewe`, `tumblr`, `moltbook` | High-frequency thought leadership, real-time news, decentralized communities |
| **Professional & Local**| `linkedin`, `linkedin-page`, `facebook`, `google-my-business` | B2B pipeline generation, local SEO maps discovery, client case studies |
| **Media & Video** | `instagram`, `instagram-standalone`, `tiktok`, `tiktok-business`, `youtube`, `pinterest`, `dribbble`, `kick`, `twitch` | Short-form vertical video (Shorts/Reels/TikTok), visual portfolio showcase |
| **Community & Chat** | `discord`, `slack`, `telegram`, `reddit`, `lemmy`, `skool`, `whop` | Customer retention, VIP community broadcasts, student/cohort notifications |
| **Publishing & News** | `medium`, `devto`, `hashnode`, `wordpress`, `listmonk` | Long-form canonical syndication, technical authority, self-hosted email drops |

---

## ⚙️ Multi-Tenant Provisioning Engine

Onboard new agency clients in under 60 seconds with automated brand kits, platform isolation, and credential mapping:

```powershell
# Provision a new isolated client tenant configuration
python C:\Users\tee\AppData\Local\hermes\skills\social-media\postiz\scripts\provision_client_tenant.py `
  --client-name "Precision HVAC" `
  --client-slug "precisionhvac" `
  --handle "precisionhvac_tx" `
  --website "https://precisionhvac.example.com" `
  --brand-email "contact@precisionhvac.example.com" `
  --output "C:\Users\tee\AppData\Local\hermes\postiz\tenants\tenant_precisionhvac.json"
```

### Zero-Failure CLI Dispatch (`postiz_cli.py`)

The enhanced Postiz CLI features intelligent media detection, platform character truncation, and virtual staging for unconfigured platforms so runs **never crash**:

```powershell
# 1. Audit active channels across the fleet
python C:\Users\tee\AppData\Local\hermes\skills\social-media\postiz\scripts\postiz_cli.py channels

# 2. Immediate Multi-Channel Broadcast with follow-up thread
python C:\Users\tee\AppData\Local\hermes\skills\social-media\postiz\scripts\postiz_cli.py post `
  --type now `
  --content "Stop renting software. Replace $1,850/mo of SaaS bloat with your private sovereign AI mesh." `
  --thread "Audit your stack in 60 seconds: https://techstarz101.com/audit" `
  --platforms "x,bluesky,linkedin,facebook,reddit,discord"

# 3. Scheduled Campaign with Fallback Media
python C:\Users\tee\AppData\Local\hermes\skills\social-media\postiz\scripts\postiz_cli.py post `
  --type schedule `
  --date "2026-11-20T15:00:00.000Z" `
  --content "Autonomous multi-agent workflows are here. See the complete architecture breakdown." `
  --fallback-media "https://techstarz101.com/brand-kit/character_03_executive_suite_suit.jpg"
```

---

## 🔗 Self-Hosted Link Shortener & Attribution Engine (Shlink)

Eliminates unbranded raw links and unlocks per-platform granular UTM analytics for every client:
- **Deployment**: Lightweight containerized [Shlink](https://shlink.io) instance on the VPS (`2.25.238.185:8090` / `https://techstarz101.com/go/`).
- **Attribution Logic**: Dynamically builds `utm_source={platform}&utm_medium=social&utm_campaign={campaign}&utm_content={client}` and generates branded slugs (`go.techstarz101.com/<slug>`).
- **Engine Script**: [`scripts/link_attribution_engine.py`](scripts/link_attribution_engine.py)

```powershell
python scripts\link_attribution_engine.py `
  --url "https://techstarz101.com/audit" `
  --platform "linkedin" `
  --client "techstarz101" `
  --campaign "sovereign_ai"
```

---

## 🎨 Automated Dynamic OpenGraph & Social Quote Card Renderer

When dispatching to image-mandatory networks (Instagram, Pinterest, Dribbble), the engine automatically bakes the post's core hook into a high-contrast 1080x1080 branded card in `< 0.4 seconds`:
- **Engine Script**: [`scripts/render_social_quote_card.py`](scripts/render_social_quote_card.py)
- **Features**: Deep obsidian glow background, category badge pill, bold wrapped typography, character-locked avatar adhering to the Global Character Reference Doctrine, and client CTA footer.
- **Auto-Integration**: Automatically executed by `postiz_cli.py` whenever image-required channels lack explicit media attachments.

```powershell
python scripts\render_social_quote_card.py `
  --text "Stop renting software. Replace $1,850/mo of SaaS bloat with your private sovereign AI mesh." `
  --cta "go.techstarz101.com/audit"
```

---

## 🛡️ 60-Day OAuth Token Refresh Webhook Daemon

Proactively solves the 60-day token expiration cliffs for Meta (Facebook/Instagram) and LinkedIn:
- **Daemon Script**: [`scripts/token_refresh_daemon.py`](scripts/token_refresh_daemon.py)
- **n8n Workflow**: [`workflows/postiz_token_refresh_guard.json`](workflows/postiz_token_refresh_guard.json) (runs every Monday at 08:00 AM UTC).
- **Proactive Alerts**: Pings Telegram (`@Xennials_tech_bot`) when any token has `<= 10 days` remaining, providing a 1-click re-authorization button before client broadcasts stall.

```powershell
# Run immediate token health audit
python scripts\token_refresh_daemon.py --check
```

---

## 🎬 Marketing & Ad Campaign Video

This repository includes an autonomous 9:16 vertical video ad generator (`scripts/render_postiz_ad_campaign.py`) adhering to the **Global Video Character Reference Doctrine**:
- **Character Asset**: `character_03_executive_suite_suit.jpg` (Executive Navy Blazer in Skyline Penthouse)
- **Output Video**: [`public/videos/postiz_35platform_agency_ad.mp4`](public/videos/postiz_35platform_agency_ad.mp4)
- **Format**: 1080x1920 30fps vertical MP4 with cinematic Ken Burns panning, high-contrast dynamic text banners, and spatial pink-noise ambient audio.

---

## 🚀 Quick Start (Web Application)

```bash
# 1. Install frontend dependencies
npm install

# 2. Run local development server
npm start

# 3. Build optimized production bundle
npm run build
```

---

## 📖 Operator Runbook & Troubleshooting

| Issue | Root Cause | Automated Resolution |
| :--- | :--- | :--- |
| **Channel disconnected (OAuth expired)** | Platform token refresh expired (Meta/LinkedIn 60-day limit) | Postiz triggers Telegram alert; run `/tmp/connect_all_9.sh` on VPS or re-authenticate via Postiz UI |
| **Media missing on video-only channel** | Text-first post dispatched to TikTok/Instagram | CLI automatically attaches `--fallback-media` or stages as virtual draft |
| **Rate limit exceeded** | Too many simultaneous dispatches | Postiz Redis queue (`bullmq`) automatically staggers bursts with exponential backoff |
| **Character limit overflow** | Single long-form copy sent across all channels | `postiz_cli.py` automatically slices copy to `_PROVIDER_MAX_LEN[platform]` with ellipsis |

---

## 📄 License & Attribution

Designed and engineered by **Techstarz 101** (`https://techstarz101.com`) and the **Xennials Autonomous Mesh**. Built on open-source foundations: [Postiz](https://github.com/gitroomhq/postiz-app), [React](https://react.dev), [n8n](https://n8n.io), and [FFmpeg](https://ffmpeg.org).
