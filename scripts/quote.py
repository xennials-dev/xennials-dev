#!/usr/bin/env python3
"""
quote.py — Granular SOW Pricing Calculator for 10 Cybersecurity Services.
Outputs structured JSON and human-readable quote summaries for SOW generation.
"""

from __future__ import annotations

import argparse
import json
import sys
from typing import Any, Dict, List

def calculate_va_001(args: argparse.Namespace) -> Dict[str, Any]:
    ips = getattr(args, "ips", 16) or 16
    auth = getattr(args, "authenticated", False)
    base_price = 1500.0
    lines = [{"label": "Vulnerability Assessment (Base up to 16 IPs)", "amount": base_price, "note": "Standard scan & triage"}]

    extra_ips = max(0, ips - 16)
    if extra_ips > 0:
        extra_fee = extra_ips * 45.0
        lines.append({"label": f"Additional Scope ({extra_ips} IPs @ $45/IP)", "amount": extra_fee, "note": None})

    if auth:
        lines.append({"label": "Authenticated Scanning Protocol", "amount": 350.0, "note": "Credentialed host inspection"})

    warnings = []
    if ips > 100:
        warnings.append("Scope exceeds 100 IPs; multi-segment scan routing required.")

    total = sum(l["amount"] for l in lines)
    return {
        "service_id": "VA-001",
        "service_name": "Vulnerability Assessment",
        "currency": "USD",
        "total": round(total, 2),
        "lines": lines,
        "warnings": warnings,
        "retest_days": 30
    }

def calculate_pt_web_002(args: argparse.Namespace) -> Dict[str, Any]:
    roles = getattr(args, "roles", 1) or 1
    endpoints = getattr(args, "endpoints", 20) or 20
    api = getattr(args, "api", False)
    auth_complexity = getattr(args, "auth_complexity", "standard")

    base_price = 3500.0
    lines = [{"label": "Web App Penetration Test (Base: 1 App URL, 1 Role)", "amount": base_price, "note": "OWASP Top 10 + Logic"}]

    extra_roles = max(0, roles - 1)
    if extra_roles > 0:
        lines.append({"label": f"Additional User Roles ({extra_roles} roles @ $600/role)", "amount": extra_roles * 600.0, "note": None})

    extra_endpoints = max(0, endpoints - 50)
    if extra_endpoints > 0:
        lines.append({"label": f"Extended API/Endpoint Scope ({extra_endpoints} endpoints)", "amount": extra_endpoints * 25.0, "note": None})

    if api:
        lines.append({"label": "REST/GraphQL API Surface Testing", "amount": 750.0, "note": "Schema & parameter fuzzing"})

    if auth_complexity in ["sso", "saml", "oauth", "mfa"]:
        lines.append({"label": f"Complex Authentication ({auth_complexity.upper()}) Assessment", "amount": 500.0, "note": "Token & session state audit"})

    warnings = ["Production testing requires written authorization and technical POC on standby."]
    total = sum(l["amount"] for l in lines)
    return {
        "service_id": "PT-WEB-002",
        "service_name": "Web Application Penetration Test",
        "currency": "USD",
        "total": round(total, 2),
        "lines": lines,
        "warnings": warnings,
        "retest_days": 30
    }

def calculate_pt_net_003(args: argparse.Namespace) -> Dict[str, Any]:
    hosts = getattr(args, "hosts", 32) or 32
    ad = getattr(args, "ad", False)
    cloud = getattr(args, "cloud", False)

    base_price = 4000.0
    lines = [{"label": "Network Penetration Test (Base up to 32 Hosts)", "amount": base_price, "note": "External/Internal Perimeter"}]

    extra_hosts = max(0, hosts - 32)
    if extra_hosts > 0:
        lines.append({"label": f"Additional Host Scope ({extra_hosts} hosts @ $50/host)", "amount": extra_hosts * 50.0, "note": None})

    if ad:
        lines.append({"label": "Active Directory / Kerberos Exploitation Analysis", "amount": 1200.0, "note": "Domain trust & privilege escalation"})

    if cloud:
        lines.append({"label": "Cloud Infrastructure & IAM Boundary Validation", "amount": 1000.0, "note": "AWS/Azure/GCP environment audit"})

    warnings = ["Per-hop approval strictly enforced for any lateral movement."]
    total = sum(l["amount"] for l in lines)
    return {
        "service_id": "PT-NET-003",
        "service_name": "Network Penetration Test",
        "currency": "USD",
        "total": round(total, 2),
        "lines": lines,
        "warnings": warnings,
        "retest_days": 30
    }

