# 📜 TechStarz 101 AI Agency — Cybersecurity Master SOW & Rules of Engagement (RoE) Library

> **Legal Notice & Mandatory Pre-Engagement Guardrail:**  
> All security testing conducted by TechStarz 101 AI Agency and its autonomous security agents (CyberSec Ops) requires prior written execution of this Statement of Work (SOW) alongside a cryptographically validated Scope Authorization Token (`scope.json`). Testing outside authorized target parameters is strictly prohibited.

---

## 🏛️ Master Terms & Global Rules of Engagement (RoE)
*(Applies universally to all 10 service offerings)*

1. **Authorization & Legal Representation:** Client explicitly represents and warrants that it is the legal owner or authorized licensee of all target domains, IP addresses, subnets, cloud environments, application repositories, and hardware listed in the active Scope Exhibit.
2. **Standard of Testing (Lab-First Protocol):** All exploitation validation is performed in safe, isolated virtual machines (VirtualBox/KVM/QEMU) simulating the client's environment. In-production active testing is strictly restricted to non-destructive, read-only proof-of-concept (PoC) validation.
3. **Emergency Halt Protocol:** Client may immediately suspend testing at any time by triggering the designated Emergency Stop phrase or webhook. The agency maintains an active 24/7 incident hotline during testing windows.
4. **Data Handling & Confidentiality:** No client proprietary data, customer PII, or intellectual property is exfiltrated. Any discovered sensitive credentials are immediately masked, encrypted (AES-256), and destroyed upon delivery of the final report.
5. **False-Positive Triage Layer:** All scanner outputs (Nmap, OpenVAS, Nuclei, ZAP) undergo rigorous multi-agent triage and CVSS contextual scoring. Clients receive actionable remediation roadmaps, never raw scanner dumps.

---

## SOW-001: Vulnerability Assessment (SKU: VA-001)

### 1. Scope & Technical Boundary
- **Target Assets:** Up to 16 publicly reachable IP addresses or fully qualified domain names (FQDNs).
- **Scan Depth:** Full TCP/UDP port enumeration, service fingerprinting, and automated vulnerability vulnerability assessment (OpenVAS + Nuclei templates).
- **Exploitation:** Safe, read-only proof-of-concept validation on top 5 critical findings in an isolated lab clone.

### 2. Deliverables
1. **Executive Briefing (1 Page PDF):** High-level risk score, business impact, and executive summary.
2. **Technical Findings Ledger (CSV & PDF):** Full vulnerability inventory, CVE references, CVSS v3.1 scores, and false-positive triage status.
3. **Remediation Roadmap (Excel):** Prioritized 30/60/90-day action plan with specific patch instructions.
4. **Retest Voucher:** Complimentary single re-scan within 30 days of remediation.

### 3. Pricing & Turnaround
- **Investment:** $1,500 USD (Fixed Fee).
- **Timeline:** 5 Business Days from scope authorization.

---

## SOW-002: Web Application Penetration Test (SKU: PT-WEB-002)

### 1. Scope & Technical Boundary
- **Target Surface:** 1 Production or Staging Web Application URL (up to 3 authenticated user roles: Admin, Standard, Guest).
- **Methodology:** OWASP Web Security Testing Guide (WSTG v4.2) covering SQL Injection, XSS, SSRF, IDOR, Broken Authentication, Broken Access Control, and Logic Flaws.
- **Tools:** OWASP ZAP, Burp Suite / Caido proxies, sqlmap, custom Python fuzzers.

### 2. Deliverables
1. **OWASP Top 10 Technical Audit Report:** Detailed vulnerability descriptions, reproduction steps, HTTP request/response proofs.
2. **Developer Fix Guidance:** Copy-paste-ready code snippets and framework-specific mitigation recipes.
3. **Executive Presentation:** Risk overview slide deck for non-technical leadership.
4. **Verification Retest:** Full verification re-scan 30 days post-remediation.

### 3. Pricing & Turnaround
- **Investment:** $3,500 – $7,500 USD (based on dynamic endpoints and role count).
- **Timeline:** 10 Business Days.

---

## SOW-003: Network Infrastructure Penetration Test (SKU: PT-NET-003)

