# PRD: Image HSL

## Overview
Color grade and manipulate Hue, Saturation, and Lightness (HSL/HSV) channels with real-time sliders, color wheel rotation, vibrance boost, and monochromatic desaturation in browser.

## Architecture
- **Port Allocation**: Backend 8052, Frontend 3053
- **Backend**: FastAPI + Pydantic + Pillow ImageEnhance & HSV matrix adjustments with base64 response.
- **Frontend**: React + TypeScript + Color Grading Dark Luxury UI + Interactive Hue Rotation (-180° to +180°), Saturation (0% to 200%), Lightness (0% to 200%) sliders + Vibrance presets + Split comparison viewer + 1-Click PNG/JPEG Export.
- **Air-Gapped Guarantee**: 100% functional without external internet access.
