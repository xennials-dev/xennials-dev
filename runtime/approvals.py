"""Approval gates: pause + resume."""
from __future__ import annotations

import json
from datetime import datetime, timezone
from pathlib import Path

from . import config


def _now() -> str:
    return datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")


def _path(sow: str, phase_id: str) -> Path:
    d = config.engagement_dir(sow) / "approvals"
    d.mkdir(parents=True, exist_ok=True)
    return d / f"{phase_id}.json"


def request(sow: str, phase_id: str, reason: str,
            approver_role: str = "provider",
            timeout_hours: int = 48) -> Path:
    p = _path(sow, phase_id)
    p.write_text(json.dumps({
        "sow_number": sow,
        "phase_id": phase_id,
        "status": "pending",
        "approver_role": approver_role,
        "timeout_hours": timeout_hours,
        "reason": reason,
        "requested_at": _now(),
    }, indent=2), encoding="utf-8")
    return p


def check(sow: str, phase_id: str) -> str:
    """Returns 'pending' | 'approved' | 'rejected' | 'none'."""
    p = _path(sow, phase_id)
    if not p.exists():
        return "none"
    try:
        return json.loads(p.read_text(encoding="utf-8")).get("status", "pending")
    except Exception:
        return "pending"


def decide(sow: str, phase_id: str, decision: str, note: str = "") -> Path:
    if decision not in ("approved", "rejected"):
        raise ValueError("decision must be 'approved' or 'rejected'")
    p = _path(sow, phase_id)
    data = json.loads(p.read_text(encoding="utf-8")) if p.exists() else {"sow_number": sow, "phase_id": phase_id}
    data.update({"status": decision, "decided_at": _now(), "note": note})
    p.write_text(json.dumps(data, indent=2), encoding="utf-8")
    return p


def list_pending() -> list[dict]:
    if not config.ENGAGEMENTS_DIR.exists():
        return []
    out = []
    for p in config.ENGAGEMENTS_DIR.rglob("approvals/*.json"):
        try:
            d = json.loads(p.read_text(encoding="utf-8"))
            if d.get("status") == "pending":
                out.append({"file": str(p), **d})
        except Exception:
            continue
    return out
