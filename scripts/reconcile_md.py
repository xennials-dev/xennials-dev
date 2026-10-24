#!/usr/bin/env python3
"""reconcile_md.py — Convert reconcile JSON report to GitHub Markdown."""

import argparse
import json
from pathlib import Path

def main():
    p = argparse.ArgumentParser()
    p.add_argument("--json", required=True, type=Path)
    p.add_argument("--out", required=True, type=Path)
    args = p.parse_args()

    data = json.loads(args.json.read_text(encoding="utf-8"))
    issues = data.get("issues", [])
    paid_count = data.get("paid_sessions", 0)

    lines = [
        "## 🛡️ Agency Reconciliation Report",
        f"- **Generated**: `{data.get('generated_at')}`",
        f"- **Paid Sessions Audited**: `{paid_count}`",
        f"- **Total Issues**: `{len(issues)}`",
        "",
    ]

    if not issues:
        lines.append("✅ **All paid engagements are fully reconciled.** (No orphaned payments, missing CRM records, or unscheduled workflows).")
    else:
        lines.append("| Severity | Type | SOW Number | Session ID | Detail | Action |")
        lines.append("| :--- | :--- | :--- | :--- | :--- | :--- |")
        for i in issues:
            sev = i.get("severity", "info").upper()
            icon = {"CRITICAL": "🛑", "WARNING": "⚠", "INFO": "ℹ"}.get(sev, "•")
            lines.append(
                f"| {icon} **{sev}** | `{i.get('kind')}` | `{i.get('sow_number')}` | `{i.get('session_id')[:14]}...` | {i.get('detail')} | {i.get('remediation')} |"
            )

    args.out.parent.mkdir(parents=True, exist_ok=True)
    args.out.write_text("\n".join(lines) + "\n", encoding="utf-8")
    print(f"✅ Markdown report written to {args.out}")

if __name__ == "__main__":
    main()
