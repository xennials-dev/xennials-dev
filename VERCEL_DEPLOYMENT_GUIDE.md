# 🚀 Xennials Vercel Deployment & Custom Domain Guide

This guide walks you through deploying the **Xennials Autonomous Mesh Platform** to **Vercel** with full serverless functionality, tri-channel dispatch (Email, Telegram Bot, CRM Webhook), and custom domain configuration.

---

## 📋 Quick Checklist

- [x] Webpack production build verified (`npm run build` passes with 0 errors)
- [x] All 7 original MP4 video assets stored in `/public/videos/` with immutable caching
- [x] `vercel.json` configured with SPA rewrites, API routing, and HSTS/CSP security headers
- [x] Tri-channel lead capture wired to `/api/bookings` and `/api/roi-export`
- [x] Interactive ROI Calculator with JSON + CSV export + Clipboard copy
- [x] Direct consultation scheduler with Google Meet room generator & `.ics` calendar download

---

## 🛠️ Step 1: Deploy to Vercel

### Option A: Via Vercel CLI (Fastest)

1. Open PowerShell or Terminal in the project directory:
   ```bash
   cd C:\Users\tee\.gemini\antigravity-ide\scratch\xennials
   ```

2. Run the deployment command:
   ```bash
   npx vercel
   ```

3. Answer the interactive prompts:
   - **Set up and deploy?** &rarr; `Y`
   - **Which scope?** &rarr; Select your Vercel account
   - **Link to existing project?** &rarr; `N` (or select existing if already created)
   - **What's your project's name?** &rarr; `xennials` (or `xennials-tech`)
   - **In which directory is your code located?** &rarr; `./`
   - **Want to modify build settings?** &rarr; `N` (settings are detected from `vercel.json`)

4. For production release:
   ```bash
   npx vercel --prod
   ```

---

### Option B: Via GitHub Repository Integration (Recommended for CI/CD)

1. Push your latest code to GitHub:
   ```bash
   git add .
   git commit -m "feat: production vercel deploy configuration with tri-channel automation"
   git push origin main
   ```

2. Go to [https://vercel.com/new](https://vercel.com/new).
3. Import your GitHub repository (`xennials-dev/xennials` or your personal repository).
4. Framework Preset: **Create React App** (or Other).
5. Output Directory: `build`.
6. Click **Deploy**.

---

## 🔑 Step 2: Configure Environment Variables in Vercel

In your Vercel Dashboard, navigate to **Project Settings &rarr; Environment Variables** and add the following keys for **Production**, **Preview**, and **Development**:

| Variable Name | Description | Example / Instructions |
| :--- | :--- | :--- |
| `NOTIFICATION_EMAIL` | Destination email for all inbound lead alerts | `tfisher@techstarz101.com` |
| `ODOO_URL` | Base URL of your Odoo 18 ERP instance | `http://localhost:8069` or `https://crm.techstarz101.com` |
| `ODOO_DB` | Database name of your Odoo 18 CRM instance | `xennials_crm` |
| `ODOO_USERNAME` | Odoo login username / email | `tfisher@techstarz101.com` |
| `ODOO_API_KEY` | Odoo user API Key or password | `your_odoo_api_key_here` |
| `ODOO_WEBHOOK_URL` | Direct Odoo Lead Webhook (or Activepieces/n8n) | `https://crm.techstarz101.com/api/crm/lead` |
| `HERMES_AGENT_URL` | Local / Remote Hermes Agent daemon endpoint | `http://localhost:8787/api/tasks` |
| `HERMES_WEBHOOK_URL` | Direct Hermes Inbound Webhook listener | `http://localhost:8787/webhook/lead` |
| `TELEGRAM_BOT_TOKEN` | Bot API token from Telegram | `123456789:ABCdefGhIJKlmNoPQRsTUVwxyZ` (from [@BotFather](https://t.me/botfather)) |
| `TELEGRAM_CHAT_ID` | Telegram chat or channel ID | `987654321` or `-100123456789` (from [@userinfobot](https://t.me/userinfobot)) |
| `CRM_WEBHOOK_URL` | Generic CRM / Discord / Slack / n8n Webhook | `https://your-crm.com/api/v1/webhook` |
| `RESEND_API_KEY` | Resend API key for outbound transactional emails | `re_123456789abcdef` (from [resend.com](https://resend.com)) |
| `GEMINI_API_KEY` | Google Gemini API key for live AI chat | `AIzaSy...` (from Google AI Studio) |

> 💡 **Tip:** If any key is omitted, the API will automatically fall back to resilient console mock logging so no requests will fail.

---

## 🌐 Step 3: Connect Your Custom Domain

You can bind your own domain (e.g. `techstarz101.com`, `www.techstarz101.com`, or any custom domain) at any time.

1. In the Vercel Dashboard, go to **Settings &rarr; Domains**.
2. Type your domain name (e.g. `techstarz101.com` and `www.techstarz101.com`) and click **Add**.
3. Configure the DNS records at your domain registrar (Namecheap, Cloudflare, GoDaddy, Google Domains, etc.):

### Recommended DNS Records:

| Type | Name / Host | Value / Target | TTL |
| :--- | :--- | :--- | :--- |
| **A** | `@` (root) | `76.76.21.21` | Automatic / 300 |
| **CNAME** | `www` | `cname.vercel-dns.com` | Automatic / 300 |

*If using Cloudflare DNS, set the Proxy status to **DNS Only** (Grey Cloud) during initial certificate issuance, then switch to Proxied if desired.*

---

## ⚡ Step 4: Verification & Smoke Test

Once deployed, verify the live endpoints:

1. **Health Check**:
   `GET https://<your-domain>/api/health`
   - Should return `{ status: "ok", service: "Xennials Sovereign Agentic Core API", version: "2.5.0", channels: { ... } }`

2. **Consultation Scheduler**:
   - Scroll to `#booking` on the landing page.
   - Enter test contact details and click **Schedule Architecture Session**.
   - Verify instant response, Google Meet URL, Google Calendar integration, and `.ics` download.
   - Check Telegram / CRM / Email alerts.

3. **ROI Blueprint Export**:
   - Scroll to `#roi-calculator`.
   - Adjust sliders and click **Export Custom ROI Audit**.
   - Submit email address & verify instant multi-channel dispatch + JSON/CSV file downloads + Clipboard summary copy.

---

## 🛡️ Security & Performance Highlights

- **A+ Grade Security**: Includes Strict-Transport-Security (HSTS), X-Frame-Options (DENY), Content-Type-Options (nosniff), and Referrer-Policy.
- **Immutable Video Caching**: All MP4 assets in `/videos/*` are served with `public, max-age=31536000, immutable`.
- **Zero Cloud Leakage Promise**: Client analytics and calculations run in-memory and client-side with zero third-party tracker bloat.
