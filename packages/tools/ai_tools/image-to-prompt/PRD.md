# Product Requirements Document (PRD)
## Tool #6: Image to Prompt (CLIP / Vision Interrogator)

### 1. Overview
The Image to Prompt tool extracts rich, high-fidelity prompt descriptions, style tags, lighting terms, and negative prompt recommendations from any uploaded image. Uses local CLIP interrogator, LLaVA, or MiniCPM-V through Ollama or LM Studio.

### 2. Core Features
- **Multi-Modal Vision Analysis**: Reverse-engineers latent aesthetic descriptors from any bitmap or vector graphic.
- **Prompt Flavor Output**:
  - `Detailed Description` (natural language paragraph).
  - `SDXL / Midjourney Formatted` (comma-separated tokens with aspect ratios and weights).
  - `Anime / Danbooru Tags` (targeted tags for anime models).
  - `Recommended Negative Prompt` (customized to prevent defects found in source).
- **1-Click Copy**: Instant clipboard copy with feedback indicators.
- **Local AI Execution**: Queries local LLaVA / vision models via Ollama (`:11434`) or local vision embeddings.

### 3. User Inputs
- `image` (base64 string, required): Uploaded image to interrogate.
- `flavor` (enum: "detailed", "sdxl_tokens", "anime_tags", "compact").
- `include_negative` (boolean, default true).

### 4. Edge Cases & Handling
- **High-contrast / complex scenes**: Segments main subject vs background context.
- **Offline / no vision model loaded**: Generates rule-based heuristic style analysis and token breakdown.

### 5. Expected Output
```json
{
  "success": true,
  "prompt": "An intricate cyberpunk samurai standing under rain-slicked neon signs...",
  "tokens": ["cyberpunk", "samurai", "katana", "volumetric neon", "rain reflections", "8k resolution"],
  "negative_prompt": "blurry, low quality, distorted hands, watermark",
  "flavor": "sdxl_tokens",
  "inference_time_ms": 1420,
  "engine": "local_llava"
}
```
