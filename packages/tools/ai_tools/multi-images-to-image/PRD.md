# Product Requirements Document (PRD)
## Tool #4: Multi Images to Image Generator

### 1. Overview
The Multi Images to Image Generator synthesizes a new output by combining a primary structural image with 1 to 4 reference images (style references, lighting references, character consistency, or composition anchors) using IP-Adapter and local ControlNet pipelines.

### 2. Core Features
- **Multi-Slot Image Ingestion**:
  - Slot 1: Primary Image (structural baseline / pose / depth).
  - Slots 2–4: Reference Images (color palette, texture, character likeness, or lighting).
- **Influence Weight per Reference**: Individual weight sliders (0.0 to 1.0) controlling how strongly each reference affects the latent blend.
- **Blending Modes**:
  - `Style Transfer` (applies aesthetic/palette of references to primary).
  - `Subject Swap` (transfers subject from reference into primary environment).
  - `Latent Merge` (harmonious 50/50 visual synthesis).
- **Prompt Guidance**: Text prompt to direct the integration and specify context.
- **Local AI Execution**: ComfyUI IP-Adapter / SDXL multi-adapter node routing with air-gapped fallback.

### 3. User Inputs
- `primary_image` (base64 string, required).
- `reference_images` (array of base64 strings, 1–4 items).
- `reference_weights` (array of floats, 0.0 to 1.0).
- `blend_mode` (enum: "style_transfer", "subject_swap", "latent_merge").
- `prompt` (string, required).
- `negative_prompt` (string, optional).

### 4. Edge Cases & Handling
- **Missing references**: Fallback gracefully to single-image img2img if only 1 image provided.
- **Mismatched resolutions**: All reference images are normalized and mapped to common latent space.

### 5. Expected Output
```json
{
  "success": true,
  "result_image_url": "data:image/png;base64,...",
  "primary_image_url": "data:image/png;base64,...",
  "references_count": 3,
  "blend_mode": "style_transfer",
  "inference_time_ms": 4800,
  "engine": "local_ip_adapter"
}
```
