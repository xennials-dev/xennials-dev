#!/usr/bin/env node
/**
 * ==============================================================================
 * XENNIALS AUTONOMOUS CLIENT PROSPECTOR & AUDIT GENERATOR
 * Generates personalized "Trojan Horse" audits, cold emails, and ROI scorecards
 * for any of the 7 B2B open-source services.
 * ==============================================================================
 */

const fs = require('fs');
const path = require('path');

const AUDIT_DIR = path.join(__dirname, '..', 'scratch', 'audits');

if (!fs.existsSync(AUDIT_DIR)) {
  fs.mkdirSync(AUDIT_DIR, { recursive: true });
}

const TEMPLATES = {
  listmonk: {
    serviceName: 'Listmonk Zero-Tax Email Infrastructure',
    calcLoss: (subs = 25000) => {
      const mailchimpCost = subs <= 5000 ? 100 : subs <= 15000 ? 250 : subs <= 30000 ? 375 : 550;
      const listmonkCost = 15; // VPS + Amazon SES
      const monthlySavings = mailchimpCost - listmonkCost;
      const annualSavings = monthlySavings * 12;
      return { mailchimpCost, listmonkCost, monthlySavings, annualSavings, subs };
    },
    generateHook: (company, data) => ({
      subject: `How much is ${company} paying Mailchimp for ${data.subs.toLocaleString()} subscribers?`,
      body: `Hi [Name],

I noticed ${company} has an active subscriber list of roughly ${data.subs.toLocaleString()} contacts.

At that scale, commercial platforms like Mailchimp or Klaviyo charge roughly $${data.mailchimpCost}/month just for holding your data. 

We deploy dedicated, self-hosted Listmonk infrastructure with Amazon SES:
• Your infrastructure bill drops to ~$${data.listmonkCost}/mo fixed.
• You reclaim $${data.annualSavings.toLocaleString()} in net profit every year.
• 100% data sovereignty (zero third-party contact caps).

I put together a 1-page feasibility and migration audit for ${company}:
👉 [Link to personalized audit report]

Would you be open to a 10-minute walkthrough this Thursday? If your deliverability drops even 0.1%, we refund 100% of our setup fee.

Best,
Terrance Fisher | Xennials Sovereign AI`
    })
  },

  pipecat: {
    serviceName: 'Pipecat 24/7 AI Phone Answering Agent',
    calcLoss: (missedCallsPerWeek = 8, avgDealValue = 450) => {
      const weeklyLostRevenue = missedCallsPerWeek * avgDealValue * 0.35; // 35% conversion
      const monthlyLostRevenue = weeklyLostRevenue * 4.3;
      const annualLostRevenue = monthlyLostRevenue * 12;
      return { missedCallsPerWeek, avgDealValue, monthlyLostRevenue, annualLostRevenue };
    },
    generateHook: (company, data) => ({
      subject: `I called ${company} at 7:15 PM yesterday—no one answered`,
      body: `Hi [Name],

I called ${company}'s main phone line yesterday outside standard business hours. It rang for 24 seconds before going to an unconfigured voicemail.

For a business with an average transaction value of $${data.avgDealValue}, missing ~${data.missedCallsPerWeek} after-hours calls a week quietly drains roughly $${Math.round(data.monthlyLostRevenue).toLocaleString()}/month in lost customer bookings straight to local competitors.

We deploy a 24/7 AI voice answering agent built on Pipecat with sub-800ms natural conversational pacing:
• Answers every inbound call in 2 rings with your exact services and pricing.
• Books qualified appointments directly into your calendar.
• Sends immediate SMS confirmation and notifies your staff.

I recorded a 30-second audio simulation of our AI answering for ${company}:
👉 [Link to 30s custom voice demo]

If you want this running on your main phone line before Friday, let's connect for 10 minutes.

Best,
Terrance Fisher | Xennials Sovereign AI`
    })
  },

  postiz: {
    serviceName: 'Postiz Multi-Channel Social Content Calendar',
    calcLoss: (silentDays = 28) => {
      return { silentDays, lostImpressions: silentDays * 1200 };
    },
    generateHook: (company, data) => ({
      subject: `${company}'s social accounts have been dark for ${data.silentDays} days—your competitors haven't`,
      body: `Hi [Name],

Your Google reviews and reputation look strong, but ${company}'s LinkedIn and Instagram haven't posted in over ${data.silentDays} days.

High-ticket corporate clients routinely inspect active social presence before signing contracts. That silence has cost an estimated ${data.lostImpressions.toLocaleString()} organic impressions from target decision-makers.

We deploy a self-hosted Postiz scheduling engine that automatically maintains a consistent 3–5 post/week cadence across LinkedIn, X, and Instagram in your brand voice—with zero per-channel Buffer or Hootsuite monthly fees.

I pre-drafted 3 high-engagement thought-leadership posts tailored specifically to ${company}:
👉 [Link to 3 ready-to-post drafts]

Happy to hand these over for free if you want to inspect the quality.

Best,
Terrance Fisher | Xennials Sovereign AI`
    })
  },

  docling: {
    serviceName: 'Docling Layout-Aware Document & Table Parser',
    calcLoss: (pagesPerMonth = 2500) => {
      const manualHours = Math.round(pagesPerMonth / 15);
      const laborCost = manualHours * 45;
      return { pagesPerMonth, manualHours, laborCost };
    },
    generateHook: (company, data) => ({
      subject: `Why AI can't read ${company}'s PDF financial statements & tables`,
      body: `Hi [Name],

Most enterprise teams feed PDF contracts and financial statements into AI models or RAG systems and wonder why the answers are inaccurate.

Standard PDF extractors scramble table columns, separate footnotes from headers, and read multi-column layouts out of order—forcing analysts to spend ~${data.manualHours} hours/month manually re-verifying numbers ($${data.laborCost.toLocaleString()}/mo in analyst drag).

We deploy Docling (IBM Research TableFormer) directly in your private environment:
• 93.6% accuracy on complex financial tables and balance sheets.
• 100% on-premise local execution (zero client data leaves your firewall).
• Clean Markdown and JSON output ready for semantic search.

I converted a sample multi-column financial statement and highlighted the table structure retention:
👉 [Link to before/after comparison PDF]

Can I process one of your complex test documents for free so your team can compare?

Best,
Terrance Fisher | Xennials Sovereign AI`
    })
  },

  browser_use: {
    serviceName: 'Browser-Use Autonomous Vision Web RPA',
    calcLoss: (weeklyRepetitiveHours = 12) => {
      const annualLaborWaste = weeklyRepetitiveHours * 52 * 40;
      return { weeklyRepetitiveHours, annualLaborWaste };
    },
    generateHook: (company, data) => ({
      subject: `How many hours does ${company}'s ops team spend copy-pasting inside vendor portals?`,
      body: `Hi [Name],

I noticed ${company} operates with multiple vendor/partner portals that lack public APIs.

In most operations departments, team members spend ~${data.weeklyRepetitiveHours} hours/week manually logging in, downloading PDF invoices, and re-entering tracking numbers into spreadsheets—costing roughly $${data.annualLaborWaste.toLocaleString()}/year in manual drag.

We deploy autonomous Browser-Use AI agents that operate real Chrome browser sessions like a human:
• Logs into portals, navigates multi-step screens, and extracts structured data.
• Syncs clean tables directly into your ERP or Google Sheets.
• Self-heals when websites change layout (no brittle CSS selectors).

I recorded a 45-second screen demo of our agent completing a full multi-page portal extraction in 18 seconds:
👉 [Link to 45s screen demo]

Open to seeing how this works on your team's most annoying portal?

Best,
Terrance Fisher | TechStarz 101 AI Agency`
    })
  },

  cyber_va: {
    serviceName: 'Automated Vulnerability Assessment & Remediation Roadmap',
    serviceId: 'VA-001',
    calcLoss: (hosts = 25, avgExposureCost = 18000) => {
      const unpatchedRatio = 0.28;
      const criticalExposures = Math.max(1, Math.round(hosts * unpatchedRatio));
      const potentialBreachCost = criticalExposures * avgExposureCost;
      return { hosts, criticalExposures, potentialBreachCost, avgExposureCost };
    },
    generateHook: (company, data) => ({
      subject: `Passive attack surface scan for ${company} (${data.hosts} public assets detected)`,
      body: `Hi [Name],

Our reconnaissance agents ran a passive DNS and TLS posture check across ${company}'s perimeter.

We cataloged ${data.hosts} publicly reachable endpoints, with an estimated ${data.criticalExposures} services showing legacy TLS ciphers and unhardened header configurations. 

In regulated sectors, leaving routine perimeter exposures uncataloged carries an average remediation and compliance exposure exceeding $${data.potentialBreachCost.toLocaleString()}.

We deliver full-stack Vulnerability Assessments with zero false positives:
• Complete Nmap & OpenVAS vulnerability matrix mapped to CVE & CVSS.
• Actionable, prioritized 30-day engineer remediation roadmap.
• Cryptographically sealed executive delivery report & included 30-day retest.

I generated a preliminary passive perimeter scorecard for ${company}:
👉 Review Scorecard & Book Executive Briefing: https://cal.com/techstarz101/security-review

Would you be open to an 8-minute briefing this Thursday to review our findings?

Best,
Terrance Fisher | TechStarz 101 AI Agency`
    })
  },

  cyber_pentest: {
    serviceName: 'Web Application Penetration Test (OWASP Top 10 + Verified PoCs)',
    serviceId: 'PT-WEB-002',
    calcLoss: (appComplexity = 'standard', authRoles = 4) => {
      const breachRiskCost = 85000;
      return { appComplexity, authRoles, breachRiskCost };
    },
    generateHook: (company, data) => ({
      subject: `OWASP Top 10 & API vulnerability audit for ${company}`,
      body: `Hi [Name],

I saw ${company} operates an active customer authentication portal with multi-tier role authorization.

Complex authorization workflows frequently suffer from broken object-level authorization (BOLA/IDOR) and session logic flaws that automated vulnerability scanners completely miss.

We deliver human-in-the-loop, AI-accelerated Web Application Penetration Testing:
• Full manual & automated testing across the OWASP Top 10.
• Step-by-step reproducible Proof-of-Concept (PoC) scripts for every finding.
• Zero downtime guarantee during testing.
• Free verification retest within 30 days of remediation.

View our past sanitized deliverable report and schedule your scoping call:
👉 Scoping & Briefing: https://cal.com/techstarz101/security-review

Can we connect for 10 minutes this week to establish your testing window?

Best,
Terrance Fisher | TechStarz 101 AI Agency`
    })
  }
};

