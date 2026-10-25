#!/usr/bin/env python3
"""
growth_agent.py — Autonomous Client Acquisition & Growth Agent for TechStarz 101 AI Agency.

Capabilities:
  1. Proactive Outbound Prospecting:
     - Runs scripts/prospector.js with financial loss calculation
     - Automatically creates out/leads/{lead_id}/lead.json
     - Automatically triggers scripts/lead_to_quote.py to compute quote and render SOW
     - Automatically drafts or dispatches customized cold emails via scripts/send_email.py
  2. Batch Prospecting Pipeline:
     - Scans benchmark target verticals (Fintech, Healthtech, Logistics, E-commerce)
     - Generates personalized audits and queue-ready email proposals
  3. Upwork Project Catalog Deployment Engine:
     - Generates complete field-by-field copy for Step 1 (Overview) through Step 5 (Description/Pricing)
     - Emits out/upwork/catalog_VA-001.md and out/upwork/catalog_VA-001.json for 1-click publishing
  4. Upwork Proposal Bidding Engine:
     - Synthesizes high-converting, evidence-based cover letters for active client job postings

Usage:
  python scripts/growth_agent.py --prospect --company "Meridian Health Logistics" --service cyber_va --domain "meridianhl.com" --auto-quote --auto-email
  python scripts/growth_agent.py --batch-run
  python scripts/growth_agent.py --upwork-catalog
  python scripts/growth_agent.py --upwork-proposal --job-text "Looking for security pentest on our Node/React app"
"""

from __future__ import annotations

import argparse
import json
import os
import subprocess
import sys
from datetime import datetime, timezone
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
OUT_DIR = ROOT / "out"
LEADS_DIR = OUT_DIR / "leads"
UPWORK_DIR = OUT_DIR / "upwork"
AUDIT_LOG = OUT_DIR / "audit.log"


def _now() -> str:
    return datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")


def _audit(msg: str) -> None:
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    with AUDIT_LOG.open("a", encoding="utf-8") as f:
        f.write(f"{_now()}\tgrowth_agent\t{msg}\n")


def run_prospector(company: str, service: str = "cyber_va", domain: str | None = None,
                   contact: str | None = None, hosts: int = 25) -> Path:
    """Run node scripts/prospector.js with --emit-lead."""
    clean_id = "".join(c if c.isalnum() or c == "-" else "-" for c in company.lower().replace(" ", "-")).strip("-")
    target_domain = domain or f"{clean_id}.com"
    target_contact = contact or f"security@{target_domain}"

    cmd = [
        "node",
        str(ROOT / "scripts" / "prospector.js"),
        "--service", service,
        "--company", company,
        "--domain", target_domain,
        "--contact", target_contact,
        "--hosts", str(hosts),
        "--emit-lead"
    ]

    print(f"🚀 [Growth Agent] Running autonomous prospector for '{company}'...")
    res = subprocess.run(cmd, cwd=str(ROOT), capture_output=True, text=True)
    if res.returncode != 0:
        print(f"❌ prospector.js failed:\n{res.stderr}", file=sys.stderr)
        raise RuntimeError("prospector execution failed")

    print(res.stdout)
    lead_file = LEADS_DIR / clean_id / "lead.json"
    if not lead_file.exists():
        raise FileNotFoundError(f"Expected lead file not generated at {lead_file}")

    _audit(f"prospect_created lead_id={clean_id} company='{company}' service={service}")
    return lead_file


def run_quote_pipeline(lead_file: Path) -> dict:
    """Trigger lead_to_quote.py on the lead.json."""
    print(f"⚙️ [Growth Agent] Orchestrating SOW & Quote pipeline for {lead_file.name}...")
    cmd = [sys.executable, str(ROOT / "scripts" / "lead_to_quote.py"), str(lead_file), "--offline"]
    res = subprocess.run(cmd, cwd=str(ROOT), capture_output=True, text=True)
    if res.returncode != 0:
        print(f"❌ lead_to_quote.py failed:\n{res.stderr}", file=sys.stderr)
        raise RuntimeError("lead_to_quote execution failed")

    print(res.stdout)
    with lead_file.open("r", encoding="utf-8") as f:
        lead_data = json.load(f)

    lead_id = lead_data.get("lead_id", "unnamed")
    _audit(f"quote_generated lead_id={lead_id}")
    return lead_data


