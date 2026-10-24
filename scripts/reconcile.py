#!/usr/bin/env python3
"""
reconcile.py — Cross-reference Stripe ledger with kickoff artifacts.

Detects:
  PAID_NO_KICKOFF        Deposit paid, no kickoff_record.json found
  KICKOFF_NOT_VALIDATED  Kickoff record present but validation failed
  KICKOFF_NO_CRM         Kickoff exists, no CRM sync
  CRM_DRY_RUN_ONLY       CRM record is dry-run only (no live sync)
  KICKOFF_NO_DISPATCH    Kickoff exists, no workflow dispatched
  DISPATCH_NO_RUN        Dispatched but service never ran
  SERVICE_RUN_FAILED     Service workflow ran but failed
  ORPHAN_KICKOFF         Kickoff record with no matching ledger payment
  MISSING_METADATA       Paid session without sow_number in metadata

Usage:
    python scripts/reconcile.py
    python scripts/reconcile.py --since 2026-01-01 --strict
    python scripts/reconcile.py --json --out out/reports/reconcile.json
    python scripts/reconcile.py --fix
"""

from __future__ import annotations

import argparse
import json
import os
import subprocess
import sys
from dataclasses import dataclass, field, asdict
from datetime import datetime, timezone
from pathlib import Path

LEDGER           = Path("out/stripe/ledger.jsonl")
KICKOFF_DIR      = Path("out/kickoff")
SERVICE_RUNS_DIR = Path("out/service_runs")
STRIPE_DIR       = Path("out/stripe")

PAID_EVENTS = {
    "checkout.session.completed",
    "checkout.session.async_payment_succeeded",
}

@dataclass
class Issue:
    severity: str
    kind: str
    sow_number: str
    session_id: str
    detail: str
    remediation: str
    ledger_entry: dict | None = field(default=None, repr=False)

def load_ledger() -> list[dict]:
    if not LEDGER.exists():
        return []
    entries = []
    with LEDGER.open(encoding="utf-8") as f:
        for line in f:
            line = line.strip()
            if not line:
                continue
            try:
                entries.append(json.loads(line))
            except json.JSONDecodeError:
                print(f"⚠ Skipping malformed ledger line: {line[:80]}", file=sys.stderr)
    return entries

def index_paid_sessions(entries: list[dict]) -> dict[str, dict]:
    paid: dict[str, dict] = {}
    for e in entries:
        if e.get("event") not in PAID_EVENTS:
            continue
        if e.get("payment_status") != "paid":
            continue
        sid = e.get("session_id")
        if not sid:
            continue
        paid[sid] = e
    return paid

def find_sow_artifacts(sow_number: str) -> dict[str, Path | None]:
    per_sow = KICKOFF_DIR / sow_number

    def pick(filename: str) -> Path | None:
        cand = per_sow / filename
        if cand.exists():
            return cand
        legacy = KICKOFF_DIR / filename
        if legacy.exists():
            try:
                rec = json.loads(legacy.read_text(encoding="utf-8"))
                rec_sow = (
                    rec.get("sow_number")
                    or rec.get("metadata", {}).get("sow_number")
                )
                if rec_sow == sow_number:
                    return legacy
            except Exception:
                pass
        return None

    run_path = SERVICE_RUNS_DIR / f"{sow_number}.json"
    stripe_path = STRIPE_DIR / f"{sow_number}.json"
    return {
        "kickoff_record":      pick("kickoff_record.json"),
        "crm_record":          pick("crm_record.json"),
        "dispatched_workflow": pick("dispatched_workflow.json"),
        "service_run":         run_path if run_path.exists() else None,
        "stripe_record":       stripe_path if stripe_path.exists() else None,
    }

