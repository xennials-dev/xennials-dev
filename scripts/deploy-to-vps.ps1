<#
.SYNOPSIS
    Automated 1-Click Deployment Script for Hostinger VPS (2.25.238.185)
.DESCRIPTION
    Builds locally, syncs to GitHub, connects to the VPS via SSH, pulls updates,
    re-compiles, installs deploy-app CLI, and restarts PM2 services.
#>

param(
    [string]$ServerHost = "2.25.238.185",
    [string]$User = "root"
)

$ErrorActionPreference = "Stop"

Write-Host "🚀 [1/4] Verifying local git state..." -ForegroundColor Cyan
git add -A
$status = git status --porcelain
if ($status) {
    Write-Host "📝 Committing pending changes..." -ForegroundColor Yellow
    git commit -m "chore: automated deployment sync [$(Get-Date -Format 'yyyy-MM-dd HH:mm:ss')]"
}

Write-Host "📤 [2/4] Pushing changes to GitHub main branch..." -ForegroundColor Cyan
git push origin main

Write-Host "🌐 [3/4] Triggering remote deployment on VPS ($ServerHost)..." -ForegroundColor Cyan
$remoteCommands = @'
cd /opt/xennials && \
git pull origin main && \
npm install && \
npm run build && \
cp scripts/deploy-app.sh /usr/local/bin/deploy-app && \
chmod +x /usr/local/bin/deploy-app && \
pm2 restart all && \
pm2 save && \
echo "✅ VPS Deployment successful! Service is running on https://techstarz101.com"
'@

ssh -o StrictHostKeyChecking=accept-new "$User@$ServerHost" $remoteCommands

Write-Host "🎉 [4/4] Automated VPS deployment complete! Live site: https://techstarz101.com" -ForegroundColor Green