def dispatch_outbound_email(lead_id: str, live: bool = False) -> dict:
    """Trigger scripts/send_email.py for the lead."""
    print(f"📨 [Growth Agent] Dispatching outbound personalized proposal for {lead_id}...")
    cmd = [sys.executable, str(ROOT / "scripts" / "send_email.py"), "--lead-id", lead_id]
    if live:
        cmd.append("--send")

    res = subprocess.run(cmd, cwd=str(ROOT), capture_output=True, text=True)
    print(res.stdout)
    if res.returncode != 0:
        print(f"❌ send_email.py failed:\n{res.stderr}", file=sys.stderr)
        raise RuntimeError("send_email execution failed")

    _audit(f"outbound_email_dispatched lead_id={lead_id} live={live}")
    return {"status": "dispatched", "lead_id": lead_id, "live": live}


def run_batch_prospecting(live: bool = False) -> list[dict]:
    """Autonomous batch prospecting run across target enterprise verticals."""
    targets = [
        {
            "company": "Apex Fintech Systems",
            "service": "cyber_va",
            "domain": "apexfintechsys.com",
            "contact": "ciso@apexfintechsys.com",
            "hosts": 42
        },
        {
            "company": "Kestrel Health Cloud",
            "service": "cyber_pentest",
            "domain": "kestrelhealth.io",
            "contact": "security@kestrelhealth.io",
            "hosts": 15
        },
        {
            "company": "Vanguard Global Freight",
            "service": "cyber_va",
            "domain": "vanguardglobalfreight.com",
            "contact": "it-ops@vanguardglobalfreight.com",
            "hosts": 65
        }
    ]

    results = []
    print("\n" + "=" * 70)
    print("🤖 TECHSTARZ 101 — AUTONOMOUS GROWTH AGENT PROSPECTING BATCH")
    print("=" * 70)

    for target in targets:
        print(f"\n--- Processing Target: {target['company']} ---")
        lead_file = run_prospector(
            company=target["company"],
            service=target["service"],
            domain=target["domain"],
            contact=target["contact"],
            hosts=target["hosts"]
        )
        lead_data = run_quote_pipeline(lead_file)
        dispatch_res = dispatch_outbound_email(lead_data["lead_id"], live=live)
        results.append({
            "company": target["company"],
            "lead_id": lead_data["lead_id"],
            "dispatch": dispatch_res
        })

    print("\n✅ Autonomous Batch Run Completed Successfully!")
    return results


