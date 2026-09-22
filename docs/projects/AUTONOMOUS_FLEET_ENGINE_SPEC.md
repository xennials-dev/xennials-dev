# 🚀 Autonomous Fleet Engine Asset Map & Thumbnail Guide

This document catalogs the exact asset dictionary, video paths, and corresponding dark-mode 16:9 thumbnails for the **Xennials Dev - Autonomous Fleet Engine**.

## 1. Asset Mapping Matrix

```python
ASSETS = {
    "01-define": "assets/videos/01-define.mp4",
    "air-gapped-clinical-record": "assets/videos/air-gapped-clinical-record.mp4",
    "autonomous-fleet-execution-trace": "assets/videos/autonomous-fleet-execution-trace.mp4",
    "autonomous-fleet-sandbox": "assets/videos/autonomous-fleet-sandbox.mp4",
    "extract-bol-route-freight": "assets/videos/extract-bol-route-freight.mp4",
    "image_20260921_211824": "assets/videos/image_20260921_211824.mp4",
    "image_20260921_211940": "assets/videos/image_20260921_211940.mp4",
    "image_20260921_212053": "assets/videos/image_20260921_212053.mp4",
    "reconcile-invoices": "assets/videos/reconcile-invoices.mp4",
    "triage-500-tickets": "assets/videos/triage-500-tickets.mp4",
}
```

### Complete Cross-Reference Table

| Asset Key | Video File Source | Lifecycle / Use Case | Thumbnail Poster Image (`assets/thumbnails/`) | Accent Palette |
| :--- | :--- | :--- | :--- | :--- |
| **`01-define`** | `assets/videos/01-define.mp4` | Stage 01: Define Agent Objectives | `01-define.jpg` | Cyan (`#06b6d4`) |
| **`image_20260921_211824`** | `assets/videos/image_20260921_211824.mp4` | Stage 02: Compose Workflow & Swarm | `02-compose.jpg` (`image_20260921_211824.jpg`) | Purple (`#8b5cf6`) |
| **`image_20260921_211940`** | `assets/videos/image_20260921_211940.mp4` | Stage 03: Test Sandboxed Simulation | `03-test.jpg` (`image_20260921_211940.jpg`) | Amber (`#f59e0b`) |
| **`image_20260921_212053`** | `assets/videos/image_20260921_212053.mp4` | Stage 04: Deploy & Health Telemetry | `04-deploy.jpg` (`image_20260921_212053.jpg`) | Emerald (`#10b981`) |
| **`autonomous-fleet-execution-trace`** | `assets/videos/autonomous-fleet-execution-trace.mp4` | Benchmark: 142 Invoices in 42ms | `autonomous-fleet-execution-trace.jpg` | Emerald (`#10b981`) |
| **`autonomous-fleet-sandbox`** | `assets/videos/autonomous-fleet-sandbox.mp4` | Interactive Multi-Turn Sandbox Bench | `autonomous-fleet-sandbox.jpg` | Indigo (`#6366f1`) |
| **`reconcile-invoices`** | `assets/videos/reconcile-invoices.mp4` | Use Case 1: Reconcile Yesterday's Invoices | `reconcile-invoices.jpg` | Amber (`#f59e0b`) |
| **`extract-bol-route-freight`** | `assets/videos/extract-bol-route-freight.mp4` | Use Case 2: Extract BOL & Route Freight | `extract-bol-route-freight.jpg` | Cyan (`#06b6d4`) |
| **`triage-500-tickets`** | `assets/videos/triage-500-tickets.mp4` | Use Case 3: Triage 500 Inbound Tickets | `triage-500-tickets.jpg` | Pink (`#ec4899`) |
| **`air-gapped-clinical-record`** | `assets/videos/air-gapped-clinical-record.mp4` | Use Case 4: Air-Gapped Clinical Record | `air-gapped-clinical-record.jpg` | Emerald (`#10b981`) |

---

## 2. Regenerating Thumbnails

To regenerate or customize any thumbnail:
```bash
python scripts/generate_fleet_thumbnails.py
```
This automatically builds 1280x720 high-fidelity posters into:
- `xennials-dev/assets/thumbnails/`
- `xennials/assets/thumbnails/`
- `xennials/public/assets/thumbnails/`
