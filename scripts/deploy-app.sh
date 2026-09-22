#!/usr/bin/env bash
# ==============================================================================
# Universal 1-Command GitHub App Deployer for Hostinger VPS (Ubuntu/Debian)
# Usage:
#   deploy-app <github-url> [domain-or-subdomain]
#
# Examples:
#   deploy-app git@github.com:xennials-dev/analytics-dashboard.git analytics.techstarz101.com
#   deploy-app https://github.com/xennials-dev/ai-agent-service.git
# ==============================================================================
set -e

APPS_DIR="/opt/apps"
BASE_DOMAIN="techstarz101.com"
START_PORT=5010
MAX_PORT=5999
EMAIL="admin@${BASE_DOMAIN}"

# Color formatting
GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0m' # No Color

print_info()  { echo -e "${BLUE}ℹ️  $1${NC}"; }
print_succ()  { echo -e "${GREEN}✅ $1${NC}"; }
print_warn()  { echo -e "${YELLOW}⚠️  $1${NC}"; }
print_err()   { echo -e "${RED}❌ $1${NC}"; }

# --- HELP & COMMAND DISPATCH ---
if [ "$1" == "--help" ] || [ "$1" == "-h" ] || [ -z "$1" ]; then
    echo "==================================================================="
    echo "🚀 Universal GitHub VPS App Deployer"
    echo "==================================================================="
    echo "Usage:"
    echo "  deploy-app <github_repo_url> [subdomain_or_domain]"
    echo ""
    echo "Management commands:"
    echo "  deploy-app --list               List all deployed applications & ports"
    echo "  deploy-app --logs <app-name>    View live logs of an application"
    echo "  deploy-app --restart <app-name> Restart an existing application"
    echo "  deploy-app --stop <app-name>    Stop an application"
    echo "  deploy-app --remove <app-name>  Completely tear down an application"
    echo "==================================================================="
    exit 0
fi

# Ensure PM2 is installed globally for process supervision
ensure_dependencies() {
    if ! command -v pm2 &> /dev/null; then
        print_info "Installing PM2 process supervisor globally..."
        npm install -g pm2
        pm2 startup systemd -u root --hp /root || true
    fi
}

# --- LIST COMMAND ---
if [ "$1" == "--list" ] || [ "$1" == "list" ]; then
    ensure_dependencies
    echo "==================================================================="
    echo "📋 Currently Deployed Applications"
    echo "==================================================================="
    pm2 status
    echo ""
    echo "🌐 Active Nginx Domains & Virtual Hosts:"
    ls -1 /etc/nginx/sites-enabled/ 2>/dev/null || echo "None"
    exit 0
fi

# --- LOGS COMMAND ---
if [ "$1" == "--logs" ] || [ "$1" == "logs" ]; then
    ensure_dependencies
    if [ -z "$2" ]; then
        print_err "Please specify an app name: deploy-app --logs <app-name>"
        exit 1
    fi
    pm2 logs "$2"
    exit 0
fi

# --- RESTART COMMAND ---
if [ "$1" == "--restart" ] || [ "$1" == "restart" ]; then
    ensure_dependencies
    pm2 restart "$2"
    systemctl reload nginx
    print_succ "App $2 and Nginx reloaded successfully!"
    exit 0
fi

# --- STOP COMMAND ---
if [ "$1" == "--stop" ] || [ "$1" == "stop" ]; then
    ensure_dependencies
    pm2 stop "$2"
    print_succ "App $2 stopped."
    exit 0
fi

# --- REMOVE COMMAND ---
if [ "$1" == "--remove" ] || [ "$1" == "remove" ]; then
    ensure_dependencies
    APP_NAME="$2"
    if [ -z "$APP_NAME" ]; then
        print_err "Please specify an app name: deploy-app --remove <app-name>"
        exit 1
    fi
    print_warn "Stopping & deleting PM2 process..."
    pm2 delete "$APP_NAME" || true
    pm2 save || true

    print_warn "Removing Nginx configuration..."
    rm -f "/etc/nginx/sites-available/${APP_NAME}.conf"
    rm -f "/etc/nginx/sites-enabled/${APP_NAME}.conf"
    systemctl reload nginx || true

    print_warn "Removing codebase directory: ${APPS_DIR}/${APP_NAME}..."
    rm -rf "${APPS_DIR}/${APP_NAME}"
    print_succ "App ${APP_NAME} completely removed!"
    exit 0
fi

# --- MAIN DEPLOYMENT PIPELINE ---
REPO_URL="$1"
CUSTOM_DOMAIN="$2"

ensure_dependencies
mkdir -p "$APPS_DIR"

