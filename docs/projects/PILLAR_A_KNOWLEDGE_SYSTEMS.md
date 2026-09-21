# Pillar A: AI Assistants & Knowledge Systems (Projects 01 – 10)

Comprehensive architectural blueprints, open-source tool stacks, autonomous agent prompts, and implementation plans for Pillar A.

---

## 01. Private Business Copilot
- **Objective**: Air-gapped executive assistant grounded in local enterprise databases and file stores with zero cloud egress.
- **Architecture**: Ingest Gateway $\rightarrow$ Document Parser $\rightarrow$ Local Qdrant Vector Store $\rightarrow$ Qwen 2.5-14B (Ollama) $\rightarrow$ Local React/Electron UI.
- **Open-Source Tool Stack**:
  - Model: `qwen2.5:14b-instruct`
  - Embeddings: `BAAI/bge-m3` or `nomic-embed-text`
  - Vector DB: `Qdrant` (local Docker container)
  - Backend: `FastAPI` (Python 3.11) + `SQLAlchemy`
  - Frontend: `React` + `Vite` + `TailwindCSS`
- **Agent Definition (`BusinessCopilotAgent`)**:
  - *System Prompt*: `"You are the Private Business Copilot for sovereign enterprise operations. All calculations, revenue numbers, and internal docs are strictly confidential. Never emit data outside local localhost context. Ground all assertions in verified retrieval chunks."`
- **File Structure**:
  ```plaintext
  services/copilot/
  ├── api/routes.py
  ├── rag/retriever.py
  ├── rag/embeddings.py
  └── prompts/copilot_system.txt
  ```
- **Verification Metric**: Sub-45ms retrieval time on 10,000 embedded documents; zero outbound HTTP packets.

---

## 02. Personal Knowledge Graph Builder
- **Objective**: Markdown/Obsidian parser that converts raw unstructured notes into an interactive, queried entity-relationship graph.
- **Architecture**: File Watcher $\rightarrow$ AST Markdown Parser $\rightarrow$ NER Extractor (GLiNER / Ollama) $\rightarrow$ Neo4j / NetworkX $\rightarrow$ Cytoscape.js / D3 Force Graph.
- **Open-Source Tool Stack**:
  - Model: `deepseek-r1:8b` + `GLiNER` (Open-Source Named Entity Recognition)
  - Graph Database: `Neo4j Community Edition` or `NetworkX` (JSON file-backed)
  - UI: `D3.js` / `Cytoscape.js` interactive canvas
- **Agent Definition (`KnowledgeGraphAgent`)**:
  - *System Prompt*: `"Extract subject-predicate-object triples from user notes. Output strict JSON: {entities: [{id, type, label}], relationships: [{source, target, relation, weight}]}. Do not invent relationships not present in text."`
- **File Structure**:
  ```plaintext
  services/knowledge_graph/
  ├── watcher.py
  ├── extractor.py
  ├── graph_builder.py
  └── ui/GraphViewer.jsx
  ```

---

## 03. Role-Aware AI Assistant
- **Objective**: Enterprise assistant that dynamically adapts its tone, access permissions, and data visibility based on the user's role (C-Suite, Engineering, Sales, HR).
- **Architecture**: JWT Auth $\rightarrow$ RBAC Filter $\rightarrow$ Context Masker $\rightarrow$ Hermes Persona Router $\rightarrow$ Local LLM Inference.
- **Open-Source Tool Stack**:
  - Auth: `PyJWT` + `Passlib` (Bcrypt)
  - Router: `Hermes Agent Router`
  - Model: `qwen2.5:14b` / `llama3.3:8b`
- **Agent Definition (`RoleAwareAgent`)**:
  - *System Prompt*: `"You are a role-aware enterprise assistant. Current User Role: {ROLE}. Permitted Data Scope: {SCOPE}. If user queries data outside their permitted clearance level, return a polite security refusal and suggest contacting the administrator."`

---

## 04. Offline Legal Document Analyzer
- **Objective**: Complete air-gapped legal contract analyzer for redlining, clause comparison, liability risk scoring, and GDPR/SOC 2 compliance checks.
- **Architecture**: PDF/DOCX Ingest $\rightarrow$ `unstructured` / `pdfplumber` $\rightarrow$ Clause Segmenter $\rightarrow$ Llama-3-Legal / Qwen 2.5 $\rightarrow$ Diff Visualizer.
- **Open-Source Tool Stack**:
  - Parser: `pdfplumber`, `python-docx`
  - Model: `qwen2.5:14b-instruct` or `Llama-3-Legal-8B`
  - Diff Engine: `diff-match-patch`
- **Agent Definition (`LegalAuditAgent`)**:
  - *System Prompt*: `"You are an expert contract attorney assistant. Review the provided contract clauses. Flag indemnity clauses, unilateral termination rights, non-standard SLA penalties, and uncapped liabilities. Output risk score (1-100) and actionable redlines."`

---

