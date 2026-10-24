#!/usr/bin/env python3
"""
crm_sync.py — Sync a kickoff record to HubSpot or Airtable.

Usage:
    CRM_PROVIDER=hubspot   python scripts/crm_sync.py
    CRM_PROVIDER=airtable  python scripts/crm_sync.py
    python scripts/crm_sync.py --dry-run
"""

from __future__ import annotations

import argparse
import json
import os
import sys
import time
from pathlib import Path
from typing import Any

def load_inputs() -> tuple[dict, dict, dict, Path]:
    sow_env = os.environ.get("SOW_NUMBER")
    rec_path = None
    if sow_env:
        cand = Path(f"out/kickoff/{sow_env}/kickoff_record.json")
        if cand.exists():
            rec_path = cand
    if not rec_path:
        rec_path = Path("out/kickoff/kickoff_record.json")

    if not rec_path.exists():
        sys.exit(f"Kickoff record not found at {rec_path}")

    rec = json.loads(rec_path.read_text())
    meta = rec.get("metadata", {})
    lead_id = meta.get("lead_id", "unknown")
    sid = meta.get("service_id", "VA-001")

    quote_path = Path(f"out/quotes/{sid}-{lead_id}.json")
    quote = json.loads(quote_path.read_text()) if quote_path.exists() else {
        "service_id": sid,
        "service_name": meta.get("service_name", sid),
        "total": rec.get("amount_total", 0) * 2,
        "currency": rec.get("currency", "USD"),
        "lines": [],
    }

    client_path = Path(f"config/clients/{lead_id}.json")
    client = json.loads(client_path.read_text()) if client_path.exists() else {
        "legal_name": rec.get("customer_email", "Unknown"),
        "email": rec.get("customer_email", ""),
    }

    return rec, quote, client, rec_path.parent

def sync_hubspot(rec: dict, quote: dict, client: dict, dry_run: bool) -> dict:
    import requests

    token = os.environ.get("HUBSPOT_ACCESS_TOKEN")
    if not token and not dry_run:
        raise SystemExit("HUBSPOT_ACCESS_TOKEN not set")

    base = "https://api.hubapi.com"
    headers = {
        "Authorization": f"Bearer {token}",
        "Content-Type": "application/json",
    }
    meta = rec["metadata"]
    sow_number = meta["sow_number"]
    domain = client.get("email", "").split("@")[-1] if "@" in client.get("email", "") else ""

    company_payload = {
        "inputs": [{
            "idProperty": "domain",
            "id": domain or "example.com",
            "properties": {
                "name": client.get("legal_name", ""),
                "domain": domain or "example.com",
            },
        }]
    }
    if not dry_run:
        r = requests.post(
            f"{base}/crm/v3/objects/companies/batch/upsert",
            headers=headers, json=company_payload, timeout=15)
        r.raise_for_status()
        company_id = r.json()["results"][0]["id"]
    else:
        company_id = "DRY_RUN_COMPANY_ID"

    contact_payload = {
        "inputs": [{
            "idProperty": "email",
            "id": client.get("email", "client@example.com"),
            "properties": {
                "email": client.get("email", "client@example.com"),
                "firstname": client.get("signatory_name", "").split(" ")[0],
                "lastname": " ".join(client.get("signatory_name", "").split(" ")[1:]),
                "jobtitle": client.get("signatory_title", ""),
            },
        }]
    }
    if not dry_run:
        r = requests.post(
            f"{base}/crm/v3/objects/contacts/batch/upsert",
            headers=headers, json=contact_payload, timeout=15)
        r.raise_for_status()
        contact_id = r.json()["results"][0]["id"]
    else:
        contact_id = "DRY_RUN_CONTACT_ID"

    deal_payload = {
        "inputs": [{
            "idProperty": "sow_number",
            "id": sow_number,
            "properties": {
                "dealname": f"{sow_number} — {quote['service_name']}",
                "amount": str(quote["total"]),
                "dealstage": "contractsent",
                "pipeline": "default",
                "sow_number": sow_number,
                "service_id": meta["service_id"],
                "deposit_paid": "true",
                "deposit_amount": str(rec["amount_total"]),
                "stripe_session_id": rec["session_id"],
            },
        }]
    }
    if not dry_run:
        r = requests.post(
            f"{base}/crm/v3/objects/deals/batch/upsert",
            headers=headers, json=deal_payload, timeout=15)
        r.raise_for_status()
        deal_result = r.json()["results"][0]
        deal_id = deal_result["id"]
        deal_new = deal_result.get("new", False)
    else:
        deal_id, deal_new = "DRY_RUN_DEAL_ID", False

    return {
        "provider": "hubspot",
        "company_id": company_id,
        "contact_id": contact_id,
        "deal_id": deal_id,
        "deal_created": deal_new,
        "sow_number": sow_number,
        "synced_at": time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime()),
        "dry_run": dry_run,
    }

