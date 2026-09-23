# Product Requirements Document (PRD)
## Tool #29: Game Assets Generator

### 1. Overview
The Game Assets Generator enables indie game developers and artists to synthesize game-ready 2D/3D concept assets, isometric props, fantasy weaponry, potion bottles, texture tiles, and UI icons with transparent backgrounds on local hardware.

### 2. Architecture & Tech Stack
- **Frontend:** React + TypeScript with dark luxury UI, asset archetype selectors (Fantasy Weapon, RPG Potion / Elixir, Isometric Environment Prop, UI Spell Icon, Seamless Texture Tile), render projection modes (Isometric 2.5D, Front Orthographic, 3/4 Perspective), transparent backdrop checkerboard toggle, and air-gapped security indicators.
- **Backend:** FastAPI (Python 3.11) with Pydantic validation and local asset diffusion engine.
- **AI Engine:** Local Diffusers / SDXL / Ollama with isolated asset prompts and game-ready alpha masking.
- **Containerization:** Docker & Docker Compose on backend port `8028` and frontend port `3029`.

### 3. Key Features
- **Asset Classes:** Mythic Weapons (Swords, Axes, Staves), Alchemy Potions, Treasure Chests & Loot, Fantasy Armor Helmets, Sci-Fi Crates.
- **Art Styles:** Stylized Hand-Painted (World of Warcraft / Hades), Dark Gothic Medieval (Elden Ring / Diablo), Low-Poly Flat Shaded, Sci-Fi Hard-Surface.
- **Transparency & Alpha:** Clean isolated PNG/SVG assets ready for game engine import (Unity, Unreal, Godot).
- **Air-Gapped Privacy:** Protect proprietary indie game assets.
