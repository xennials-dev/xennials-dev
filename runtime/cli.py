"""CLI entry point — invoked as `agent-company-ai` or `python -m runtime`."""
from __future__ import annotations

import argparse
import json
import sys
from pathlib import Path

from . import config, approvals, status
from .loader import (
    load_workflow, discover_workflows, load_department,
    WorkflowValidationError,
)
from . import tools as tool_runner
from .runner import run_workflow


def cmd_list(args) -> int:
    workflows = discover_workflows()
    if not workflows:
        print("No workflows found in workflows/")
        return config.EXIT_OK
    print(f"{'WORKFLOW':<16} {'NAME':<40} {'PHASES':>6}")
    print("─" * 70)
    for p in workflows:
        try:
            w = load_workflow(p)
            print(f"{w.workflow_id:<16} {w.name:<40} {len(w.phases):>6}")
        except Exception as e:
            print(f"{p.stem:<16} ⚠ ERROR: {e}")
    return config.EXIT_OK


def cmd_validate(args) -> int:
    paths = [Path(args.file)] if args.file else discover_workflows()
    rc = config.EXIT_OK
    for p in paths:
        try:
            w = load_workflow(p)
            # Also verify agents exist in department
            dept = load_department()
            missing = [ph.agent for ph in w.phases if ph.agent not in (dept.get("agents") or {})]
            if missing:
                print(f"❌ {p.name}: unknown agents: {missing}")
                rc = config.EXIT_INVALID
            else:
                print(f"✅ {p.name}: {w.workflow_id} — {len(w.phases)} phases")
        except WorkflowValidationError as e:
            print(f"❌ {p.name}: {e}")
            rc = config.EXIT_INVALID
        except Exception as e:
            print(f"❌ {p.name}: unexpected: {e}")
            rc = config.EXIT_INVALID
    return rc


def cmd_run(args) -> int:
    inputs = json.loads(args.inputs) if args.inputs else {}
    # Convenience: allow common shortcut flags
    if args.sow:
        inputs.setdefault("sow_number", args.sow)
    if args.quote:
        inputs.setdefault("quote_path", args.quote)
    if args.client:
        inputs.setdefault("client_path", args.client)
    if args.sow_path:
        inputs.setdefault("sow_path", args.sow_path)
    if args.auth_token:
        inputs.setdefault("authorization_token_path", args.auth_token)

    try:
        return run_workflow(args.workflow_id, inputs,
                            mode=args.mode, dry_run=args.dry_run,
                            skip_approvals=args.skip_approvals)
    except WorkflowValidationError as e:
        print(f"❌ {e}", file=sys.stderr)
        return config.EXIT_INVALID


def cmd_resume(args) -> int:
    sow = args.sow
    st = status.read(sow)
    if not st:
        print(f"❌ No status for SOW {sow}", file=sys.stderr)
        return config.EXIT_INVALID
    if st.get("status") != "paused":
        print(f"❌ SOW {sow} status is '{st.get('status')}', not 'paused'", file=sys.stderr)
        return config.EXIT_INVALID

    phase_id = st.get("paused_at_phase")
    if not phase_id:
        print(f"❌ Paused phase not recorded for {sow}", file=sys.stderr)
        return config.EXIT_INVALID

    decision = "approved" if args.approve else "rejected"
    approvals.decide(sow, phase_id, decision, note=args.note or "")
    print(f"✅ {sow}: phase '{phase_id}' {decision}")

    if decision == "rejected":
        status.finish(sow, "failed", error=f"Approval rejected at phase {phase_id}")
        return config.EXIT_FAIL

    # Re-run from the paused phase with the approved phase allowed
    # Reconstruct the workflow id + inputs from the status file + engagement dir
    workflow_id = st.get("service_id") or st.get("workflow_name")
    eng = config.engagement_dir(sow)

    # Try to recover inputs from engagement layout, kickoff dispatch, or fallback candidates
    inputs = {"sow_number": sow}
    saved_inputs = eng / "inputs.json"
    if saved_inputs.exists():
        try:
            inputs.update(json.loads(saved_inputs.read_text(encoding="utf-8")))
        except Exception:
            pass

    kickoff_dispatch = config.KICKOFF_DIR / sow / "dispatched_workflow.json"
    if kickoff_dispatch.exists():
        try:
            d_data = json.loads(kickoff_dispatch.read_text(encoding="utf-8"))
            if isinstance(d_data.get("inputs"), dict):
                for k, v in d_data["inputs"].items():
                    inputs.setdefault(k, v)
        except Exception:
            pass

    for key, candidates in {
        "quote_path": [eng / "quote.json"] + list(config.QUOTES_DIR.glob(f"*{sow}*.json")),
        "client_path": [config.CONFIG_DIR / "clients" / f"{sow.split('-')[-1]}.json"],
        "sow_path": [config.OUT_DIR / "sows" / f"{sow}.pdf",
                     config.OUT_DIR / "sows" / f"{sow}.md",
                     config.OUT_DIR / "sows" / f"{sow}.html"],
        "authorization_token_path": [eng / "authorization_token.sig",
                                     config.KICKOFF_DIR / sow / "authorization_token.sig"],
    }.items():
        if key not in inputs or not Path(inputs[key]).exists():
            for c in candidates:
                if c and Path(c).exists():
                    inputs[key] = str(c)
                    break

    # If sow_path does not exist as PDF, fallback to md or html
    if "sow_path" in inputs and not Path(inputs["sow_path"]).exists():
        for ext in (".md", ".html"):
            cand = config.OUT_DIR / "sows" / f"{sow}{ext}"
            if cand.exists():
                inputs["sow_path"] = str(cand)
                break

    print(f"▶ Resuming {workflow_id} for SOW {sow} (skipping approved phases)")
    return run_workflow(workflow_id, inputs,
                        mode=args.mode, dry_run=False,
                        skip_approvals=True)


