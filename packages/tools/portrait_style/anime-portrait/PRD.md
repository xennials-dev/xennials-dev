# Product Requirements Document (PRD)
## Tool #13: Anime Portrait Generator (Studio Anime & Manga Avatar Synthesis)

### 1. Overview
The Anime Portrait Generator transforms real human portraits and selfies into expressive Japanese anime characters and manga cover illustrations across distinct studio aesthetics (Studio Ghibli, Makoto Shinkai Cinematic, Modern Shonen, Retro 90s Cel Anime, Cyberpunk Edgerunner, Chibi) using local Animagine XL / Pony Diffusion / ControlNet lineart.

### 2. Core Features
- **Studio Aesthetic Presets**:
  - `Studio Ghibli Hand-Drawn` (lush pastoral watercolor backgrounds, soft pencil line art, nostalgic warm lighting).
  - `Makoto Shinkai Cinematic` (hyper-detailed sky clouds, radiant lens flare, vibrant blue and golden twilight).
  - `Modern Shonen Hero` (sharp angular jawline, dynamic action aura, bold ink contours).
  - `90s Retro Cel Animation` (grainy VHS aesthetic, chromatic aberration, authentic hand-painted cel tones).
  - `Cyberpunk Edgerunner` (high-contrast neon yellow/cyan palettes, bold graphic shadows, glowing implants).
  - `Cute Chibi Avatar` (oversized sparkling eyes, petite proportions, playful expression).
- **Facial Likeness & Feature Preservation**: Preserves eye color, hair texture, smile, and facial structure while adopting anime styling.
- **Expressive Emotion Presets**: Happy, Cool Stoic, Tsundere, Determined, Serene.
- **Side-by-Side Comparison Slider**: Real-time review between real-world portrait and anime counterpart.
- **Local AI Privacy**: 100% air-gapped on local diffusers or ComfyUI.

### 3. User Inputs
- `image` (base64 string, required): Portrait photo.
- `anime_style` (enum: "ghibli", "shinkai", "shonen", "retro_90s", "edgerunner", "chibi").
- `expression` (enum: "confident", "happy", "serene", "determined").
- `strength` (float: 0.5 to 0.9, default 0.75).

### 4. Edge Cases & Handling
- **Complex Backgrounds**: Auto-simplifies cluttered backgrounds into hand-painted anime sky/scenery.

### 5. Expected Output
```json
{
  "success": true,
  "result_image_url": "data:image/png;base64,...",
  "original_image_url": "data:image/png;base64,...",
  "anime_style": "ghibli",
  "expression": "serene",
  "inference_time_ms": 2750,
  "engine": "local_animagine_xl"
}
```
