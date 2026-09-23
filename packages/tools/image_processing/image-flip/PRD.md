# PRD: Image Flip

## Overview
Flip images horizontally (mirror reflection) and vertically (upside down), with 90°/180°/270° lossless rotation and batch mirroring controls in browser.

## Architecture
- **Port Allocation**: Backend 8048, Frontend 3049
- **Backend**: FastAPI + Pydantic + Pillow transpose operations with base64 response.
- **Frontend**: React + TypeScript + Dark Luxury Photo Lab UI + Flip Horizontal / Flip Vertical / Rotate 90° buttons + Mirror split view + 1-Click PNG/JPEG Export.
- **Air-Gapped Guarantee**: 100% functional without external internet access.
