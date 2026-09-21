---
name: vercel-deploy
description: >-
  Automated agent skill for building, validating, and deploying web applications and serverless
  backends to Vercel production. Covers environment setup, vercel.json generation, preflight build
  testing, security header configuration, and CLI/Git deployment.
---

# Vercel Deployment & Serverless Agent Skill

This skill provides a standardized, automated runbook for deploying web applications, static sites, and serverless backends to **Vercel** with maximum performance, security headers, and automated verification.

---

## 1. Pre-Deployment Configuration & Audit

1. **Verify `vercel.json` Setup**:
   Ensure `vercel.json` exists in the repository root with production build settings:
   ```json
   {
     "buildCommand": "npm run build",
     "outputDirectory": "dist",
     "framework": "vite",
     "cleanUrls": true,
     "trailingSlash": false,
     "headers": [
       {
         "source": "/(.*)",
         "headers": [
           { "key": "X-Frame-Options", "value": "DENY" },
           { "key": "X-XSS-Protection", "value": "1; mode=block" },
           { "key": "X-Content-Type-Options", "value": "nosniff" },
           { "key": "Referrer-Policy", "value": "strict-origin-when-cross-origin" },
           { "key": "Permissions-Policy", "value": "camera=(), microphone=(), geolocation=()" }
         ]
       },
       {
         "source": "/assets/(.*)",
         "headers": [
           { "key": "Cache-Control", "value": "public, max-age=31536000, immutable" }
         ]
       }
     ]
   }
   ```

2. **Serverless Functions Compatibility (`api/`)**:
   - Vercel automatically exposes files in `api/` as serverless routes (e.g. `api/ai-router.js` &rarr; `/api/ai-router`).
   - Handlers should handle CORS preflight (`OPTIONS`), `GET`, and `POST` methods gracefully.

3. **Ignore & Environment Configuration**:
   - Ensure `.vercel/` and `dist/` are declared in `.gitignore`.
   - Never commit sensitive `.env` credentials to git.

---

## 2. Preflight Build Gate

Always execute and validate the production bundle locally before triggering remote deployment:

```bash
# 1. Install dependencies
npm install

# 2. Run production build
npm run build
```

Confirm that the output directory (e.g., `dist/`) contains all HTML entrypoints, bundled CSS/JS assets, and referenced images without missing modules or warnings.

---

## 3. Vercel Deployment Methods

### Method A: Direct Vercel CLI Deployment
Ensure terminal working directory is inside the project root:

```powershell
# Deploy directly to Production
vercel --prod

# Or without global CLI installation
npx vercel --prod
```

### Method B: Automated Git Integration
Commit all verified changes and push to GitHub:

```bash
git add .
git commit -m "feat/chore: update codebase for vercel deployment"
git push origin main
```
Vercel's GitHub integration will automatically build and deploy the production release.

---

## 4. Post-Deployment Verification Gate

1. Verify live URL responds with `HTTP 200 OK`.
2. Test interactive components (accordions, modals, calculators, forms).
3. Test API / Serverless endpoints (e.g., `/api/ai-router`).
4. Inspect Network tab to confirm cache headers (`max-age=31536000, immutable`) on static assets.
