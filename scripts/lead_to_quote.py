#!/usr/bin/env python3
"""
lead_to_quote.py — End-to-end orchestration for inbound lead processing.

Workflow:
  1. Load lead.json
  2. Compute quote via quote.py -> out/quotes/{service_id}-{lead_id}.json
  3. Ensure client config in config/clients/{lead_id}.json
  4. Render SOW HTML and Markdown via render_sow.py -> out/sows/{sow_number}.html / .md
  5. Generate Stripe deposit record via stripe_link.py -> out/stripe/{sow_number}.json
  6. Generate response email draft -> out/leads/{lead_id}/response_draft.md

Usage:
  python scripts/lead_to_quote.py out/leads/acme-corp/lead.json [--offline]
"""

import argparse
import json
import shutil
import subprocess
import sys
from datetime import date
from pathlib import Path


def main():
    parser = argparse.ArgumentParser(description="Orchestrate an inbound lead end-to-end.")
    parser.add_argument("lead_file", type=Path, help="Path to lead.json")
    parser.add_argument("--offline", action="store_true", default=True, help="Run Stripe generator in offline/manual mode")
    parser.add_argument("--live", action="store_true", help="Force live Stripe API session creation")
    args = parser.parse_args()

    lead_path = args.lead_file.resolve()
    if not lead_path.exists():
        sys.exit(f"❌ Lead file not found: {lead_path}")

    with lead_path.open("r", encoding="utf-8") as f:
        lead = json.load(f)

    lead_id = lead.get("lead_id", "unnamed-lead")
    service_id = lead.get("service_id", "VA-001")
    today_str = date.today().strftime("%Y%m%d")
    sow_number = f"{today_str}-{service_id}-{lead_id}"

    # Directory layout setup
    out_dir = Path("out")
    leads_dir = out_dir / "leads" / lead_id
    quotes_dir = out_dir / "quotes"
    sows_dir = out_dir / "sows"
    stripe_dir = out_dir / "stripe"
    clients_dir = Path("config/clients")

    for d in [leads_dir, quotes_dir, sows_dir, stripe_dir, clients_dir]:
        d.mkdir(parents=True, exist_ok=True)

    # Persist copy of lead inside out/leads/{lead_id}/lead.json
    stored_lead_file = (leads_dir / "lead.json").resolve()
    if lead_path.resolve() != stored_lead_file:
        shutil.copy2(lead_path, stored_lead_file)

    # Step 1: Call quote.py
    quote_out = quotes_dir / f"{service_id}-{lead_id}.json"
    cmd_quote = [sys.executable, "scripts/quote.py", "--service", service_id, "--json"]
    
    valid_quote_args = {
        "ips", "authenticated", "roles", "endpoints", "api", "auth_complexity",
        "hosts", "ad", "cloud", "aps", "sites", "ble_zigbee", "sdr",
        "onsite_days", "frameworks", "evidence_automation", "tier", "assets",
        "fast_response", "employees", "campaign_weeks", "loc", "languages",
        "iac_review", "devices", "firmware_extraction", "cloud_app", "protocols"
    }

    raw_args = dict(lead.get("args", {}))
    if service_id == "VA-001" and "hosts" in raw_args and "ips" not in raw_args:
        raw_args["ips"] = raw_args["hosts"]

    for k, v in raw_args.items():
        if k not in valid_quote_args:
            continue
        if v is True:
            cmd_quote.append(f"--{k}")
        elif v is not False and v is not None:
            cmd_quote.extend([f"--{k}", str(v)])

    print(f"▶ Step 1: Calculating quote for {service_id}...")
    res_quote = subprocess.run(cmd_quote, capture_output=True, text=True)
    if res_quote.returncode != 0:
        print(res_quote.stderr, file=sys.stderr)
        sys.exit(f"❌ quote.py failed with return code {res_quote.returncode}")

    quote_out.write_text(res_quote.stdout, encoding="utf-8")
    quote_data = json.loads(res_quote.stdout)
    print(f"  ✅ Quote generated: {quote_out} (Total: {quote_data.get('currency', 'USD')} {quote_data.get('total', 0):,.2f})")

    # Step 2: Ensure client record exists
    client_json = clients_dir / f"{lead_id}.json"
    if not client_json.exists():
        client_data = {
            "legal_name": lead.get("client_legal_name", lead_id.title()),
            "signatory_name": lead.get("client_signatory_name", "Authorized Signatory"),
            "signatory_title": lead.get("client_signatory_title", "Security Officer"),
            "email": lead.get("client_email", "security@example.com"),
            "address": lead.get("client_address", "Client Headquarters"),
            "scope_notes": lead.get("scope_notes", "Provided during scoping call."),
            "scope_defaults": lead.get("args", {})
        }
        client_json.write_text(json.dumps(client_data, indent=2), encoding="utf-8")
        print(f"  ✅ Client record created: {client_json}")
    else:
        print(f"  ✅ Using existing client record: {client_json}")

    # Step 3: Render SOW (HTML + Markdown)
    sow_out = sows_dir / f"{sow_number}.html"
    cmd_render = [
        sys.executable, "scripts/render_sow.py",
        "--quote", str(quote_out),
        "--client", str(client_json),
        "--service", service_id,
        "--out", str(sow_out),
        "--md"
    ]
    print(f"▶ Step 2: Rendering SOW documents...")
    res_render = subprocess.run(cmd_render, capture_output=True, text=True)
    if res_render.returncode != 0:
        print(res_render.stderr, file=sys.stderr)
        sys.exit(f"❌ render_sow.py failed with return code {res_render.returncode}")
    print(f"  ✅ SOW Rendered: {sow_out} (+ .md companion)")

    # Step 4: Stripe deposit link
    stripe_out = stripe_dir / f"{sow_number}.json"
    cmd_stripe = [
        sys.executable, "scripts/stripe_link.py",
        "--quote", str(quote_out),
        "--client", str(client_json),
        "--sow-number", sow_number,
        "--out", str(stripe_out)
    ]
    if not args.live:
        cmd_stripe.append("--offline")

    print(f"▶ Step 3: Generating Stripe deposit link...")
    res_stripe = subprocess.run(cmd_stripe, capture_output=True, text=True)
    if res_stripe.returncode != 0:
        print(res_stripe.stderr, file=sys.stderr)
        sys.exit(f"❌ stripe_link.py failed with return code {res_stripe.returncode}")
    print(f"  ✅ Stripe record created: {stripe_out}")

    # Step 5: Compose response email draft
    email_draft_file = leads_dir / "response_draft.md"
    deposit_amt = quote_data["total"] * 0.50
    email_draft = f"""# Proposed Response to {lead.get('client_legal_name', lead_id)}

**To**: {lead.get('client_email', 'client@example.com')}
**Subject**: SOW & Kickoff Plan: {quote_data.get('service_name')} ({service_id}) — TechStarz 101 AI Agency

Dear {lead.get('client_signatory_name', 'Security Team')},

Thank you for contacting TechStarz 101 AI Agency regarding the **{quote_data.get('service_name')}** ({service_id}).

We have reviewed your scope requirements and prepared the official Statement of Work (SOW) and authorization package.

### 📋 Engagement Summary:
- **Service**: {quote_data.get('service_name')} ({service_id})
- **SOW Reference**: {sow_number}
- **Total Investment**: {quote_data.get('currency', 'USD')} {quote_data.get('total', 0):,.2f}
- **Required Deposit (50%)**: {quote_data.get('currency', 'USD')} {deposit_amt:,.2f}
- **Retest**: Included within {quote_data.get('retest_days', 30)} days of report delivery

### 🔗 Attached Documents & Links:
1. **Statement of Work (SOW)**: Attached as `out/sows/{sow_number}.html` / `.md`
2. **Deposit Payment**: Process deposit via invoice / wire link or Stripe checkout.
3. **Authorization Token**: Appendix 1 of the attached SOW requires digital signature prior to kickoff.

### 🗓️ Proposed Kickoff Dates:
- Primary: 2 business days after signed authorization & deposit receipt
- Alternate 1: Following Monday
- Alternate 2: Mid-month window

Please review the attached SOW. Once signed and deposit received, our AI analyst and red team operations agents will initiate technical recon and asset staging.

Best regards,

**Terrance Fisher**
Managing Director | TechStarz 101 AI Agency
contracts@techstarz101.com | +1 (555) 010-2030
"""
    email_draft_file.write_text(email_draft, encoding="utf-8")
    (leads_dir / "awaiting_approval").write_text(f"Pending review: {email_draft_file}\n", encoding="utf-8")

    print(f"▶ Step 4: Draft response email prepared...")
    print(f"  ✅ Email draft: {email_draft_file}")
    print(f"  ✅ Queued for human approval: {leads_dir / 'awaiting_approval'}")
    print()
    print("=" * 72)
    print(f"🎉 Lead {lead_id} processed successfully!")
    print(f"   Quote:      {quote_out}")
    print(f"   SOW:        {sow_out}")
    print(f"   Stripe:     {stripe_out}")
    print(f"   Draft:      {email_draft_file}")
    print("=" * 72)


if __name__ == "__main__":
    main()