def calculate_rf_004(args: argparse.Namespace) -> Dict[str, Any]:
    aps = getattr(args, "aps", 5) or 5
    sites = getattr(args, "sites", 1) or 1
    ble_zigbee = getattr(args, "ble_zigbee", False)
    sdr = getattr(args, "sdr", False)
    onsite_days = getattr(args, "onsite_days", 1) or 1

    base_price = 2500.0
    lines = [{"label": "Wireless/RF Security Assessment (Base: 1 Site, Up to 10 APs)", "amount": base_price, "note": "802.11a/b/g/n/ac/ax"}]

    extra_sites = max(0, sites - 1)
    if extra_sites > 0:
        lines.append({"label": f"Additional Site Facilities ({extra_sites} sites @ $1,200/site)", "amount": extra_sites * 1200.0, "note": None})

    extra_aps = max(0, aps - 10)
    if extra_aps > 0:
        lines.append({"label": f"Extended Access Point Density ({extra_aps} APs @ $60/AP)", "amount": extra_aps * 60.0, "note": None})

    if ble_zigbee:
        lines.append({"label": "BLE & Zigbee Wireless Sniffing", "amount": 650.0, "note": "Characteristic write & pairing audit"})

    if sdr:
        lines.append({"label": "SDR Sub-GHz Radio Analysis (Key Fobs / Transmitters)", "amount": 800.0, "note": "Signal replay & rolling code check"})

    extra_days = max(0, onsite_days - 2)
    if extra_days > 0:
        lines.append({"label": f"Additional On-Site Survey Days ({extra_days} days)", "amount": extra_days * 950.0, "note": None})

    warnings = ["FCC/Jurisdiction compliance verified prior to active transmission tests."]
    total = sum(l["amount"] for l in lines)
    return {
        "service_id": "RF-004",
        "service_name": "Wireless / RF Security Assessment",
        "currency": "USD",
        "total": round(total, 2),
        "lines": lines,
        "warnings": warnings,
        "retest_days": 0
    }

def calculate_comp_005(args: argparse.Namespace) -> Dict[str, Any]:
    frameworks = getattr(args, "frameworks", 1) or 1
    evidence_auto = getattr(args, "evidence_automation", False)

    base_price = 2000.0
    lines = [{"label": "Compliance Gap Assessment (Primary Framework)", "amount": base_price, "note": "SOC 2, ISO 27001, HIPAA, or PCI"}]

    extra_frameworks = max(0, frameworks - 1)
    if extra_frameworks > 0:
        lines.append({"label": f"Additional Frameworks ({extra_frameworks} @ $1,500/framework)", "amount": extra_frameworks * 1500.0, "note": "Cross-mapped controls"})

    if evidence_auto:
        lines.append({"label": "Automated Evidence Collector Integration", "amount": 750.0, "note": "Automated pipeline & config grabbers"})

    warnings = ["Advisory assessment only; does not replace final certification by accredited CPA/CISO auditor."]
    total = sum(l["amount"] for l in lines)
    return {
        "service_id": "COMP-005",
        "service_name": "Compliance Gap Assessment",
        "currency": "USD",
        "total": round(total, 2),
        "lines": lines,
        "warnings": warnings,
        "retest_days": 0
    }

def calculate_mssp_006(args: argparse.Namespace) -> Dict[str, Any]:
    tier = getattr(args, "tier", "basic") or "basic"
    assets = getattr(args, "assets", 5) or 5

    tier_pricing = {"basic": 499.0, "pro": 999.0, "enterprise": 1499.0}
    tier_limits = {"basic": 5, "pro": 25, "enterprise": 100}

    base_price = tier_pricing.get(tier.lower(), 499.0)
    included_assets = tier_limits.get(tier.lower(), 5)

    lines = [{"label": f"MSSP-Lite 24/7 Monitoring ({tier.upper()} Tier, up to {included_assets} Assets)", "amount": base_price, "note": "Wazuh SIEM + Suricata"}]

    extra_assets = max(0, assets - included_assets)
    if extra_assets > 0:
        lines.append({"label": f"Additional Monitored Assets ({extra_assets} assets @ $25/asset/mo)", "amount": extra_assets * 25.0, "note": None})

    warnings = ["Recurring monthly subscription. Term: 12 months with 30-day cancellation."]
    total = sum(l["amount"] for l in lines)
    return {
        "service_id": "MSSP-006",
        "service_name": "Continuous Security Monitoring (MSSP-Lite)",
        "currency": "USD",
        "total": round(total, 2),
        "lines": lines,
        "warnings": warnings,
        "retest_days": 0
    }

