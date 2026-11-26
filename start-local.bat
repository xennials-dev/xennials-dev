@echo off
title Xennials Local Server (Ports 3000 & 5000)
cd /d "%~dp0"
echo ===================================================
echo Starting Xennials Sovereign Core Server...
echo Frontend & App: http://localhost:3000
echo Core API:       http://localhost:5000
echo ===================================================
node server/index.js
pause