def deploy_upwork_catalog() -> dict:
    """Generate ready-to-paste Upwork Project Catalog deployment collateral."""
    UPWORK_DIR.mkdir(parents=True, exist_ok=True)

    catalog_data = {
        "step_1_overview": {
            "title_prefix": "You will get ",
            "title_body": "a comprehensive security vulnerability assessment and audit report",
            "full_title": "You will get a comprehensive security vulnerability assessment and audit report",
            "category_path": "IT & Networking > Information Security & Compliance > Vulnerability Assessment & Penetration Testing",
            "project_attributes": {
                "service_type": "Vulnerability Assessment",
                "deliverable_formats": ["PDF Audit Report", "Executive Summary Presentation", "Remediation Spreadsheet (CSV/XLSX)", "JSON CVE Export"],
                "target_environments": ["Web Applications", "Cloud Infrastructure (AWS/GCP/Azure)", "External Network Perimeter", "API Endpoints"]
            },
            "search_tags": [
                "vulnerability-assessment",
                "penetration-testing",
                "cybersecurity",
                "security-audit",
                "owasp"
            ]
        },
        "step_2_pricing": {
            "tier_1_starter": {
                "name": "Perimeter Essentials",
                "price_usd": 950,
                "delivery_days": 3,
                "revisions": 1,
                "scope": "Up to 10 Public IP/Subdomain Assets",
                "features": [
                    "Automated Nmap & OpenVAS / Nuclei Full Scan",
                    "False-Positive Triage & Verification",
                    "Executive Summary PDF (Clean, C-Suite Ready)",
                    "Priority Vulnerability Ranking (CVSS v3.1)"
                ]
            },
            "tier_2_standard": {
                "name": "Full Enterprise Perimeter",
                "price_usd": 1450,
                "delivery_days": 5,
                "revisions": 2,
                "scope": "Up to 30 Public IP/Subdomain Assets + Web APIs",
                "features": [
                    "Everything in Starter Tier",
                    "Full SSL/TLS Cipher & Header Hardening Review",
                    "OWASP API Top 10 Surface Analysis",
                    "30-Day Prioritized Engineer Remediation Roadmap",
                    "Cryptographically Sealed Zero-Knowledge Delivery Portal",
                    "Free 30-Day Fix Verification Retest"
                ]
            },
            "tier_3_advanced": {
                "name": "Comprehensive Multi-Cloud & Web Pentest",
                "price_usd": 2200,
                "delivery_days": 7,
                "revisions": 3,
                "scope": "Up to 75 Assets / Full Multi-Tenant Scope",
                "features": [
                    "Everything in Standard Tier",
                    "Manual Exploit Validation & Reproducible PoC Scripts",
                    "Zero-Downtime Safe Scan Guarantee",
                    "1-on-1 45-Minute Executive Debrief & Engineer Q&A Call",
                    "Official Letter of Attestation for Clients & Insurers"
                ]
            }
        },
        "step_3_gallery": {
            "recommended_cover_image": "C:/Users/tee/.gemini/antigravity-ide/brain/4f2f197d-c4bf-496e-b4d1-fc9f585bab2e/upwork_project_catalog_cover_1792843672711.jpg",
            "aspect_ratio": "16:9 (1280x720 or 1920x1080)",
            "headline_text": "Enterprise Security Vulnerability Assessment & 30-Day Remediation Plan"
        },
        "step_4_process": {
            "steps": [
                {
                    "step_number": 1,
                    "title": "Scope Confirmation & Authorization",
                    "description": "Client provides in-scope domain(s), IPs, and signs our digital Scope Authorization Token before any scanning begins."
                },
                {
                    "step_number": 2,
                    "title": "Non-Destructive Enumeration & Scanning",
                    "description": "Our red team agents run rate-limited Nmap, OpenVAS, and Nuclei scans against the authorized perimeter."
                },
                {
                    "step_number": 3,
                    "title": "AI-Accelerated Triage & False-Positive Elimination",
                    "description": "Our senior analysts manually verify each finding, eliminating scanner noise and scoring true business risk."
                },
                {
                    "step_number": 4,
                    "title": "Cryptographic Delivery & Debrief",
                    "description": "Client receives SHA-256 sealed deliverable package through our encrypted delivery hub, plus scheduling for the included retest."
                }
            ]
        },
        "step_5_description_and_faqs": {
            "project_summary": (
                "Protect your revenue, compliance status, and customer trust with an enterprise-grade "
                "Security Vulnerability Assessment conducted by TechStarz 101 AI Agency. We combine "
                "industry-standard open-source auditing engines (OpenVAS, Nmap, Nuclei, OWASP ZAP) with "
                "rigorous human-in-the-loop analyst triage to eliminate false positives and give your engineering "
                "team a concrete, prioritized 30-day remediation roadmap."
            ),
            "client_requirements": [
                "1. Authorized domains, subdomains, or IP ranges in scope.",
                "2. Written authorization confirming ownership or explicit testing rights.",
                "3. Technical contact for emergency escalations during the testing window."
            ],
            "faqs": [
                {
                    "question": "Will your scans cause downtime or disrupt my production users?",
                    "answer": "No. All scanning activities are strictly rate-limited and non-destructive. We do not perform denial-of-service (DoS) or destructive payloads unless explicitly requested in a dedicated staging environment."
                },
                {
                    "question": "What happens after we fix the discovered vulnerabilities?",
                    "answer": "Every Standard and Advanced tier engagement includes a complimentary retest within 30 days of deliverable release to verify that all patches were applied successfully."
                },
                {
                    "question": "Do you provide proof of completion for compliance or cybersecurity insurance?",
                    "answer": "Yes. We issue an official Executive Attestation Letter and cryptographically signed delivery manifest suitable for SOC 2, ISO 27001, PCI-DSS auditors, and cyber insurers."
                }
            ]
        }
    }

    # Write JSON and Markdown outputs
    json_path = UPWORK_DIR / "catalog_VA-001.json"
    md_path = UPWORK_DIR / "catalog_VA-001.md"

    json_path.write_text(json.dumps(catalog_data, indent=2), encoding="utf-8")

    md_content = f"""# Upwork Project Catalog Deployment Guide: VA-001
**Service**: Automated Security Vulnerability Assessment & Audit Report
**Generated By**: Autonomous Growth Agent (TechStarz 101 AI Agency)
**Generated Date**: {datetime.now().strftime("%B %d, %Y")}

---

## 📌 STEP 1: OVERVIEW (Active Screen)

### Project Title:
```text
{catalog_data['step_1_overview']['title_body']}
```
*(Combined result shown to clients: **{catalog_data['step_1_overview']['full_title']}**)*

### Category:
- Primary: **IT & Networking**
- Subcategory: **Information Security & Compliance**
- Specialty: **Vulnerability Assessment & Penetration Testing**

### Search Tags (Copy all 5):
`{", ".join(catalog_data['step_1_overview']['search_tags'])}`

---

## 💰 STEP 2: PRICING TIERS

| Setting | Tier 1: Starter | Tier 2: Standard (Recommended) | Tier 3: Advanced |
|---|---|---|---|
| **Tier Name** | {catalog_data['step_2_pricing']['tier_1_starter']['name']} | {catalog_data['step_2_pricing']['tier_2_standard']['name']} | {catalog_data['step_2_pricing']['tier_3_advanced']['name']} |
| **Price** | **${catalog_data['step_2_pricing']['tier_1_starter']['price_usd']}** | **${catalog_data['step_2_pricing']['tier_2_standard']['price_usd']}** | **${catalog_data['step_2_pricing']['tier_3_advanced']['price_usd']}** |
| **Delivery Time** | {catalog_data['step_2_pricing']['tier_1_starter']['delivery_days']} days | {catalog_data['step_2_pricing']['tier_2_standard']['delivery_days']} days | {catalog_data['step_2_pricing']['tier_3_advanced']['delivery_days']} days |
| **Revisions** | 1 | 2 | 3 |
| **Asset Scope** | Up to 10 Assets | Up to 30 Assets | Up to 75 Assets |
| **30-Day Retest** | Optional add-on | **Included** | **Included** |

---

## 🖼️ STEP 3: GALLERY

- **Cover Image File**:
  `{catalog_data['step_3_gallery']['recommended_cover_image']}`
- **Dimensions**: 16:9 widescreen format

---

## 🔄 STEP 4: PROCESS (Step-by-step)
"""
    for s in catalog_data["step_4_process"]["steps"]:
        md_content += f"\n**Step {s['step_number']}: {s['title']}**\n{s['description']}\n"

    md_content += f"""
---

## 📝 STEP 5: PROJECT DESCRIPTION & FAQS

### Project Summary:
{catalog_data['step_5_description_and_faqs']['project_summary']}

### Client Requirements:
"""
    for req in catalog_data["step_5_description_and_faqs"]["client_requirements"]:
        md_content += f"{req}\n"

    md_content += "\n### Frequently Asked Questions (FAQs):\n"
    for faq in catalog_data["step_5_description_and_faqs"]["faqs"]:
        md_content += f"\n**Q: {faq['question']}**\n> {faq['answer']}\n"

    md_path.write_text(md_content, encoding="utf-8")

    print(f"✅ Upwork Catalog deployed to:\n   Markdown: {md_path}\n   JSON:     {json_path}")
    _audit("upwork_catalog_deployed SKU=VA-001")
    return catalog_data