### 1. Scope & Technical Boundary
- **Target Surface:** External Perimeter (up to /27 CIDR - 32 IPs) OR Internal Network Segmentation (/24 subnet - 254 IPs).
- **Testing Approach:** Network reconnaissance, active directory/SMB enumeration, perimeter breach validation, and safe internal lateral movement.
- **Constraints:** Destructive actions, physical tampering, and unapproved credential stuffing are out of bounds.

### 2. Deliverables
1. **Attack-Path Narrative:** Step-by-step visual map tracing the initial foothold to internal crown jewels.
2. **MITRE ATT&CK Matrix Heatmap:** Explicit mapping of techniques observed and blocked.
3. **Network Hardening Architecture:** Firewall rule revisions (UFW/nftables/pfSense) and segmentation designs.
4. **Live Executive Debrief:** 45-minute video presentation and Q&A.

### 3. Pricing & Turnaround
- **Investment:** $4,000 – $9,000 USD.
- **Timeline:** 15 Business Days.

---

## SOW-004: Wireless & RF Security Assessment (SKU: RF-004)

### 1. Scope & Technical Boundary
- **Facility:** 1 Physical Office, Warehouse, or Data Center campus.
- **Spectrum Coverage:** 2.4 GHz & 5 GHz Wi-Fi (802.11a/b/g/n/ac/ax), Bluetooth Low Energy (BLE), Zigbee, and sub-1 GHz SDR captures (key fobs, RFID/NFC, IoT transmitters).
- **Tools:** Dragon OS, RTL-SDR v4, HackRF One, Kismet, Aircrack-ng, Gqrx.

### 2. Deliverables
1. **Wi-Fi Signal Heatmap & Rogue AP Audit:** Inventory of authorized vs unauthorized access points.
2. **WPA/WPA2/WPA3 Encryption Integrity Audit:** Password strength assessment and PMKID capture analysis.
3. **IoT & RF Vulnerability Dossier:** Unencrypted BLE characteristic writes, replay vulnerability findings.

### 3. Pricing & Turnaround
- **Investment:** $2,500 USD (Includes 2 on-site survey days).
- **Timeline:** 7 Business Days.

---

## SOW-005: Compliance Gap Assessment (SKU: COMP-005)

### 1. Scope & Technical Boundary
- **Selected Framework:** SOC 2 Type 1/2, ISO 27001:2022, HIPAA Security Rule, or PCI-DSS v4.0.
- **Audit Domain:** Technical control verification, access control policy, encryption in transit/rest, backup testing, and logging coverage.

### 2. Deliverables
1. **Comprehensive Control Gap Matrix:** Detailed status (Compliant, Partially Compliant, Non-Compliant) per control.
2. **Auditor-Ready Evidence Pack:** Formatted evidence exports, configuration snapshots, and policy templates.
3. **Remediation Roadmap (90/180/365 Days):** Budgeted schedule to achieve certified compliance.

### 3. Pricing & Turnaround
- **Investment:** $2,000 – $5,000 USD (based on framework complexity).
- **Timeline:** 10 Business Days.

---

## SOW-006: Continuous Security Monitoring / MSSP-Lite (SKU: MSSP-006)

### 1. Scope & Technical Boundary
- **Monitored Scope:** Wazuh Agent telemetry, Suricata IDS/IPS alerts, Zeek network logs, and weekly delta vulnerability scanning for 5 to 100 client assets.
- **Monitoring Cadence:** Automated 24/7 AI-driven log aggregation with daily 06:00 AM threat triage.

### 2. Deliverables & SLA
1. **Daily Security Briefing (1 Page PDF):** Sent to client leadership by 08:00 AM daily.
2. **Weekly Threat Intelligence Trend Report:** Alert frequency, emerging CVEs, and asset hygiene.
3. **SEV-1 Threat Escalation:** Sub-15 minute emergency alert notification for critical incidents.

### 3. Pricing Tiers
- **Basic Tier (Up to 5 Assets):** $499 USD / Month.
- **Pro Tier (Up to 25 Assets):** $999 USD / Month.
- **Enterprise Tier (Up to 100 Assets):** $1,499 USD / Month.

---

## SOW-007: Incident Response Retainer (SKU: IR-007)

### 1. Scope & Technical Boundary
- **Coverage:** Active threat triage, root-cause forensics, memory/disk/network analysis, containment script execution, and post-incident remediation.
- **Service Availability:** 24/7/365 dedicated escalation hotline.