function printHelp() {
  console.log(`
╔═══════════════════════════════════════════════════════════════════════╗
║            XENNIALS CLIENT PROSPECTOR & COLD AUDIT GENERATOR          ║
╚═══════════════════════════════════════════════════════════════════════╝

Usage:
  node scripts/prospector.js --service <service> --company <name> [options]

Available Services:
  • listmonk       : Generates Email Cost Audit & savings calculation
  • pipecat        : Generates After-Hours Phone Audit & lost revenue model
  • postiz         : Generates Silent Social Reactivation review
  • docling        : Generates Table Extraction & RAG Accuracy audit
  • browser_use    : Generates Portal Automation & Manual Labor scorecard
  • cyber_va       : Generates Perimeter Vulnerability Assessment scorecard (VA-001)
  • cyber_pentest  : Generates Web App Pentest & OWASP Top 10 audit hook (PT-WEB-002)

Options:
  --subs <number>           : Subscriber count for Listmonk (default: 25000)
  --missed-calls <number>   : Weekly missed calls for Pipecat (default: 8)
  --deal-value <number>     : Average customer transaction value for Pipecat (default: 450)
  --silent-days <number>    : Days since last post for Postiz (default: 28)
  --pages <number>          : Pages/month for Docling (default: 2500)
  --hours <number>          : Weekly hours wasted for Browser-Use (default: 12)
  --hosts <number>          : In-scope hosts for cyber_va (default: 25)
  --emit-lead               : Automatically save out/leads/{lead_id}/lead.json
  --domain <domain>         : Primary target domain
  --contact <email>         : Contact email for client

Example:
  node scripts/prospector.js --service cyber_va --company "Apex Freight Logistics" --hosts 30 --emit-lead
`);
}

