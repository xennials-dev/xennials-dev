# 🔐 Hostinger KVM VPS Deployment & Secure SSH Deploy Key Setup

This operational guide provides the exact procedure for connecting your **Hostinger KVM VPS** to your private or public GitHub repository using **Ed25519 SSH Deploy Keys**.

Deploy keys grant your VPS isolated, read-only (or optional write) access to this specific repository without exposing personal GitHub account credentials or Personal Access Tokens (PATs).

---

## 🗺️ Execution Sequence Architecture

```mermaid
sequenceDiagram
    autonumber
    participant Local as Local Terminal
    participant VPS as Hostinger KVM VPS
    participant GitHub as GitHub Repo Settings

    Local->>VPS: ssh root@2.25.238.185
    VPS->>VPS: ssh-keygen -t ed25519 -C "vps-deploy-key"
    VPS->>VPS: cat ~/.ssh/id_ed25519.pub
    VPS-->>Local: Copy Public Key string
    Local->>GitHub: Add Deploy Key (Read-Only)
    Local->>VPS: git clone git@github.com:<user>/<repo>.git
    VPS->>GitHub: Authenticate via Ed25519 Key
    GitHub-->>VPS: Cloned Codebase Delivered
```

---


## 📋 Pre-Flight Requirements

- **Server IP**: `2.25.238.185`
- **SSH User**: `root`
- Hostinger KVM VPS running **Ubuntu 22.04 / 24.04 LTS** (or Debian)
- GitHub repository admin access to configure **Deploy Keys**

---

## 🚀 Step-by-Step Deployment Procedure

### Step 1: Connect to your VPS via SSH
Open your local PowerShell, Windows Terminal, or Git Bash and connect directly:

```bash
ssh root@2.25.238.185
```

> [!TIP]
> **Optional: Quick SSH Alias (`~/.ssh/config`)**
> You can add this entry to your local `~/.ssh/config` file to connect simply by typing `ssh xennials-vps`:
> ```text
> Host xennials-vps
>     HostName 2.25.238.185
>     User root
> ```


---

### Step 2: Generate a Dedicated Ed25519 SSH Key
Once authenticated on the VPS, generate a modern elliptic curve keypair specifically for this deployment:

```bash
ssh-keygen -t ed25519 -C "vps-deploy-key"
```

1. **File Location Prompt:** Press `Enter` to accept the default (`/root/.ssh/id_ed25519` or `~/.ssh/id_ed25519`).
2. **Passphrase Prompt:** Press `Enter` twice to leave the passphrase empty (required for headless automated pulling and CI/CD cron jobs).

---

### Step 3: Copy the Public Key Output
Print the public key to your terminal screen:

```bash
cat ~/.ssh/id_ed25519.pub
```

Copy the entire output starting with `ssh-ed25519 ... vps-deploy-key`.

> [!CAUTION]
> Never copy or share `id_ed25519` (the private key). Only copy `id_ed25519.pub`.

---

### Step 4: Register Deploy Key in GitHub
1. Open your browser and navigate to your GitHub repository:
   `https://github.com/<your-username>/<your-repo>`
2. Go to **Settings** &rarr; **Deploy keys** (under the *Security* sidebar).
3. Click **Add deploy key**.
4. Configure the fields:
   - **Title:** `Hostinger KVM VPS (Production)`
   - **Key:** Paste the public key string copied from Step 3.
   - **Allow write access:** Leave unchecked (read-only access is recommended for production servers).
5. Click **Add key** and confirm your GitHub password/2FA if prompted.

---

### Step 5: Test SSH Connectivity & Clone Repository
Back on your VPS terminal:

1. **Verify SSH authentication with GitHub:**
   ```bash
   ssh -T git@github.com
   ```
   *Expected prompt:* Type `yes` to add GitHub to `known_hosts`.  
   *Expected response:* `Hi <your-username>/<your-repo>! You've successfully authenticated, but GitHub does not provide shell access.`

2. **Navigate to your desired host directory** (e.g., `/var/www`, `/opt`, or Docker directory):
   ```bash
   mkdir -p /opt/xennials
   cd /opt
   ```

3. **Clone the repository using the SSH URL:**
   ```bash
   git clone --depth 1 git@github.com:<your-username>/<your-repo>.git

   > **Note:** Videos/images are hosted on Cloudflare R2 (https://media.techstarz101.com) and are not in this repo. Do NOT rsync or upload public/videos or public/assets/images from old deployments — the build serves no local media.
   ```

---

## 🔍 Verification & Integrity Check

Verify the download was successful:

```bash
ls -la
cd <your-repo-name>
git status
```

You should see all project files, the `.git` directory, and your active branch set to `main`.

---

## 🔄 Routine Update & Continuous Synchronization

To pull subsequent updates and commits pushed from your local environment to the VPS:

```bash
cd /opt/<your-repo-name>
git pull origin main
```

### Optional: Quick Auto-Update Bash Script (`deploy.sh`)
Create `/opt/<your-repo-name>/deploy.sh` on your VPS for one-command sync and restart:

```bash
#!/usr/bin/env bash
set -e

echo "🚀 Fetching latest commits from origin/main..."
git pull origin main

echo "📦 Installing production dependencies..."
npm install --omit=dev

echo "🏗️ Building production assets..."
npm run build

echo "♻️ Reloading service (PM2 / Docker / Systemd)..."
# pm2 reload xennials || docker compose restart
echo "✅ Deployment completed successfully!"
```

Make it executable:
```bash
chmod +x deploy.sh
```

---

## 🌐 Step 6: Custom Domain & DNS Configuration (`techstarz101.com`)

