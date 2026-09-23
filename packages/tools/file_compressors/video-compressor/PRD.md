# PRD: Video Compressor

## Overview
Video Compressor compresses MP4, WEBM, MOV, and AVI videos using FFmpeg with H.264/H.265 encoding, CRF quality control, resolution downscaling, and preset compression profiles (Web, Discord 25MB, Mobile).

## Key Features
- Supports MP4, WEBM, MOV, MKV, AVI
- Configurable CRF (Constant Rate Factor: 18-36)
- Target resolution presets (Original, 1080p, 720p, 480p)
- Audio bitrate compression (128k, 96k, 64k)
- Real-time compression stats (Original MB, New MB, % saved)
- Streaming video preview before/after
- 1-command Docker deployment with embedded FFmpeg

## Ports
- Backend: 8058
- Frontend: 3059
