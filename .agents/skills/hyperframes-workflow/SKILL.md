---
name: hyperframes-workflow
description: "Universal end-to-end production workflow for HyperFrames video compositions. Covers project initialization, design token selection, timeline authoring with deterministic GSAP, automated preflight check, snapshots, headless MP4 rendering, and instant OS media player launch."
---

# Universal HyperFrames Video Workflow

This skill standardizes the creation, audit, rendering, and auto-playback of any **HyperFrames** composition across all supported video genres.

---

## 🧭 Workflow Intent & Routing

Activate this skill whenever:
- Creating a video or motion graphic in HTML using HyperFrames.
- Building product launch videos, kinetic typography, changelog videos, or SaaS demos.
- Executing automated pre-flight checks (`hyperframes check`).
- Headless rendering to MP4 and auto-opening in the user's media player.

---

## ⚡ The Standard 6-Phase Pipeline

```mermaid
flowchart TD
    A[Prompt / Topic / URL] --> B[Scaffold hyperframes.json & index.html]
    B --> C[Compose GSAP Master Timeline]
    C --> D[Audit: hyperframes check]
    D --> E[Render: hyperframes render]
    E --> F[Auto-Launch Desktop Player]
```

### 1. Initialization
Create project directory in `scratch/<project-name>`:
```bash
mkdir <project-name>
cd <project-name>
npm init -y
```
Create `hyperframes.json` with target resolution (typically 1920x1080 or 1080x1080 for square/social) and Google Fonts:
```json
{
  "$schema": "https://hyperframes.dev/schema.json",
  "name": "<project-name>",
  "width": 1920,
  "height": 1080,
  "fps": 30,
  "duration": 60,
  "fonts": [
    "Google:Inter:wght@400;500;700",
    "Google:Archivo Black:wght@400",
    "Google:JetBrains Mono:wght@400;700"
  ]
}
```

### 2. Deterministic GSAP Timeline Architecture
In `index.html`:
- Establish `<div id="root">` with fixed 1920x1080 bounds.
- Set up scenes using `<section class="scene">` with CSS `position: absolute; inset: 0`.
- Create a paused GSAP master timeline bound to `window.__timelines["main"]`:
```javascript
const tl = gsap.timeline({ paused: true });
window.__timelines = { main: tl };

// Choreograph scenes sequentially
tl.addLabel("scene-1", 0)
  .fromTo("#scene-1", { opacity: 0, scale: 0.95 }, { opacity: 1, scale: 1, duration: 0.8 }, "scene-1")
  .to("#scene-1", { opacity: 0, duration: 0.6 }, "+=8");
```

### 3. Automated Preflight Quality Check
Always verify before rendering:
```bash
npx --yes hyperframes@latest check
```
- Audits for:
  - Frame layout shifts
  - Unsynchronized transitions
  - WCAG AA text contrast violations

### 4. Visual Snapshot Review
Generate frame snapshots across key timestamps:
```bash
npx --yes hyperframes@latest snapshot --at 3.0,15.0,30.0,45.0,55.0
```

### 5. Headless GPU-Accelerated Render
Compile to MP4 using headless Chromium:
```bash
npx --yes hyperframes@latest render -o <project-name>.mp4
```

### 6. Immediate Desktop Media Player Launch
Immediately launch the completed video file on screen:
- **Windows**: `cmd.exe /c start "" "<project-name>.mp4"` (or `powershell Start-Process`)
- **macOS**: `open "<project-name>.mp4"`
- **Linux**: `xdg-open "<project-name>.mp4"`

---

## 🛠️ CLI Runner Reference
From `xennials-dev`:
```bash
# Produce and launch any HyperFrames project:
node scripts/produce-video.js --project <project-name> --render --open
```
