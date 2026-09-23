# Product Requirements Document (PRD)
## Tool #15: AI Tattoo Generator & Stencil Designer

### 1. Overview
The Tattoo Generator creates production-grade tattoo designs, flash sheets, and line-art thermal printer transfer stencils from concepts, descriptions, or presets across traditional and contemporary ink styles (Traditional Sailor Jerry, Japanese Irezumi, Blackwork Geometric, Fine-Line Minimalist, Neo-Traditional, Watercolor).

### 2. Core Features
- **Curated Ink Styles**:
  - `Fine Line & Single Needle` (ultra-delicate botanical and micro-realism contours).
  - `American Traditional / Old School` (bold black outlines, iconic limited color palette).
  - `Japanese Irezumi` (dragons, koi fish, cherry blossoms, swirling tidal windbars).
  - `Blackwork & Sacred Geometry` (heavy black fills, dotwork stippling, mandalas).
  - `Neo-Traditional` (rich custom color blending, dynamic illustrative linework).
  - `Cyberpunk Yakuza / Biomechanical` (metallic plates, subdermal circuit tattoos).
- **Dual Output Modes**:
  - `Full Color Artwork` (finished shaded client visual).
  - `Thermal Line Stencil` (high-contrast black line stencil ready for tattoo thermal stencil printers).
- **Body Placement Preview**: Forearm, Chest, Shoulder, Bicep, Spine, Calf canvas overlays.
- **Local AI Privacy**: 100% air-gapped on local diffusers or ComfyUI.

### 3. User Inputs
- `concept` (string, required: e.g. "Wolf head howling at a geometric moon with pine trees").
- `tattoo_style` (enum: "fine_line", "traditional", "irezumi", "blackwork_dotwork", "neo_traditional", "biomechanical").
- `body_placement` (enum: "forearm", "chest", "shoulder", "back_spine", "thigh").
- `stencil_mode` (boolean, default false: generates clean line stencil).

### 4. Expected Output
```json
{
  "success": true,
  "tattoo_url": "data:image/svg+xml;base64,...",
  "stencil_url": "data:image/svg+xml;base64,...",
  "concept": "Wolf with geometric moon",
  "tattoo_style": "blackwork_dotwork",
  "inference_time_ms": 2300,
  "engine": "local_diffusers_stencil"
}
```
