# Pillar D: Meetings, Audio & Voice Systems (Projects 28 – 34)

Architectural specifications, local speech-to-text pipelines, speaker diarization engines, and voice agents for Pillar D.

---

## 28. Offline Meeting Transcription App
- **Objective**: 100% local, air-gapped meeting recording and transcription desktop application with zero network telemetry.
- **Architecture**: Audio Capture (WASAPI/CoreAudio) $\rightarrow$ VAD Chunking $\rightarrow$ `Whisper.cpp` (C++ AVX/Metal/CUDA) $\rightarrow$ Real-Time Live Transcript Viewer.
- **Open-Source Tool Stack**:
  - Engine: `Whisper.cpp` (using `whisper-large-v3-turbo` quantized to Q5_0)
  - VAD: `Silero VAD`
  - Frontend: `Tauri` (Rust) + `React`
- **Performance Benchmark**: 1 hour of multi-speaker audio transcribed in under 2.5 minutes on modern GPU/Apple Silicon; 0.00 bytes cloud egress.

---

## 29. Speaker-Aware Meeting Summaries
- **Objective**: Post-meeting intelligence engine that performs speaker diarization, segments discussion by participant, and extracts distinct action items with assigned owners and deadlines.
- **Architecture**: Audio File $\rightarrow$ `PyAnnote.audio` Diarizer $\rightarrow$ Whisper Alignment $\rightarrow$ LLM Action Item Extractor $\rightarrow$ Markdown / Jira Export.
- **Open-Source Tool Stack**:
  - Diarization: `PyAnnote-Audio 3.1`
  - Model: `qwen2.5:14b` / `llama3.3:8b`
  - Export: `Markdown` / `Jira REST API` / `Odoo 18 Task RPC`
- **Agent Definition (`MeetingSummarizerAgent`)**:
  - *System Prompt*: `"Analyze the diarized meeting transcript. Output structured JSON: {summary: string, key_decisions: [string], action_items: [{owner: string, task: string, deadline: string, priority: string}]}"`

---

## 30. Voice-Driven Task Creator
- **Objective**: Ultra-low latency voice memo tool: hold a hotkey, speak a natural language task (e.g., *"Schedule review with legal on Thursday at 3 PM and update Odoo lead 402"*), and automatically create tickets.
- **Architecture**: Global Hotkey Listener $\rightarrow$ Stream Audio to Local Whisper $\rightarrow$ Hermes Intent Parser $\rightarrow$ Target System API Dispatch.
- **Open-Source Tool Stack**:
  - Audio: `Whisper.cpp`
  - Parser: `qwen2.5:8b` (Structured Output mode)
  - Dispatch: `Odoo 18 RPC` / `Activepieces` / `GitHub CLI`
- **Latency SLA**: <800ms total from audio release to API confirmation.

---

## 31. AI Meeting Coach
- **Objective**: Executive communication analyzer that provides post-call telemetry on talking speed (words/minute), filler-word frequency ("um", "like", "you know"), monologue duration, and question-asking ratios.
- **Architecture**: Audio Transcript + Timestamps $\rightarrow$ Audio Metric Engine $\rightarrow$ Behavioral Evaluation Agent $\rightarrow$ Performance Dashboard.
- **Open-Source Tool Stack**:
  - Analytics: `Python Audio NLP` + `Librosa`
  - Visualization: `Recharts` / `Chart.js`
  - Model: `qwen2.5:14b`

---

## 32. Voice-Controlled Knowledge Search
- **Objective**: Ambient voice assistant for laboratory / warehouse / factory floor environments where operators search technical manuals and ERP inventory completely hands-free.
- **Architecture**: Wake Word Detection (OpenWakeWord) $\rightarrow$ Whisper ASR $\rightarrow$ Local Vector DB $\rightarrow$ Kokoro Audio Answer Synthesis.
- **Open-Source Tool Stack**:
  - Wake Word: `OpenWakeWord` (local ONNX runtime)
  - Search: `Qdrant`
  - TTS: `Kokoro-82M`

---

## 33. Internal Podcast Generator
- **Objective**: Automated weekly audio show compiler that aggregates git commits, closed PRs, and Slack announcements into an entertaining 10-minute conversational podcast hosted by two AI personalities.
- **Architecture**: Content Aggregator $\rightarrow$ Two-Host Dialogue Script Generator $\rightarrow$ Multi-Speaker Voice Engine (Speaker A + Speaker B) $\rightarrow$ Audio Mastering $\rightarrow$ RSS Feed.
- **Open-Source Tool Stack**:
  - Scripting: `qwen2.5:14b`
  - Voice Synthesis: `ChatTTS` / `Kokoro`
  - Audio Mastering: `PyDub` (BGM ducking & sound FX)

---

## 34. Accessibility Audio Reader
- **Objective**: High-speed, natural-sounding local document reader for visually impaired software engineers, reading code syntax, math equations, and tables accurately.
- **Architecture**: PDF/HTML/Code Parser $\rightarrow$ Speech Normalizer (converts camelCase, LaTeX math, and code symbols to spoken English) $\rightarrow$ Real-time Audio Streamer.
- **Open-Source Tool Stack**:
  - Normalizer: `Python ast` + `Latex2Text`
  - TTS: `Piper-TTS` / `Kokoro`
