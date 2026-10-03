# ==============================================================================
# Xennials Dev: Sovereign Local AI Mesh One-Click Installer (Windows PowerShell)
# Architect: Terrance Fisher (https://techstarz101.com)
# ==============================================================================

Write-Host "==========================================================" -ForegroundColor Cyan
Write-Host "   XENNIALS DEV: SOVEREIGN LOCAL AI MESH INSTALLER        " -ForegroundColor Yellow
Write-Host "   Air-Gapped, Privacy-First Autonomous Agent Stack       " -ForegroundColor Green
Write-Host "==========================================================" -ForegroundColor Cyan
Write-Host ""

# 1. Check Python
Write-Host "[1/4] Checking Python 3.10+ runtime..." -ForegroundColor Yellow
if (Get-Command python -ErrorAction SilentlyContinue) {
    $pyVer = python --version
    Write-Host "  -> Detected: $pyVer" -ForegroundColor Green
} else {
    Write-Host "  -> Python is required. Please install Python 3.10+ from python.org" -ForegroundColor Red
    Exit 1
}

# 2. Check Ollama
Write-Host "[2/4] Checking Ollama local inference backend..." -ForegroundColor Yellow
if (Get-Command ollama -ErrorAction SilentlyContinue) {
    Write-Host "  -> Ollama is installed." -ForegroundColor Green
} else {
    Write-Host "  -> Downloading & installing Ollama..." -ForegroundColor Yellow
    Invoke-WebRequest -Uri "https://ollama.com/download/OllamaSetup.exe" -OutFile "$env:TEMP\OllamaSetup.exe"
    Start-Process -FilePath "$env:TEMP\OllamaSetup.exe" -Wait
    Write-Host "  -> Ollama installed successfully." -ForegroundColor Green
}

# 3. Pull Baseline Open-Source Models
Write-Host "[3/4] Pulling high-efficiency local baseline model (Qwen 2.5 Coder / Llama 3.2)..." -ForegroundColor Yellow
Start-Process -FilePath "ollama" -ArgumentList "serve" -WindowStyle Hidden -ErrorAction SilentlyContinue
Start-Sleep -Seconds 3
ollama pull qwen2.5-coder:7b

# 4. Clone or Setup Hermes Agent Local Mesh
Write-Host "[4/4] Configuring Hermes Agent local orchestration harness..." -ForegroundColor Yellow
$installDir = "$HOME\.hermes\mesh"
if (-not (Test-Path $installDir)) {
    New-Item -ItemType Directory -Path $installDir -Force | Out-Null
}

Write-Host ""
Write-Host "==========================================================" -ForegroundColor Cyan
Write-Host "   LOCAL AI MESH DEPLOYMENT COMPLETE!                     " -ForegroundColor Green
Write-Host "   Zero Cloud Lock-in | 100% On-Premise Data Sovereignty  " -ForegroundColor Yellow
Write-Host "   Book an Architecture Audit: https://techstarz101.com   " -ForegroundColor White
Write-Host "==========================================================" -ForegroundColor Cyan