def calculate_ir_007(args: argparse.Namespace) -> Dict[str, Any]:
    fast_response = getattr(args, "fast_response", False)
    base_price = 750.0
    lines = [{"label": "Incident Response Standby Retainer (Monthly)", "amount": base_price, "note": "Includes 2 banked emergency hours"}]

    if fast_response:
        lines.append({"label": "Priority Rapid Response SLA (<15 Minute Dispatch)", "amount": 400.0, "note": "24/7 dedicated escalation channel"})

    warnings = ["Active forensic hours beyond banked allocation billed at $250/hour in 15-minute increments."]
    total = sum(l["amount"] for l in lines)
    return {
        "service_id": "IR-007",
        "service_name": "Incident Response Retainer",
        "currency": "USD",
        "total": round(total, 2),
        "lines": lines,
        "warnings": warnings,
        "retest_days": 0
    }

def calculate_phish_008(args: argparse.Namespace) -> Dict[str, Any]:
    employees = getattr(args, "employees", 100) or 100
    campaign_weeks = getattr(args, "campaign_weeks", 4) or 4

    base_price = 1200.0
    lines = [{"label": "Phishing Simulation & Awareness (Quarterly Baseline: 100 Seats)", "amount": base_price, "note": "GoPhish + Micro-trainings"}]

    extra_employees = max(0, employees - 100)
    if extra_employees > 0:
        lines.append({"label": f"Additional Employee Seats ({extra_employees} seats @ $4/seat)", "amount": extra_employees * 4.0, "note": None})

    extra_weeks = max(0, campaign_weeks - 4)
    if extra_weeks > 0:
        lines.append({"label": f"Extended Campaign Duration ({extra_weeks} weeks @ $250/week)", "amount": extra_weeks * 250.0, "note": None})

    warnings = ["Strictly educational. No real credentials captured or stored."]
    total = sum(l["amount"] for l in lines)
    return {
        "service_id": "PHISH-008",
        "service_name": "Phishing Simulation & Awareness",
        "currency": "USD",
        "total": round(total, 2),
        "lines": lines,
        "warnings": warnings,
        "retest_days": 0
    }

def calculate_code_009(args: argparse.Namespace) -> Dict[str, Any]:
    loc = getattr(args, "loc", 50000) or 50000
    languages = getattr(args, "languages", 1) or 1
    iac_review = getattr(args, "iac_review", False)

    base_price = 2000.0
    lines = [{"label": "Secure Code Review (Base up to 50k LOC, 1 Language)", "amount": base_price, "note": "Semgrep + SAST + AI Manual Review"}]

    extra_loc = max(0, loc - 50000)
    if extra_loc > 0:
        lines.append({"label": f"Extended Codebase Scope ({extra_loc:,} LOC @ $0.02/LOC)", "amount": extra_loc * 0.02, "note": None})

    extra_lang = max(0, languages - 1)
    if extra_lang > 0:
        lines.append({"label": f"Multi-Language Stacks ({extra_lang} extra languages @ $500/lang)", "amount": extra_lang * 500.0, "note": None})

    if iac_review:
        lines.append({"label": "Infrastructure-as-Code (Terraform/K8s/Docker) Audit", "amount": 750.0, "note": "Misconfiguration & secret scan"})

    warnings = ["Code review performed locally or on client-approved environment with zero external retention."]
    total = sum(l["amount"] for l in lines)
    return {
        "service_id": "CODE-009",
        "service_name": "Secure Code Review",
        "currency": "USD",
        "total": round(total, 2),
        "lines": lines,
        "warnings": warnings,
        "retest_days": 0
    }

