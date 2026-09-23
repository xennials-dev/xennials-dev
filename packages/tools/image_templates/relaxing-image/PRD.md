# Product Requirements Document (PRD)
## Tool #17: Relaxing Image Generator (Calming Visuals & Ambient Landscapes)

### 1. Overview
The Relaxing Image Generator generates scientifically calibrated soothing visuals, peaceful meditative landscapes, atmospheric rain-on-glass scenes, cozy reading nooks, zen gardens, and tranquil water surfaces designed to alleviate stress and enhance focus/sleep.

### 2. Core Features
- **Ambient Serenity Presets**:
  - `Zen Japanese Rock Garden` (raked sand ripples, bonsai moss, bamboo water fountain).
  - `Rainy Cabin Window` (misty pine forest, gentle raindrops on glass, warm mug).
  - `Lofi Chill Bedroom` (golden sunset light, vinyl player, warm plants, cozy blanket).
  - `Ethereal Mountain Lake` (glass-smooth alpine reflection, pastel pink dawn mist).
  - `Deep Ocean Coral Lagoon` (tranquil bioluminescent turquoise water, gentle ripples).
- **Color Mood Calibration**: Soft Pastel Glow, Warm Golden Hour, Cool Twilight Blue, Deep Earth Tones.
- **Ambient Soundscape Pairing**: Generates soothing visuals matched to optional ambient white-noise/nature sounds.
- **Aspect Ratio Options**: 16:9 Desktop Wallpaper (1920x1080), 9:16 Phone Lockscreen (1080x1920), 1:1 Meditation Focus.
- **Local AI Privacy**: 100% air-gapped on local diffusers or ComfyUI.

### 3. User Inputs
- `scene_preset` (enum: "zen_garden", "rainy_cabin", "lofi_room", "mountain_lake", "ocean_lagoon", "custom").
- `custom_scene` (string, optional).
- `color_mood` (enum: "warm_golden", "twilight_blue", "soft_pastel", "misty_green").
- `aspect_ratio` (enum: "16:9", "9:16", "1:1").

### 4. Expected Output
```json
{
  "success": true,
  "image_url": "data:image/svg+xml;base64,...",
  "scene_preset": "rainy_cabin",
  "color_mood": "warm_golden",
  "inference_time_ms": 1950,
  "engine": "local_diffusers_calm"
}
```
