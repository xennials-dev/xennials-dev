# Product Requirements Document (PRD)
## Tool #30: Gourmet Food Visuals Generator

### 1. Overview
The Gourmet Food Visuals Generator synthesizes mouthwatering, high-resolution culinary photography and menu visuals featuring artisanal gourmet dishes, sizzling textures, steam plumes, and studio food styling on local hardware.

### 2. Architecture & Tech Stack
- **Frontend:** React + TypeScript with dark luxury UI, cuisine category selectors (Artisanal Burger & BBQ, Gourmet Italian Pasta & Pizza, Japanese Sushi & Ramen, French Patisserie & Desserts, Healthy Macro Bowl), lighting & angle controls (Macro Steam Plume, Flatlay Top-Down, 45° Hero Angle), and air-gapped security indicators.
- **Backend:** FastAPI (Python 3.11) with Pydantic validation and local culinary diffusion synthesizer.
- **AI Engine:** Local Diffusers / SDXL / Ollama with professional food styling and editorial lighting prompts.
- **Containerization:** Docker & Docker Compose on backend port `8029` and frontend port `3030`.

### 3. Key Features
- **Cuisine Classes:** Artisanal Burger, Truffle Woodfired Pizza, Tonkotsu Ramen, Delicate French Souffle, Acai Superfood Bowl.
- **Styling Elements:** Rising hot steam, melting cheese pull, fresh garnish herbs, glistening olive oil glaze.
- **Camera Presets:** Close-Up Macro Texture, Overhead Flatlay Menu Style, 45-Degree Restaurant Hero.
- **Air-Gapped Privacy:** Confidential restaurant recipes and menu prep.