# 1. Extract app name from URL
# e.g., git@github.com:xennials-dev/ai-agent.git -> ai-agent
# e.g., https://github.com/xennials-dev/ai-agent -> ai-agent
APP_NAME=$(basename -s .git "$REPO_URL" | tr '[:upper:]' '[:lower:]' | tr -cd '[:alnum:]-_')
TARGET_DIR="${APPS_DIR}/${APP_NAME}"

print_info "🚀 Deploying application: ${APP_NAME}"
print_info "📂 Destination directory: ${TARGET_DIR}"

# 2. Find next available open TCP port
find_free_port() {
    for port in $(seq $START_PORT $MAX_PORT); do
        if ! ss -tuln | grep -q ":${port} "; then
            echo "$port"
            return 0
        fi
    done
    print_err "No free ports found in range $START_PORT-$MAX_PORT"
    exit 1
}

APP_PORT=$(find_free_port)
print_info "🔌 Allocated Port: ${APP_PORT}"

# 3. Clone or Update the Repository
if [ -d "${TARGET_DIR}/.git" ]; then
    print_info "Repository already exists on VPS. Fetching latest updates..."
    cd "$TARGET_DIR"
    git reset --hard HEAD
    git pull || true
else
    print_info "Cloning repository: ${REPO_URL}..."
    git clone "$REPO_URL" "$TARGET_DIR"
    cd "$TARGET_DIR"
fi

# 4. Project Type Detection & Build Process
IS_STATIC=false
APP_TYPE="unknown"

if [ -f "package.json" ]; then
    APP_TYPE="node"
    print_info "📦 Node.js project detected."
    print_info "Installing dependencies..."
    if [ -f "package-lock.json" ]; then
        npm ci || npm install
    else
        npm install
    fi

    # Run build script if available
    if grep -q '"build":' package.json; then
        print_info "🏗️ Running build script..."
        npm run build || true
    fi

    # Check if this is a purely static SPA (e.g., Vite/React without backend)
    # If dist/ or build/ exists and there's no server script or start command
    if ! grep -q '"start":' package.json && { [ -d "dist" ] || [ -d "build" ]; }; then
        IS_STATIC=true
        print_info "🌐 Static build detected (Nginx will serve files directly)."
    fi

elif [ -f "requirements.txt" ] || [ -f "pyproject.toml" ]; then
    APP_TYPE="python"
    print_info "🐍 Python project detected."
    if ! command -v python3 &> /dev/null; then
        apt update && apt install -y python3 python3-venv python3-pip
    fi
    if [ ! -d "venv" ]; then
        python3 -m venv venv
    fi
    source venv/bin/activate
    if [ -f "requirements.txt" ]; then
        pip install -r requirements.txt
    fi
elif [ -f "docker-compose.yml" ] || [ -f "docker-compose.yaml" ]; then
    APP_TYPE="docker-compose"
    print_info "🐳 Docker Compose project detected."
elif [ -f "Dockerfile" ]; then
    APP_TYPE="docker"
    print_info "🐳 Dockerfile detected."
elif [ -f "index.html" ]; then
    APP_TYPE="static"
    IS_STATIC=true
    print_info "📄 Static HTML site detected."
fi

# 5. Start / Supervise Application Process
if [ "$IS_STATIC" = false ]; then
    print_info "⚙️ Configuring process supervisor (PM2)..."
    pm2 delete "$APP_NAME" 2>/dev/null || true

    if [ "$APP_TYPE" == "node" ]; then
        # Determine startup script (prioritize backend server files over dev start scripts)
        if [ -f "server/index.js" ]; then
            PORT=$APP_PORT pm2 start server/index.js --name "$APP_NAME"
        elif [ -f "server.js" ]; then
            PORT=$APP_PORT pm2 start server.js --name "$APP_NAME"
        elif [ -f "index.js" ]; then
            PORT=$APP_PORT pm2 start index.js --name "$APP_NAME"
        elif [ -f "app.js" ]; then
            PORT=$APP_PORT pm2 start app.js --name "$APP_NAME"
        elif grep -q '"start":' package.json; then
            PORT=$APP_PORT pm2 start npm --name "$APP_NAME" -- start
        else
            PORT=$APP_PORT pm2 start npm --name "$APP_NAME" -- run dev || true
        fi
    elif [ "$APP_TYPE" == "python" ]; then
        # Check for common entrypoints
        if [ -f "main.py" ]; then
            PORT=$APP_PORT pm2 start "venv/bin/python main.py" --name "$APP_NAME"
        elif [ -f "app.py" ]; then
            PORT=$APP_PORT pm2 start "venv/bin/python app.py" --name "$APP_NAME"
        elif grep -rq "FastAPI" . 2>/dev/null; then
            pm2 start "venv/bin/uvicorn main:app --host 127.0.0.1 --port $APP_PORT" --name "$APP_NAME"
        fi
    elif [ "$APP_TYPE" == "docker-compose" ]; then
        docker compose up -d --build
    elif [ "$APP_TYPE" == "docker" ]; then
        docker build -t "$APP_NAME" .
        docker run -d --name "$APP_NAME" -p "127.0.0.1:${APP_PORT}:${APP_PORT}" --restart always "$APP_NAME"
    fi

    pm2 save || true
    print_succ "Process running under PM2!"
