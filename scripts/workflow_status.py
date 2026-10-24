#!/usr/bin/env python3
"""workflow_status.py — Write/update out/service_runs/{sow_number}.json.

Called by the init, per-phase, and finalize steps of every service workflow.

Usage:
    python workflow_status.py init   --sow SOW_NUMBER --service VA-001 --workflow VA-001
    python workflow_status.py phase  --sow SOW_NUMBER --phase recon
    python workflow_status.py finish --sow SOW_NUMBER --status completed
    python workflow_status.py finish --sow SOW_NUMBER --status failed --error "recon timeout"
"""

from __future__ import annotations

import argparse
import json
import sys
from datetime import datetime, timezone
from pathlib import Path

RUNS_DIR = Path("out/service_runs")

def _path(sow: str) -> Path:
    RUNS_DIR.mkdir(parents=True, exist_ok=True)
    return RUNS_DIR / f"{sow}.json"

def _now() -> str:
    return datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")

def _read(sow: str) -> dict:
    p = _path(sow)
    if p.exists():
        try:
            return json.loads(p.read_text(encoding="utf-8"))
        except Exception:
            return {}
    return {}

def _write(sow: str, data: dict) -> None:
    p = _path(sow)
    p.write_text(json.dumps(data, indent=2), encoding="utf-8")
    print(f"✅ Service run updated: {p} (status: {data.get('status')})")

def cmd_init(args: argparse.Namespace) -> None:
    data = {
        "sow_number": args.sow,
        "service_id": args.service,
        "workflow_name": args.workflow or args.service,
        "status": "running",
        "started_at": _now(),
        "current_phase": "init",
        "phases_completed": [],
    }
    _write(args.sow, data)

def cmd_phase(args: argparse.Namespace) -> None:
    data = _read(args.sow)
    if not data:
        data = {
            "sow_number": args.sow,
            "status": "running",
            "started_at": _now(),
            "phases_completed": [],
        }
    current = data.get("current_phase")
    if current and current not in data.get("phases_completed", []):
        data.setdefault("phases_completed", []).append(current)
    data["current_phase"] = args.phase
    data["phase_started_at"] = _now()
    _write(args.sow, data)

def cmd_finish(args: argparse.Namespace) -> None:
    data = _read(args.sow)
    if not data:
        data = {"sow_number": args.sow}
    data["status"] = args.status
    data["finished_at"] = _now()
    if args.error:
        data["error"] = args.error
    current = data.get("current_phase")
    if current and current not in data.get("phases_completed", []):
        data.setdefault("phases_completed", []).append(current)
    _write(args.sow, data)

def main():
    p = argparse.ArgumentParser(description="Manage service run status records.")
    subs = p.add_subparsers(dest="cmd", required=True)

    p_init = subs.add_parser("init")
    p_init.add_argument("--sow", required=True)
    p_init.add_argument("--service", required=True)
    p_init.add_argument("--workflow")

    p_phase = subs.add_parser("phase")
    p_phase.add_argument("--sow", required=True)
    p_phase.add_argument("--phase", required=True)

    p_finish = subs.add_parser("finish")
    p_finish.add_argument("--sow", required=True)
    p_finish.add_argument("--status", choices=["completed", "failed", "cancelled"], default="completed")
    p_finish.add_argument("--error")

    args = p.parse_args()
    if args.cmd == "init":
        cmd_init(args)
    elif args.cmd == "phase":
        cmd_phase(args)
    elif args.cmd == "finish":
        cmd_finish(args)

if __name__ == "__main__":
    main()