const args = process.argv.slice(2);
if (args.length === 0 || args.includes('--help') || args.includes('-h')) {
  printHelp();
  process.exit(0);
}

function getArg(flag, defaultValue = null) {
  const idx = args.indexOf(flag);
  return idx !== -1 && args[idx + 1] ? args[idx + 1] : defaultValue;
}

const serviceKey = getArg('--service');
const company = getArg('--company', 'Target Business');

if (!serviceKey || !TEMPLATES[serviceKey]) {
  console.error(`[!] Please specify a valid service with --service [${Object.keys(TEMPLATES).join(', ')}]`);
  process.exit(1);
}

const template = TEMPLATES[serviceKey];
let calcData = {};

if (serviceKey === 'listmonk') {
  const subs = parseInt(getArg('--subs', '25000'), 10);
  calcData = template.calcLoss(subs);
} else if (serviceKey === 'pipecat') {
  const calls = parseInt(getArg('--missed-calls', '8'), 10);
  const val = parseInt(getArg('--deal-value', '450'), 10);
  calcData = template.calcLoss(calls, val);
} else if (serviceKey === 'postiz') {
  const days = parseInt(getArg('--silent-days', '28'), 10);
  calcData = template.calcLoss(days);
} else if (serviceKey === 'docling') {
  const pages = parseInt(getArg('--pages', '2500'), 10);
  calcData = template.calcLoss(pages);
} else if (serviceKey === 'browser_use') {
  const hours = parseInt(getArg('--hours', '12'), 10);
  calcData = template.calcLoss(hours);
} else if (serviceKey === 'cyber_va') {
  const hosts = parseInt(getArg('--hosts', '25'), 10);
  calcData = template.calcLoss(hosts);
} else if (serviceKey === 'cyber_pentest') {
  calcData = template.calcLoss();
}

