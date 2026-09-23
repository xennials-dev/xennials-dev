# Product Requirements Document (PRD)
## Tool #8: Background Remover (AI Matting & Segmentation)

### 1. Overview
The Background Remover isolates subjects, portraits, products, and graphics from their backgrounds in milliseconds, outputting crisp transparent PNGs with alpha channel edge feathering using local models like `rembg` (U^2-Net / BirefNet / BRIA RMBG 1.4).

### 2. Core Features
- **Instant Cutout**: Upload photo or drag-and-drop to remove background automatically.
- **Model Preset Selection**:
  - `General (U2Net)`: All-purpose segmentation for objects, pets, and people.
  - `Portrait & Hair (BiRefNet)`: Fine sub-pixel hair matting and edge transparency.
  - `E-Commerce / Product`: Clean, sharp boundary segmentation for online stores.
- **Background Replacement**:
  - Transparent (checkerboard preview).
  - Solid Color (color picker).
  - Blurred Original Background.
- **Export Options**: Download lossless transparent PNG or composite image.
- **Local AI Privacy**: Air-gapped execution; private images are processed purely in local memory.

### 3. User Inputs
- `image` (base64 string, required): Uploaded photo.
- `model_variant` (enum: "u2net", "birefnet", "isnet").
- `background_replacement` (enum: "transparent", "solid_color", "blur").
- `bg_color` (hex string, optional: e.g. "#ffffff").

### 4. Edge Cases & Handling
- **Hair & Wispy Details**: Applies alpha matting with erosion/dilation radius adjustments.
- **Multi-Subject Ingestion**: Retains all primary foreground focal points.

### 5. Expected Output
```json
{
  "success": true,
  "cutout_image_url": "data:image/png;base64,...",
  "original_image_url": "data:image/png;base64,...",
  "model_variant": "birefnet",
  "inference_time_ms": 380,
  "engine": "local_rembg"
}
```
