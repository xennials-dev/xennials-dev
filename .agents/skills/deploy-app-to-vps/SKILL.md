---
name: deploy-app-to-vps
description: >-
  Automate the deployment of any GitHub repository to the Hostinger KVM VPS (2.25.238.185).
  Executes the universal 1-command deployer CLI (`deploy-app <github-url> [domain]`), handles runtime
  detection (Node.js, Python, Docker, Static), PM2 process supervision, Nginx reverse proxy routing,
  and automated Let's Encrypt SSL certificates.
---

# Deploy App to VPS Skill

This skill provides an automated, standardized workflow for deploying any GitHub repository directly onto your **Hostinger KVM VPS** (`2.25.238.185`) using the `deploy-app` CLI engine.

---

## 1. Input Specifications & Parameters

When deploying an app, collect or construct:
1. **GitHub Repository URL** *(Required)*:
   - SSH format: `git@github.com:<org-or-user>/<repo-name>.git`
   - HTTPS format: `https://github.com/<org-or-user>/<repo-name>.git`
2. **Domain / Subdomain** *(Optional)*:
   - Custom domain: `myapp.com`
   - Subdomain: `subdomain.techstarz101.com`
   - *Default if omitted:* Automatically routes to `<repo-name>.techstarz101.com`

---

## 2. Pre-Flight Verification Runbook

Before initiating deployment, verify:
1. **SSH Connectivity**:
   ```bash
   ssh root@2.25.238.185 "echo 'Connection OK'"
   ```
2. **Deployer Tool Installed on VPS**:
   ```bash
   ssh root@2.25.238.185 "which deploy-app || (cp /opt/xennials/scripts/deploy-app.sh /usr/local/bin/deploy-app && chmod +x /usr/local/bin/deploy-app)"
   ```
3. **DNS Validation (if custom domain is supplied)**:
   Ensure the A record resolves to `2.25.238.185`:
   ```powershell
   Resolve-DnsName <domain>
   ```

---

## 3. Deployment Execution Pipeline

Execute the deployment command over SSH or in the interactive VPS session:

```bash
# On the VPS terminal (or via SSH remote execution):
deploy-app <github-url> [domain-or-subdomain]
```

### What `deploy-app` Executes Autonomously:
1. **Repository Ingestion**:
   - Clones or updates code under `/opt/apps/<app-name>`.
2. **Port Scavenging**:
   - Dynamically checks `ss -tuln` and allocates the next free port (`5010` to `5999`).
3. **Tech Stack Auto-Detection & Build**:
   - **Node.js / Vite / React / Next.js**: Runs `npm install` and `npm run build`. Prioritizes backend entrypoints (`server/index.js`, `server.js`, `index.js`).
   - **Python (Flask, FastAPI, Django)**: Provisions virtual environment `venv/`, installs `requirements.txt`, boots via `uvicorn` / `gunicorn`.
   - **Docker / Docker Compose**: Builds container and executes `docker compose up -d`.
   - **Static HTML / SPA**: Serves `dist/` or `build/` directly via Nginx.
4. **Daemonization & Supervision (PM2)**:
   - Registers process under PM2 (`pm2 start ... --name <app-name>`).
   - Saves state to survive VPS reboots (`pm2 save`).
5. **Nginx Virtual Host & SSL**:
   - Creates `/etc/nginx/sites-available/<app-name>.conf` with security headers and SPA routing (`try_files $uri $uri/ $uri.html /index.html`).
   - Symlinks to `sites-enabled/` and tests (`nginx -t`).
   - Provisions Let's Encrypt SSL certificate if DNS resolves to `2.25.238.185`.

---

## 4. Post-Deployment Verification Gate

Verify the deployment is healthy:

```bash
# 1. Check PM2 status
pm2 status

# 2. Verify Nginx syntax & active domains
nginx -t
ls -l /etc/nginx/sites-enabled/

# 3. Test internal HTTP response
curl -I http://127.0.0.1:<allocated-port>/

# 4. Test public HTTP/HTTPS endpoint
curl -I https://<domain>

# 5. Check live application logs
deploy-app --logs <app-name>
```

---

## 5. Lifecycle & Management Commands

| Action | Command |
| :--- | :--- |
| **List Apps** | `deploy-app --list` |
| **View Logs** | `deploy-app --logs <app-name>` |
| **Restart App** | `deploy-app --restart <app-name>` |
| **Stop App** | `deploy-app --stop <app-name>` |
| **Uninstall App** | `deploy-app --remove <app-name>` |
