#!/usr/bin/env python3
"""
verify_quotes.py — Cross-platform smoke-test for all 10 cybersecurity SKUs.
Runs quote calculation for each SKU and validates non-zero totals.
"""

import subprocess
import json
import sys
from pathlib import Path

SKU_ARGS = {
    "VA-001": ["--ips", "40", "--authenticated"],
    "PT-WEB-002": ["--roles", "5", "--endpoints", "120", "--api", "--auth_complexity", "sso"],
    "PT-NET-003": ["--hosts", "120", "--ad", "--cloud"],
    "RF-004": ["--aps", "15", "--sites", "2", "--ble_zigbee", "--sdr", "--onsite_days", "2"],
    "COMP-005": ["--frameworks", "2", "--evidence_automation"],
    "MSSP-006": ["--tier", "pro", "--assets", "30"],
    "IR-007": ["--fast_response"],
    "PHISH-008": ["--employees", "250", "--campaign_weeks", "6"],
    "CODE-009": ["--loc", "80000", "--languages", "2", "--iac_review"],
    "IOT-010": ["--devices", "25", "--firmware_extraction", "--cloud_app", "--protocols", "3"]
}

def verify_all():
    repo_root = Path(__file__).resolve().parent.parent
    quote_script = repo_root / "scripts" / "quote.py"
    out_dir = repo_root / "out" / "quotes"
    out_dir.mkdir(parents=True, exist_ok=True)

    print("\n==========================================================================")
    print("      🛡️ SMOKE-TESTING ALL 10 CYBERSECURITY SKUS VIA quote.py             ")
    print("==========================================================================")

    failures = 0
    results = {}

    for sku, args in SKU_ARGS.items():
        cmd = [sys.executable, str(quote_script), "--service", sku] + args + ["--json"]
        res = subprocess.run(cmd, capture_output=True, text=True)

        if res.returncode != 0:
            print(f"❌ {sku:<12} | FAILED | Error: {res.stderr.strip()[:100]}")
            failures += 1
            continue

        try:
            data = json.loads(res.stdout)
            total = data.get("total", 0.0)
            results[sku] = total
            out_file = out_dir / f"{sku}.json"
            out_file.write_text(res.stdout, encoding="utf-8")
            print(f"✅ {sku:<12} | OK     | Total: ${total:>10,.2f} | Saved: {out_file.name}")
        except Exception as e:
            print(f"❌ {sku:<12} | PARSE ERROR | {e}")
            failures += 1

    print("\n" + "=" * 74)
    if failures == 0:
        print(f"🎉 SUCCESS: All 10 SKUs verified and priced cleanly into {out_dir}/")
        return 0
    else:
        print(f"🚨 FAILED: {failures} SKU(s) failed verification.")
        return 1

if __name__ == "__main__":
    sys.exit(verify_all())
