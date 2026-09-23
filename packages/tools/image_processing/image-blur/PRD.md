# PRD: Image Blur

## Overview
Apply variable blur effects to images, featuring Gaussian Blur, Lens / Bokeh Blur, Motion Blur, and Radial Spin Blur with real-time radius and strength sliders.

## Architecture
- **Port Allocation**: Backend 8049, Frontend 3050
- **Backend**: FastAPI + Pydantic + Pillow ImageFilter (GaussianBlur, BoxBlur) processor with base64 response.
- **Frontend**: React + TypeScript + Optical Lens Dark Luxury UI + Interactive Blur Radius slider (0-50px) + Blur algorithm switcher (Gaussian, Box, Motion) + Split comparison viewer + 1-Click PNG Export.
- **Air-Gapped Guarantee**: 100% functional without external internet access.