def check_paid_session(event: dict) -> list[Issue]:
    issues: list[Issue] = []
    meta = event.get("metadata") or {}
    sow = meta.get("sow_number", "")
    sid = event.get("session_id", "")

    if not sow:
        issues.append(Issue(
            severity="critical", kind="MISSING_METADATA",
            sow_number="(none)", session_id=sid,
            detail="Paid session has no sow_number in metadata.",
            remediation="Inspect Stripe dashboard; add metadata and replay webhook.",
        ))
        return issues

    artifacts = find_sow_artifacts(sow)

    # 1. Kickoff record
    if not artifacts["kickoff_record"]:
        issues.append(Issue(
            severity="critical", kind="PAID_NO_KICKOFF",
            sow_number=sow, session_id=sid,
            detail="Deposit paid but no kickoff_record.json found.",
            remediation="Run scripts/reconcile.py --fix to replay kickoff.",
            ledger_entry=event,
        ))
        return issues

    try:
        kr = json.loads(artifacts["kickoff_record"].read_text(encoding="utf-8"))
    except Exception as e:
        issues.append(Issue(
            severity="warning", kind="MALFORMED_ARTIFACT",
            sow_number=sow, session_id=sid,
            detail=f"kickoff_record.json unreadable: {e}",
            remediation="Inspect file and re-run kickoff for this SOW.",
        ))
        return issues

    if not kr.get("validated", False):
        errs = kr.get("errors", [])
        issues.append(Issue(
            severity="warning", kind="KICKOFF_NOT_VALIDATED",
            sow_number=sow, session_id=sid,
            detail=f"Validation errors: {errs}",
            remediation="Fix validation errors and replay kickoff.",
        ))

    # 2. CRM record
    if not artifacts["crm_record"]:
        issues.append(Issue(
            severity="warning", kind="KICKOFF_NO_CRM",
            sow_number=sow, session_id=sid,
            detail="Kickoff validated but no crm_record.json found.",
            remediation="Run CRM_PROVIDER=hubspot python3 scripts/crm_sync.py",
        ))
    else:
        try:
            crm = json.loads(artifacts["crm_record"].read_text(encoding="utf-8"))
            crm_items = crm if isinstance(crm, list) else [crm]
            if any(item.get("dry_run") for item in crm_items):
                issues.append(Issue(
                    severity="warning", kind="CRM_DRY_RUN_ONLY",
                    sow_number=sow, session_id=sid,
                    detail="CRM record is dry-run; no live sync occurred.",
                    remediation="Re-run scripts/crm_sync.py without --dry-run.",
                ))
        except Exception:
            pass

    # 3. Dispatch
    if not artifacts["dispatched_workflow"]:
        issues.append(Issue(
            severity="critical", kind="KICKOFF_NO_DISPATCH",
            sow_number=sow, session_id=sid,
            detail="Kickoff validated but no dispatched_workflow.json found.",
            remediation="Run scripts/kickoff_dispatch.py to emit spawn command.",
        ))
        return issues

    # 4. Service run
    if not artifacts["service_run"]:
        issues.append(Issue(
            severity="critical", kind="DISPATCH_NO_RUN",
            sow_number=sow, session_id=sid,
            detail="Workflow dispatched but service never produced a run record.",
            remediation=(
                f"Inspect out/kickoff/{sow}/dispatched_workflow.json and run the "
                "spawn command manually; verify agent-company-ai workflow status."
            ),
        ))
    else:
        try:
            run_data = json.loads(artifacts["service_run"].read_text(encoding="utf-8"))
            status = (run_data.get("status") or "unknown").lower()
            if status in {"failed", "error", "cancelled"}:
                issues.append(Issue(
                    severity="critical", kind="SERVICE_RUN_FAILED",
                    sow_number=sow, session_id=sid,
                    detail=(f"Service run status '{status}' — "
                            f"{run_data.get('error', 'no error message')}"),
                    remediation="Review logs; fix and re-spawn workflow.",
                ))
        except Exception:
            pass

    return issues

def check_orphans(all_sids: set[str]) -> list[Issue]:
    issues: list[Issue] = []
    if not KICKOFF_DIR.exists():
        return issues

    for path in KICKOFF_DIR.rglob("kickoff_record.json"):
        try:
            data = json.loads(path.read_text(encoding="utf-8"))
        except Exception:
            continue
        sow = (data.get("sow_number") or data.get("metadata", {}).get("sow_number"))
        sid = data.get("session_id")
        if not sow or not sid:
            continue
        if sid not in all_sids:
            issues.append(Issue(
                severity="warning", kind="ORPHAN_KICKOFF",
                sow_number=sow, session_id=sid,
                detail=f"Kickoff record at {path} has no matching Stripe event.",
                remediation="Verify payment; archive or delete orphan.",
            ))
    return issues

def attempt_fix(issue: Issue) -> bool:
    if issue.kind == "PAID_NO_KICKOFF" and issue.ledger_entry:
        e = issue.ledger_entry
        env = os.environ.copy()
        env.update({
            "SESSION_ID":     e.get("session_id", ""),
            "PAYMENT_STATUS": e.get("payment_status", ""),
            "CUSTOMER_EMAIL": e.get("customer_email") or "",
            "AMOUNT_TOTAL":   str(e.get("amount_total", 0)),
            "CURRENCY":       e.get("currency", "usd"),
            "METADATA_JSON":  json.dumps(e.get("metadata") or {}),
            "SOW_NUMBER":     issue.sow_number,
        })
        for cmd in ([sys.executable, "scripts/kickoff_validate.py"],
                    [sys.executable, "scripts/kickoff_dispatch.py"],
                    [sys.executable, "scripts/crm_sync.py"]):
            try:
                subprocess.run(cmd, env=env, check=True)
            except subprocess.CalledProcessError as ex:
                print(f"  ⚠ Fix step failed: {' '.join(str(c) for c in cmd)} (exit {ex.returncode})", file=sys.stderr)
                return False
        return True
    if issue.kind == "KICKOFF_NO_CRM":
        try:
            subprocess.run([sys.executable, "scripts/crm_sync.py"], check=True)
            return True
        except subprocess.CalledProcessError:
            return False
    if issue.kind == "KICKOFF_NO_DISPATCH":
        try:
            subprocess.run([sys.executable, "scripts/kickoff_dispatch.py"], check=True)
            return True
        except subprocess.CalledProcessError:
            return False
    if issue.kind in {"DISPATCH_NO_RUN", "SERVICE_RUN_FAILED"}:
        print(f"  ℹ Manual action required: inspect out/kickoff/{issue.sow_number}/dispatched_workflow.json and re-spawn.", file=sys.stderr)
    return False