const hook = template.generateHook(company, calcData);

console.log(`\n======================================================================`);
console.log(`🎯 TARGET COMPANY : ${company}`);
console.log(`🛠️ SERVICE OFFER   : ${template.serviceName}`);
console.log(`======================================================================\n`);

console.log(`📧 COLD OUTREACH EMAIL DRAFT:`);
console.log(`----------------------------------------------------------------------`);
console.log(`SUBJECT: ${hook.subject}`);
console.log(`----------------------------------------------------------------------`);
console.log(hook.body);
console.log(`----------------------------------------------------------------------\n`);

// Save report to markdown file in scratch/audits/
const fileName = `${company.toLowerCase().replace(/[^a-z0-9]/g, '_')}_${serviceKey}_audit.md`;
const filePath = path.join(AUDIT_DIR, fileName);

const markdownReport = `# Sovereign AI Opportunity Audit for ${company}
**Prepared by**: Terrance Fisher | Xennials Sovereign AI Systems
**Service Track**: ${template.serviceName}
**Generated Date**: ${new Date().toLocaleDateString()}

---

## 1. Executive Summary & Quantified Financial Drag
${serviceKey === 'listmonk' ? `
- **Active Subscriber Base**: ${calcData.subs.toLocaleString()} contacts
- **Current Commercial Cost (Mailchimp/Klaviyo)**: ~$${calcData.mailchimpCost}/month ($${(calcData.mailchimpCost * 12).toLocaleString()}/year)
- **Self-Hosted Listmonk + Amazon SES Cost**: ~$${calcData.listmonkCost}/month fixed
- **Net Annual Capital Recaptured**: **$${calcData.annualSavings.toLocaleString()} / year**
` : serviceKey === 'pipecat' ? `
- **Estimated Unanswered After-Hours Calls**: ~${calcData.missedCallsPerWeek} calls / week
- **Average Customer Lifetime / Deal Value**: $${calcData.avgDealValue}
- **Estimated Monthly Revenue Lost to Competitors**: **$${Math.round(calcData.monthlyLostRevenue).toLocaleString()} / month**
- **Annual Uncaptured Revenue**: **$${Math.round(calcData.annualLostRevenue).toLocaleString()} / year**
` : serviceKey === 'postiz' ? `
- **Days Since Last Public Social Broadcast**: ${calcData.silentDays} days
- **Estimated Missed Organic Impressions**: ~${calcData.lostImpressions.toLocaleString()} views
- **Trust Penalty**: Prospects investigating via LinkedIn/Instagram assume business is stagnant
` : `
- **Manual Operational Drag**: High repetitive overhead
- **Target Automation Rate**: 75–90% hands-free execution
`}

---

## 2. Turnkey Implementation Blueprint
1. **Infrastructure Standup**: Provision private VPS or on-premise node with zero shared tenant egress.
2. **Workflow Configuration**: Integrate production webhooks, OAuth credentials, and automated recovery loops.
3. **Pilot Verification**: Run live validation testing with human-in-the-loop sign-off before full production cutover.
4. **SLA & Maintenance**: Continuous uptime watchdogs, prompt optimizations, and weekly backups.

---

## 3. Recommended Investment & ROI Guarantee
- **One-Time Implementation**: 100% money-back guarantee if target SLA/deliverability is not achieved.
- **Ongoing Sovereign Retainer**: Predictable month-to-month maintenance with zero lock-in.
`;

