#!/usr/bin/env python3
"""Validate a Stripe checkout session and build kickoff_record.json."""

import json
import os
import sys
from pathlib import Path

def main():
    metadata = {}
    if "METADATA_JSON" in os.environ:
        try:
            metadata = json.loads(os.environ["METADATA_JSON"])
        except Exception:
            metadata = {}

    record = {
        "session_id": os.environ.get("SESSION_ID", "unknown_session"),
        "payment_status": os.environ.get("PAYMENT_STATUS", "unknown"),
        "customer_email": os.environ.get("CUSTOMER_EMAIL", ""),
        "amount_total": float(os.environ.get("AMOUNT_TOTAL", 0)) / 100.0 if float(os.environ.get("AMOUNT_TOTAL", 0)) > 1000 else float(os.environ.get("AMOUNT_TOTAL", 0)),
        "currency": os.environ.get("CURRENCY", "usd").upper(),
        "metadata": metadata,
        "validated": False,
        "errors": [],
    }

    # Guardrail checks
    if record["payment_status"] != "paid":
        record["errors"].append(f"Payment status is '{record['payment_status']}', expected 'paid'.")
    if not record["metadata"].get("sow_number"):
        record["errors"].append("Missing metadata.sow_number.")
    if record["metadata"].get("service_id") not in {
        "VA-001", "PT-WEB-002", "PT-NET-003", "RF-004", "COMP-005",
        "MSSP-006", "IR-007", "PHISH-008", "CODE-009", "IOT-010",
    }:
        record["errors"].append(f"Unknown service_id: {record['metadata'].get('service_id')}")

    record["validated"] = not record["errors"]
    
    sow = record["metadata"].get("sow_number")
    if sow:
        out = Path(f"out/kickoff/{sow}/kickoff_record.json")
        out.parent.mkdir(parents=True, exist_ok=True)
        out.write_text(json.dumps(record, indent=2))
        
    # Legacy fallback copy
    legacy_out = Path("out/kickoff/kickoff_record.json")
    legacy_out.parent.mkdir(parents=True, exist_ok=True)
    legacy_out.write_text(json.dumps(record, indent=2))

    if not record["validated"]:
        print("❌ Validation failed:", *record["errors"], sep="\n  ", file=sys.stderr)
        sys.exit(1)

    print(f"✅ Validated: {record['metadata']['sow_number']} ({record['metadata']['service_id']})")
    print(f"   Deposit paid: {record['currency']} {record['amount_total']:,.2f}")

if __name__ == "__main__":
    main()