def sync_airtable(rec: dict, quote: dict, client: dict, dry_run: bool) -> dict:
    import requests

    token = os.environ.get("AIRTABLE_TOKEN")
    base_id = os.environ.get("AIRTABLE_BASE_ID")
    table = os.environ.get("AIRTABLE_TABLE", "Engagements")
    if not (token and base_id) and not dry_run:
        raise SystemExit("AIRTABLE_TOKEN and AIRTABLE_BASE_ID required")

    meta = rec["metadata"]
    sow_number = meta["sow_number"]

    fields = {
        "SOW Number": sow_number,
        "Service ID": meta["service_id"],
        "Service Name": quote.get("service_name", ""),
        "Client": client.get("legal_name", ""),
        "Client Email": client.get("email", ""),
        "Total Amount": quote.get("total", 0),
        "Deposit Paid": rec["amount_total"],
        "Currency": rec["currency"],
        "Payment Status": rec["payment_status"],
        "Stripe Session": rec["session_id"],
        "Kickoff Status": "KICKOFF_STARTED",
        "Kickoff Timestamp": time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime()),
    }

    url = f"https://api.airtable.com/v0/{base_id}/{table}"
    headers = {"Authorization": f"Bearer {token}", "Content-Type": "application/json"}

    if not dry_run:
        formula = f"{{SOW Number}}='{sow_number}'"
        r = requests.get(url, headers=headers, params={"filterByFormula": formula, "maxRecords": 1}, timeout=15)
        r.raise_for_status()
        existing = r.json().get("records", [])

        if existing:
            record_id = existing[0]["id"]
            r = requests.patch(f"{url}/{record_id}", headers=headers, json={"fields": fields, "typecast": True}, timeout=15)
            r.raise_for_status()
            action = "updated"
        else:
            r = requests.post(url, headers=headers, json={"records": [{"fields": fields}], "typecast": True}, timeout=15)
            r.raise_for_status()
            record_id = r.json()["records"][0]["id"]
            action = "created"
    else:
        record_id, action = "DRY_RUN_RECORD_ID", "dry_run"

    return {
        "provider": "airtable",
        "record_id": record_id,
        "action": action,
        "sow_number": sow_number,
        "synced_at": fields["Kickoff Timestamp"],
        "dry_run": dry_run,
    }

def main():
    p = argparse.ArgumentParser(description="Sync kickoff record to CRM.")
    p.add_argument("--dry-run", action="store_true")
    args = p.parse_args()

    provider = os.environ.get("CRM_PROVIDER", "hubspot").lower()
    rec, quote, client, base_dir = load_inputs()

    if provider == "hubspot":
        result = sync_hubspot(rec, quote, client, args.dry_run)
    elif provider == "airtable":
        result = sync_airtable(rec, quote, client, args.dry_run)
    else:
        sys.exit(f"Unknown CRM_PROVIDER: {provider}. Use 'hubspot' or 'airtable'.")

    sow_number = rec["metadata"]["sow_number"]
    # Per-sow output
    out = Path(f"out/kickoff/{sow_number}/crm_record.json")
    out.parent.mkdir(parents=True, exist_ok=True)
    out.write_text(json.dumps(result, indent=2))

    # Legacy output
    legacy_out = Path("out/kickoff/crm_record.json")
    legacy_out.parent.mkdir(parents=True, exist_ok=True)
    legacy_out.write_text(json.dumps(result, indent=2))

    print(f"✅ CRM sync → {provider}: {result}")

if __name__ == "__main__":
    main()