def generate_upwork_proposal(job_text: str) -> str:
    """Generate high-converting Upwork job proposal based on job description."""
    proposal = f"""Hi there,

I reviewed your security requirements regarding:
> "{job_text.strip()[:180]}..."

At TechStarz 101 AI Agency, we specialize in high-precision, zero-false-positive security assessments and penetration tests that deliver actionable engineering roadmaps rather than bloated scanner dumps.

Here is how we would approach your engagement:

1. **Pre-Flight Scoping & Authorization**: We establish authorized asset boundaries and testing windows under a formal Scope Authorization Token.
2. **Multi-Vector Scanning**: Using industry-standard engines (OpenVAS, Nuclei, Nmap, OWASP ZAP), our agents map exposed perimeters, outdated packages, misconfigured headers, and OWASP Top 10 vulnerabilities.
3. **Analyst Triage & Proof-of-Concept Validation**: We manually verify each finding, eliminating false positives and supplying reproducible curl/script PoCs.
4. **Actionable 30-Day Remediation Plan**: You receive an Executive PDF summary for stakeholders and a prioritized technical checklist for your developers.
5. **Complimentary 30-Day Retest**: After your team implements fixes, we re-verify all remediated endpoints at no additional charge.

All deliverables are cryptographically sealed with SHA-256 manifests and accessible through our secure client portal: https://techstarz101.com/deliver

We can initiate reconnaissance within 24 hours of scope authorization. Would you be open to an 8-minute briefing call this week to review your testing timeline?
👉 Book directly on Cal.com: https://cal.com/techstarz101/security-review

Best regards,

Terrance Fisher
Managing Director | TechStarz 101 AI Agency
contracts@techstarz101.com
"""
    proposal_file = UPWORK_DIR / "sample_proposal.md"
    UPWORK_DIR.mkdir(parents=True, exist_ok=True)
    proposal_file.write_text(proposal, encoding="utf-8")
    print(f"✅ Tailored Upwork Proposal written to: {proposal_file}")
    _audit("upwork_proposal_generated")
    return proposal


