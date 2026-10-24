# Complete B2B Implementation, Workflows & Marketing Playbook
### How to Invoke, Automate, and Sell 7 Open-Source Solutions as High-Ticket Freelance Offers

---

## 1. Executive Summary & Architecture Overview

This playbook operationalizes 7 open-source repositories into turnkey business services. Rather than pitching open-source software, you sell **tangible business outcomes** with a high-margin **One-Time Setup Fee** and a sticky **Monthly Recurring Retainer**.

```
┌──────────────────────────────────────────────────────────────────────────────────┐
│                            THE CLIENT ACQUISITION FUNNEL                         │
├─────────────────┬─────────────────────────────────┬──────────────────────────────┤
│ 1. Cold Hook    │ 2. Trojan Horse Asset           │ 3. Paid Closing Offer        │
├─────────────────┼─────────────────────────────────┼──────────────────────────────┤
│ Cost Audit /    │ One-page PDF savings report OR  │ $350–$3,500 Setup Fee +      │
│ Loom Recording  │ 60-second screen demo           │ $49–$699/mo Managed Retainer │
└─────────────────┴─────────────────────────────────┴──────────────────────────────┘
```

---

## 2. The 7 Core Workflows & How to Invoke Them

All 7 workflows are implemented in [`scripts/workflows/`](file:///C:/Users/tee/.gemini/antigravity-ide/scratch/xennials-dev/scripts/workflows) and orchestrated through the master CLI:

```bash
# View all available workflows and descriptions
node scripts/workflows/fleet_orchestrator.js --list

# Check environment variables and script dependencies
node scripts/workflows/fleet_orchestrator.js --diagnostics
```

### ① Listmonk — Zero-Tax Email Infrastructure
- **Agent**: [`listmonk_email_agent`](file:///C:/Users/tee/.gemini/antigravity-ide/scratch/xennials-dev/.agents/agents/listmonk_email_agent.md)
- **Script**: [`scripts/workflows/listmonk_relay.js`](file:///C:/Users/tee/.gemini/antigravity-ide/scratch/xennials-dev/scripts/workflows/listmonk_relay.js)
- **Invocation**:
  ```bash
  # Test with dry-run simulation
  node scripts/workflows/fleet_orchestrator.js --run listmonk --dry-run

  # Production execution
  LISTMONK_URL="https://mail.client.com" LISTMONK_USER="admin" LISTMONK_PASSWORD="secret" \
    node scripts/workflows/fleet_orchestrator.js --run listmonk
  ```
- **Business Promise**: Eliminates Mailchimp's $350+/mo contact tax, dropping fixed infrastructure costs to $10–$15/mo with Amazon SES.

### ② Postiz — Multi-Channel Social Content Calendar
- **Agent**: [`postiz_social_agent`](file:///C:/Users/tee/.gemini/antigravity-ide/scratch/xennials-dev/.agents/agents/postiz_social_agent.md)
- **Script**: [`scripts/workflows/postiz_scheduler.js`](file:///C:/Users/tee/.gemini/antigravity-ide/scratch/xennials-dev/scripts/workflows/postiz_scheduler.js)
- **Invocation**:
  ```bash
  # Test with dry-run simulation
  node scripts/workflows/fleet_orchestrator.js --run postiz --dry-run

  # Production execution
  POSTIZ_URL="https://social.client.com" POSTIZ_API_KEY="key" \
    node scripts/workflows/fleet_orchestrator.js --run postiz
  ```
- **Business Promise**: Keeps social channels active 3–5x/week across 30+ networks without Buffer/Hootsuite per-channel pricing.

### ③ WhisperX — GPU Audio Diarization & Transcription
- **Agent**: [`whisperx_transcription_agent`](file:///C:/Users/tee/.gemini/antigravity-ide/scratch/xennials-dev/.agents/agents/whisperx_transcription_agent.md)
- **Script**: [`scripts/workflows/whisperx_transcribe.py`](file:///C:/Users/tee/.gemini/antigravity-ide/scratch/xennials-dev/scripts/workflows/whisperx_transcribe.py)
- **Invocation**:
  ```bash
  # Test with dry-run simulation
  node scripts/workflows/fleet_orchestrator.js --run whisperx --dry-run

  # Production execution on GPU node
  HF_TOKEN="hf_xyz" python scripts/workflows/whisperx_transcribe.py --input ./deposition.wav
  ```
- **Business Promise**: 70x real-time speed, millisecond word timestamps, and doctor/patient or attorney/witness separation.

### ④ Pipecat — Real-Time Voice AI Telephony Agent
- **Agent**: [`pipecat_voice_agent`](file:///C:/Users/tee/.gemini/antigravity-ide/scratch/xennials-dev/.agents/agents/pipecat_voice_agent.md)
- **Script**: [`scripts/workflows/pipecat_voice_agent.py`](file:///C:/Users/tee/.gemini/antigravity-ide/scratch/xennials-dev/scripts/workflows/pipecat_voice_agent.py)
- **Invocation**:
  ```bash
  # Test with dry-run simulation
  node scripts/workflows/fleet_orchestrator.js --run pipecat --dry-run

  # Production execution
  python scripts/workflows/pipecat_voice_agent.py --transport twilio --port 8765
  ```
- **Business Promise**: Sub-800ms natural conversational latency. Stops missed calls from turning into lost customers after-hours.

### ⑤ Docling — Layout-Aware Document & Table Parser
- **Agent**: [`docling_rag_agent`](file:///C:/Users/tee/.gemini/antigravity-ide/scratch/xennials-dev/.agents/agents/docling_rag_agent.md)
- **Script**: [`scripts/workflows/docling_rag_parser.py`](file:///C:/Users/tee/.gemini/antigravity-ide/scratch/xennials-dev/scripts/workflows/docling_rag_parser.py)
- **Invocation**:
  ```bash
  # Test with dry-run simulation
  node scripts/workflows/fleet_orchestrator.js --run docling --dry-run

  # Production execution
  python scripts/workflows/docling_rag_parser.py --input ./contracts/financial_report.pdf
  ```
- **Business Promise**: TableFormer model with 93.6% accuracy. Preserves tables, reading order, and headers for 100% accurate RAG retrieval.

### ⑥ ComfyUI — Programmatic Media Generation Studio
- **Agent**: [`comfyui_creative_agent`](file:///C:/Users/tee/.gemini/antigravity-ide/scratch/xennials-dev/.agents/agents/comfyui_creative_agent.md)
- **Script**: [`scripts/workflows/comfyui_renderer.py`](file:///C:/Users/tee/.gemini/antigravity-ide/scratch/xennials-dev/scripts/workflows/comfyui_renderer.py)
- **Invocation**:
  ```bash
  # Test with dry-run simulation
  node scripts/workflows/fleet_orchestrator.js --run comfyui --dry-run

  # Production execution against running ComfyUI server
  COMFYUI_URL="http://127.0.0.1:8188" python scripts/workflows/comfyui_renderer.py
  ```
- **Business Promise**: Cuts per-image e-commerce photoshoot costs by 90% while locking brand-consistent aesthetics across catalogs.

### ⑦ Browser-Use — Autonomous Vision Browser RPA
- **Agent**: [`browser_use_rpa_agent`](file:///C:/Users/tee/.gemini/antigravity-ide/scratch/xennials-dev/.agents/agents/browser_use_rpa_agent.md)
- **Script**: [`scripts/workflows/browser_use_scraper.py`](file:///C:/Users/tee/.gemini/antigravity-ide/scratch/xennials-dev/scripts/workflows/browser_use_scraper.py)
- **Invocation**:
  ```bash
  # Test with dry-run simulation
  node scripts/workflows/fleet_orchestrator.js --run browser-use --dry-run

  # Production execution
  OPENAI_API_KEY="sk-..." python scripts/workflows/browser_use_scraper.py
  ```
- **Business Promise**: Drives Chrome like a human without brittle CSS selectors. Automates supplier portals and claims workflows without APIs.

---

## 3. The Autonomous Workspace Agents

In [`.agents/agents/`](file:///C:/Users/tee/.gemini/antigravity-ide/scratch/xennials-dev/.agents/agents), each service has a dedicated agent persona:

| Agent File | Persona Focus | Primary Command / Task |
|---|---|---|
| [`listmonk_email_agent.md`](file:///C:/Users/tee/.gemini/antigravity-ide/scratch/xennials-dev/.agents/agents/listmonk_email_agent.md) | Email Infrastructure & Deliverability | Deploy VPS, configure SES SMTP, write SQL segments |
| [`postiz_social_agent.md`](file:///C:/Users/tee/.gemini/antigravity-ide/scratch/xennials-dev/.agents/agents/postiz_social_agent.md) | Multi-Platform Content Scheduling | Connect OAuth apps, generate 30-day queues |
| [`whisperx_transcription_agent.md`](file:///C:/Users/tee/.gemini/antigravity-ide/scratch/xennials-dev/.agents/agents/whisperx_transcription_agent.md) | Speech Recognition & Diarization | Batched GPU transcription, pyannote speaker splits |
| [`pipecat_voice_agent.md`](file:///C:/Users/tee/.gemini/antigravity-ide/scratch/xennials-dev/.agents/agents/pipecat_voice_agent.md) | Low-Latency Telephony Agents | Twilio SIP trunking, Cal.com booking functions |
| [`docling_rag_agent.md`](file:///C:/Users/tee/.gemini/antigravity-ide/scratch/xennials-dev/.agents/agents/docling_rag_agent.md) | Document Parsing & Table Extraction | TableFormer PDF to clean Markdown/JSON |
| [`comfyui_creative_agent.md`](file:///C:/Users/tee/.gemini/antigravity-ide/scratch/xennials-dev/.agents/agents/comfyui_creative_agent.md) | Diffusion & Generative Video Engine | Headless REST API queue, ControlNet staging |
| [`browser_use_rpa_agent.md`](file:///C:/Users/tee/.gemini/antigravity-ide/scratch/xennials-dev/.agents/agents/browser_use_rpa_agent.md) | Vision-Driven Browser Automation | Zero-API portal scraping, automated form fill |
| [`claude_finance_agent.md`](file:///C:/Users/tee/.gemini/antigravity-ide/scratch/xennials-dev/.agents/agents/claude_finance_agent.md) | Financial Analysis & Earnings Review | 10-K delta highlights, pitchbook comp tables |

---

## 4. Five High-Converting Marketing Strategies to Win Clients

### Strategy 1: The "Trojan Horse Cost Audit" (For Listmonk)
1. **Target**: Companies with 5,000–50,000 email subscribers (e-commerce, local clinics, media).
2. **The Hook**: Don't ask for a call. Send a 1-page PDF: *"You are currently paying Mailchimp ~$350/mo. On dedicated infrastructure with Amazon SES, your monthly bill is $12.50. You are overpaying $4,050/year."*
3. **The Offer**: *"I will migrate your list, configure SPF/DKIM/DMARC, and test your first 3 campaigns for a $750 setup fee. If your deliverability drops even 0.1%, I refund 100% of the fee."*
4. **The Retainer**: Add $99/mo for managed uptime, list hygiene, bounce monitoring, and IP reputation management.

### Strategy 2: The "After-Hours Mystery Call" (For Pipecat Voice AI)
1. **Target**: Local dental offices, med spas, and emergency HVAC companies.
2. **The Hook**: Call their business phone at 7:15 PM on a Tuesday. Record the ringing or unanswered voicemail.
3. **The Email**:
   > **Subject**: I called [Business Name] at 7:15 PM yesterday—no one answered
   > 
   > Hi [Owner Name],
   > 
   > I called your clinic yesterday after hours to ask about an appointment. The line rang for 25 seconds before disconnecting.
   > 
   > Every missed call is a $600 patient booking walking straight to your competitor. I built a live demo of an AI voice agent answering calls in natural speech with your exact service pricing:
   > 
   > 👉 [Link to 45s audio demo of AI answering for their clinic]
   > 
   > If you want this running on your phone line before Friday, let me know.
4. **The Price**: $1,500 setup + $199/mo retainer (includes 1,000 minutes and Cal.com integration).

### Strategy 3: The "Silent Social Channel" Reactivation Offer (For Postiz)
1. **Target**: Businesses with a Google Maps rating of 4.5+ and 100+ reviews whose Instagram or LinkedIn hasn't posted in 30 days.
2. **The Hook**: *"Your Google profile is thriving, but your LinkedIn has been dark for 34 days. High-ticket buyers check your social accounts before signing."*
3. **The Offer**: Provide 5 free drafted posts generated in their exact voice. Charge $600 setup + $149/mo retainer to automate their publishing queue forever.

### Strategy 4: The "Unstructured Data" Retainer (WhisperX + Docling Bundle)
1. **Target**: Mid-sized law firms and forensic accounting practices.
2. **The Pitch**: Package WhisperX (audio transcripts with speaker diarization) and Docling (table-preserved document parsing) as **The Sovereign Knowledge Extraction Pipeline**.
3. **The Price**: $1,800 setup + $349/mo retainer for 30 hours of processed audio and 5,000 parsed PDF pages per month.

### Strategy 5: The "E-Commerce Photo Studio Without Photographers" (ComfyUI)
1. **Target**: Shopify brand owners with cluttered or plain white background images.
2. **The Hook**: Take 1 product photo from their store, run it through ComfyUI + ControlNet, and deliver 3 photorealistic lifestyle images (e.g. bathroom counter, sunlight, wood table).
3. **The Pitch**: *"I created these 3 lifestyle images from your existing product photo in 90 seconds. I can deploy this exact automated studio pipeline for your entire 50-SKU catalog."*
4. **The Price**: $800 setup + $199/mo retainer for batch image refreshes.

---

## 5. Summary of Service Packaging

| Service | Best Buyer | Setup Fee | Recurring Retainer | Main Cost / Margin |
|---|---|---|---|---|
| **Listmonk** | E-commerce / Newsletters | $350–$1,200 | $49–$149/mo | VPS $10/mo (90% margin) |
| **Postiz** | Founders / SMBs | $400–$1,400 | $79–$249/mo | VPS $15/mo (92% margin) |
| **WhisperX** | Law Firms / Podcasters | $150–$1,000 | $199–$349/mo | Cloud GPU ~$5/mo (97% margin) |
| **Pipecat** | Dentists / Med Spas | $800–$3,500 | $149–$499/mo | Deepgram/Twilio ~$20/mo (88% margin) |
| **Docling** | Accounting / FinTech | $300–$1,800 | $199–$349/mo | Compute $15/mo (94% margin) |
| **ComfyUI** | Shopify Brands | $400–$2,000 | $49–$349/mo | Cloud GPU ~$10/mo (90% margin) |
| **Browser-Use** | Logistics / Claims Ops | $500–$2,000 | $99–$349/mo | Cloud Browser ~$8/mo (95% margin) |
