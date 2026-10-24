#!/usr/bin/env python3
"""
CyberSec Pricing & Scope Auto-Quoting Engine
TechStarz 101 AI Agency — CyberSec Operations
Calculates fixed-price, scope-adjusted quotes, agency margin, and generates client proposals.
"""

import sys
import os
import json
import argparse
from pathlib import Path
from typing import Dict, Any, Optional
from datetime import datetime

SERVICE_CATALOG = {
    "VA-001": {
        "name": "Vulnerability Assessment",
        "category": "Offensive Security / Blue Team Triage",
        "base_price": 1500.0,
        "base_units": 16,  # 16 IPs included
        "unit_name": "IPs",
        "extra_unit_rate": 45.0,
        "standard_days": 5,
        "est_compute_cost": 5.0,  # Local Ollama + OpenVAS
        "human_qa_hours": 3.0
    },
    "PT-WEB-002": {
        "name": "Web Application Penetration Test",
        "category": "Red Team / Web Security",
        "base_price": 3500.0,
        "base_units": 1,   # 1 Web App URL with up to 3 roles
        "unit_name": "Authenticated User Roles",
        "extra_unit_rate": 600.0,
        "standard_days": 10,
        "est_compute_cost": 15.0,
        "human_qa_hours": 8.0
    },
    "PT-NET-003": {
        "name": "Network Infrastructure Penetration Test",
        "category": "Red Team / Network Security",
        "base_price": 4000.0,
        "base_units": 32,  # Up to /27 CIDR (32 IPs)
        "unit_name": "Target Hosts / IPs",
        "extra_unit_rate": 50.0,
        "standard_days": 15,
        "est_compute_cost": 25.0,
        "human_qa_hours": 12.0
    },
    "RF-004": {
        "name": "Wireless & RF Security Assessment",
        "category": "Red Team / Wireless Security",
        "base_price": 2500.0,
        "base_units": 1,   # 1 Physical Site (up to 2 days survey)
        "unit_name": "Physical Facilities / Campuses",
        "extra_unit_rate": 1200.0,
        "standard_days": 7,
        "est_compute_cost": 10.0,
        "human_qa_hours": 6.0
    },
    "COMP-005": {
        "name": "Compliance Gap Assessment",
        "category": "Purple Team / GRC Advisory",
        "base_price": 2000.0,
        "base_units": 1,   # 1 Framework (e.g. SOC 2 or ISO 27001)
        "unit_name": "Compliance Frameworks",
        "extra_unit_rate": 1500.0,
        "standard_days": 10,
        "est_compute_cost": 8.0,
        "human_qa_hours": 5.0
    },
    "MSSP-006": {
        "name": "Continuous Security Monitoring (MSSP-Lite)",
        "category": "Blue Team / 24/7 SIEM & IDS",
        "base_price": 499.0,  # Monthly Basic (5 assets)
        "base_units": 5,
        "unit_name": "Monitored Client Assets",
        "extra_unit_rate": 25.0,
        "standard_days": 30,
        "est_compute_cost": 20.0,
        "human_qa_hours": 4.0,
        "is_recurring": True
    },
    "IR-007": {
        "name": "Incident Response Retainer",
        "category": "Purple Team / Emergency Forensics",
        "base_price": 750.0,  # Monthly standby (includes 2 banked hours)
        "base_units": 2,
        "unit_name": "Active Emergency Response Hours",
        "extra_unit_rate": 250.0,
        "standard_days": 30,
        "est_compute_cost": 30.0,
        "human_qa_hours": 2.0,
        "is_recurring": True
    },
    "PHISH-008": {
        "name": "Phishing Simulation & Awareness",
        "category": "Red/Purple Team / Awareness",
        "base_price": 1200.0, # Quarterly (up to 100 employees)
        "base_units": 100,
        "unit_name": "Employee Mailbox Seats",
        "extra_unit_rate": 4.0,
        "standard_days": 90,
        "est_compute_cost": 5.0,
        "human_qa_hours": 3.0,
        "is_recurring": True
    },
    "CODE-009": {
        "name": "Secure Code Review",
        "category": "Purple Team / DevSecOps",
        "base_price": 2000.0, # Up to 50k LOC
        "base_units": 50000,
        "unit_name": "Lines of Code (LOC)",
        "extra_unit_rate": 0.02, # $20 per 1k LOC
        "standard_days": 7,
        "est_compute_cost": 12.0,
        "human_qa_hours": 5.0
    },
    "IOT-010": {
        "name": "IoT & Smart Device Security Assessment",
        "category": "Red Team / Embedded Firmware",
        "base_price": 2800.0, # Up to 10 devices
        "base_units": 10,
        "unit_name": "Connected Device Models",
        "extra_unit_rate": 180.0,
        "standard_days": 10,
        "est_compute_cost": 15.0,
        "human_qa_hours": 7.0
    }
}