def main():
    parser = argparse.ArgumentParser(description="TechStarz 101 Autonomous Growth & Lead Generation Agent")
    parser.add_argument("--prospect", action="store_true", help="Run proactive prospector for a company")
    parser.add_argument("--company", type=str, default="Apex Logistics Corp", help="Company name to prospect")
    parser.add_argument("--service", type=str, default="cyber_va", help="Service key (cyber_va, cyber_pentest, listmonk, etc.)")
    parser.add_argument("--domain", type=str, default=None, help="Target domain")
    parser.add_argument("--contact", type=str, default=None, help="Target contact email")
    parser.add_argument("--hosts", type=int, default=25, help="Target asset count")
    parser.add_argument("--auto-quote", action="store_true", help="Automatically run lead_to_quote pipeline")
    parser.add_argument("--auto-email", action="store_true", help="Automatically trigger send_email.py")
    parser.add_argument("--live", action="store_true", help="Enable live email sending (defaults to safe dry-run)")
    parser.add_argument("--batch-run", action="store_true", help="Run batch proactive prospecting across verticals")
    parser.add_argument("--upwork-catalog", action="store_true", help="Deploy Upwork Project Catalog collateral for Step 1-6")
    parser.add_argument("--upwork-proposal", action="store_true", help="Generate Upwork proposal cover letter")
    parser.add_argument("--job-text", type=str, default="Looking for vulnerability assessment on web app", help="Job posting text")

    args = parser.parse_args()

    if args.upwork_catalog:
        deploy_upwork_catalog()
    elif args.upwork_proposal:
        print(generate_upwork_proposal(args.job_text))
    elif args.batch_run:
        run_batch_prospecting(live=args.live)
    elif args.prospect:
        lead_file = run_prospector(
            company=args.company,
            service=args.service,
            domain=args.domain,
            contact=args.contact,
            hosts=args.hosts
        )
        if args.auto_quote:
            lead_data = run_quote_pipeline(lead_file)
            if args.auto_email:
                dispatch_outbound_email(lead_data["lead_id"], live=args.live)
    else:
        # Default behavior: run upwork catalog deployment & preview proposal
        print("🤖 TechStarz 101 Autonomous Growth Agent initialized.")
        deploy_upwork_catalog()


if __name__ == "__main__":
    main()
