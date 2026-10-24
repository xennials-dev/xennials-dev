#!/usr/bin/env python3
"""Read kickoff_record.json and emit the workflow to spawn."""

import json
import os
from pathlib import Path

ROUTING = {
    "VA-001": "VA-001", "PT-WEB-002": "PT-WEB-002",
    "PT-NET-003": "PT-NET-003", "RF-004": "RF-004",
    "COMP-005": "COMP-005", "MSSP-006": "MSSP-006",
    "IR-007": "IR-007", "PHISH-008": "PHISH-008",
    "CODE-009": "CODE-009", "IOT-010": "IOT-010",
}

def find_kickoff_record() -> tuple[dict, Path]:
    sow_env = os.environ.get("SOW_NUMBER")
    if sow_env:
        per_sow = Path(f"out/kickoff/{sow_env}/kickoff_record.json")
        if per_sow.exists():
            return json.loads(per_sow.read_text()), per_sow.parent
            
    legacy = Path("out/kickoff/kickoff_record.json")
    if legacy.exists():
        data = json.loads(legacy.read_text())
        sow = data.get("metadata", {}).get("sow_number")
        if sow and Path(f"out/kickoff/{sow}").exists():
            return data, Path(f"out/kickoff/{sow}")
        return data, Path("out/kickoff")
        
    raise SystemExit("No kickoff_record.json found.")

def main():
    rec, base_dir = find_kickoff_record()
    sid = rec["metadata"]["service_id"]
    workflow = ROUTING.get(sid)
    if not workflow:
        raise SystemExit(f"No workflow mapped for {sid}")

    lead_id = rec["metadata"].get("lead_id", "unknown")
    sow_number = rec["metadata"]["sow_number"]

    dispatched = {
        "sow_number": sow_number,
        "service_id": sid,
        "workflow_name": workflow,
        "inputs": {
            "quote_path": f"out/quotes/{sid}-{lead_id}.json",
            "client_path": f"config/clients/{lead_id}.json",
            "sow_path": f"out/sows/{sow_number}.pdf",
            "sow_html_path": f"out/sows/{sow_number}.html",
        },
        "spawn_mode": "subprocess",
        "spawn_command": (
            f"agent-company-ai workflow run {workflow} "
            f"--quote out/quotes/{sid}-{lead_id}.json"
        ),
    }

    # Per-sow output
    out = Path(f"out/kickoff/{sow_number}/dispatched_workflow.json")
    out.parent.mkdir(parents=True, exist_ok=True)
    out.write_text(json.dumps(dispatched, indent=2))

    # Legacy output
    legacy_out = Path("out/kickoff/dispatched_workflow.json")
    legacy_out.parent.mkdir(parents=True, exist_ok=True)
    legacy_out.write_text(json.dumps(dispatched, indent=2))

    print(f"✅ Dispatch → {workflow}")
    print(f"   Command: {dispatched['spawn_command']}")

if __name__ == "__main__":
    main()