def calculate_iot_010(args: argparse.Namespace) -> Dict[str, Any]:
    devices = getattr(args, "devices", 10) or 10
    firmware_ext = getattr(args, "firmware_extraction", False)
    cloud_app = getattr(args, "cloud_app", False)
    protocols = getattr(args, "protocols", 1) or 1

    base_price = 2800.0
    lines = [{"label": "IoT & Smart Device Security Assessment (Base: 10 Devices)", "amount": base_price, "note": "Traffic capture & protocol analysis"}]

    extra_devices = max(0, devices - 10)
    if extra_devices > 0:
        lines.append({"label": f"Additional Connected Devices ({extra_devices} units @ $180/unit)", "amount": extra_devices * 180.0, "note": None})

    if firmware_ext:
        lines.append({"label": "Firmware Extraction & Binwalk Reverse Engineering", "amount": 950.0, "note": "Cryptographic key & CVE extraction"})

    if cloud_app:
        lines.append({"label": "Companion Mobile/Cloud API Endpoint Audit", "amount": 850.0, "note": "Telemetry & MQTT/WebSocket audit"})

    extra_proto = max(0, protocols - 2)
    if extra_proto > 0:
        lines.append({"label": f"Multi-Protocol Telemetry ({extra_proto} additional protocols)", "amount": extra_proto * 400.0, "note": None})

    warnings = ["Zero-brick guarantee: no destructive physical alteration or irreversible flashing."]
    total = sum(l["amount"] for l in lines)
    return {
        "service_id": "IOT-010",
        "service_name": "IoT / Smart Device Security Assessment",
        "currency": "USD",
        "total": round(total, 2),
        "lines": lines,
        "warnings": warnings,
        "retest_days": 0
    }

DISPATCHER = {
    "VA-001": calculate_va_001,
    "PT-WEB-002": calculate_pt_web_002,
    "PT-NET-003": calculate_pt_net_003,
    "RF-004": calculate_rf_004,
    "COMP-005": calculate_comp_005,
    "MSSP-006": calculate_mssp_006,
    "IR-007": calculate_ir_007,
    "PHISH-008": calculate_phish_008,
    "CODE-009": calculate_code_009,
    "IOT-010": calculate_iot_010,
}

def main():
    parser = argparse.ArgumentParser(description="CyberSec Scope-Based Quote Engine")
    parser.add_argument("--service", required=True, choices=list(DISPATCHER.keys()), help="Service SKU ID")
    parser.add_argument("--json", action="store_true", help="Output pure JSON (for pipelines)")

    # Scope parameters
    parser.add_argument("--ips", type=int, default=None)
    parser.add_argument("--authenticated", action="store_true")
    parser.add_argument("--roles", type=int, default=None)
    parser.add_argument("--endpoints", type=int, default=None)
    parser.add_argument("--api", action="store_true")
    parser.add_argument("--auth_complexity", type=str, default="standard")
    parser.add_argument("--hosts", type=int, default=None)
    parser.add_argument("--ad", action="store_true")
    parser.add_argument("--cloud", action="store_true")
    parser.add_argument("--aps", type=int, default=None)
    parser.add_argument("--sites", type=int, default=None)
    parser.add_argument("--ble_zigbee", action="store_true")
    parser.add_argument("--sdr", action="store_true")
    parser.add_argument("--onsite_days", type=int, default=None)
    parser.add_argument("--frameworks", type=int, default=None)
    parser.add_argument("--evidence_automation", action="store_true")
    parser.add_argument("--tier", type=str, default="basic")
    parser.add_argument("--assets", type=int, default=None)
    parser.add_argument("--fast_response", action="store_true")
    parser.add_argument("--employees", type=int, default=None)
    parser.add_argument("--campaign_weeks", type=int, default=None)
    parser.add_argument("--loc", type=int, default=None)
    parser.add_argument("--languages", type=int, default=None)
    parser.add_argument("--iac_review", action="store_true")
    parser.add_argument("--devices", type=int, default=None)
    parser.add_argument("--firmware_extraction", action="store_true")
    parser.add_argument("--cloud_app", action="store_true")
    parser.add_argument("--protocols", type=int, default=None)

    args = parser.parse_args()
    fn = DISPATCHER[args.service]
    quote_data = fn(args)

    if args.json:
        print(json.dumps(quote_data, indent=2))
    else:
        print(f"\nQuote for {quote_data['service_name']} ({quote_data['service_id']})")
        print(f"Total: {quote_data['currency']} ${quote_data['total']:,.2f}")
        print("-" * 50)
        for line in quote_data["lines"]:
            note_str = f" ({line['note']})" if line.get("note") else ""
            print(f"• {line['label']}: ${line['amount']:,.2f}{note_str}")
        if quote_data.get("warnings"):
            print("\nWarnings:")
            for w in quote_data["warnings"]:
                print(f"⚠ {w}")

if __name__ == "__main__":
    main()
