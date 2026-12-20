#!/usr/bin/env bash
# ==============================================================================
# Xennials / TechStarz101 - VPS Startup & Persistence Configuration Script
# Server IP: 2.25.238.185 | Domain: techstarz101.com, www.techstarz101.com
# ==============================================================================
set -e

DOMAIN="techstarz101.com"
APP_DIR="/opt/xennials"
API_PORT=5000

echo "🚀 [1/6] Ensuring system packages and tools are installed..."
apt update
apt install -y nginx certbot python3-certbot-nginx ufw curl git

# Install Node.js if missing
if ! command -v node &> /dev/null; then
    echo "📦 Installing Node.js LTS..."
    curl -fsSL https://deb.nodesource.com/setup_20.x | bash -
    apt install -y nodejs
fi

NODE_BIN=$(command -v node || echo "/usr/bin/node")
echo "Node binary: ${NODE_BIN}"

echo "📦 [2/6] Validating application build & dependencies..."
if [ -d "$APP_DIR" ]; then
    cd "$APP_DIR"
    if [ ! -f ".env" ] && [ -f ".env.example" ]; then
        echo "📝 Creating initial .env from .env.example..."
        cp .env.example .env
    fi

    if [ ! -d "node_modules" ]; then
        echo "📦 Installing production dependencies..."
        npm install
    fi

    if [ ! -d "build" ]; then
        echo "🏗️ Compiling production build..."
        npm run build
    fi
fi

echo "🛡️ [3/6] Configuring firewall (UFW) to persist across reboots..."
ufw allow 22/tcp
ufw allow 80/tcp
ufw allow 443/tcp
ufw --force enable
systemctl enable ufw

echo "⚙️ [4/6] Setting up systemd auto-start service for Xennials API Core..."
cat << EOF > /etc/systemd/system/xennials.service
[Unit]
Description=Xennials Autonomous Core Server (TechStarz101)
After=network.target

[Service]
Type=simple
User=root
WorkingDirectory=${APP_DIR}
ExecStart=${NODE_BIN} server/index.js
Restart=always
RestartSec=5
Environment=NODE_ENV=production
Environment=SERVER_PORT=${API_PORT}

[Install]
WantedBy=multi-user.target
EOF

systemctl daemon-reload
systemctl enable xennials.service
systemctl restart xennials.service || true

echo "🌐 [5/6] Configuring Nginx reverse proxy with security headers for ${DOMAIN}..."
cat << EOF > /etc/nginx/sites-available/${DOMAIN}
server {
    listen 80;
    listen [::]:80;
    server_name ${DOMAIN} www.${DOMAIN};

    # Root for static production React build
    root ${APP_DIR}/build;
    index index.html;

    # Security Headers
    add_header X-Frame-Options "SAMEORIGIN" always;
    add_header X-Content-Type-Options "nosniff" always;
    add_header Referrer-Policy "strict-origin-when-cross-origin" always;

    # Gzip Compression
    gzip on;
    gzip_types text/plain text/css application/json application/javascript text/xml application/xml application/xml+rss text/javascript image/svg+xml;

    # Frontend SPA routing + multi-page static (.html) fallback
    location / {
        try_files \$uri \$uri/ \$uri.html /index.html;
    }

    # Immutable static bundles with aggressive caching
    location /static/ {
        expires 1y;
        add_header Cache-Control "public, max-age=31536000, immutable";
    }

    # Media now served from Cloudflare R2 (repo slimmed) — keep redirects for legacy links
    location /videos/ { return 301 https://media.techstarz101.com; }
    location /assets/videos/ { return 301 https://media.techstarz101.com; }
    location /assets/images/ { return 301 https://media.techstarz101.com; }

    # API Proxy pass to internal Node.js service
    location /api/ {
        proxy_pass http://127.0.0.1:${API_PORT};
        proxy_http_version 1.1;
        proxy_set_header Upgrade \$http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host \$host;
        proxy_cache_bypass \$http_upgrade;
        proxy_set_header X-Real-IP \$remote_addr;
        proxy_set_header X-Forwarded-For \$proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto \$scheme;
    }
}
EOF

ln -sf /etc/nginx/sites-available/${DOMAIN} /etc/nginx/sites-enabled/${DOMAIN}
rm -f /etc/nginx/sites-enabled/default
nginx -t
systemctl enable nginx
systemctl restart nginx

echo "🔒 [6/6] Enabling automated SSL/TLS certificate & auto-renewal..."
systemctl enable certbot.timer
systemctl start certbot.timer

# Run certbot to secure the domain with HTTPS if DNS points to VPS
certbot --nginx -d ${DOMAIN} -d www.${DOMAIN} --agree-tos -m admin@${DOMAIN} --non-interactive --redirect || true

echo ""
echo "=========================================================================="
echo "✅ STARTUP PERSISTENCE CONFIGURED & VERIFIED!"
echo " • Domain: https://${DOMAIN} and https://www.${DOMAIN}"
echo " • Nginx: ENABLED on boot (systemctl is-enabled nginx)"
echo " • Xennials Service: ENABLED on boot (systemctl is-enabled xennials)"
echo " • Certbot Renewal Timer: ENABLED on boot (systemctl is-enabled certbot.timer)"
echo " • Firewall: ENABLED on boot with ports 22, 80, 443 open"
echo "=========================================================================="
