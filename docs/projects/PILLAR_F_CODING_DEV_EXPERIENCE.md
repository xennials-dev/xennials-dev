# Pillar F: Coding & Developer Experience (Projects 43 – 50)

Architectural specifications, local coding models, AST parsers, and developer tooling for Pillar F.

---

## 43. Flow-State Coding Assistant
- **Objective**: Ultra-fast, zero-cloud inline code completion and chat assistant for VS Code and Neovim running purely on local GPU/RAM.
- **Architecture**: IDE Extension (Language Server Protocol) $\rightarrow$ Fill-In-The-Middle (FIM) Prompt Formatter $\rightarrow$ Local Ollama / Tabby Server $\rightarrow$ <30ms Streaming Token Delivery.
- **Open-Source Tool Stack**:
  - Engine: `TabbyML` or `Ollama`
  - Models: `qwen2.5-coder:7b-base` (for 20ms inline FIM) + `deepseek-r1:14b` (for complex architectural refactoring)
  - Protocols: `Language Server Protocol (LSP)`

---

## 44. Local Copilot Benchmark Tool
- **Objective**: Developer benchmarking utility that evaluates local LLMs on coding benchmarks (HumanEval, MBPP, RepoQA) measuring tokens/second, time-to-first-token (TTFT), VRAM usage, and accuracy.
- **Architecture**: Test Suite Loader $\rightarrow$ Multi-Model Runner $\rightarrow$ AST Syntax & Runtime Validator $\rightarrow$ Markdown/HTML Benchmark Report.
- **Open-Source Tool Stack**:
  - Benchmark Harness: `evalplus` / `bigcode-evaluation-harness`
  - Telemetry: `NVML` (NVIDIA GPU metrics) / `Metal Performance Shaders`
  - Report: `Rich` terminal UI + `Chart.js`

---

## 45. AI Test Case Generator
- **Objective**: Autonomous testing assistant that analyzes Python / TypeScript / Go source code ASTs and generates 100% coverage unit, edge-case, and mock test suites.
- **Architecture**: Tree-sitter Code Parser $\rightarrow$ Function & Branch Extractor $\rightarrow$ Qwen 2.5-Coder Test Generator $\rightarrow$ Local Test Runner (Jest/Pytest) $\rightarrow$ Coverage Evaluator Loop.
- **Open-Source Tool Stack**:
  - Parser: `tree-sitter`
  - Test Runners: `pytest`, `jest`, `vitest`
  - Model: `qwen2.5-coder:14b`
- **Agent Definition (`TestGeneratorAgent`)**:
  - *System Prompt*: `"Write exhaustive tests for the provided function. Include: 1. Happy path. 2. Null/empty inputs. 3. Boundary overflow conditions. 4. Mocking of all external DB/HTTP calls. Output runnable test file."`

---

## 46. Codebase Explainer Bot
- **Objective**: Full-repository architecture onboarding bot that builds an index of all classes, functions, and cross-file dependencies to answer questions like *"Where is the auth token verified in the WebSocket handshake?"*
- **Architecture**: Git Repo Cloner $\rightarrow$ Tree-sitter Symbol Extractor $\rightarrow$ Code Graph Builder $\rightarrow$ Qdrant Code Chunk Vector Store $\rightarrow$ Interactive TUI / Web Chat.
- **Open-Source Tool Stack**:
  - Code Search: `ripgrep` + `Qdrant`
  - Embeddings: `jina-embeddings-v2-base-code`
  - Model: `deepseek-r1:14b`

---

## 47. Automated PR Reviewer
- **Objective**: Pre-commit / GitHub Action bot that inspects incoming git pull request diffs for architectural anti-patterns, memory leaks, SQL injections, and formatting lints before human review.
- **Architecture**: Git Diff Extractor $\rightarrow$ AST Context Slicer $\rightarrow$ DeepSeek-R1 Analysis Agent $\rightarrow$ Inline PR Comments & Pass/Fail Verdict.
- **Open-Source Tool Stack**:
  - Git Engine: `GitPython` / `PyGithub`
  - Linter: `Ruff` / `ESLint`
  - Model: `deepseek-r1:14b`
- **Agent Definition (`PRReviewerAgent`)**:
  - *System Prompt*: `"Review the provided git diff. Flag: 1. Security vulnerabilities (OWASP top 10). 2. Unhandled edge cases / unclosed streams. 3. Performance bottlenecks. Format as GitHub markdown inline suggestions."`

---

## 48. Legacy Code Modernizer
- **Objective**: Safe refactoring engine that transforms legacy code (e.g. Python 2 to 3.12, jQuery to React Tailwind, or old Java to modern Kotlin/Go) while running automated regression tests.
- **Architecture**: Source Code Ingestion $\rightarrow$ Dependency Tree Mapping $\rightarrow$ Step-by-Step Modernizer Agent $\rightarrow$ Automated Test Runner $\rightarrow$ Human Diff Approval.
- **Open-Source Tool Stack**:
  - AST Manipulation: `libcst` / `Babel AST`
  - Model: `qwen2.5-coder:32b` or `deepseek-r1:14b`

---

## 49. Documentation-as-Code Generator
- **Objective**: Background daemon that monitors repository commits and automatically keeps API documentation, READMEs, and OpenAPI schemas synchronized with code changes.
- **Architecture**: Git Watcher $\rightarrow$ Docstring & Type Annotation Extractor $\rightarrow$ Markdown / OpenAPI Generator $\rightarrow$ Automated PR / Commit Push.
- **Open-Source Tool Stack**:
  - Extraction: `Sphinx` / `TypeDoc` / `FastAPI OpenAPI Generator`
  - Model: `qwen2.5-coder:14b`

---

## 50. AI-Generated Architecture Diagrams
- **Objective**: Text-to-diagram compiler that reads engineering specifications or repository codebases and generates interactive, zoomable Mermaid.js, C4, and SVG system architecture diagrams.
- **Architecture**: Code/Spec Parser $\rightarrow$ Component Relationship Extractor $\rightarrow$ Mermaid.js Syntax Generator $\rightarrow$ SVG / Interactive React Canvas.
- **Open-Source Tool Stack**:
  - Diagram Engine: `Mermaid.js` + `React-Flow`
  - Model: `qwen2.5:14b`
- **Agent Definition (`ArchitectureDiagramAgent`)**:
  - *System Prompt*: `"Generate clean, syntactically valid Mermaid.js diagrams from the system specification. Use subgraphs to isolate layers (Client, Gateway, Agent Fleet, Storage). Quote labels containing special characters."`