fi

# 6. Configure Nginx Virtual Host & Reverse Proxy
DOMAIN_NAME="$CUSTOM_DOMAIN"
if [ -z "$DOMAIN_NAME" ]; then
    # Default to subdomain: appname.techstarz101.com
    DOMAIN_NAME="${APP_NAME}.${BASE_DOMAIN}"
fi

NGINX_CONF="/etc/nginx/sites-available/${APP_NAME}.conf"
print_info "🌐 Configuring Nginx reverse proxy for: http://${DOMAIN_NAME}"

# Determine web root if static
STATIC_ROOT="${TARGET_DIR}"
if [ -d "${TARGET_DIR}/dist" ]; then
    STATIC_ROOT="${TARGET_DIR}/dist"
elif [ -d "${TARGET_DIR}/build" ]; then
    STATIC_ROOT="${TARGET_DIR}/build"
fi

if [ "$IS_STATIC" = true ]; then
    cat << EOF > "$NGINX_CONF"
server {
    listen 80;
    listen [::]:80;
    server_name ${DOMAIN_NAME};

    root ${STATIC_ROOT};
    index index.html index.htm;

    # Security Headers
    add_header X-Frame-Options "SAMEORIGIN" always;
    add_header X-Content-Type-Options "nosniff" always;
    add_header Referrer-Policy "strict-origin-when-cross-origin" always;

    gzip on;
    gzip_types text/plain text/css application/json application/javascript text/xml application/xml application/xml+rss text/javascript image/svg+xml;

    location / {
        try_files \$uri \$uri/ \$uri.html /index.html;
    }
}
EOF
else
    cat << EOF > "$NGINX_CONF"
server {
    listen 80;
    listen [::]:80;
    server_name ${DOMAIN_NAME};

    gzip on;
    gzip_types text/plain text/css application/json application/javascript text/xml application/xml application/xml+rss text/javascript image/svg+xml;

    location / {
        proxy_pass http://127.0.0.1:${APP_PORT};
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
fi

ln -sf "$NGINX_CONF" "/etc/nginx/sites-enabled/${APP_NAME}.conf"
nginx -t
systemctl reload nginx
print_succ "Nginx configuration activated!"

# 7. Automated SSL Certificate (if DNS resolves to this VPS)
VPS_IP=$(curl -s https://ifconfig.me || curl -s https://api.ipify.org || echo "")
RESOLVED_IP=$(getent ahosts "$DOMAIN_NAME" | awk '{print $1}' | head -n 1 || echo "")

if [ -n "$RESOLVED_IP" ] && [ "$RESOLVED_IP" == "$VPS_IP" ]; then
    print_info "🔒 DNS matches VPS IP ($VPS_IP). Generating Let's Encrypt SSL certificate..."
    certbot --nginx -d "$DOMAIN_NAME" --agree-tos -m "$EMAIL" --non-interactive --redirect || {
        print_warn "Certbot encountered an error. The site will continue running on HTTP."
    }
    print_succ "SSL Secured: https://${DOMAIN_NAME}"
else
    print_warn "Domain '$DOMAIN_NAME' does not yet point to this VPS ($VPS_IP)."
    print_warn "Add a DNS A Record pointing '$DOMAIN_NAME' to '$VPS_IP'."
    print_warn "Once DNS is pointed, run: certbot --nginx -d ${DOMAIN_NAME}"
fi

echo ""
echo "=========================================================================="
print_succ "🎉 APPLICATION DEPLOYED SUCCESSFULLY!"
echo " • App Name:     ${APP_NAME}"
echo " • Internal Port: ${APP_PORT}"
echo " • Public URL:    http://${DOMAIN_NAME} (or https if SSL active)"
echo " • Code Path:     ${TARGET_DIR}"
echo " • Supervisor:    pm2 status"
echo " • Logs:          deploy-app --logs ${APP_NAME}"
echo "=========================================================================="
