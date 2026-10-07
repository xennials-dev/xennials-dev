---
name: vox-video-workflow
description: "End-to-end autonomous video production workflow using the Vox Explainer Motion Doctrine and HyperFrames. Covers 6-beat narrative scaffolding, WCAG contrast compliance, deterministic GSAP timeline authoring, preflight verification (hyperframes check), snapshot generation, headless MP4 rendering, and automated desktop media player launch."
---

# Vox Video Production Workflow

This skill guides the autonomous creation, verification, rendering, and instant playback of 60–90 second investigative collage-style explainer videos.

---

## 🎬 Workflow Trigger & Intent

Activate this workflow whenever:
- The user requests a video, promo, or explainer about a website, product, company, or codebase (e.g. `techstarz101.com`).
- A voice prompt is captured via Wispr Flow or local audio hook requesting video generation.
- The user asks to "make an explainer video", "render this video", or "open the video in my media player".

---

## ⚡ The 6 Autonomous Phases

```mermaid
flowchart LR
    A[Topic / Brief] --> B[6-Beat Narrative]
    B --> C[HyperFrames Composition]
    C --> D[Audit: hyperframes check]
    D --> E[Headless Render: MP4]
    E --> F[Auto-Launch Media Player]
```

### Phase 1: Project Scaffolding
Initialize a HyperFrames project in `scratch/<project-name>`:
```bash
mkdir <project-name>
cd <project-name>
npm init -y
```
Create `hyperframes.json`:
```json
{
  "$schema": "https://hyperframes.dev/schema.json",
  "name": "<project-name>",
  "width": 1920,
  "height": 1080,
  "fps": 30,
  "duration": 66,
  "fonts": [
    "Google:Inter:wght@400;500;700",
    "Google:Archivo Black:wght@400",
    "Google:JetBrains Mono:wght@400;600;700"
  ]
}
```

### Phase 2: Design Tokens & Strict Contrast Standards
Vox aesthetics require strict adherence to editorial paper collage palettes with dark ink and vivid yellow highlights:
- `Ground`: `#fbfaf8` (Warm newsprint paper)
- `Ink`: `#1a1a1a` (Deep editorial black)
- `Accent Carrier`: `#FFE619` (Highlighter Yellow)
- `Muted Metadata`: `#4b5563` or darker (Crucial: **Never use light gray like `#9ca3af`** to ensure 100% WCAG AA contrast compliance)
- `Terminal Specimen Ground`: `#f4f4f0` with border `#1a1a1a`
- `Specimen Header`: `#0f4c81` (High-contrast deep cobalt)
- `Checkmarks / Success`: `#15803d` (Deep forest green)

### Phase 3: The 6-Beat Narrative Structure
Structure the video across 60–75 seconds using deterministic GSAP timelines:
1. **0.0s – 11.0s // The Unnoticed Heist**: Physical invoice specimen or metric card ($30,950/mo cloud bill, red marker leak warning).
2. **11.0s – 23.0s // The Architect / Human in the Loop**: Real photographs framed with archival stamps (`EXP. 2026 // FIELD DISPATCH`) and yellow marker highlight.
3. **23.0s – 36.0s // The Architectural Split**: Split cards contrasting the vulnerable cloud stack vs. the sovereign mesh.
4. **36.0s – 49.0s // The Mechanism (1.4s OCR / Trace)**: Monospace terminal specimen cards showing actual pipeline telemetry.
5. **49.0s – 60.0s // Hard Receipts & Proof**: 3 high-contrast statistic cards (85% cost cut, 3,100 hrs saved, $0 cloud rent).
6. **60.0s – 66.0s // Thesis & Call to Action**: Yellow focal seal, brand insignia, and destination URL pill.

### Phase 4: Automated Preflight Verification
Always run `hyperframes check` before rendering:
```bash
npx hyperframes check
```
- Ensure **0 lint errors**, **0 runtime errors**, and **86/86 WCAG AA contrast checks passed**.

### Phase 5: Snapshot Inspection
Generate high-fidelity frames for AI review and visual auditing:
```bash
npx hyperframes snapshot --at 3.0,15.0,28.0,42.0,55.0,64.0
```

### Phase 6: Headless Render & Instant Media Player Launch
Autonomously compile the video into MP4 and launch the native desktop media player:
```bash
# 1. Render MP4
npx hyperframes render -o <project-name>.mp4

# 2. Launch Media Player immediately (Windows)
powershell -Command "Start-Process '<project-name>.mp4'"
```
*(On macOS use `open`, on Linux use `xdg-open`)*

---

## 🎙️ Integration with Voice Dictation (Wispr Flow)
When user dictates:
*"Make a video about [topic] and open it"*
1. The voice hook classifies the prompt as a `VIDEO_PRODUCTION` goal.
2. The agent executes this workflow autonomously end-to-end.
3. Once rendered, the media player automatically appears on the user's screen with zero manual steps required.
