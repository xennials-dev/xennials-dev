#!/usr/bin/env python3
"""
dashboard/app.py — Live engagement status dashboard.

Reads:
  out/service_runs/*.json         engagement status
  out/quotes/*.json               quote data
  out/kickoff/*/*.json            kickoff artifacts
  out/engagements/*/              engagement artifacts
  out/reports/reconcile-latest.json  audit state

Run:
    python dashboard/app.py
    FLASK_PORT=8080 python dashboard/app.py
    DASHBOARD_PASSWORD=secret python dashboard/app.py  # basic auth

Security: bind to 127.0.0.1 by default. Set FLASK_HOST=0.0.0.0 for LAN access.
"""
from __future__ import annotations

import functools
import hashlib
import hmac
import json
import os
import subprocess
import sys
from datetime import datetime, timezone
from pathlib import Path

from flask import Flask, jsonify, render_template, request, Response, send_from_directory, send_file, abort

ROOT       = Path(os.environ.get("AGENCY_ROOT", Path.cwd())).resolve()
OUT_DIR    = ROOT / "out"
RUNS_DIR   = OUT_DIR / "service_runs"
KICKOFF_DIR= OUT_DIR / "kickoff"
REPORTS_DIR= OUT_DIR / "reports"
QUOTES_DIR = OUT_DIR / "quotes"
ENGAGE_DIR = OUT_DIR / "engagements"
LEADS_DIR  = OUT_DIR / "leads"
SOWS_DIR   = OUT_DIR / "sows"
DELIV_DIR  = OUT_DIR / "deliveries"
PUBLIC_DIR = ROOT / "public"

app = Flask(__name__, static_folder=str(PUBLIC_DIR), static_url_path="/public")
app.config["JSON_SORT_KEYS"] = False

DASH_PASSWORD = os.environ.get("DASHBOARD_PASSWORD", "")


# ── Auth ────────────────────────────────────────────────────

def check_auth() -> Response | None:
    if not DASH_PASSWORD:
        return None
    auth = request.authorization
    if not auth or auth.password != DASH_PASSWORD:
        return Response(
            "Authentication required", 401,
            {"WWW-Authenticate": 'Basic realm="Agency Dashboard"'},
        )
    return None


def login_required(fn):
    @functools.wraps(fn)
    def wrapper(*a, **kw):
        if (resp := check_auth()) is not None:
            return resp
        return fn(*a, **kw)
    return wrapper


# ── Loaders ─────────────────────────────────────────────────

def _read_json(path: Path) -> dict:
    try:
        return json.loads(path.read_text(encoding="utf-8"))
    except Exception:
        return {}


def load_engagements() -> list[dict]:
    out = []
    if not RUNS_DIR.exists():
        return out
    for p in sorted(RUNS_DIR.glob("*.json"), reverse=True):
        data = _read_json(p)
        if not data:
            continue
        sow = data.get("sow_number") or p.stem

        # Enrich with quote
        quote = {}
        for qp in (QUOTES_DIR.glob(f"*{sow}*.json") if QUOTES_DIR.exists() else []):
            quote = _read_json(qp)
            if quote:
                break

        # Enrich with kickoff (per-SOW or legacy)
        kickoff = _read_json(KICKOFF_DIR / sow / "kickoff_record.json") or \
                  _read_json(KICKOFF_DIR / "kickoff_record.json")

        # Compute duration
        started = data.get("started_at")
        finished = data.get("finished_at")
        duration_sec = None
        if started:
            try:
                t0 = datetime.fromisoformat(started.replace("Z", "+00:00"))
                t1 = datetime.fromisoformat((finished or datetime.now(timezone.utc).isoformat()).replace("Z", "+00:00"))
                duration_sec = (t1 - t0).total_seconds()
            except Exception:
                pass

        out.append({
            "sow": sow,
            "service_id": data.get("service_id", ""),
            "workflow": data.get("workflow_name", ""),
            "status": data.get("status", "unknown"),
            "current_phase": data.get("current_phase", ""),
            "started_at": started,
            "finished_at": finished,
            "duration_sec": duration_sec,
            "phase_count": len(data.get("phases", [])),
            "phases": data.get("phases", []),
            "deliverables": data.get("deliverables", []),
            "error": data.get("error"),
            "paused_reason": data.get("paused_reason"),
            "quote_total": (quote.get("total") if isinstance(quote, dict) else None),
            "currency": quote.get("currency") if isinstance(quote, dict) else None,
            "client": (kickoff.get("metadata", {}).get("client_legal_name")
                       if isinstance(kickoff, dict) else None),
            "deposit_paid": (kickoff.get("amount_total")
                             if isinstance(kickoff, dict) else None),
        })
    return out


def load_reconcile() -> dict:
    p = REPORTS_DIR / "reconcile-latest.json"
    return _read_json(p) if p.exists() else {}