class CyberSecPricingCalculator:
    def __init__(self):
        self.catalog = SERVICE_CATALOG

    def calculate_quote(
        self,
        service_id: str,
        units: int,
        client_name: str = "Prospective Client",
        expedited: bool = False,
        retest_addon: bool = False
    ) -> Dict[str, Any]:
        if service_id not in self.catalog:
            raise ValueError(f"Unknown service SKU: {service_id}")

        item = self.catalog[service_id]
        base_price = item["base_price"]
        base_units = item["base_units"]
        unit_rate = item["extra_unit_rate"]

        # Scope surcharge calculation
        extra_units = max(0, units - base_units)
        scope_surcharge = extra_units * unit_rate

        subtotal = base_price + scope_surcharge

        # Add-ons
        expedited_fee = subtotal * 0.35 if expedited else 0.0
        retest_fee = 500.0 if retest_addon else 0.0

        total_price = subtotal + expedited_fee + retest_fee

        # Internal Agency Economics
        compute_cost = item["est_compute_cost"] + (extra_units * 0.1)
        human_qa_cost = item["human_qa_hours"] * 35.0  # internal cost allocation
        total_internal_cost = compute_cost + human_qa_cost
        gross_profit = total_price - total_internal_cost
        margin_percent = (gross_profit / total_price) * 100 if total_price > 0 else 0.0

        turnaround = item["standard_days"]
        if expedited:
            turnaround = max(2, turnaround // 2)

        return {
            "quote_id": f"Q-{datetime.now().strftime('%Y%m%d')}-{service_id}",
            "client_name": client_name,
            "service_id": service_id,
            "service_name": item["name"],
            "category": item["category"],
            "units_requested": units,
            "unit_name": item["unit_name"],
            "base_units_included": base_units,
            "base_price_usd": round(base_price, 2),
            "extra_units": extra_units,
            "scope_surcharge_usd": round(scope_surcharge, 2),
            "expedited": expedited,
            "expedited_fee_usd": round(expedited_fee, 2),
            "retest_addon": retest_addon,
            "retest_fee_usd": round(retest_fee, 2),
            "total_price_usd": round(total_price, 2),
            "estimated_turnaround_days": turnaround,
            "internal_metrics": {
                "est_compute_cost_usd": round(compute_cost, 2),
                "human_qa_hours": item["human_qa_hours"],
                "total_internal_cost_usd": round(total_internal_cost, 2),
                "gross_profit_usd": round(gross_profit, 2),
                "profit_margin_pct": round(margin_percent, 1)
            }
        }

    def format_proposal(self, quote: Dict[str, Any]) -> str:
        recurring_label = " / Month" if self.catalog[quote["service_id"]].get("is_recurring") else " (Fixed Project Fee)"
        proposal = f"""# 🛡️ Commercial Cybersecurity Proposal
**Prepared by:** TechStarz 101 AI Agency (CyberSec Ops)  
**Client:** {quote['client_name']}  
**Quote ID:** `{quote['quote_id']}`  
**Date:** {datetime.now().strftime('%B %d, %Y')}

---

## 📋 Scope Summary
- **Service Offering:** {quote['service_name']} (`{quote['service_id']}`)
- **Category:** {quote['category']}
- **Scope Size:** {quote['units_requested']} {quote['unit_name']} (Includes {quote['base_units_included']} base units)
- **Turnaround SLA:** {quote['estimated_turnaround_days']} Business Days {'(⚡ Expedited Rush)' if quote['expedited'] else ''}

---

## 💰 Investment Breakdown
| Line Item | Scope Details | Amount (USD) |
|---|---|---|
| **Base Service Fee** | Standard assessment with {quote['base_units_included']} {quote['unit_name']} | ${quote['base_price_usd']:,.2f} |
| **Scope Surcharge** | {quote['extra_units']} additional {quote['unit_name']} | ${quote['scope_surcharge_usd']:,.2f} |
| **Rush Surcharge** | {'35% Expedited Turnaround' if quote['expedited'] else 'None'} | ${quote['expedited_fee_usd']:,.2f} |
| **Dedicated Retest Voucher** | {'30-day formal verification pass' if quote['retest_addon'] else 'Standard re-scan only'} | ${quote['retest_fee_usd']:,.2f} |
| **TOTAL INVESTMENT** | **Net Deliverable Total** | **${quote['total_price_usd']:,.2f}{recurring_label}** |

---

## 🔒 Enterprise Rules of Engagement & Guardrails
1. **Written Authorization Required:** Testing begins only upon mutual signature of SOW-{quote['service_id'][-3:]}.
2. **Lab-First & Read-Only Testing:** Zero disruption to live production traffic. Safe, non-destructive proof-of-concept verification.
3. **Multi-Agent False Positive Triage:** All scanner outputs are triaged by senior AI agents to filter out non-exploitable noise.
4. **Zero Data Exfiltration:** Complete adherence to client confidentiality and data protection standards.
"""
        return proposal

def main():
    parser = argparse.ArgumentParser(description="CyberSec Pricing & Scope Auto-Quoting CLI")
    parser.add_argument("--service", choices=list(SERVICE_CATALOG.keys()), help="Service SKU ID (e.g. VA-001)")
    parser.add_argument("--units", type=int, help="Number of target units (IPs, roles, frameworks, LOC, etc.)")
    parser.add_argument("--client", default="Acme Enterprise", help="Client or prospect business name")
    parser.add_argument("--expedited", action="store_true", help="Apply 35% rush turnaround multiplier")
    parser.add_argument("--retest", action="store_true", help="Include dedicated 30-day verification retest voucher")
    parser.add_argument("--export", help="Output proposal markdown path")
    parser.add_argument("--catalog", action="store_true", help="Print entire service catalog pricing matrix")

    args = parser.parse_args()
    calc = CyberSecPricingCalculator()

    if args.catalog or (len(sys.argv) == 1):
        print("\n==========================================================================================")
        print("          🛡️ TECHSTARZ 101 CYBERSECURITY OPERATIONS — SERVICE PRICING MATRIX              ")
        print("==========================================================================================")
        print(f"{'SKU':<12} | {'Service Name':<38} | {'Base Price':<11} | {'Unit Basis':<20}")
        print("-" * 90)
        for sku, item in SERVICE_CATALOG.items():
            price_str = f"${item['base_price']:,.0f}" + ("/mo" if item.get("is_recurring") else "")
            unit_str = f"{item['base_units']} {item['unit_name']}"
            print(f"{sku:<12} | {item['name']:<38} | {price_str:<11} | {unit_str:<20}")
        print("\nRun with --service <SKU> --units <count> to calculate an instant quote.\n")
        if not args.service:
            return

    service_id = args.service or "VA-001"
    units = args.units or SERVICE_CATALOG[service_id]["base_units"]

    quote = calc.calculate_quote(
        service_id=service_id,
        units=units,
        client_name=args.client,
        expedited=args.expedited,
        retest_addon=args.retest
    )

    proposal = calc.format_proposal(quote)
    print("\n" + proposal)
    print(f"📊 AGENCY PROFIT METRICS:")
    print(f"   • Total Price to Client: ${quote['total_price_usd']:,.2f}")
    print(f"   • Internal Delivery Cost: ${quote['internal_metrics']['total_internal_cost_usd']:,.2f}")
    print(f"   • Projected Gross Profit: ${quote['internal_metrics']['gross_profit_usd']:,.2f} ({quote['internal_metrics']['profit_margin_pct']}% Margin)\n")

    if args.export:
        out_path = Path(args.export)
        out_path.parent.mkdir(parents=True, exist_ok=True)
        with open(out_path, "w", encoding="utf-8") as f:
            f.write(proposal)
        print(f"✅ Client proposal successfully saved to: {out_path}")

if __name__ == "__main__":
    main()
