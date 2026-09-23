# Product Requirements Document (PRD)
## Tool #11: Pet Portrait Generator

### 1. Overview
The Pet Portrait Generator turns casual photos of dogs, cats, birds, and other pets into royal, heroic, artistic, and whimsical portraits (Renaissance Royal General, Cyberpunk Companion, Disney Pixar Style, Oil Painting Canvas, Astronaut Pet) using local ControlNet IP-Adapter workflows.

### 2. Core Features
- **Pet Breed & Facial Identity Preservation**: Keeps snout, eye color, fur patterns, and ear structure intact while dressing and staging the pet.
- **Costume & Theme Presets**:
  - `Royal Renaissance` (ornate velvet cape, gold epaulets, royal medal, gilded frame).
  - `Cyberpunk Scout` (high-tech neon armor, glowing visor, holographic collar).
  - `Pixar 3D Cute` (big glossy eyes, fluffy stylized 3D fur, warm cinematic lighting).
  - `Astronaut Explorer` (NASA-style mini spacesuit, cosmic nebula background).
  - `Classical Oil Canvas` (masterpiece fine-art oil painting texture).
- **Custom Pet Name Plaque**: Inscribes the pet's name on a decorative banner or brass plaque.
- **Side-by-Side Comparison Slider**: Real-time review between original pet snapshot and regal portrait.
- **Local AI Privacy**: 100% air-gapped on local ComfyUI/Diffusers.

### 3. User Inputs
- `image` (base64 string, required): Pet photo.
- `theme` (enum: "royal_renaissance", "cyberpunk_scout", "pixar_3d", "astronaut", "oil_canvas").
- `pet_name` (string, optional: e.g. "Sir Winston", "Luna").
- `strength` (float: 0.5 to 0.9, default 0.75).

### 4. Edge Cases & Handling
- **Non-Pet Photos**: Automatically detects animal contours; if human face detected, gently suggests using Hairstyle/Headshot tool.

### 5. Expected Output
```json
{
  "success": true,
  "result_image_url": "data:image/png;base64,...",
  "original_image_url": "data:image/png;base64,...",
  "pet_name": "Barnaby",
  "theme": "royal_renaissance",
  "inference_time_ms": 2900,
  "engine": "local_controlnet_pet"
}
```
