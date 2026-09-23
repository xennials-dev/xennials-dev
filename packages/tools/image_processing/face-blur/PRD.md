# PRD: Face Blur

## Overview
Detect and automatically redact/blur human faces in photos for privacy compliance, anonymity protection, street photography privacy, and biometric obfuscation.

## Architecture
- **Port Allocation**: Backend 8050, Frontend 3051
- **Backend**: FastAPI + Pydantic + OpenCV/Pillow face detection & localized Gaussian blur / pixelation censor box.
- **Frontend**: React + TypeScript + Anonymity Privacy Dark Luxury UI + Face detection box overlay + Blur Style selector (Gaussian Blur, Mosaic Pixelate, Solid Black Bar Censor) + Manual bounding box adder/remover + 1-Click Anonymized Export.
- **Air-Gapped Guarantee**: 100% functional without external internet access.