def render_report(issues: list[Issue], paid_count: int, since: str | None) -> str:
    w = 68
    lines = ["━" * w, " RECONCILIATION REPORT",
             f" Generated: {datetime.now(timezone.utc).isoformat()}"]
    if since:
        lines.append(f" Since:     {since}")
    lines.append(f" Paid sessions: {paid_count}")
    lines.append("━" * w)

    if not issues:
        lines += ["", " ✅ No issues found. All paid engagements reconciled."]
        return "\n".join(lines)

    buckets = {"critical": [], "warning": [], "info": []}
    for i in issues:
        buckets[i.severity].append(i)

    icons = {"critical": "🛑", "warning": "⚠", "info": "ℹ"}
    for sev in ("critical", "warning", "info"):
        if not buckets[sev]:
            continue
        lines += ["", f" {sev.upper()} ({len(buckets[sev])})", "─" * w]
        for issue in buckets[sev]:
            lines.append(f" {icons[sev]} [{issue.kind}] {issue.sow_number}")
            lines.append(f"    Session:     {issue.session_id}")
            lines.append(f"    Detail:      {issue.detail}")
            lines.append(f"    Remediation: {issue.remediation}")
            lines.append("")

    crit = len(buckets["critical"])
    warn = len(buckets["warning"])
    lines += ["━" * w,
              f" TOTAL: {len(issues)} issue(s) "
              f"({crit} critical, {warn} warning)",
              "━" * w]
    return "\n".join(lines)

def main(argv: list[str] | None = None) -> None:
    p = argparse.ArgumentParser(description="Reconcile Stripe payments with kickoff artifacts.")
    p.add_argument("--json", action="store_true", help="Machine-readable output")
    p.add_argument("--strict", action="store_true", help="Exit 1 if any critical issue exists")
    p.add_argument("--since", help="Only report events since YYYY-MM-DD")
    p.add_argument("--fix", action="store_true", help="Attempt auto-remediation")
    p.add_argument("--out", type=Path, help="Save report to file")
    args = p.parse_args(argv or sys.argv[1:])

    entries = load_ledger()
    if not entries:
        print("ℹ No ledger events at out/stripe/ledger.jsonl", file=sys.stderr)
        return

    if args.since:
        entries = [e for e in entries if e.get("received_at", "") >= args.since]

    paid = index_paid_sessions(entries)
    all_sids = {e.get("session_id") for e in entries if e.get("session_id")}

    issues: list[Issue] = []
    for event in paid.values():
        issues.extend(check_paid_session(event))
    issues.extend(check_orphans(all_sids))

    seen = set()
    deduped = []
    for i in issues:
        key = (i.kind, i.sow_number, i.session_id)
        if key in seen:
            continue
        seen.add(key)
        deduped.append(i)
    issues = deduped

    if args.fix and issues:
        print("🔧 Attempting remediation...\n", file=sys.stderr)
        for issue in issues:
            print(f"  → {issue.kind} / {issue.sow_number}", file=sys.stderr)
            attempt_fix(issue)

    if args.json:
        payload = {
            "generated_at": datetime.now(timezone.utc).isoformat(),
            "since": args.since,
            "paid_sessions": len(paid),
            "issue_count": len(issues),
            "issues": [asdict(i) for i in issues],
        }
        for item in payload["issues"]:
            item.pop("ledger_entry", None)
        report = json.dumps(payload, indent=2)
    else:
        report = render_report(issues, len(paid), args.since)

    print(report)
    if args.out:
        args.out.parent.mkdir(parents=True, exist_ok=True)
        args.out.write_text(report, encoding="utf-8")
        print(f"\n📄 Saved → {args.out}", file=sys.stderr)

    if args.strict and any(i.severity == "critical" for i in issues):
        sys.exit(1)

if __name__ == "__main__":
    main()
