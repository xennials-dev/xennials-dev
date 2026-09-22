# 🚀 Self-Hosted Autonomous AI & Automation Stack
### OpenClaw • Hermes Agent • Paperclip • n8n • LiteLLM • Nginx Proxy Manager

A modular, production-ready, self-hosted container suite replicating managed enterprise AI automation environments on your own VPS (Hostinger, Hetzner, DigitalOcean, AWS EC2) or local workstation with zero subscription lock-in.

---

## 🏗️ Architecture & Component Topology

```mermaid
graph TD
    Client[Client / Browser] -->|Ports 80 / 443 / 81| NPM[Nginx Proxy Manager\nSSL & Domain Routing]
    
    subgraph AI Network [ai-automation-network : Bridge]
        NPM -->|5678| n8n[n8n Automation Engine\nWebhooks & Visual Flows]
        NPM -->|3000| OpenClaw[OpenClaw\nChat Assistant & Browser Monitor]
        NPM -->|8080| Hermes[Hermes Agent\nPersistent Memory & Code Execution]
        NPM -->|3100| Paperclip[Paperclip\nMulti-Agent Swarm Orchestrator]
        
        Hermes -->|4000| LiteLLM[LiteLLM Gateway\nUnified Model Routing]
        Paperclip -->|4000| LiteLLM
        OpenClaw -->|4000| LiteLLM
    end
    
    LiteLLM -->|API Calls| Providers[OpenAI / Anthropic / Groq / Gemini / Ollama]
```

---

## 📦 Services Included

| Service | Container | Ingress Port | Purpose |
| :--- | :--- | :--- | :--- |
| **Nginx Proxy Manager** | `ai-npm` | `80`, `443`, `81` | Ingress reverse proxy, auto Let's Encrypt SSL, subdomain routing |
| **n8n Workflow Hub** | `ai-n8n` | `5678` | Visual automation builder, 400+ nodes, webhooks, triggers |
| **OpenClaw** | `ai-openclaw` | `3000` | Chat-first AI assistant, browser telemetry, instant messaging |
| **Hermes Agent** | `ai-hermes` | `8080` | Persistent memory, recursive task decomposition, code reasoning |
| **Paperclip** | `ai-paperclip` | `3100` | Multi-agent dashboard, goal management, token budget tracker |
| **LiteLLM** | `ai-litellm` | `4000` | Zero-downtime unified API gateway & 429 rate limit failover |

---

## ⚡ Quickstart Deployment

### Option A: Turnkey One-Click Interactive Installer (Phase 1)
Run this command on your clean Linux VPS or workstation:

```bash
cd packages/ai-automation-stack
chmod +x setup.sh
./setup.sh
```

### Option B: Cloud-Init Automated Provisioning (Phase 2)
When spinning up a new VPS on **Hostinger, Hetzner, DigitalOcean, or AWS EC2**, paste the contents of [`cloud-init.yaml`](./cloud-init.yaml) into the **User Data / Cloud-Init** field. The server boots, provisions Docker, configures UFW firewall rules, and starts the container suite automatically.

---

## 🔒 Security & Best Practices
- **Isolated Network**: All containers communicate inside an internal `ai-automation-network` bridge.
- **Persistent Storage**: All databases and logs persist in `./volumes/` for easy backup snapshots.
- **Strict Secrets Management**: Secrets are generated dynamically and stored exclusively in `.env`.
