# Product Requirements Document (PRD)
## Tool #12: AI Headshot Generator (Professional Corporate & Studio Avatars)

### 1. Overview
The Headshot Generator converts casual smartphone selfies into polished, executive-grade corporate headshots for LinkedIn, team bios, press kits, and speaker profiles using local ControlNet IP-Adapter and face-restoration pipelines (GFPGAN / CodeFormer).

### 2. Core Features
- **Attire & Wardrobe Presets**:
  - `Executive Suit & Tie` (tailored navy/charcoal wool suit, crisp collar).
  - `Smart Casual Blazer` (modern blazer over neutral crewneck or open collar).
  - `Creative Studio Turtleneck` (minimalist black/gray knit with sharp studio lighting).
  - `Healthcare & Lab` (clean lab coat with subtle stethoscope/medical backdrop).
  - `Tech Founder Casual` (clean modern Oxford shirt in modern office loft).
- **Environment & Backdrop Selection**:
  - Blurred Modern Office (depth of field glass conference room).
  - Studio Gray Backdrop (classic gradient studio backdrop).
  - Warm Architectural Brick (creative agency interior).
  - Outdoor Urban Cityscape (natural soft daylight with bokeh).
- **Lighting Dynamics**: Softbox beauty lighting, Rembrandt studio key light, and edge fill.
- **Identity & Facial Texture Retention**: 100% preserves genuine bone structure, eye gaze, and realistic skin pores.
- **Local AI Privacy**: Air-gapped; professional headshots are synthesized locally with zero third-party cloud exposure.

### 3. User Inputs
- `image` (base64 string, required): Selfie or casual photo.
- `attire` (enum: "executive_suit", "smart_blazer", "studio_knit", "tech_casual", "healthcare").
- `backdrop` (enum: "modern_office", "studio_gray", "architectural_brick", "urban_bokeh").
- `gender_presentation` (enum: "masculine", "feminine", "neutral").

### 4. Edge Cases & Handling
- **Grainy / Low-Light Selfies**: Runs automatic unblur and face enhancement prior to latent restyling.

### 5. Expected Output
```json
{
  "success": true,
  "result_image_url": "data:image/png;base64,...",
  "original_image_url": "data:image/png;base64,...",
  "attire": "executive_suit",
  "backdrop": "modern_office",
  "inference_time_ms": 3100,
  "engine": "local_headshot_controlnet"
}
```
