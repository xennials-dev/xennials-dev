# ==============================================================================
# Xennials Autonomous AI Stack - Windows PowerShell Installer (Phase 1)
# ==============================================================================
param (
    [string]$DomainName = "local.host",
    [string]$OpenAIKey = "",
    [string]$AnthropicKey = "",
    [string]$GeminiKey = ""
)

Write-Host "======================================================================" -ForegroundColor Cyan
Write-Host "       Xennials Autonomous AI & Workflow Automation Stack             " -ForegroundColor Cyan
Write-Host "======================================================================" -ForegroundColor Cyan

# 1. Check Docker
if (-not (Get-Command docker -ErrorAction SilentlyContinue)) {
    Write-Error "Docker Desktop is required but not found in PATH. Please install Docker Desktop for Windows."
    exit 1
}

# 2. Volumes setup
$volumes = @("volumes/n8n", "volumes/openclaw", "volumes/hermes", "volumes/paperclip", "volumes/npm/data", "volumes/npm/letsencrypt")
foreach ($v in $volumes) {
    if (-not (Test-Path $v)) {
        New-Item -ItemType Directory -Force -Path $v | Out-Null
    }
}
Write-Host "[+] Persistent directories initialized." -ForegroundColor Green

# 3. Environment configuration
if (-not (Test-Path ".env")) {
    Copy-Item ".env.example" ".env"
    $n8nSecret = [System.Guid]::NewGuid().ToString("N")
    $jwtSecret = [System.Guid]::NewGuid().ToString("N") + [System.Guid]::NewGuid().ToString("N")

    (Get-Content ".env") |
        ForEach-Object { $_ -replace 'OPENAI_API_KEY=', "OPENAI_API_KEY=$OpenAIKey" } |
        ForEach-Object { $_ -replace 'ANTHROPIC_API_KEY=', "ANTHROPIC_API_KEY=$AnthropicKey" } |
        ForEach-Object { $_ -replace 'GEMINI_API_KEY=', "GEMINI_API_KEY=$GeminiKey" } |
        ForEach-Object { $_ -replace 'DOMAIN_NAME=local.host', "DOMAIN_NAME=$DomainName" } |
        ForEach-Object { $_ -replace 'N8N_ENCRYPTION_KEY=', "N8N_ENCRYPTION_KEY=$n8nSecret" } |
        ForEach-Object { $_ -replace 'JWT_SECRET=', "JWT_SECRET=$jwtSecret" } |
        Set-Content ".env"
    Write-Host "[+] Generated .env with unique cryptographic keys." -ForegroundColor Green
}

# 4. Launch Containers
Write-Host "[+] Launching containers via docker compose..." -ForegroundColor Cyan
docker compose up -d

Write-Host "`n======================================================================" -ForegroundColor Green
Write-Host " Deployment Complete!" -ForegroundColor Green
Write-Host " Nginx Proxy Manager : http://localhost:81"
Write-Host " n8n Workflows       : http://localhost:5678"
Write-Host " OpenClaw Chat       : http://localhost:3000"
Write-Host " Hermes Agent        : http://localhost:8080"
Write-Host " Paperclip Dashboard : http://localhost:3100"
Write-Host " LiteLLM Gateway     : http://localhost:4000"
Write-Host "======================================================================`n"
