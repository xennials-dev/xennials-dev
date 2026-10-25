#!/usr/bin/env python3
"""
send_email.py — Automated Outbound Email Dispatcher.
Supports SMTP (TLS/SSL), Amazon SES, or dry-run audit mode.

Usage:
  python scripts/send_email.py --lead-id acme-corp [--send]
  python scripts/send_email.py --to client@example.com --subject "Subject" --body "Hello" [--send]
  python scripts/send_email.py --batch-prospects out/prospects/list.json [--send]
"""

from __future__ import annotations

import argparse
import email.message
import json
import mimetypes
import os
import smtplib
import sys
from datetime import datetime, timezone
from pathlib import Path
from email.mime.multipart import MIMEMultipart
from email.mime.text import MIMEText
from email.mime.base import MIMEBase
from email import encoders

ROOT = Path(__file__).resolve().parent.parent
OUT_DIR = ROOT / "out"
SENT_DIR = OUT_DIR / "sent_emails"
LEADS_DIR = OUT_DIR / "leads"
SOWS_DIR = OUT_DIR / "sows"
AUDIT_LOG = OUT_DIR / "audit.log"


def _now() -> str:
    return datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")


def _audit(msg: str) -> None:
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    with AUDIT_LOG.open("a", encoding="utf-8") as f:
        f.write(f"{_now()}\temail\t{msg}\n")


def build_message(to: str, subject: str, text_body: str, html_body: str | None = None,
                  attachments: list[Path] | None = None, from_email: str | None = None) -> MIMEMultipart:
    msg = MIMEMultipart("mixed")
    sender = from_email or os.environ.get("SMTP_FROM", "Terrance Fisher <tfisher@techstarz101.com>")
    msg["From"] = sender
    msg["To"] = to
    msg["Subject"] = subject
    msg["Date"] = email.utils.formatdate(localtime=True)

    alt = MIMEMultipart("alternative")
    alt.attach(MIMEText(text_body, "plain", "utf-8"))
    if html_body:
        alt.attach(MIMEText(html_body, "html", "utf-8"))
    msg.attach(alt)

    for att in attachments or []:
        if not att.exists():
            continue
        ctype, encoding = mimetypes.guess_type(str(att))
        if ctype is None or encoding is not None:
            ctype = "application/octet-stream"
        maintype, subtype = ctype.split("/", 1)
        with att.open("rb") as f:
            part = MIMEBase(maintype, subtype)
            part.set_payload(f.read())
        encoders.encode_base64(part)
        part.add_header("Content-Disposition", f"attachment; filename=\"{att.name}\"")
        msg.attach(part)

    return msg


def send_message(to: str, subject: str, text_body: str, html_body: str | None = None,
                 attachments: list[Path] | None = None, live: bool = False) -> dict:
    SENT_DIR.mkdir(parents=True, exist_ok=True)
    stamp = datetime.now(timezone.utc).strftime("%Y%m%d-%H%M%S")
    clean_to = "".join(c if c.isalnum() or c in "._-" else "_" for c in to)

    smtp_host = os.environ.get("SMTP_HOST", "")
    smtp_port = int(os.environ.get("SMTP_PORT", "587"))
    smtp_user = os.environ.get("SMTP_USER", "")
    smtp_pass = os.environ.get("SMTP_PASSWORD", "")
    smtp_tls = os.environ.get("SMTP_TLS", "true").lower() in ("1", "true", "yes")

    msg = build_message(to, subject, text_body, html_body, attachments)
    is_live_configured = bool(smtp_host and smtp_user and smtp_pass)

    record = {
        "to": to,
        "subject": subject,
        "timestamp": _now(),
        "attachments": [str(a.relative_to(ROOT)) if a.is_relative_to(ROOT) else str(a) for a in (attachments or [])],
        "live_requested": live,
        "live_dispatched": False,
        "status": "queued",
    }

    # If live dispatch requested and credentials configured
    if live and is_live_configured:
        try:
            if smtp_port == 465:
                server = smtplib.SMTP_SSL(smtp_host, smtp_port, timeout=15)
            else:
                server = smtplib.SMTP(smtp_host, smtp_port, timeout=15)
                if smtp_tls:
                    server.starttls()
            server.login(smtp_user, smtp_pass)
            server.send_message(msg)
            server.quit()
            record["live_dispatched"] = True
            record["status"] = "sent"
            print(f"📧 [LIVE SENT] to {to}: \"{subject}\"")
            _audit(f"DISPATCH_LIVE to={to} subject=\"{subject}\"")
        except Exception as e:
            record["error"] = str(e)
            record["status"] = "failed"
            print(f"❌ [SMTP ERROR] {e}", file=sys.stderr)
            _audit(f"DISPATCH_FAILED to={to} error=\"{e}\"")
    else:
        # Dry-run audit mode
        mode_note = "dry-run (safe mode)" if not live else "offline (no SMTP credentials configured)"
        record["status"] = "dry_run"
        record["note"] = mode_note
        print(f"📄 [DRY-RUN SAVED] to {to}: \"{subject}\" ({mode_note})")
        _audit(f"DISPATCH_DRY_RUN to={to} subject=\"{subject}\"")

    # Persist artifact
    artifact_json = SENT_DIR / f"{stamp}_{clean_to}.json"
    artifact_json.write_text(json.dumps(record, indent=2), encoding="utf-8")

    artifact_eml = SENT_DIR / f"{stamp}_{clean_to}.eml"
    artifact_eml.write_bytes(msg.as_bytes())

    return record


