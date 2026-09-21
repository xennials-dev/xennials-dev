# Pillar B: Video, Avatars & Media Systems (Projects 11 – 20)

Architectural specifications, open-source video rendering pipelines, avatar synthesis engines, and agent configurations for Pillar B.

---

## 11. AI Training Video Generator
- **Objective**: Programmatic video compilation system converting text course modules into 4K video presentations with slide transitions, audio narration, and animated code walkthroughs.
- **Architecture**: Script Generator $\rightarrow$ `Kokoro-TTS` Audio $\rightarrow$ `Remotion` React Template $\rightarrow$ GPU Video Renderer $\rightarrow$ Final MP4.
- **Open-Source Tool Stack**:
  - Video Engine: `Remotion` (React video framework) + `FFmpeg`
  - Audio/TTS: `Kokoro-82M` (100% open-source high-fidelity local TTS)
  - Model: `qwen2.5:14b` (Script & Scene Generator)
- **Agent Definition (`TrainingVideoAgent`)**:
  - *System Prompt*: `"Convert input instructional text into a Remotion JSON composition timeline: scenes, durationInFrames, typography tokens, code snippets, and audio narration timestamps."`

---

## 12. Virtual Instructor Platform
- **Objective**: Interactive browser-based virtual instructor with real-time video avatar streaming, student code evaluation, and live interruption handling.
- **Architecture**: WebRTC Bridge $\rightarrow$ LivePortrait / SadTalker Avatar $\rightarrow$ Local Ollama Inference $\rightarrow$ Code Sandboxing.
- **Open-Source Tool Stack**:
  - Avatar Synthesis: `LivePortrait` / `SadTalker` (Open source head animation)
  - Streaming: `WebRTC` (aiortc / Pioneer)
  - Audio: `Whisper.cpp` + `Piper-TTS`
- **Agent Definition (`VirtualInstructorAgent`)**:
  - *System Prompt*: `"You are an interactive virtual instructor. Deliver lesson points sequentially. If the student interrupts with a question or submits code, pause the lesson, evaluate their input, and resume seamlessly."`

---

## 13. Async Video Status Updates
- **Objective**: Tool that turns daily commit logs, ticket resolutions, and metric changes into a 60-second synthetic video standup for distributed teams.
- **Architecture**: Git/Linear Hook $\rightarrow$ Key Accomplishment Extractor $\rightarrow$ Kinetic Typography Remotion Renderer $\rightarrow$ MP4 Slack/Discord Post.
- **Open-Source Tool Stack**:
  - Rendering: `Remotion` CLI + `FFmpeg`
  - Graphics: `Framer Motion` SVG animations
  - Model: `qwen2.5:8b`

---

## 14. Privacy-First Video Announcements
- **Objective**: Local air-gapped corporate communications video builder that generates CEO / HR announcements from text without sending voice or likeness to third-party cloud services.
- **Architecture**: Local Avatar Model $\rightarrow$ Text Prompt $\rightarrow$ Local Kokoro Voice Clone $\rightarrow$ Remotion Brand Wrapper $\rightarrow$ Internal CDN.
- **Open-Source Tool Stack**:
  - Voice Cloning: `OpenVoice v2` / `F5-TTS`
  - Avatar: `Wav2Lip` / `SadTalker`
  - Model: `llama3.3:8b`

---

## 15. Multi-Language Avatar Presenter
- **Objective**: System that takes an existing master English video and automatically translates, dubs, and re-syncs avatar lip movements into Spanish, German, French, and Japanese.
- **Architecture**: Audio Extraction $\rightarrow$ Whisper Transcription $\rightarrow$ NLLB-200 / Qwen Translation $\rightarrow$ TTS Synthesis $\rightarrow$ Wav2Lip / LivePortrait Sync.
- **Open-Source Tool Stack**:
  - Translation: `Meta NLLB-200` / `Qwen 2.5`
  - Lip Sync: `Wav2Lip-HQ`
  - Audio: `XTTS-v2` / `Kokoro`

---

## 16. Talking Documentation Portal
- **Objective**: Developer documentation website with an embedded AI avatar that answers technical questions, navigates to relevant API pages, and visually highlights code blocks.
- **Architecture**: Documentation RAG $\rightarrow$ Synthesized Explanation $\rightarrow$ Interactive Avatar Web Component $\rightarrow$ Code Highlighting Controller.
- **Open-Source Tool Stack**:
  - UI: `VitePress` / `Nextra` + `Three.js` Avatar Renderer
  - Backend: `FastAPI` + `Ollama`

---

## 17. AI Sales Demo Avatar
- **Objective**: Inbound CRM lead processor that reads lead company info, crawls their website, and automatically renders a bespoke 90-second product demo video addressed to their VP.
- **Architecture**: CRM Webhook $\rightarrow$ Company Scraper $\rightarrow$ Dynamic Pitch Deck Generator $\rightarrow$ Remotion Video Engine $\rightarrow$ Email Dispatch.
- **Open-Source Tool Stack**:
  - Scraper: `Crawl4AI` (Open source AI web crawler)
  - Video: `Remotion` + `Kokoro-TTS`
  - Model: `qwen2.5:14b`

---

## 18. Video Resume Generator
- **Objective**: Converts plain Markdown / PDF resumes into interactive, video-narrated portfolio reels complete with project screenshots and voiceover summaries.
- **Architecture**: Resume Parser $\rightarrow$ Portfolio Asset Fetcher $\rightarrow$ Video Script Generation $\rightarrow$ Slide Composition $\rightarrow$ MP4 Export.
- **Open-Source Tool Stack**:
  - Parser: `pypdf`
  - Video: `MoviePy` / `Remotion`
  - Audio: `Kokoro-TTS`

---

## 19. Real-Time Avatar Meeting Prototype
- **Objective**: Low-latency avatar proxy capable of joining audio conferences, maintaining conversational eye contact, and speaking on behalf of a user using real-time local inference.
- **Architecture**: WebRTC Audio Receiver $\rightarrow$ VAD $\rightarrow$ Whisper Streaming $\rightarrow$ Hermes Agent Decision $\rightarrow$ Piper TTS $\rightarrow$ LivePortrait Video Stream.
- **Open-Source Tool Stack**:
  - Video Stream: `aiortc` + `OpenCV`
  - Animation: `LivePortrait` PyTorch engine
  - Latency Target: <200ms audio-to-video sync

---

## 20. Customer Support Video Bot
- **Objective**: Self-hosted visual support desk that answers customer tickets by recording step-by-step UI screencasts with synthetic voice guidance.
- **Architecture**: Ticket Classifier $\rightarrow$ UI Action Simulator (Playwright) $\rightarrow$ Screen Recording $\rightarrow$ Audio Voiceover Sync $\rightarrow$ Ticket Attachment.
- **Open-Source Tool Stack**:
  - Browser Automation: `Playwright`
  - Video Encoding: `FFmpeg`
  - Model: `qwen2.5:14b`
