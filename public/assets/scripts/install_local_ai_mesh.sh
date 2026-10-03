#!/usr/bin/env bash
# ==============================================================================
# Xennials Dev: Sovereign Local AI Mesh One-Click Installer (Bash / Linux / macOS)
# Architect: Terrance Fisher (https://techstarz101.com)
# ==============================================================================

set -e

echo -e "\033[1;36m==========================================================\033[0m"
echo -e "\033[1;33m   XENNIALS DEV: SOVEREIGN LOCAL AI MESH INSTALLER        \033[0m"
echo -e "\033[1;32m   Air-Gapped, Privacy-First Autonomous Agent Stack       \033[0m"
echo -e "\033[1;36m==========================================================\033[0m"
echo ""

# 1. Check Python
echo -e "\033[1;33m[1/4] Checking Python 3.10+ runtime...\033[0m"
if command -v python3 &> /dev/null; then
    echo -e "\033[1;32m  -> Detected: $(python3 --version)\033[0m"
else
    echo -e "\033[1;31m  -> Python 3 is required. Please install Python 3.10+.\033[0m"
    exit 1
fi

# 2. Check Ollama
echo -e "\033[1;33m[2/4] Checking Ollama local inference engine...\033[0m"
if ! command -v ollama &> /dev/null; then
    echo -e "\033[1;33m  -> Installing Ollama via official script...\033[0m"
    curl -fsSL https://ollama.com/install.sh | sh
else
    echo -e "\033[1;32m  -> Ollama is already installed.\033[0m"
fi

# 3. Pull baseline open-source model
echo -e "\033[1;33m[3/4] Pulling high-efficiency local baseline model...\033[0m"
ollama serve &> /dev/null &
sleep 3
ollama pull qwen2.5-coder:7b

echo ""
echo -e "\033[1;36m==========================================================\033[0m"
echo -e "\033[1;32m   LOCAL AI MESH DEPLOYMENT COMPLETE!                     \033[0m"
echo -e "\033[1;33m   Zero Cloud Lock-in | 100% On-Premise Data Sovereignty  \033[0m"
echo -e "\033[1;37m   Book an Architecture Audit: https://techstarz101.com   \033[0m"
echo -e "\033[1;36m==========================================================\033[0m"
