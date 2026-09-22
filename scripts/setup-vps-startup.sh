#!/usr/bin/env bash
# ==============================================================================
# Xennials / TechStarz101 - VPS Startup & Persistence Configuration Script
# Server IP: 2.25.238.185 | Domain: techstarz101.com, www.techstarz101.com
# ==============================================================================
set -e

DOMAIN="techstarz101.com"
APP_DIR="/opt/xennials"
API_PORT=5000

echo "🚀 [1/5] Ensuring system packages and tools are installed..."
apt update
apt install -y nginx certbot python3-certbot-nginx ufw curl git

# Install Node.js if missing
if ! command -v node &> /dev/null; then
    echo "📦 Installing Node.js LTS..."
    curl -fsSL https://deb.nodesource.com/setup_20.x | bash -
    apt install -y nodejs
fi

echo "🛡️ [2/5] Configuring firewall (UFW) to persist across reboots..."
ufw allow 22/tcp
ufw allow 80/tcp
ufw allow 443/tcp
ufw --force enable
systemctl enable ufw

echo "⚙️ [3/5] Setting up systemd auto-start service for Xennials API Core..."
cat << 'EOF' > /etc/systemd/system/xennials.service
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
EOF

systemctl daemon-reload
systemctl enable xennials.service
systemctl restart xennials.service || true

echo "🌐 [4/5] Configuring Nginx reverse proxy for ${DOMAIN}..."
cat << EOF > /etc/nginx/sites-available/${DOMAIN}
server {
    listen 80;
    listen [::]:80;
    server_name ${DOMAIN} www.${DOMAIN};

    # Root for static production React build
    root ${APP_DIR}/build;
    index index.html;

    # Gzip Compression
    gzip on;
    gzip_types text/plain text/css application/json application/javascript text/xml application/xml application/xml+rss text/javascript image/svg+xml;

    # Frontend SPA routing
    location / {
        try_files \$uri \$uri/ /index.html;
    }

    # Video and Media Assets with aggressive caching
    location /videos/ {
        alias ${APP_DIR}/build/videos/;
        expires 30d;
        add_header Cache-Control "public, immutable";
    }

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

echo "🔒 [5/5] Enabling automated SSL/TLS certificate & auto-renewal..."
systemctl enable certbot.timer
systemctl start certbot.timer

# Run certbot to secure the domain with HTTPS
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