def compute_stats(engagements: list[dict], rec: dict) -> dict:
    by_status: dict[str, int] = {}
    by_service: dict[str, int] = {}
    revenue_total = 0.0
    revenue_paid = 0.0
    for e in engagements:
        by_status[e["status"]] = by_status.get(e["status"], 0) + 1
        by_service[e["service_id"]] = by_service.get(e["service_id"], 0) + 1
        if e.get("quote_total"):
            revenue_total += e["quote_total"]
        if e.get("deposit_paid"):
            revenue_paid += e["deposit_paid"]

    issues = rec.get("issues", [])
    crit = sum(1 for i in issues if i.get("severity") == "critical")
    warn = sum(1 for i in issues if i.get("severity") == "warning")

    return {
        "engagements_total": len(engagements),
        "by_status": by_status,
        "by_service": by_service,
        "revenue_total": round(revenue_total, 2),
        "revenue_paid": round(revenue_paid, 2),
        "critical_issues": crit,
        "warning_issues": warn,
        "total_issues": len(issues),
        "last_reconcile": rec.get("generated_at"),
        "paid_sessions": rec.get("paid_sessions", 0),
    }


# ── Routes ──────────────────────────────────────────────────

@app.route("/")
@login_required
def index():
    engagements = load_engagements()
    rec = load_reconcile()
    stats = compute_stats(engagements, rec)

    # Filters
    status_filter = request.args.get("status")
    service_filter = request.args.get("service")
    if status_filter:
        engagements = [e for e in engagements if e["status"] == status_filter]
    if service_filter:
        engagements = [e for e in engagements if e["service_id"] == service_filter]

    return render_template("index.html",
                           engagements=engagements,
                           stats=stats,
                           filters={"status": status_filter, "service": service_filter})


@app.route("/engagement/<sow>")
@login_required
def engagement_detail(sow: str):
    data = _read_json(RUNS_DIR / f"{sow}.json")
    if not data:
        return "Engagement not found", 404
    eng_dir = ENGAGE_DIR / sow

    # Enrich
    quote = {}
    sow_suffix = sow.split("-", 1)[-1] if "-" in sow else sow
    candidates = list(QUOTES_DIR.glob(f"*{sow}*.json")) + list(QUOTES_DIR.glob(f"*{sow_suffix}*.json"))
    for qp in candidates:
        quote = _read_json(qp)
        if quote:
            break
    kickoff = _read_json(KICKOFF_DIR / sow / "kickoff_record.json")

    # Approvals
    approvals = []
    if eng_dir.exists():
        for p in eng_dir.rglob("approvals/*.json"):
            approvals.append({"file": p.name, **_read_json(p)})

    # Tool runs
    tool_runs = {}
    if eng_dir.exists():
        for p in eng_dir.rglob("tool_runs/*.json"):
            tool_runs[p.stem] = _read_json(p)

    # Deliverables actually on disk
    deliverables = []
    if eng_dir.exists():
        for p in eng_dir.rglob("*"):
            if p.is_file() and p.suffix.lower() in {".pdf", ".csv", ".xlsx",
                                                     ".md", ".json", ".html",
                                                     ".txt", ".zip", ".age"}:
                deliverables.append({
                    "name": p.name,
                    "path": str(p.relative_to(ROOT)),
                    "size": p.stat().st_size,
                })
    deliverables.sort(key=lambda d: d["path"])

    return render_template("engagement.html",
                           data=data, sow=sow,
                           quote=quote, kickoff=kickoff,
                           approvals=approvals,
                           tool_runs=tool_runs,
                           deliverables=deliverables)


@app.route("/reconcile")
@login_required
def reconcile_view():
    rec = load_reconcile()
    return render_template("reconcile.html", rec=rec)


# ── JSON APIs ───────────────────────────────────────────────

@app.route("/api/stats")
@login_required
def api_stats():
    engagements = load_engagements()
    rec = load_reconcile()
    return jsonify(compute_stats(engagements, rec))


@app.route("/api/engagements")
@login_required
def api_engagements():
    return jsonify(load_engagements())


@app.route("/api/reconcile")
@login_required
def api_reconcile():
    return jsonify(load_reconcile())


@app.route("/api/engagement/<sow>")
@login_required
def api_engagement(sow: str):
    return jsonify(_read_json(RUNS_DIR / f"{sow}.json"))


# ── Public Intake & Deliverables Endpoints ──────────────────

@app.route("/intake")
def intake_page():
    p = ROOT / "public" / "intake.html"
    if p.exists():
        return p.read_text(encoding="utf-8"), 200, {"Content-Type": "text/html; charset=utf-8"}
    return "Intake portal not found", 404


@app.route("/sows/<path:filename>")
def serve_sow(filename: str):
    from flask import send_from_directory
    return send_from_directory(str(OUT_DIR / "sows"), filename)


