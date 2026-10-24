"""Status file management — the reconcile.py contract."""
from __future__ import annotations

import json
from datetime import datetime, timezone
from pathlib import Path

from . import config


def _now() -> str:
    return datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")


def _path(sow: str) -> Path:
    config.SERVICE_RUNS_DIR.mkdir(parents=True, exist_ok=True)
    return config.SERVICE_RUNS_DIR / f"{sow}.json"


def _read(sow: str) -> dict:
    p = _path(sow)
    if not p.exists():
        return {}
    try:
        return json.loads(p.read_text(encoding="utf-8"))
    except Exception:
        return {}


def _write(sow: str, data: dict) -> None:
    _path(sow).write_text(json.dumps(data, indent=2), encoding="utf-8")


def init(sow: str, service: str, workflow: str) -> None:
    _write(sow, {
        "sow_number": sow, "service_id": service, "workflow_name": workflow,
        "status": "running", "started_at": _now(),
        "current_phase": "init", "phases": [],
    })


def phase_started(sow: str, phase_id: str, agent: str = "") -> None:
    data = _read(sow) or {"sow_number": sow, "phases": []}
    # Close previous phase
    prev = data.get("current_phase")
    if prev and prev != "init":
        for ph in data.get("phases", []):
            if ph["id"] == prev and "finished_at" not in ph:
                ph["finished_at"] = _now()
    data["current_phase"] = phase_id
    data.setdefault("phases", []).append({
        "id": phase_id, "started_at": _now(), "agent": agent,
    })
    _write(sow, data)


def phase_finished(sow: str, phase_id: str, status: str = "ok",
                   error: str | None = None) -> None:
    data = _read(sow)
    for ph in data.get("phases", []):
        if ph["id"] == phase_id and "finished_at" not in ph:
            ph["finished_at"] = _now()
            ph["status"] = status
            if error:
                ph["error"] = error
    _write(sow, data)


def finish(sow: str, status: str, error: str | None = None,
           deliverables: list[str] | None = None) -> None:
    data = _read(sow)
    if data.get("current_phase"):
        phase_finished(sow, data["current_phase"], status="ok" if status == "completed" else "error")
        data = _read(sow)
    data["status"] = status
    data["finished_at"] = _now()
    if error:
        data["error"] = error
    if deliverables:
        data["deliverables"] = deliverables
    _write(sow, data)


def paused(sow: str, reason: str, phase_id: str) -> None:
    data = _read(sow) or {"sow_number": sow, "phases": []}
    data["status"] = "paused"
    data["paused_reason"] = reason
    data["paused_at_phase"] = phase_id
    _write(sow, data)


def read(sow: str) -> dict:
    return _read(sow)