def dispatch_lead(lead_id: str, live: bool = False) -> dict:
    lead_dir = LEADS_DIR / lead_id
    draft_file = lead_dir / "response_draft.md"
    lead_file = lead_dir / "lead.json"

    if not draft_file.exists():
        sys.exit(f"❌ Draft not found: {draft_file}. Run scripts/lead_to_quote.py first.")

    content = draft_file.read_text(encoding="utf-8")
    lines = content.splitlines()

    # Extract Subject and To if present in draft
    subject = "Cybersecurity Scope & Statement of Work"
    to_email = ""
    body_lines = []

    for line in lines:
        clean = line.strip().strip("*").strip()
        if clean.lower().startswith("subject:"):
            subject = clean.split(":", 1)[1].strip()
        elif clean.lower().startswith("to:"):
            to_email = clean.split(":", 1)[1].strip()
        else:
            body_lines.append(line)

    if not to_email and lead_file.exists():
        try:
            lead_data = json.loads(lead_file.read_text(encoding="utf-8"))
            to_email = lead_data.get("client_email") or lead_data.get("signatory_email") or lead_data.get("email") or ""
        except Exception:
            pass

    if not to_email:
        sys.exit(f"❌ Could not determine recipient email for lead '{lead_id}'.")

    # Find attachments in out/sows/
    attachments: list[Path] = []
    for candidate in SOWS_DIR.glob(f"*{lead_id}*"):
        if candidate.is_file() and candidate.suffix.lower() in (".pdf", ".html", ".md"):
            attachments.append(candidate)

    return send_message(to=to_email, subject=subject, text_body="\n".join(body_lines),
                        attachments=attachments, live=live)


def main():
    p = argparse.ArgumentParser(description="Automated Outbound Email Dispatcher")
    p.add_argument("--lead-id", help="Lead identifier (e.g. acme-corp)")
    p.add_argument("--to", help="Recipient email address")
    p.add_argument("--subject", help="Email subject")
    p.add_argument("--body", help="Text body string")
    p.add_argument("--body-file", type=Path, help="Path to markdown or text file")
    p.add_argument("--attachments", nargs="*", type=Path, help="Paths to attachments")
    p.add_argument("--send", action="store_true", help="Send live via SMTP (default is safe dry-run)")

    args = p.parse_args()

    if args.lead_id:
        dispatch_lead(args.lead_id, live=args.send)
        return

    if not args.to:
        p.error("Either --lead-id or --to is required.")

    subject = args.subject or "TechStarz 101 AI Agency Notification"
    text_body = args.body or ""
    if args.body_file and args.body_file.exists():
        text_body = args.body_file.read_text(encoding="utf-8")

    send_message(to=args.to, subject=subject, text_body=text_body,
                 attachments=args.attachments, live=args.send)


if __name__ == "__main__":
    main()