### 2. Service Level Agreement (SLA)
- **Emergency SEV-1 Response:** Triage initiated within 15 minutes of invocation.
- **Containment Target:** Automated containment recommendation within 90 minutes.

### 3. Deliverables
1. **Forensic Timeline:** Microsecond-precision reconstruction of adversary intrusion and lateral movement.
2. **IOC & Telemetry Bundle:** Threat indicators (hashes, malicious IPs, domains, persistence artifacts).
3. **Post-Mortem Executive Briefing:** Root-cause analysis and defensive hardening mandate.

### 4. Pricing
- **Monthly Standby Retainer:** $750 USD / Month (Includes 2 banked active response hours).
- **Active Response Rate:** $250 USD / Hour (Billed in 15-minute increments).

---

## SOW-008: Phishing Simulation & Security Awareness (SKU: PHISH-008)

### 1. Scope & Technical Boundary
- **Audience:** Up to 250 employees per quarterly campaign.
- **Execution Platform:** Self-hosted open-source GoPhish engine with custom sender domains.
- **Scenarios:** Contextual business email compromise (BEC), fake invoice notifications, IT password resets.
- **Safety Restriction:** Strictly educational; no real employee passwords are saved or harvested.

### 2. Deliverables
1. **Quarterly Susceptibility Report:** Click rates, credential submission rates, and time-to-report metrics.
2. **Departmental Risk Benchmarks:** Identification of vulnerable business units requiring tailored training.
3. **Automated 5-Minute Micro-Training Modules:** Assigned automatically to users who click.

### 3. Pricing
- **Investment:** $1,200 USD / Quarter ($4,000 USD Annual Prepaid).

---

## SOW-009: Secure Code Review (SKU: CODE-009)

### 1. Scope & Technical Boundary
- **Codebase:** Up to 200,000 Lines of Code (LOC) in Python, Go, TypeScript/JavaScript, Rust, or C/C++.
- **Hybrid Inspection:** Automated SAST (Semgrep, Bandit, gosec), SCA (Trivy, pip-audit), Secret Scanning (Gitleaks, Trufflehog) + Senior AI manual review of authentication, cryptography, and input deserialization routines.

### 2. Deliverables
1. **Comprehensive SAST/SCA Findings Ledger:** Vulnerability catalog categorized by OWASP Top 10 and CWE.
2. **Pre-Built Pull Requests (Fix PRs):** Remediation patches for the top 10 most severe vulnerabilities.
3. **CI/CD Security Gate Pipeline:** Ready-to-commit GitHub Actions or GitLab CI workflow configuration.

### 3. Pricing
- **Tier 1 (≤ 50k LOC):** $2,000 USD.
- **Tier 2 (50k – 200k LOC):** $4,000 USD.

---

## SOW-010: IoT & Smart Device Security Assessment (SKU: IOT-010)

### 1. Scope & Technical Boundary
- **Target Fleet:** Up to 10 smart appliances, IP cameras, industrial sensors, or gateway controllers.
- **Testing Surface:** Network protocol analysis, firmware extraction & static analysis (Binwalk), default credential audits, unauthenticated local APIs, and RF telemetry.
- **Zero-Brick Guarantee:** Firmware testing executed on emulated environments or vendor-provided test units.

### 2. Deliverables
1. **IoT Fleet Threat Matrix:** Attack surface scoring per device model and firmware revision.
2. **Firmware Security Analysis:** Hardcoded private keys, exposed debug consoles, and known CVEs.
3. **Network Isolation Architecture:** Dedicated VLAN and firewall rules for IoT quarantine.

### 3. Pricing & Turnaround
- **Investment:** $2,800 USD (Fixed Fee).
- **Timeline:** 10 Business Days.

---

## ✍️ Execution & Signature Block

```text
IN WITNESS WHEREOF, the parties hereto have caused this Statement of Work and Rules of Engagement
to be executed by their duly authorized representatives as of the date written below:

AGENCY: TechStarz 101 AI Agency
Authorized Signature: _________________________________________
Printed Name: Terrance Fisher (Managing Director)
Date: ________________________

CLIENT: _______________________________________________________
Authorized Signature: _________________________________________
Printed Name: _________________________________________________
Title: ________________________________________________________
Date: ________________________
```
