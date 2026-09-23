# Product Requirements Document (PRD)
## Tool #1: Text to Image Generator

### 1. Overview
The Text to Image Generator is a privacy-first, local AI utility designed to generate photorealistic, stylized, or cinematic visuals directly from textual descriptions without sending raw prompts or personal data to proprietary cloud APIs.

### 2. Core Features
- **Prompt Synthesis & Enhancement**: Optional local LLM expansion (via Ollama Llama 3 / Mistral) to convert brief user prompts into photorealistic descriptive prompts with lighting, lens, and compositional parameters.
- **Aspect Ratio & Resolution Selection**:
  - `1:1 Square` (1024x1024)
  - `16:9 Landscape` (1280x720 / 1920x1080)
  - `9:16 Portrait / Reel` (720x1280)
  - `4:3 Classic` (1024x768)
- **Style Presets**: Photorealistic, Cinematic, Cyberpunk, Anime, Studio Product, Oil Painting, 3D Render.
- **Negative Prompt Filtering**: Automatic or custom exclusion of artifacts, blurry results, and distortions.
- **Local Engine Integration**: Direct connection to local ComfyUI (`:8188`), Diffusers WebUI (`:7860`), or Ollama vision bridges with offline SVG fallback.
- **Instant Export**: PNG download, clipboard copy, and metadata inspection.

### 3. User Inputs
- `prompt` (string, required): The descriptive text describing the scene.
- `negative_prompt` (string, optional): Undesired elements.
- `aspect_ratio` (enum: "1:1", "16:9", "9:16", "4:3").
- `style_preset` (enum: "photorealistic", "cinematic", "cyberpunk", "anime", "oil_painting", "3d_render", "none").
- `enhance_prompt` (boolean): Whether to route through local Ollama for prompt enrichment.
- `steps` (integer: 15–50, default 25).
- `guidance_scale` (float: 1.0–20.0, default 7.5).

### 4. Edge Cases & Handling
- **Ollama / Diffusers offline**: Seamlessly returns a high-fidelity SVG/Canvas composite placeholder informing the user of the offline state and guiding local daemon startup.
- **Empty prompt**: Validated via Pydantic; returns HTTP 422 with clear descriptive error.
- **Excessive prompt length (>1000 chars)**: Automatically truncated safely with a warning.
- **Timeout (>120s)**: Gracefully terminates inference and informs user to adjust step count.

### 5. Expected Outputs
```json
{
  "success": true,
  "image_url": "data:image/png;base64,...",
  "seed": 4829104,
  "enhanced_prompt": "Cinematic 8k shot of...",
  "dimensions": { "width": 1024, "height": 1024 },
  "inference_time_ms": 3420,
  "engine": "local_diffusers"
}
```