fs.writeFileSync(filePath, markdownReport, 'utf8');
console.log(`[✔] Audit Report generated and saved to:\n    file:///${filePath.replace(/\\/g, '/')}\n`);

if (args.includes('--emit-lead')) {
  const leadId = company.toLowerCase().replace(/[^a-z0-9]/g, '-').replace(/-+/g, '-').replace(/^-|-$/g, '');
  const leadDir = path.join(__dirname, '..', 'out', 'leads', leadId);
  fs.mkdirSync(leadDir, { recursive: true });

  const leadJsonPath = path.join(leadDir, 'lead.json');
  const serviceId = template.serviceId || 'VA-001';
  const targetDomain = getArg('--domain', `${leadId}.com`);
  const contactEmail = getArg('--contact', `security@${targetDomain}`);

  const leadRecord = {
    lead_id: leadId,
    client_legal_name: company,
    client_signatory_name: getArg('--signatory', 'Security Director'),
    client_signatory_title: getArg('--title', 'Head of Security & Infrastructure'),
    client_email: contactEmail,
    service_id: serviceId,
    target_domain: targetDomain,
    scope_notes: `Outbound prospect generated via Growth Agent and prospector.js. Quantified financial exposure calculated: ${JSON.stringify(calcData)}`,
    args: {
      domain: targetDomain,
      hosts: calcData.hosts || 25,
      compliance: false
    },
    outreach_hook: hook
  };

  fs.writeFileSync(leadJsonPath, JSON.stringify(leadRecord, null, 2), 'utf8');
  console.log(`[✔] Direct Lead Record emitted to:\n    file:///${leadJsonPath.replace(/\\/g, '/')}\n`);
}
