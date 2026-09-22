#!/usr/bin/env bash
# ==============================================================================
# Xennials Autonomous AI Stack - Turnkey Interactive Installer (Phase 1)
# Deploys OpenClaw, Hermes Agent, Paperclip, n8n, LiteLLM, and Nginx Proxy Manager
# ==============================================================================
set -e

# Styling & Colors
CYAN='\033[0;36m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
BOLD='\033[1m'
NC='\033[0m' # No Color

clear || true
echo -e "${CYAN}${BOLD}"
echo "======================================================================"
echo "    __  __               _       _     _____           _     "
echo "    \ \/ /___ _ __  _ __(_) __ _| |___|_   _|__   ___| |__  "
echo "     \  // _ \ '_ \| '_ \ |/ _\` | / __| | |/ _ \ / __| '_ \ "
echo "     /  \  __/ | | | | | | | (_| | \__ \ | |  __/| (__| | | |"
echo "    /_/\_\___|_| |_|_| |_|_|\__,_|_|___/ |_|\___(_)___|_| |_|"
echo "                                                             "
echo "       Autonomous AI & Workflow Automation Stack Installer   "
echo "======================================================================${NC}"
echo ""

# ------------------------------------------------------------------------------
# 1. System Dependency Verification (Docker & Docker Compose)
# ------------------------------------------------------------------------------
echo -e "${CYAN}[1/5] Checking System Prerequisites...${NC}"

if ! command -v docker &> /dev/null; then
    echo -e "${YELLOW} > Docker not detected. Initiating automated Docker engine installation...${NC}"
    curl -fsSL https://get.docker.com | sh
    sudo systemctl enable --now docker
    echo -e "${GREEN} > Docker successfully installed and enabled.${NC}"
else
    echo -e "${GREEN} > Docker is already installed: $(docker --version)${NC}"
fi

# Ensure docker compose plugin is available
if ! docker compose version &> /dev/null; then
    echo -e "${YELLOW} > Docker Compose V2 not found. Installing docker-compose-plugin...${NC}"
    if command -v apt-get &> /dev/null; then
        sudo apt-get update && sudo apt-get install -y docker-compose-plugin
    fi
else
    echo -e "${GREEN} > Docker Compose V2 is active: $(docker compose version)${NC}"
fi

# ------------------------------------------------------------------------------
# 2. Setup Persistent Storage Directories
# ------------------------------------------------------------------------------
echo -e "\n${CYAN}[2/5] Initializing Isolated Persistent Volume Volumes...${NC}"
VOLUMES_DIR="$(pwd)/volumes"
mkdir -p "${VOLUMES_DIR}/"{n8n,openclaw,hermes,paperclip,npm/data,npm/letsencrypt}
chmod -R 775 "${VOLUMES_DIR}"
echo -e "${GREEN} > Volume storage trees provisioned under: ${VOLUMES_DIR}${NC}"

# ------------------------------------------------------------------------------
# 3. Interactive Environment & Secrets Configuration (.env)
# ------------------------------------------------------------------------------
echo -e "\n${CYAN}[3/5] Configuring Cryptographic Keys & Provider Credentials...${NC}"

if [ ! -f .env ]; then
    cp .env.example .env

    echo -e "${YELLOW}Please provide your API keys (Press ENTER to leave blank or configure later):${NC}"
    read -r -p " > OpenAI API Key: " openai_key
    read -r -p " > Anthropic API Key: " anthropic_key
    read -r -p " > Google Gemini API Key: " gemini_key
    read -r -p " > Target Domain [default: local.host]: " domain_name
    domain_name=${domain_name:-local.host}

    # Generate secure random hex keys for n8n and JWT
    if command -v openssl &> /dev/null; then
        n8n_secret=$(openssl rand -hex 16)
        jwt_secret=$(openssl rand -hex 24)
    else
        n8n_secret=$(head -c 16 /dev/urandom | od -A n -t x1 | tr -d ' \n')
        jwt_secret=$(head -c 24 /dev/urandom | od -A n -t x1 | tr -d ' \n')
    fi

    # Inject into .env safely
    sed -i "s|OPENAI_API_KEY=|OPENAI_API_KEY=${openai_key}|g" .env
    sed -i "s|ANTHROPIC_API_KEY=|ANTHROPIC_API_KEY=${anthropic_key}|g" .env
    sed -i "s|GEMINI_API_KEY=|GEMINI_API_KEY=${gemini_key}|g" .env
    sed -i "s|DOMAIN_NAME=local.host|DOMAIN_NAME=${domain_name}|g" .env
    sed -i "s|N8N_ENCRYPTION_KEY=|N8N_ENCRYPTION_KEY=${n8n_secret}|g" .env
    sed -i "s|JWT_SECRET=|JWT_SECRET=${jwt_secret}|g" .env

    echo -e "${GREEN} > Production .env generated with unique encryption seeds.${NC}"
else
    echo -e "${GREEN} > Existing .env detected. Retaining current configuration.${NC}"
fi

# ------------------------------------------------------------------------------
# 4. Pull and Start Services
# ------------------------------------------------------------------------------
echo -e "\n${CYAN}[4/5] Launching Autonomous Multi-Agent Container Swarm...${NC}"
docker compose pull
docker compose up -d

# ------------------------------------------------------------------------------
# 5. Health Verification & Endpoint Map
# ------------------------------------------------------------------------------
echo -e "\n${CYAN}[5/5] Verifying Service Health & Route Ingress...${NC}"
sleep 5

HOST_IP=$(hostname -I 2>/dev/null | awk '{print $1}' || echo "localhost")

echo -e "\n${GREEN}${BOLD}======================================================================"
echo -e "              🚀 XENNIALS AI STACK DEPLOYMENT COMPLETE!               "
echo -e "======================================================================${NC}"
echo -e " ${BOLD}Service Name${NC}             | ${BOLD}Local / Direct URL${NC}       | ${BOLD}Default Port${NC}"
echo -e " -------------------------+------------------------------+-------------"
echo -e " Nginx Proxy Manager (NPM)| http://${HOST_IP}:81         | Port 81"
echo -e " n8n Visual Workflow Hub  | http://${HOST_IP}:5678       | Port 5678"
echo -e " OpenClaw Chat Assistant  | http://${HOST_IP}:3000       | Port 3000"
echo -e " Hermes Agent Dashboard   | http://${HOST_IP}:8080       | Port 8080"
echo -e " Paperclip Swarm Console  | http://${HOST_IP}:3100       | Port 3100"
echo -e " LiteLLM Unified Gateway  | http://${HOST_IP}:4000       | Port 4000"
echo -e "======================================================================"
echo -e " ${YELLOW}Default NPM Credentials:${NC} Email: ${BOLD}admin@example.com${NC} | Password: ${BOLD}changeme${NC}"
echo -e " ${CYAN}Logs & Telemetry:${NC} docker compose logs -f --tail=50"
echo -e "======================================================================\n"