@app.route("/api/intake", methods=["POST"])
def api_intake():
    import subprocess
    import sys
    data = request.get_json(force=True) or {}
    company = data.get("company", "Unnamed Client").strip()
    email = data.get("email", "").strip()
    signatory = data.get("signatory_name", company).strip()
    service_id = data.get("service_id", "VA-001").strip()
    target_scope = data.get("target_scope", "").strip()
    environment = data.get("environment", "staging")
    urgency = data.get("urgency", "standard")

    clean_id = "".join(c if c.isalnum() else "-" for c in company.lower()).strip("-") or "client"
    lead_id = f"{clean_id}-{int(datetime.now(timezone.utc).timestamp())}"
    lead_dir = OUT_DIR / "leads" / lead_id
    lead_dir.mkdir(parents=True, exist_ok=True)

    lead_payload = {
        "lead_id": lead_id,
        "company": company,
        "signatory_name": signatory,
        "signatory_email": email,
        "service_id": service_id,
        "targets": target_scope,
        "environment": environment,
        "urgency": urgency,
        "received_at": datetime.now(timezone.utc).isoformat()
    }
    lead_file = lead_dir / "lead.json"
    lead_file.write_text(json.dumps(lead_payload, indent=2), encoding="utf-8")

    # Run lead_to_quote.py
    cmd = [sys.executable, str(ROOT / "scripts" / "lead_to_quote.py"), str(lead_file)]
    subprocess.run(cmd, cwd=str(ROOT), capture_output=True, text=True)

    today_str = datetime.now(timezone.utc).strftime("%Y%m%d")
    sow_number = f"{today_str}-{service_id}-{lead_id}"
    quote_file = OUT_DIR / "quotes" / f"{service_id}-{lead_id}.json"
    quote_data = _read_json(quote_file) if quote_file.exists() else {}

    stripe_file = OUT_DIR / "stripe" / f"{sow_number}.json"
    stripe_data = _read_json(stripe_file) if stripe_file.exists() else {}

    return jsonify({
        "success": True,
        "lead_id": lead_id,
        "sow_number": sow_number,
        "service_id": service_id,
        "total": quote_data.get("total", 3200),
        "deposit": quote_data.get("deposit_amount", 1600),
        "stripe_url": stripe_data.get("url"),
        "sow_url": f"/sows/{sow_number}.html"
    })


@app.route("/deliver")
def deliver_page():
    p = ROOT / "public" / "deliver.html"
    if p.exists():
        return p.read_text(encoding="utf-8"), 200, {"Content-Type": "text/html; charset=utf-8"}
    return "Delivery portal not found", 404


@app.route("/api/deliver/package")
def api_deliver_package():
    sow = request.args.get("sow", "").strip()
    if not sow:
        return jsonify({"error": "sow parameter required"}), 400
    import sys
    if str(ROOT) not in sys.path:
        sys.path.insert(0, str(ROOT))
    from scripts.delivery_portal import get_delivery_package
    pkg = get_delivery_package(sow)
    return jsonify(pkg)


@app.route("/api/deliver/download")
def api_deliver_download():
    from flask import send_from_directory
    sow = request.args.get("sow", "").strip()
    filename = request.args.get("file", "").strip()
    if not sow or not filename:
        return "Missing parameter", 400

    eng_dir = ENGAGE_DIR / sow
    for sub in ("delivered", "reports", ""):
        cand_dir = eng_dir / sub
        cand_file = cand_dir / filename
        if cand_file.exists() and cand_file.is_file():
            return send_from_directory(str(cand_dir), filename, as_attachment=True)
    return "File not found", 404


# ── Template filters ────────────────────────────────────────

@app.template_filter("duration")
def fmt_duration(sec) -> str:
    if not sec:
        return "—"
    try:
        sec = int(sec)
    except (ValueError, TypeError):
        return "—"
    if sec < 60:
        return f"{sec}s"
    if sec < 3600:
        return f"{sec // 60}m {sec % 60}s"
    if sec < 86400:
        return f"{sec // 3600}h {(sec % 3600) // 60}m"
    return f"{sec // 86400}d"


@app.template_filter("money")
def fmt_money(v, currency="USD") -> str:
    if v is None:
        return "—"
    try:
        val = float(v)
        return f"{currency} {val:,.2f}"
    except (ValueError, TypeError):
        return "—"


@app.template_filter("short_dt")
def fmt_short_dt(v) -> str:
    if not v:
        return "—"
    try:
        d = datetime.fromisoformat(v.replace("Z", "+00:00"))
        return d.strftime("%Y-%m-%d %H:%M")
    except Exception:
        return str(v)


@app.template_filter("status_class")
def status_class(s: str) -> str:
    return {
        "completed": "ok", "running": "info",
        "paused": "warn", "failed": "err",
    }.get(s, "")


# ── Main ────────────────────────────────────────────────────

if __name__ == "__main__":
    host = os.environ.get("FLASK_HOST", "127.0.0.1")
    port = int(os.environ.get("FLASK_PORT", "8080"))
    debug = os.environ.get("FLASK_DEBUG", "0") == "1"
    print(f"\n🛡️  Agency Dashboard → http://{host}:{port}\n")
    if DASH_PASSWORD:
        print(f"   Basic auth enabled (username: any, password: from env)\n")
    else:
        print(f"   No auth — bind to 127.0.0.1 for safety\n")
    app.run(host=host, port=port, debug=debug)
