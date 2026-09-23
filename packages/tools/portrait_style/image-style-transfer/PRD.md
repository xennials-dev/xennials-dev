# Product Requirements Document (PRD)
## Tool #10: Image Style Transfer (Curated Fine Art & Modern Filters)

### 1. Overview
The Image Style Transfer tool repaints any uploaded photograph into famous artistic styles (Van Gogh, Monet, Picasso, Ukiyo-e Woodblock, Cyberpunk Neon, Bauhaus, Synthwave) using local Neural Style Transfer (NST) / ControlNet Lineart pipelines.

### 2. Core Features
- **Curated Masterpiece Styles**:
  - `Van Gogh's Starry Night` (swirling impasto brushstrokes, cobalt & gold).
  - `Claude Monet Impressionism` (dappled sunlight, soft water reflections, pastel hues).
  - `Hokusai Ukiyo-e` (Japanese woodblock print, bold ink outlines, flat color planes).
  - `Picasso Cubism` (geometric fragmentation, multi-perspective planes).
  - `Synthwave 80s` (neon grid, sunset magenta and cyan glow).
  - `Stained Glass` (dark lead cames, vibrant translucent jewel tones).
  - `Charcoal & Chalk` (expressive smudged black carbon and white highlights).
- **Structure Fidelity Control**: Preserve source edges (0.1 to 1.0) so faces and subjects remain clearly recognizable.
- **Side-by-Side Comparison**: Real-time comparison between raw photo and stylized output.
- **Local AI Privacy**: 100% air-gapped on local diffusers or ComfyUI workflows.

### 3. User Inputs
- `image` (base64 string, required): Uploaded photo.
- `art_style` (enum: "starry_night", "monet_impressionism", "ukiyo_e", "picasso_cubism", "synthwave", "stained_glass", "charcoal").
- `style_weight` (float: 0.2 to 1.0, default 0.8).
- `preserve_color` (boolean, default false).

### 4. Edge Cases & Handling
- **Faint outlines**: Employs adaptive edge thresholding to keep key structural boundaries crisp.

### 5. Expected Output
```json
{
  "success": true,
  "result_image_url": "data:image/png;base64,...",
  "original_image_url": "data:image/png;base64,...",
  "art_style": "starry_night",
  "style_weight": 0.8,
  "inference_time_ms": 2400,
  "engine": "local_neural_style"
}
```
