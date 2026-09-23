# Product Requirements Document (PRD)
## Tool #5: Image to Video Animator

### 1. Overview
The Image to Video Animator animates a static source image into a living, high-definition video sequence (MP4/WebM) using local generative models like Stable Video Diffusion (SVD), CogVideoX-5B, or ComfyUI SVD workflows.

### 2. Core Features
- **Still Image Ingestion**: Upload portrait, landscape, or product artwork with automatic dimension normalization (1024x576 or 576x1024).
- **Motion Controls**:
  - Motion Bucket ID (1 to 255): Controls magnitude of motion.
  - Camera Pan/Zoom Directives: Zoom-in, pan-right, vertical crane, or organic wind/fluid dynamics.
  - FPS Selection: 12fps, 24fps.
  - Frame Count: 14 to 25 frames.
- **In-Browser Video Playback**: Looping video player with scrub bar, slow-motion review, and MP4 download.
- **Local AI Execution**: Air-gapped pipeline targeting local SVD/diffusers endpoint with SVG motion fallback.

### 3. User Inputs
- `image` (base64 string, required): Starting frame image.
- `motion_bucket_id` (integer: 1 to 255, default 127).
- `fps` (integer: 12 or 24, default 24).
- `camera_motion` (enum: "zoom_in", "pan_right", "pan_left", "fluid_ambient").
- `prompt` (string, optional): Context guidance for local vision-directed motion.

### 4. Edge Cases & Handling
- **Non-Standard Resolutions**: Auto-scales and crops or pads to 1024x576 / 576x1024 for SVD compatibility.
- **VRAM Constraints**: Supports 14-frame low-VRAM mode.

### 5. Expected Output
```json
{
  "success": true,
  "video_url": "data:image/svg+xml;base64,...",
  "motion_bucket_id": 127,
  "fps": 24,
  "frame_count": 25,
  "inference_time_ms": 11200,
  "engine": "local_svd"
}
```
