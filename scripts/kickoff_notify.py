#!/usr/bin/env python3
"""kickoff_notify.py — Render and send kickoff emails from templates."""

import argparse
import json
import os
import smtplib
import sys
from datetime import datetime, timezone
from email.mime.text import MIMEText
from email.mime.multipart import MIMEMultipart
from pathlib import Path

import yaml
from jinja2 import Environment, FileSystemLoader, StrictUndefined

TEMPLATE_DIR = Path("templates")
KICKOFF_DIR = Path("out/kickoff")

def load_branding() -> dict:
    path = Path("config/sow_branding.yaml")
    if path.exists():
        return yaml.safe_load(path.read_text())
    return {
        "provider": {
            "legal_name": "TechStarz 101 AI Agency LLC",
            "email": "contracts@techstarz101.com",
            "phone": "+1 (555) 010-2030",
            "signatory_name": "Terrance Fisher",
            "signatory_title": "Managing Director",
        }
    }

def load_context(sow: str) -> dict:
    branding = load_branding()
    per_sow = KICKOFF_DIR / sow
    base = per_sow if per_sow.exists() else KICKOFF_DIR

    kr_path = base / "kickoff_record.json"
    if not kr_path.exists():
        kr_path = Path("out/kickoff/kickoff_record.json")

    kr = json.loads(kr_path.read_text()) if kr_path.exists() else {
        "amount_total": 0, "currency": "USD", "metadata": {}
    }
    meta = kr.get("metadata") or {}

    dispatch = {}
    if (base / "dispatched_workflow.json").exists():
        dispatch = json.loads((base / "dispatched_workflow.json").read_text())

    crm = {}
    if (base / "crm_record.json").exists():
        crm = json.loads((base / "crm_record.json").read_text())

    sid = meta.get("service_id", "VA-001")
    lead_id = meta.get("lead_id", "unknown")

    quote_path = Path(f"out/quotes/{sid}-{lead_id}.json")
    quote = json.loads(quote_path.read_text()) if quote_path.exists() else {
        "total": float(meta.get("total_amount", 0)),
        "currency": kr.get("currency", "USD"),
        "lines": [],
    }

    client_path = Path(f"config/clients/{lead_id}.json")
    client = json.loads(client_path.read_text()) if client_path.exists() else {
        "legal_name": meta.get("client_legal_name", "Valued Client"),
        "email": kr.get("customer_email", ""),
        "signatory_name": "Client",
        "signatory_title": "Security Lead",
    }

    deposit = float(kr.get("amount_total", 0))
    total = float(quote.get("total", deposit * 2 if deposit > 0 else 0))
    balance = round(total - deposit, 2)
    deposit_pct = float(meta.get("deposit_pct", 50))

    scope_summary = [
        f"{k.replace('_', ' ').title()}: {v}"
        for k, v in (client.get("scope_defaults") or {}).items()
        if isinstance(v, (str, int, float, bool))
    ]

    return {
        "kickoff_record": kr,
        "metadata": meta,
        "dispatched_workflow": dispatch,
        "crm_record": crm,
        "quote": quote,
        "client": client,
        "provider": branding["provider"],
        "sow_number": sow,
        "service_id": sid,
        "service_name": meta.get("service_name", sid),
        "currency": kr.get("currency", "USD"),
        "total": total,
        "deposit": deposit,
        "balance": balance,
        "deposit_pct": deposit_pct,
        "lead_id": lead_id,
        "scope_summary": scope_summary,
        "scope_summary_short": "\n".join(f"  • {s}" for s in scope_summary[:6])
                               or "  (See SOW for full scope)",
        "retest_days": 30 if sid in {"VA-001", "PT-WEB-002", "PT-NET-003"} else 0,
        "delivery_date": meta.get("delivery_date", "per SOW schedule"),
        "provider_contact_name": branding["provider"].get("signatory_name", "Terrance Fisher"),
        "provider_contact_title": branding["provider"].get("signatory_title", "Managing Director"),
        "provider_contact_email": branding["provider"].get("email", "contracts@techstarz101.com"),
        "provider_contact_phone": branding["provider"].get("phone", "+1 (555) 010-2030"),
        "provider_signatory_name": branding["provider"].get("signatory_name", "Terrance Fisher"),
        "provider_signatory_title": branding["provider"].get("signatory_title", "Managing Director"),
        "provider_legal_name": branding["provider"].get("legal_name", "TechStarz 101 AI Agency LLC"),
        "provider_email": branding["provider"].get("email", "contracts@techstarz101.com"),
        "provider_first_name": branding["provider"].get("signatory_name", "Terrance").split(" ")[0],
        "now": datetime.now(timezone.utc).strftime("%Y-%m-%d %H:%M UTC"),
    }

def render(template_name: str, ctx: dict) -> tuple[str, str]:
    env = Environment(
        loader=FileSystemLoader(str(TEMPLATE_DIR)),
        undefined=StrictUndefined,
        trim_blocks=True,
        lstrip_blocks=True,
    )
    rendered = env.get_template(template_name).render(**ctx)
    subject, body = "", rendered
    for line in rendered.splitlines():
        if line.strip().lower().startswith("subject:"):
            subject = line.split(":", 1)[1].strip()
            body = rendered.split(line, 1)[1].lstrip("\n")
            break
    return subject, body

def send_email(to_addr: str, subject: str, body: str, dry_run: bool) -> None:
    if dry_run or not os.environ.get("SMTP_HOST"):
        print(f"\n─── EMAIL (dry-run) → {to_addr} ───")
        print(f"Subject: {subject}")
        print("─" * 64)
        print(body)
        return

    msg = MIMEMultipart()
    branding = load_branding()
    from_addr = os.environ.get("SMTP_FROM", branding["provider"]["email"])
    msg["From"] = from_addr
    msg["To"] = to_addr
    msg["Subject"] = subject
    msg.attach(MIMEText(body, "plain"))

    with smtplib.SMTP(os.environ["SMTP_HOST"], int(os.environ.get("SMTP_PORT", 587))) as server:
        server.starttls()
        if os.environ.get("SMTP_USER"):
            server.login(os.environ["SMTP_USER"], os.environ.get("SMTP_PASSWORD", ""))
        server.send_message(msg)

    print(f"📧 Sent → {to_addr}: {subject}")

def main(argv: list[str] | None = None) -> None:
    p = argparse.ArgumentParser()
    p.add_argument("--sow-number", required=True)
    p.add_argument("--dry-run", action="store_true", default=True)
    p.add_argument("--send", action="store_true")
    p.add_argument("--provider-only", action="store_true")
    p.add_argument("--client-only", action="store_true")
    args = p.parse_args(argv or sys.argv[1:])

    dry_run = not args.send
    ctx = load_context(args.sow_number)
    branding = load_branding()

    if not args.client_only:
        subj, body = render("kickoff_provider.md.j2", ctx)
        send_email(branding["provider"]["email"], subj, body, dry_run)

    if not args.provider_only:
        client_email = ctx["client"].get("email") or ctx["kickoff_record"].get("customer_email", "")
        if client_email:
            subj, body = render("kickoff_client.md.j2", ctx)
            send_email(client_email, subj, body, dry_run)

if __name__ == "__main__":
    main()
