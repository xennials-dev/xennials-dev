# Product Requirements Document (PRD)
## Tool #16: Tarot Card Generator

### 1. Overview
The Tarot Card Generator creates mystical, occult, and artistic Major and Minor Arcana tarot cards (The Fool, The Magician, The High Priestess, The Empress, The Emperor, The Hierophant, The Lovers, The Chariot, Strength, The Hermit, Wheel of Fortune, Justice, The Hanged Man, Death, Temperance, The Devil, The Tower, The Star, The Moon, The Sun, Judgement, The World) across aesthetic traditions (Rider-Waite-Smith Classic, Gothic Dark Occult, Gilded Golden Dawn, Cyberpunk Tarot, Minimalist Sacred Lineart).

### 2. Core Features
- **Major Arcana & Minor Arcana Presets**: Full 22 Major Arcana cards with traditional occult symbolism, plus custom archetypes.
- **Tarot Traditions & Styles**:
  - `Rider-Waite-Smith Vintage` (Pamela Colman Smith vintage color fills and ink lines).
  - `Gothic Dark Occult` (crimson, obsidian, skulls, and mysterious mist).
  - `Golden Dawn Gilded` (opulent 24k gold foil filigree and illuminated borders).
  - `Cyberpunk 2099 Tarot` (holographic neon glyphs and cybernetic avatars).
  - `Minimalist Sacred Lineart` (pure gold lineart on matte black cardstock).
- **Card Orientation**: Upright or Reversed (with interpretive card keywords).
- **Custom Inscription & Roman Numerals**: Card number (e.g. "XVIII") and title (e.g. "THE MOON").
- **Local AI Privacy**: 100% air-gapped on local diffusers or ComfyUI.

### 3. User Inputs
- `arcana_card` (string / enum: "the_fool", "the_magician", "the_high_priestess", "the_empress", "the_emperor", "the_lovers", "the_chariot", "strength", "the_hermit", "wheel_of_fortune", "death", "the_tower", "the_star", "the_moon", "the_sun", "the_world", "custom").
- `custom_prompt` (string, optional: if custom card is selected).
- `tarot_style` (enum: "rider_waite", "gothic_occult", "golden_dawn", "cyberpunk_tarot", "minimalist_sacred").
- `card_state` (enum: "upright", "reversed").

### 4. Expected Output
```json
{
  "success": true,
  "card_url": "data:image/svg+xml;base64,...",
  "arcana_card": "the_moon",
  "tarot_style": "golden_dawn",
  "card_state": "upright",
  "inference_time_ms": 2200,
  "engine": "local_diffusers_tarot"
}
```
