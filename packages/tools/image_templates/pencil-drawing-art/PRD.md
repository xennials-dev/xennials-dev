# Product Requirements Document (PRD)
## Tool #20: Pencil Drawing Art Generator

### 1. Overview
The Pencil Drawing Art Generator transforms text concepts and portrait descriptions into realistic graphite, charcoal, and colored pencil sketches. It features authentic paper texture rendering, cross-hatching, smudged shading, and high-contrast graphite contours.

### 2. Architecture & Tech Stack
- **Frontend:** React + TypeScript with dark luxury UI, paper texture background preview, pencil hardness selectors (2H, HB, 2B, 6B), and air-gapped security indicators.
- **Backend:** FastAPI (Python 3.11) with Pydantic validation and local sketch diffusion integration.
- **AI Engine:** Local Diffusers / SDXL / Ollama with a specialized monochrome graphite prompt synthesizer and high-contrast cross-hatch fallback generator.
- **Containerization:** Docker & Docker Compose on backend port `8019` and frontend port `3020`.

### 3. Key Features
- **Pencil Mediums:** Soft Graphite (6B), Architectural Fine Line (2H), Smudged Charcoal, Sepia Conte Crayon, Colored Prismacolor.
- **Paper Textures:** Heavy Cold-Pressed Cotton, Smooth Bristol Board, Vintage Toned Parchment, Kraft Paper.
- **Shading Techniques:** Cross-Hatching, Stippling, Blended Tortillon Shading, Quick Gesture Lines.
- **Air-Gapped Privacy:** 100% on-device processing.
