# Product Requirements Document (PRD)
## Tool #9: Hairstyle Changer (Portrait Hair Editing & Color Transfer)

### 1. Overview
The Hairstyle Changer enables users to test, preview, and generate new hairstyles, cuts, volumes, and vibrant hair colors from any selfie or portrait while preserving facial identity and skin tone using local inpainting & ControlNet IP-Adapter.

### 2. Core Features
- **Facial Landmark & Hair Mask Isolation**: Automatically segments the scalp/hair region or allows manual bounding box adjustments.
- **Hairstyle Presets**:
  - Buzz Cut, Textured Fade, Undercut, Bob Cut, Pixie, Long Wavy Layers, Curly Afro, Braids, Ponytail.
- **Hair Color Palette**:
  - Platinum Blonde, Jet Black, Chestnut Brown, Copper Auburn, Silver Gray, Pastel Pink, Neon Cyan, Emerald Green.
- **Identity Preservation**: Preserves eye shape, facial skin textures, and ear positions with low denoising on non-hair pixels.
- **Side-by-Side Comparison Slider**: Immediate visual evaluation of the new look vs original portrait.

### 3. User Inputs
- `image` (base64 string, required): Portrait or selfie photo.
- `hairstyle` (string / enum: "fade", "buzz_cut", "bob", "pixie", "long_wavy", "curls", "braids").
- `hair_color` (string / enum: "blonde", "black", "brown", "copper", "silver", "pink", "cyan", "original").
- `strength` (float: 0.5 to 0.9, default 0.75).

### 4. Edge Cases & Handling
- **Hats or Headwear**: Detects headwear and warns if segmentation requires extra manual refinement.
- **Non-Portrait Photos**: Validates portrait alignment and warns if no face is detected.

### 5. Expected Output
```json
{
  "success": true,
  "result_image_url": "data:image/png;base64,...",
  "original_image_url": "data:image/png;base64,...",
  "hairstyle": "bob",
  "hair_color": "copper",
  "inference_time_ms": 2850,
  "engine": "local_controlnet_inpaint"
}
```
