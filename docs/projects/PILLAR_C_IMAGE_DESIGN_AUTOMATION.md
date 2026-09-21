# Pillar C: Image Generation & Design Automation (Projects 21 – 27)

Architectural specifications, open-source diffusion pipelines, ComfyUI workflows, and automated design generators for Pillar C.

---

## 21. Brand-Locked Image Generator
- **Objective**: Local image generation engine strictly constrained by corporate design tokens, exact hex palette palettes, logo placements, and typography rules.
- **Architecture**: Prompt Enhancer $\rightarrow$ Color Token Injector $\rightarrow$ Local ComfyUI / SDXL / FLUX LoRA $\rightarrow$ Post-Processing Watermark / Logo Overlay.
- **Open-Source Tool Stack**:
  - Diffusion Engine: `ComfyUI` (Headless API mode)
  - Models: `FLUX.1-schnell` / `SDXL Turbo` + Custom Brand LoRA
  - Image Processing: `Pillow` / `OpenCV`
- **Agent Definition (`BrandDesignAgent`)**:
  - *System Prompt*: `"You are a Brand Guard visual director. Enforce strict brand hex codes: Primary (#4F46E5), Secondary (#06B6D4), Accent (#F59E0B), Background (#070A13). Never generate colors outside brand palette."`

---

## 22. Marketing Asset Factory
- **Objective**: Multi-format banner generator that takes 1 product headline and image and automatically outputs 20+ cropped, formatted, and optimized assets (LinkedIn, Twitter/X, Instagram, Billboard, Email header).
- **Architecture**: Ingest Product Asset $\rightarrow$ Smart Crop (Saliency Detection) $\rightarrow$ Dynamic SVG Template Composition $\rightarrow$ High-Res Export (WebP/PNG).
- **Open-Source Tool Stack**:
  - Composition: `Satori` / `Canvas` / `Sharp`
  - Saliency Detection: `OpenCV`
  - Orchestration: `FastAPI`

---

## 23. UX Wireframe Generator
- **Objective**: Natural language to interactive UI layout generator that outputs production-ready Tailwind CSS, SVG wireframes, or clean React component code.
- **Architecture**: Text Prompt $\rightarrow$ Component Hierarchy Planner $\rightarrow$ Qwen 2.5-Coder $\rightarrow$ Live Sandboxed React Preview Canvas.
- **Open-Source Tool Stack**:
  - Model: `qwen2.5-coder:14b` / `deepseek-r1:14b`
  - Preview Engine: `Sandpack` / `Iframe Runner`
  - Styling: `TailwindCSS`

---

## 24. Product Visualization Tool
- **Objective**: Photorealistic 3D product renderer that places raw CAD or 3D GLTF models into custom AI-generated studio lighting setups and realistic environments.
- **Architecture**: 3D Model Ingest $\rightarrow$ Three.js Headless Renderer $\rightarrow$ Depth Map Extraction $\rightarrow$ ControlNet / SDXL Inpainting $\rightarrow$ 4K Product Showcase.
- **Open-Source Tool Stack**:
  - 3D Engine: `Three.js` / `Blender Headless CLI`
  - Diffusion: `SDXL ControlNet (Depth & Normal Maps)`

---

## 25. AI Infographic Generator
- **Objective**: Converts raw tabular data (CSV/JSON) into aesthetically stunning, vector-accurate infographic diagrams with zero hallucinated numbers.
- **Architecture**: Data Parser $\rightarrow$ Chart Type Selector $\rightarrow$ SVG Layout Generator $\rightarrow$ D3 / Plotly Render $\rightarrow$ PNG/SVG Exporter.
- **Open-Source Tool Stack**:
  - Chart Engine: `D3.js` + `Plotly.py`
  - Vector Renderer: `Inkscape CLI` / `cairosvg`
  - Model: `qwen2.5:14b`

---

## 26. Design Review Assistant
- **Objective**: Vision-LLM automated design critic that inspects Figma / PNG screenshots for WCAG 2.1 AA accessibility contrast, visual hierarchy flaws, and padding inconsistencies.
- **Architecture**: Image Upload $\rightarrow$ OCR & Color Slicer $\rightarrow$ Vision-LLM Critic (Qwen 2.5-VL / LLaVA) $\rightarrow$ Annotated Bug Overlay Report.
- **Open-Source Tool Stack**:
  - Vision Model: `qwen2.5-vl:7b` / `minicpm-v`
  - Image Analysis: `scikit-image` + `WCAG-contrast`
- **Agent Definition (`DesignReviewAgent`)**:
  - *System Prompt*: `"Inspect design screenshot for: 1. Text contrast ratios (<4.5:1 is a failure). 2. Misaligned spacing grids. 3. Visual hierarchy clarity. Output annotated bounding boxes and remediation tips."`

---

## 27. Prompt-to-Moodboard Tool
- **Objective**: Creative direction assistant that takes a product vision statement and generates a cohesive moodboard: curated color palette, typography pairing, texture keywords, and reference images.
- **Architecture**: Creative Prompt $\rightarrow$ Visual Keyword Expander $\rightarrow$ Local Diffusion Image Grid $\rightarrow$ Color Palette Extractor $\rightarrow$ PDF Moodboard Deck.
- **Open-Source Tool Stack**:
  - Color Extraction: `ColorThief`
  - Diffusion: `SDXL`
  - Layout: `Remotion` / `Typst`
