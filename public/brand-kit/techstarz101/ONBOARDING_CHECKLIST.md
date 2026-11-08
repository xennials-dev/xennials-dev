# TechStarz101 — 13-Platform Social Onboarding Checklist

- **Primary Handle:** `@techstarz101` (Bluesky: `@techstarz101.com`)
- **Base Catch-All Inbox:** `social@techstarz101.com` (Plus-addressing enabled)
- **Assets Directory:** `public/brand-kit/techstarz101/assets/`
- **Bios Manifest:** `public/brand-kit/techstarz101/bios.json`

## Quick CLI Assisted Launcher
Run any command below to automatically copy the platform's bio to your clipboard and open its registration/profile page:

```bash
node scripts/social-onboarding-kit.js --assist=tiktok     # TikTok (@techstarz101)
node scripts/social-onboarding-kit.js --assist=instagram  # Instagram (@techstarz101)
node scripts/social-onboarding-kit.js --assist=youtube    # YouTube (@TechStarz101)
node scripts/social-onboarding-kit.js --assist=linkedin   # LinkedIn (techstarz101)
node scripts/social-onboarding-kit.js --assist=facebook   # Facebook (@techstarz101)
node scripts/social-onboarding-kit.js --assist=x          # X (Twitter) (@techstarz101)
node scripts/social-onboarding-kit.js --assist=threads    # Threads (@techstarz101)
node scripts/social-onboarding-kit.js --assist=pinterest  # Pinterest (@techstarz101)
node scripts/social-onboarding-kit.js --assist=bluesky    # Bluesky (@techstarz101.com)
node scripts/social-onboarding-kit.js --assist=reddit     # Reddit (r/TechStarz101)
node scripts/social-onboarding-kit.js --assist=discord    # Discord (TechStarz101 HQ)
node scripts/social-onboarding-kit.js --assist=telegram   # Telegram (@techstarz101)
node scripts/social-onboarding-kit.js --assist=google     # Google Business (TechStarz101)
```

---

## 4. Standalone Networks

| Status | Platform | Handle | Email Alias | Signup / Setup Link | Banner Asset | OAuth Integration |
| :---: | :--- | :--- | :--- | :--- | :--- | :--- |
| [ ] | **TikTok** | `@techstarz101` | `social+tiktok@techstarz101.com` | [Launch Setup](https://www.tiktok.com/signup/phone-or-email/email) | *(Avatar Only)* | Postiz / Upload-Post TikTok App |
| [ ] | **LinkedIn** | `techstarz101` | `social+linkedin@techstarz101.com` | [Launch Setup](https://www.linkedin.com/company/setup/new/) | `banner-linkedin-1128x191.svg` | LinkedIn Developer Portal (Community Management API) |
| [ ] | **X (Twitter)** | `@techstarz101` | `social+x@techstarz101.com` | [Launch Setup](https://x.com/i/flow/signup) | `banner-x-1500x500.svg` | X Developer Portal (OAuth 2.0 + v2 API) |
| [ ] | **Pinterest** | `@techstarz101` | `social+pinterest@techstarz101.com` | [Launch Setup](https://www.pinterest.com/business/create/) | `pin-launch-1000x1500.svg` | Pinterest Developers API v5 |
| [ ] | **Reddit** | `r/TechStarz101` | `social+reddit@techstarz101.com` | [Launch Setup](https://www.reddit.com/register/) | `banner-reddit-1920x384.svg` | Reddit Script/Web App (reddit.com/prefs/apps) |

## 2. Meta Ecosystem (Link with FB + Threads)

| Status | Platform | Handle | Email Alias | Signup / Setup Link | Banner Asset | OAuth Integration |
| :---: | :--- | :--- | :--- | :--- | :--- | :--- |
| [ ] | **Instagram** | `@techstarz101` | `social+instagram@techstarz101.com` | [Launch Setup](https://www.instagram.com/accounts/emailsignup/) | *(Avatar Only)* | Meta Graph API (Instagram Professional) |

## 1. Google Ecosystem (Single Google Brand Account)

| Status | Platform | Handle | Email Alias | Signup / Setup Link | Banner Asset | OAuth Integration |
| :---: | :--- | :--- | :--- | :--- | :--- | :--- |
| [ ] | **YouTube** | `@TechStarz101` | `social+youtube@techstarz101.com` | [Launch Setup](https://studio.youtube.com/) | `banner-youtube-2560x1440.svg` | Google Cloud Console (YouTube Data API v3) |
| [ ] | **Google Business** | `TechStarz101` | `social@techstarz101.com` | [Launch Setup](https://www.google.com/business/) | `banner-google-1080x608.svg` | Google Business Profile API |

## 2. Meta Ecosystem (Link with IG + Threads)

| Status | Platform | Handle | Email Alias | Signup / Setup Link | Banner Asset | OAuth Integration |
| :---: | :--- | :--- | :--- | :--- | :--- | :--- |
| [ ] | **Facebook** | `@techstarz101` | `social+facebook@techstarz101.com` | [Launch Setup](https://www.facebook.com/pages/create/) | `banner-facebook-820x312.svg` | Meta Business Suite / Graph API |

## 2. Meta Ecosystem (1-Click Import from Instagram)

| Status | Platform | Handle | Email Alias | Signup / Setup Link | Banner Asset | OAuth Integration |
| :---: | :--- | :--- | :--- | :--- | :--- | :--- |
| [ ] | **Threads** | `@techstarz101` | `social+threads@techstarz101.com` | [Launch Setup](https://www.threads.net/login) | *(Avatar Only)* | Meta Threads API |

## 3. API & DNS Native (Custom Domain Handle)

| Status | Platform | Handle | Email Alias | Signup / Setup Link | Banner Asset | OAuth Integration |
| :---: | :--- | :--- | :--- | :--- | :--- | :--- |
| [ ] | **Bluesky** | `@techstarz101.com` | `social+bluesky@techstarz101.com` | [Launch Setup](https://bsky.app/) | `banner-x-1500x500.svg` | AT Protocol App Password (No OAuth App Approval Needed) |

## 3. API & DNS Native (Bot + Webhook Native)

| Status | Platform | Handle | Email Alias | Signup / Setup Link | Banner Asset | OAuth Integration |
| :---: | :--- | :--- | :--- | :--- | :--- | :--- |
| [ ] | **Discord** | `TechStarz101 HQ` | `social+discord@techstarz101.com` | [Launch Setup](https://discord.com/developers/applications) | `banner-discord-960x540.svg` | Discord Webhook + Bot Token |

## 3. API & DNS Native (BotFather Native)

| Status | Platform | Handle | Email Alias | Signup / Setup Link | Banner Asset | OAuth Integration |
| :---: | :--- | :--- | :--- | :--- | :--- | :--- |
| [ ] | **Telegram** | `@techstarz101` | `social+telegram@techstarz101.com` | [Launch Setup](https://t.me/BotFather) | *(Avatar Only)* | Telegram Bot API (@Xennials_tech_bot) |

## Bluesky Custom Domain Handle Verification (`@techstarz101.com`)
1. Create your Bluesky account using `social+bluesky@techstarz101.com`.
2. Go to **Settings -> Advanced -> Change Handle -> I have my own domain**.
3. Enter `techstarz101.com` and copy the `did=did:plc:...` value.
4. Add a `TXT` record in Hostinger DNS for `_atproto.techstarz101.com` with that value and click **Verify DNS Record**.