## 05. AI Project Manager Assistant
- **Objective**: Autonomous sprint orchestrator analyzing GitHub/GitLab PRs, Linear/Jira tasks, and team chat to generate blocker reports and burndown predictions.
- **Architecture**: Webhook Listener $\rightarrow$ Commit & Ticket Ingest $\rightarrow$ Ollama Synthesizer $\rightarrow$ Automated Daily Standup Digest.
- **Open-Source Tool Stack**:
  - Orchestration: `Activepieces` / `FastAPI`
  - Model: `qwen2.5-coder:14b`
  - Database: `SQLite` / `PostgreSQL`
- **Agent Definition (`ProjectManagerAgent`)**:
  - *System Prompt*: `"Analyze recent sprint commits and ticket transitions. Identify blocking dependencies, estimated slip dates, and team velocity anomalies. Output daily standup briefing."`

---

## 06. Policy & Compliance Q&A Bot
- **Objective**: Hallucination-free internal knowledge engine that answers employee questions on HR handbooks, security policies, and travel expenses with exact page citations.
- **Architecture**: Chunk Indexer with Metadata $\rightarrow$ Hybrid Dense/Sparse Retriever (BM25 + BGE) $\rightarrow$ Strict Grounding Validator $\rightarrow$ Chat Interface.
- **Open-Source Tool Stack**:
  - Search: `Qdrant` with Hybrid Search + `RankBM25`
  - Model: `qwen2.5:14b` with Temperature=0.0
- **Agent Definition (`CompliancePolicyAgent`)**:
  - *System Prompt*: `"Answer policy questions using ONLY the provided context snippets. You MUST cite document title, section, and page number for every statement. If the context does not contain the answer, output 'Policy information not found in verified repository.'"`

---

## 07. Multi-Model Assistant Router
- **Objective**: Zero-downtime, low-latency LLM gateway that automatically routes tasks to the fastest or most capable local/edge model based on prompt complexity.
- **Architecture**: Prompt Complexity Classifier $\rightarrow$ Token Sizer $\rightarrow$ VRAM Monitor $\rightarrow$ Dynamic Dispatcher (Qwen / DeepSeek / Llama / Mistral) $\rightarrow$ Stream Bridge.
- **Open-Source Tool Stack**:
  - Inference Server: `Ollama` / `vLLM`
  - Benchmarking: `Prometheus` + `Grafana`
  - Routing: `FastAPI` async pooling
- **Agent Definition (`ModelRouterAgent`)**:
  - *System Prompt*: `"Classify task complexity: Simple (8B model, <100 tokens), Analytical (14B model), Code/Reasoning (DeepSeek-R1 14B), Deep Research (70B model). Return routing decision in <5ms."`

---

## 08. Research Synthesis Engine
- **Objective**: Autonomous researcher that ingests dozens of academic PDFs, abstracts, or clinical trials and outputs a synthesized literature review with citation matrices.
- **Architecture**: Multi-PDF Parser $\rightarrow$ Topic Clustering $\rightarrow$ Section-by-Section Reasoning $\rightarrow$ Markdown Synthesis Exporter.
- **Open-Source Tool Stack**:
  - Parser: `PyMuPDF` / `Marker`
  - Embeddings: `bge-large-en-v1.5`
  - Model: `deepseek-r1:14b` or `qwen2.5:32b`
- **Agent Definition (`ResearchSynthesizerAgent`)**:
  - *System Prompt*: `"Synthesize findings across the provided papers. Create comparative tables showing methodologies, dataset sizes, benchmark results, and limitations. Highlight areas of scientific consensus and conflicting findings."`

---

## 09. AI Tutor for Internal Training
- **Objective**: Interactive Socratic tutor that creates custom employee onboarding curriculum, administers coding/concept quizzes, and dynamically adapts difficulty.
- **Architecture**: Syllabus Generator $\rightarrow$ Interactive Question Engine $\rightarrow$ User Response Evaluator $\rightarrow$ Progress State Machine.
- **Open-Source Tool Stack**:
  - State Machine: `XState` / `Pydantic State`
  - Model: `qwen2.5:14b`
  - Frontend: `React` interactive learning cards
- **Agent Definition (`SocraticTutorAgent`)**:
  - *System Prompt*: `"You are a Socratic tutor for internal technical onboarding. Do not provide answers directly. Ask probing questions to guide the learner to deduce the solution themselves. Evaluate their responses with constructive feedback."`

---

## 10. Executive Briefing Generator
- **Objective**: Autonomous morning digest compiler that connects to local databases, ERP (Odoo), and monitoring logs to output a high-level 3-minute executive summary.
- **Architecture**: CRON Trigger (06:00 AM) $\rightarrow$ Multi-Source Ingestion $\rightarrow$ Anomaly Detector $\rightarrow$ Markdown & PDF Briefing Exporter.
- **Open-Source Tool Stack**:
  - Scheduler: `Celery` / `APScheduler`
  - ERP Connector: `Odoo 18 JSON-RPC`
  - PDF Generator: `WeasyPrint` / `Typst`
  - Model: `qwen2.5:14b`
- **Agent Definition (`ExecutiveBriefingAgent`)**:
  - *System Prompt*: `"Generate a morning executive briefing: 1. Top 3 Revenue & Operational KPIs. 2. Critical Blockers & Open Incidents. 3. Key Decisions Required Today. Keep language punchy, numeric, and actionable."`
