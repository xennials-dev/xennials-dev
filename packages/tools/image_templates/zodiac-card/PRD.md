# Product Requirements Document (PRD)
## Tool #14: Zodiac Card Generator

### 1. Overview
The Zodiac Card Generator produces personalized, celestial astrology tarot-style cards featuring all 12 astrological signs (Aries, Taurus, Gemini, Cancer, Leo, Virgo, Libra, Scorpio, Sagittarius, Capricorn, Aquarius, Pisces) across multiple aesthetics (Gold Foil Art Nouveau, Celestial Nebula, Minimalist Lineart, Vintage Woodcut, Cyberpunk Constellation).

### 2. Core Features
- **12 Astrological Sign Presets**: Aries to Pisces with element associations (Fire, Earth, Air, Water) and ruling celestial bodies.
- **Card Aesthetics**:
  - `Gold Foil Art Nouveau` (ornate Mucha-inspired gilded filigree).
  - `Celestial Nebula` (cosmic deep space starlight and cosmic dust).
  - `Minimalist Sacred Geometry` (clean geometric lineart and constellations).
  - `Vintage Medieval Woodcut` (authentic antique parchment and block print).
  - `Cyberpunk Constellation` (neon wireframe glowing stars and cyber runes).
- **Custom Card Text**: Name, birthdate, rising sign, or custom mantra inscribed on the lower banner.
- **Aspect Ratios**: 2:3 Tarot Card Portrait (800x1200), 1:1 Social Avatar, 9:16 Story.
- **Local AI Execution**: 100% air-gapped on local diffusers or ComfyUI.

### 3. User Inputs
- `zodiac_sign` (enum: "aries", "taurus", "gemini", "cancer", "leo", "virgo", "libra", "scorpio", "sagittarius", "capricorn", "aquarius", "pisces").
- `card_style` (enum: "gold_art_nouveau", "celestial_nebula", "sacred_geometry", "vintage_woodcut", "cyberpunk_constellation").
- `card_title` (string, optional: e.g. "Aries - The Trailblazer").
- `aspect_ratio` (enum: "2:3", "1:1", "9:16").

### 4. Expected Output
```json
{
  "success": true,
  "card_url": "data:image/svg+xml;base64,...",
  "zodiac_sign": "leo",
  "card_style": "gold_art_nouveau",
  "inference_time_ms": 2100,
  "engine": "local_diffusers_sdxl"
}
```
