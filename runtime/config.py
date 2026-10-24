"""Paths, constants, environment contract."""
from __future__ import annotations

import os
from pathlib import Path

# ── Repo paths ──────────────────────────────────────────────
ROOT = Path(os.environ.get("AGENCY_ROOT", Path.cwd())).resolve()

CONFIG_DIR          = ROOT / "config"
DEPARTMENT_YAML     = CONFIG_DIR / "cybersec-department.yaml"
BRANDING_YAML       = CONFIG_DIR / "sow_branding.yaml"
WORKFLOWS_DIR       = ROOT / "workflows"
SHARED_DIR          = WORKFLOWS_DIR / "_shared"
TOOLS_REGISTRY      = ROOT / "tools" / "registry.yaml"

OUT_DIR             = ROOT / "out"
KICKOFF_DIR         = OUT_DIR / "kickoff"
ENGAGEMENTS_DIR     = OUT_DIR / "engagements"
SERVICE_RUNS_DIR    = OUT_DIR / "service_runs"
REPORTS_DIR         = OUT_DIR / "reports"
QUOTES_DIR          = OUT_DIR / "quotes"
LEADS_DIR           = OUT_DIR / "leads"
APPROVALS_DIR       = OUT_DIR / "approvals"
AUDIT_LOG           = OUT_DIR / "audit.log"

# ── Runtime defaults ────────────────────────────────────────
DEFAULT_MODE        = os.environ.get("AGENCY_MODE", "stub")  # stub | real
DEFAULT_LLM         = os.environ.get("LLM_PROVIDER", "stub") # stub | ollama | claude | openai
DEFAULT_OLLAMA_URL  = os.environ.get("OLLAMA_URL", "http://localhost:11434")
DEFAULT_OLLAMA_MODEL= os.environ.get("OLLAMA_MODEL", "llama3.2")
DEFAULT_CLAUDE_MODEL= os.environ.get("CLAUDE_MODEL", "claude-sonnet-4-20250514")
DEFAULT_OPENAI_URL  = os.environ.get("OPENAI_BASE_URL", "http://localhost:8080/v1")
DEFAULT_OPENAI_MODEL= os.environ.get("OPENAI_MODEL", "local-model")
LLM_TIMEOUT_SEC     = int(os.environ.get("LLM_TIMEOUT_SEC", "120"))
TOOL_TIMEOUT_SEC    = int(os.environ.get("TOOL_TIMEOUT_SEC", "600"))

# ── Exit codes ──────────────────────────────────────────────
EXIT_OK      = 0
EXIT_FAIL    = 1
EXIT_PAUSED  = 2   # waiting for human approval
EXIT_INVALID = 3   # workflow / input validation error


# ── Helpers ─────────────────────────────────────────────────

def ensure_dirs() -> None:
    for d in (OUT_DIR, KICKOFF_DIR, ENGAGEMENTS_DIR, SERVICE_RUNS_DIR,
              REPORTS_DIR, QUOTES_DIR, LEADS_DIR, APPROVALS_DIR):
        d.mkdir(parents=True, exist_ok=True)


def engagement_dir(sow: str) -> Path:
    d = ENGAGEMENTS_DIR / sow
    d.mkdir(parents=True, exist_ok=True)
    return d


def audit(msg: str) -> None:
    """Append-only audit log."""
    import datetime as _dt
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    with AUDIT_LOG.open("a", encoding="utf-8") as f:
        ts = _dt.datetime.now(_dt.timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")
        f.write(f"{ts}\t{msg}\n")