To point your custom domain (**`techstarz101.com`**) to the services running on your Hostinger KVM VPS (`2.25.238.185`):

### 1. Access DNS Settings in Your Domain Registrar
Log in to the platform where you purchased or manage **`techstarz101.com`** (Hostinger Domains, Namecheap, GoDaddy, Cloudflare, etc.) and open the **DNS Zone Management** page.

### 2. Remove Conflicting Records
Delete any existing **A**, **AAAA**, or **CNAME** records pointing `@` or `www` to old parking pages or previous hosting IPs.

### 3. Dedicated A Records Configured

| Record Type | Host / Name | Points To (Value) | TTL | Purpose | Status |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **A** | `@` | `2.25.238.185` | 300 / Auto | Routes root domain (`techstarz101.com`) to VPS | ✅ Active |
| **A** | `www` | `2.25.238.185` | 300 / Auto | Routes subdomain (`www.techstarz101.com`) to VPS | ✅ Active |

---

### 4. Verify DNS Propagation
To verify that the records resolve from your local machine:

```powershell
# Windows PowerShell / Command Prompt
Resolve-DnsName techstarz101.com
Resolve-DnsName www.techstarz101.com
```

*Live verified response:*
```text
Name                  Type   TTL   Section    IPAddress                                
----                  ----   ---   -------    ---------                                
techstarz101.com      A      300   Answer     2.25.238.185                             
www.techstarz101.com  A      300   Answer     2.25.238.185                             
```

---

### 5. Secure with Free Automated SSL/TLS (Let's Encrypt / Certbot)
Now that both records resolve directly to `2.25.238.185`, secure the domain with HTTPS on your VPS (`ssh xennials-vps`):

```bash
# On your VPS: Install Certbot
apt update && apt install -y certbot python3-certbot-nginx

# Obtain and auto-install certificate for Nginx reverse proxy
certbot --nginx -d techstarz101.com -d www.techstarz101.com --non-interactive --agree-tos -m admin@techstarz101.com
```

---

## ⚡ Step 7: Auto-Startup & Boot Persistence (Systemd, Nginx, UFW)

To guarantee that your web application, Nginx reverse proxy, firewall, and SSL certificates automatically load whenever your Hostinger VPS boots or restarts:

### Option A: 1-Command Automated Setup
Run the automated persistence script included in the repository:

```bash
# On your VPS (ssh xennials-vps):
cd /opt/xennials
bash scripts/setup-vps-startup.sh
```

---

### Option B: Manual Service Configuration

#### 1. Enable Systemd Service for the Application Core
Create `/etc/systemd/system/xennials.service`:
```ini
[Unit]
Description=Xennials Autonomous Core Server (TechStarz101)
After=network.target

[Service]
Type=simple
User=root
WorkingDirectory=/opt/xennials
ExecStart=/usr/bin/node server/index.js
Restart=always
RestartSec=5
Environment=NODE_ENV=production
Environment=SERVER_PORT=5000

[Install]
WantedBy=multi-user.target
```

Reload and enable on startup:
```bash
systemctl daemon-reload
systemctl enable xennials.service
systemctl start xennials.service
```

#### 2. Enable Nginx on Boot
```bash
systemctl enable nginx
systemctl restart nginx
```

#### 3. Enable Certbot Auto-Renewal Timer
```bash
systemctl enable certbot.timer
systemctl start certbot.timer
```

#### 4. Persist Firewall (UFW) Across Reboots
```bash
ufw allow 22/tcp
ufw allow 80/tcp
ufw allow 443/tcp
ufw --force enable
systemctl enable ufw
```

---

### 🔍 Verification Checklist

Verify all services are set to auto-start:

```bash
# Must return "enabled" for each service
systemctl is-enabled xennials.service
systemctl is-enabled nginx
systemctl is-enabled certbot.timer
systemctl is-enabled ufw
```

---

## 🚀 Step 8: Multi-App Universal GitHub Deployer (`deploy-app`)

To deploy multiple independent repositories simply by pasting their GitHub URL, use the pre-built deployer CLI:

### 1. One-Time Installation on VPS
On your VPS terminal (`ssh xennials-vps`):

```bash
# Copy deployer to system PATH and make executable
cp /opt/xennials/scripts/deploy-app.sh /usr/local/bin/deploy-app
chmod +x /usr/local/bin/deploy-app
```

*(Alternatively, download it directly if starting on a clean server:)*
```bash
curl -sSL https://raw.githubusercontent.com/xennials-dev/xennials-dev/main/scripts/deploy-app.sh -o /usr/local/bin/deploy-app
chmod +x /usr/local/bin/deploy-app
```

---

### 2. Deploy ANY App with Just 1 Command

#### Example A: Deploy with an Auto-Subdomain
```bash
deploy-app git@github.com:xennials-dev/analytics-dashboard.git
```
- **Clones to:** `/opt/apps/analytics-dashboard`
- **Allocates free port:** e.g., `5010`
- **Builds & runs via PM2:** starts and persists across reboots
- **Nginx vhost:** routes `http://analytics-dashboard.techstarz101.com` & auto-provisions SSL

#### Example B: Deploy with a Specific Custom Domain or Subdomain
```bash
deploy-app git@github.com:xennials-dev/ai-agent.git ai.techstarz101.com
```

---

### 3. Application Lifecycle Management

```bash
# View all deployed apps, statuses, and active domains
deploy-app --list

# View live streaming logs
deploy-app --logs <app-name>

# Restart after pushing updates
deploy-app --restart <app-name>

# Stop an application
deploy-app --stop <app-name>

# Completely uninstall an app (stops PM2, removes files & Nginx config)
deploy-app --remove <app-name>
```