def cmd_status(args) -> int:
    sow = args.sow
    st = status.read(sow)
    if not st:
        print(f"❌ No status for SOW {sow}", file=sys.stderr)
        return config.EXIT_FAIL
    print(json.dumps(st, indent=2))
    return config.EXIT_OK


def cmd_approvals(args) -> int:
    pending = approvals.list_pending()
    if not pending:
        print("No pending approvals.")
        return config.EXIT_OK
    print(f"{'SOW':<32} {'PHASE':<20} {'ROLE':<12} {'REQUESTED':<22}")
    print("─" * 90)
    for p in pending:
        print(f"{p['sow_number']:<32} {p['phase_id']:<20} "
              f"{p.get('approver_role',''):<12} {p.get('requested_at',''):<22}")
    return config.EXIT_OK


def cmd_agents(args) -> int:
    dept = load_department()
    agents = dept.get("agents") or {}
    print(f"{'AGENT':<24} {'TEAM':<10} {'ROLE'}")
    print("─" * 90)
    for name, spec in agents.items():
        print(f"{name:<24} {spec.get('team',''):<10} {spec.get('role','')}")
    return config.EXIT_OK


def cmd_tools(args) -> int:
    tools = tool_runner.list_tools()
    print(f"{'TOOL':<24} {'TYPE':<8} {'CATEGORY'}")
    print("─" * 70)
    for t in tools:
        print(f"{t['name']:<24} {t.get('type','llm'):<8} {t.get('category','')}")
    return config.EXIT_OK


# ── Parser ──────────────────────────────────────────────────

def build_parser() -> argparse.ArgumentParser:
    p = argparse.ArgumentParser(
        prog="agent-company-ai",
        description="Runtime adapter for the One-Person AI Agency cybersecurity workflows.")
    sub = p.add_subparsers(dest="cmd", required=True)

    sp = sub.add_parser("list", help="List all workflows")
    sp.set_defaults(fn=cmd_list)

    sp = sub.add_parser("validate", help="Validate workflow YAML(s)")
    sp.add_argument("file", nargs="?")
    sp.set_defaults(fn=cmd_validate)

    sp = sub.add_parser("run", help="Run a workflow")
    sp.add_argument("workflow_id")
    sp.add_argument("--inputs", help="JSON dict of inputs")
    sp.add_argument("--sow", help="SOW number (shortcut for inputs.sow_number)")
    sp.add_argument("--quote", help="Quote JSON path")
    sp.add_argument("--client", help="Client JSON path")
    sp.add_argument("--sow-path", help="SOW PDF path")
    sp.add_argument("--auth-token", help="Authorization token path")
    sp.add_argument("--mode", choices=["stub", "real"], default=config.DEFAULT_MODE)
    sp.add_argument("--dry-run", action="store_true")
    sp.add_argument("--skip-approvals", action="store_true",
                    help="Auto-approve all gates (use only in tests)")
    sp.set_defaults(fn=cmd_run)

    sp = sub.add_parser("resume", help="Resume a paused workflow")
    sp.add_argument("sow")
    g = sp.add_mutually_exclusive_group(required=True)
    g.add_argument("--approve", action="store_true")
    g.add_argument("--reject", action="store_true")
    sp.add_argument("--note", help="Decision note")
    sp.add_argument("--mode", choices=["stub", "real"], default=config.DEFAULT_MODE)
    sp.set_defaults(fn=cmd_resume)

    sp = sub.add_parser("status", help="Show status for a SOW")
    sp.add_argument("sow")
    sp.set_defaults(fn=cmd_status)

    sp = sub.add_parser("approvals", help="List pending approvals")
    sp.set_defaults(fn=cmd_approvals)

    sp = sub.add_parser("agents", help="List agents from department YAML")
    sp.set_defaults(fn=cmd_agents)

    sp = sub.add_parser("tools", help="List registered tools")
    sp.set_defaults(fn=cmd_tools)

    return p


def main(argv: list[str] | None = None) -> int:
    config.ensure_dirs()
    args = build_parser().parse_args(argv if argv is not None else sys.argv[1:])
    return args.fn(args)


if __name__ == "__main__":
    sys.exit(main())
