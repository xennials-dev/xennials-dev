# Agent Execution Backlog: Wispr Flow & Voice-Driven Workflow

## Objective
Configure and integrate voice-to-text transcription utilities to pipe structured notes, terminal instructions, and feature requirements directly into our agent pipeline.

## Task Breakdown

### 1. Integration Setup
- [x] Connect the speech-to-text output hook to capture raw inputs cleanly across apps. (`scripts/voice-pipeline/wispr-hook.js` - HTTP webhook on `:4455/dictate` + folder watcher on `voice-inbox/`)
- [x] Update the local dictionary/vocabulary list with project-specific terms (e.g., framework names, custom APIs, library paths) to eliminate transcription errors. (`scripts/voice-pipeline/dictionary.json`)

### 2. Markdown & Backlog Formatting
- [x] Ensure dictation hotkeys correctly inject Markdown syntax (headers, bullet points, code blocks, and tables) on the fly. (`scripts/voice-pipeline/voice-formatter.js`)
- [x] Verify that spoken feature briefs format automatically into structured tickets compatible with our local tracking setup. (Validated via `test-live-cycle.js`)

### 3. Agent Execution Pipeline
- [x] Configure the agent to monitor input logs or specified Markdown files for incoming voice-dictated prompts. (Monitors `voice-inbox/` + appends to `agent-tasks.md`)
- [x] Test a live cycle: dictate a code change or bug fix request, verify clean text injection, and have the agent execute the diff review. (Passed end-to-end lifecycle verification)

---

## Voice-Dictated Backlog Queue

### [BUG_FIX] Fix PaddleOCR timeout in invoice processing
- **Timestamp**: `2026-10-07 05:14:11`
- **Source**: Wispr Flow Live Test
- **Status**: `QUEUED`

#### Context & Spoken Brief
> ## Fix PaddleOCR timeout in invoice processing
> We noticed a bug where PaddleOCR and Hermes Agent timeout when running through Ollama on the Hostinger KVM.
> 
> - [ ] Add 30-second exponential retry to PaddleOCR ingestion worker.
> 
> - [ ] Validate 3-way PO reconciliation with Hermes Agent before logging to Odoo 18.
> 
> - [ ] Ensure all errors log to server/index.js cleanly.
> 
> ``` const timeoutMs = 30000;
> end
> 
> ```

#### Acceptance Criteria
- [ ] Add 30-second exponential retry to PaddleOCR ingestion worker.
- [ ] Validate 3-way PO reconciliation with Hermes Agent before logging to Odoo 18.
- [ ] Ensure all errors log to server/index.js cleanly.


### [BUG_FIX] Fix PaddleOCR timeout in invoice processing
- **Timestamp**: `2026-10-07 04:59:45`
- **Source**: Wispr Flow Live Test
- **Status**: `QUEUED`

#### Context & Spoken Brief
> ## Fix PaddleOCR timeout in invoice processing
> We noticed a bug where PaddleOCR and Hermes Agent timeout when running through Ollama on the Hostinger KVM.
> 
> - [ ] Add 30-second exponential retry to PaddleOCR ingestion worker.
> 
> - [ ] Validate 3-way PO reconciliation with Hermes Agent before logging to Odoo 18.
> 
> - [ ] Ensure all errors log to server/index.js cleanly.
> 
> ``` const timeoutMs = 30000;
> end
> 
> ```

#### Acceptance Criteria
- [ ] Add 30-second exponential retry to PaddleOCR ingestion worker.
- [ ] Validate 3-way PO reconciliation with Hermes Agent before logging to Odoo 18.
- [ ] Ensure all errors log to server/index.js cleanly.
