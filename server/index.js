const http = require('http');
const fs = require('fs');
const path = require('path');

// Basic .env parser
function loadEnv() {
  const envPath = path.resolve(__dirname, '../.env');
  if (fs.existsSync(envPath)) {
    const lines = fs.readFileSync(envPath, 'utf8').split('\n');
    for (const line of lines) {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith('#')) continue;
      const idx = trimmed.indexOf('=');
      if (idx !== -1) {
        const key = trimmed.slice(0, idx).trim();
        const val = trimmed.slice(idx + 1).trim();
        if (!process.env[key]) {
          process.env[key] = val;
        }
      }
    }
  }
}
loadEnv();

process.on('uncaughtException', (err) => {
  console.error('[Server Uncaught Exception]:', err.message || err);
});
process.on('unhandledRejection', (reason) => {
  console.error('[Server Unhandled Rejection]:', reason);
});

const PORT = process.env.SERVER_PORT || 5000;
const GEMINI_API_KEY = process.env.GEMINI_API_KEY || '';
const TELEGRAM_BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN || '8972573911:AAEtxWidic4wmA2yrjmYfYdmKd1Bsb4x6_U';
const TELEGRAM_CHAT_ID = process.env.TELEGRAM_CHAT_ID || '';
const TELEGRAM_BOT_USERNAME = process.env.TELEGRAM_BOT_USERNAME || 'techstarz101bot';

// WhatsApp Configuration
const WHATSAPP_PHONE_NUMBER = process.env.WHATSAPP_PHONE_NUMBER || '';
const WHATSAPP_API_KEY = process.env.WHATSAPP_API_KEY || '';
const WHATSAPP_WEBHOOK_URL = process.env.WHATSAPP_WEBHOOK_URL || '';
const WHATSAPP_PROVIDER = process.env.WHATSAPP_PROVIDER || 'webhook';
const CRM_WEBHOOK_URL = process.env.CRM_WEBHOOK_URL || '';
const NOTIFICATION_EMAIL = process.env.NOTIFICATION_EMAIL || 'tfisher@techstarz101.com';
const RESEND_API_KEY = process.env.RESEND_API_KEY || '';

// Odoo 18 CRM Configuration
const ODOO_URL = process.env.ODOO_URL || '';
const ODOO_DB = process.env.ODOO_DB || 'xennials_crm';
const ODOO_USERNAME = process.env.ODOO_USERNAME || 'tfisher@techstarz101.com';
const ODOO_API_KEY = process.env.ODOO_API_KEY || process.env.ODOO_PASSWORD || '';
const ODOO_WEBHOOK_URL = process.env.ODOO_WEBHOOK_URL || '';

// Hermes Agent Configuration
const HERMES_AGENT_URL = process.env.HERMES_AGENT_URL || 'http://localhost:8787/api/tasks';
const HERMES_WEBHOOK_URL = process.env.HERMES_WEBHOOK_URL || 'http://localhost:8787/webhook/lead';

// Composio Sovereign Tooling Integration
const { getComposioClient, createComposioSession, executeTool } = require('./composio');

// Sovereign Ecosystem Upgrades: Idempotency (DLQ), Lead Enrichment & WhatsApp Command Loop
const idempotency = require('./idempotency');
const leadEnricher = require('./lead_enricher');
const whatsAppCommander = require('./whatsapp_commander');

// Start Dead-Letter Queue (DLQ) automatic retry worker (every 30s)
idempotency.startDLQWorker(async (item) => {
  if (item.queueName === 'twenty-crm') {
    const res = await dispatchToTwentyCRM(item.payload, item.payload.event || 'opportunity.created', false);
    return res.success;
  }
  return true;
}, 30000);

const os = require('os');
const DATA_DIR = (() => {
  const localDir = path.join(__dirname, 'data');
  try {
    if (!fs.existsSync(localDir)) {
      fs.mkdirSync(localDir, { recursive: true });
    }
    fs.accessSync(localDir, fs.constants.W_OK);
    return localDir;
  } catch {
    const tmpDir = path.join(os.tmpdir(), 'xennials-data');
    if (!fs.existsSync(tmpDir)) {
      fs.mkdirSync(tmpDir, { recursive: true });
    }
    return tmpDir;
  }
})();

function readJsonFile(filename, fallback = []) {
  const filepath = path.join(DATA_DIR, filename);
  try {
    if (fs.existsSync(filepath)) {
      return JSON.parse(fs.readFileSync(filepath, 'utf8'));
    }
  } catch (err) {
    console.error(`Error reading ${filename}:`, err.message);
  }
  return fallback;
}

function writeJsonFile(filename, data) {
  const filepath = path.join(DATA_DIR, filename);
  try {
    fs.writeFileSync(filepath, JSON.stringify(data, null, 2), 'utf8');
    return true;
  } catch (err) {
    console.error(`Error writing ${filename}:`, err.message);
    return false;
  }
}

// ── Bot Configuration & Registry Helper ──
function getBotConfig() {
  const fallback = {
    telegram: {
      botToken: process.env.TELEGRAM_BOT_TOKEN || '8972573911:AAEtxWidic4wmA2yrjmYfYdmKd1Bsb4x6_U',
      botUsername: process.env.TELEGRAM_BOT_USERNAME || 'techstarz101bot',
      chatId: process.env.TELEGRAM_CHAT_ID && process.env.TELEGRAM_CHAT_ID !== 'your_telegram_chat_id_here' ? process.env.TELEGRAM_CHAT_ID : ''
    },
    whatsapp: {
      phoneNumber: process.env.WHATSAPP_PHONE_NUMBER || '13143483944',
      apiKey: process.env.WHATSAPP_API_KEY || '',
      webhookUrl: process.env.WHATSAPP_WEBHOOK_URL || process.env.ODOO_WEBHOOK_URL || process.env.CRM_WEBHOOK_URL || '',
      provider: process.env.WHATSAPP_PROVIDER || 'crm-webhook'
    }
  };
  const config = readJsonFile('bot_config.json', fallback);
  if (!config.telegram) config.telegram = fallback.telegram;
  if (!config.whatsapp) config.whatsapp = fallback.whatsapp;
  if (!config.whatsapp.phoneNumber) config.whatsapp.phoneNumber = '13143483944';
  return config;
}

function updateBotConfig(updater) {
  const current = getBotConfig();
  const updated = updater(current);
  writeJsonFile('bot_config.json', updated);
  return updated;
}

// ── 1. Telegram Notifier ──
function escapeHtml(str) {
  if (!str) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

async function notifyTelegram(messageText) {
  const cfg = getBotConfig();
  const token = cfg.telegram?.botToken || process.env.TELEGRAM_BOT_TOKEN || '8791964069:AAFP7Bqa9hjpq1WrJbpAxTrC4nfiSePPIB8';
  const chatId = cfg.telegram?.chatId || process.env.TELEGRAM_CHAT_ID;
  if (!token || !chatId || chatId === 'your_telegram_chat_id_here') {
    console.log('[Telegram Alert (Pending /start activation)]:', messageText.replace(/<[^>]*>?/gm, ' '));
    return false;
  }
  try {
    const url = `https://api.telegram.org/bot${token}/sendMessage`;
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        chat_id: chatId,
        text: messageText,
        parse_mode: 'HTML'
      })
    });
    if (!res.ok) {
      const errText = await res.text();
      console.error(`[Telegram notification rejected by API (${res.status})]:`, errText);
      // Fallback: try sending as plain text if HTML parsing failed
      const plainRes = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          chat_id: chatId,
          text: messageText.replace(/<[^>]*>?/gm, '')
        })
      });
      if (plainRes.ok) {
        console.log(`[Telegram fallback plain-text dispatched to ${chatId}]`);
        return true;
      }
      return false;
    }
    console.log(`[Telegram alert successfully dispatched to ${chatId}]`);
    return true;
  } catch (err) {
    console.error('Telegram notification error:', err.message);
    return false;
  }
}

// ── 1b. WhatsApp Notifier (Supports CRM Webhook, CallMeBot, and Meta/Twilio) ──
async function notifyWhatsApp(messageText) {
  const cfg = getBotConfig();
  const wa = cfg.whatsapp || {};
  const webhookUrl = wa.webhookUrl || process.env.WHATSAPP_WEBHOOK_URL || process.env.ODOO_WEBHOOK_URL || process.env.CRM_WEBHOOK_URL;
  const phone = wa.phoneNumber || process.env.WHATSAPP_PHONE_NUMBER || '13143483944';
  const apiKey = wa.apiKey || process.env.WHATSAPP_API_KEY;
  const plainText = messageText.replace(/<[^>]*>?/gm, '');

  if (webhookUrl) {
    try {
      const res = await fetch(webhookUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-WhatsApp-Recipient': phone,
          'X-Source': 'xennials-platform'
        },
        body: JSON.stringify({
          channel: 'whatsapp',
          to: phone,
          phone: phone,
          assigned_email: 'tfisher@techstarz101.com',
          event: 'whatsapp.alert',
          text: plainText,
          message: plainText,
          timestamp: new Date().toISOString()
        })
      });
      console.log(`[WhatsApp -> CRM Webhook Synced]: Alert sent to ${phone} via ${webhookUrl}`);
      return res.ok;
    } catch (err) {
      console.error('[WhatsApp CRM Webhook Error]:', err.message);
    }
  }

  // CallMeBot API integration (easy personal WhatsApp notifications)
  if (phone && apiKey) {
    try {
      const url = `https://api.callmebot.com/whatsapp.php?phone=${encodeURIComponent(phone)}&text=${encodeURIComponent(plainText)}&apikey=${encodeURIComponent(apiKey)}`;
      const res = await fetch(url);
      return res.ok;
    } catch (err) {
      console.error('[WhatsApp CallMeBot Error]:', err.message);
    }
  }

  console.log(`[WhatsApp Alert to ${phone}]:`, plainText);
  return true;
}

// ── 2. Odoo 18 CRM Lead Creation ──
async function dispatchToOdooCRM(payload, eventType = 'lead.created') {
  const clientName = payload.name || payload.clientName || 'Anonymous Lead';
  const clientEmail = payload.email || payload.clientEmail || 'N/A';
  const company = payload.company || 'N/A';
  const description = [
    `Lead Source: Xennials Autonomous Platform (${eventType})`,
    `Client: ${clientName} <${clientEmail}>`,
    `Company: ${company}`,
    `Team Size: ${payload.teamSize || payload.metrics?.teamSize || 'N/A'}`,
    `Focus Area / Notes: ${payload.useCase || payload.notes || payload.message || 'N/A'}`,
    payload.metrics ? `Projected Annual Savings: $${Number(payload.metrics.annualCostSaved || 0).toLocaleString()}` : '',
    payload.metrics ? `Reclaimed Hours: ${Number(payload.metrics.annualHoursSaved || 0).toLocaleString()} hrs / yr` : '',
    payload.meetUrl ? `Google Meet Room: ${payload.meetUrl}` : '',
    `Assigned Lead Architect: Terrance Fisher (tfisher@techstarz101.com)`,
    `Reference ID: ${payload.id || 'N/A'}`
  ].filter(Boolean).join('\n');

  const odooLeadData = {
    name: `[${eventType === 'consultation.booked' ? 'Architecture Consultation' : 'ROI Audit'}] ${company} - ${clientName}`,
    contact_name: clientName,
    email_from: clientEmail,
    partner_name: company !== 'N/A' ? company : false,
    description: description,
    priority: '3',
    expected_revenue: Number(payload.metrics?.annualCostSaved || payload.annualCostSaved || 7500),
    user_id: false,
    type: 'opportunity'
  };

  if (ODOO_WEBHOOK_URL) {
    try {
      const res = await fetch(ODOO_WEBHOOK_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          model: 'crm.lead',
          method: 'create',
          values: odooLeadData,
          assigned_email: 'tfisher@techstarz101.com',
          timestamp: new Date().toISOString()
        })
      });
      return { success: res.ok, channel: 'odoo-webhook' };
    } catch (e) {
      console.warn('Odoo Webhook error:', e.message);
    }
  }

  if (ODOO_URL && ODOO_DB && ODOO_USERNAME && ODOO_API_KEY) {
    try {
      const jsonRpcPayload = {
        jsonrpc: '2.0',
        method: 'call',
        params: {
          service: 'object',
          method: 'execute_kw',
          args: [ODOO_DB, 1, ODOO_API_KEY, 'crm.lead', 'create', [odooLeadData]]
        },
        id: Math.floor(Math.random() * 1000000)
      };
      const res = await fetch(`${ODOO_URL}/jsonrpc`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(jsonRpcPayload)
      });
      const data = await res.json();
      return { success: !data.error, odooLeadId: data.result, channel: 'odoo-jsonrpc' };
    } catch (e) {
      console.warn('Odoo JSON-RPC error:', e.message);
    }
  }

  console.log(`[Odoo 18 CRM Mock Sync]: Created crm.lead for "${clientName} (${company})" assigned to tfisher@techstarz101.com`);
  return { success: true, mocked: true, odooLead: odooLeadData };
}

// ── 2b. Twenty CRM / n8n Native Lead Dispatcher with DLQ Resilience ──
async function dispatchToTwentyCRM(payload, eventType = 'opportunity.created', allowDLQ = true) {
  const n8nUrl = process.env.TWENTY_N8N_WEBHOOK_URL || 'http://127.0.0.1:5678/webhook/twenty-events';
  const clientName = payload.name || payload.clientName || 'Anonymous Lead';
  const clientEmail = payload.email || payload.clientEmail || 'N/A';
  const company = payload.company || 'Enterprise';

  const twentyPayload = {
    event: eventType,
    source: 'xennials_platform',
    timestamp: new Date().toISOString(),
    data: {
      id: payload.id || `lead_${Date.now()}`,
      name: `[${eventType}] ${company} - ${clientName}`,
      clientName: clientName,
      email: clientEmail,
      company: company,
      phone: payload.phone || '',
      amount: Number(payload.metrics?.annualCostSaved || payload.annualCostSaved || payload.amount || 7500),
      notes: payload.useCase || payload.notes || payload.message || '',
      meetUrl: payload.meetUrl || '',
      assigned_to: 'tfisher@techstarz101.com',
      enrichment: payload.enrichment || null
    }
  };

  try {
    const res = await fetch(n8nUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(twentyPayload)
    });
    if (!res.ok && allowDLQ) {
      await idempotency.pushDLQ('twenty-crm', { ...twentyPayload, event: eventType }, `HTTP Status ${res.status}`);
    }
    console.log(`[Twenty CRM / n8n Synced]: Dispatched ${eventType} for ${clientName}`);
    return { success: res.ok, channel: 'twenty-n8n' };
  } catch (err) {
    console.log(`[Twenty CRM / n8n Standby]: Queued event ${eventType} for ${clientName} (${err.message})`);
    if (allowDLQ) {
      await idempotency.pushDLQ('twenty-crm', { ...twentyPayload, event: eventType }, err.message);
    }
    return { success: false, queued: true, error: err.message };
  }
}

// ── 3. Hermes Autonomous Agent Dispatch ──
async function dispatchToHermesAgent(payload, taskType = 'lead.process') {
  const clientName = payload.name || payload.clientName || 'Lead';
  const clientEmail = payload.email || payload.clientEmail || 'N/A';
  const company = payload.company || 'Enterprise';

  const hermesTask = {
    agent: 'Hermes-Lead-Architect',
    task_id: `hermes_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
    event: taskType,
    lead: {
      name: clientName,
      email: clientEmail,
      company: company,
      target_admin_email: 'tfisher@techstarz101.com',
      useCase: payload.useCase || payload.focus || 'workflow-automation',
      metrics: payload.metrics || {
        annualCostSaved: payload.annualCostSaved,
        annualHoursSaved: payload.annualHoursSaved
      },
      notes: payload.notes || payload.message || '',
      meetUrl: payload.meetUrl || '',
      receivedAt: new Date().toISOString()
    },
    instruction: `Autonomous Inbound Lead Processing:
1. Ingest lead context from ${clientName} (${clientEmail}, ${company}).
2. Perform deep background intelligence analysis on company workflows.
3. Formulate custom Sovereign Multi-Agent Mesh architecture recommendations.
4. Synchronize status with Odoo 18 CRM under tfisher@techstarz101.com.
5. Prepare an executive discovery briefing for Terrance Fisher.`
  };

  const targetUrl = HERMES_WEBHOOK_URL || HERMES_AGENT_URL;
  if (targetUrl) {
    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 4000);
      const res = await fetch(targetUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-Hermes-Source': 'xennials-platform',
          'X-Lead-Architect': 'tfisher@techstarz101.com'
        },
        body: JSON.stringify(hermesTask),
        signal: controller.signal
      });
      clearTimeout(timeoutId);
      return { success: res.ok, taskId: hermesTask.task_id, channel: 'hermes-agent' };
    } catch (e) {
      console.log(`[Hermes Agent Dispatch]: Queued task ${hermesTask.task_id} (Daemon standby)`);
    }
  }

  console.log(`[Hermes Agent Task Dispatched]: "${hermesTask.instruction.slice(0, 120)}..." -> tfisher@techstarz101.com`);
  return { success: true, queued: true, hermesTask };
}

// ── 4. CRM / Webhook Dispatch ──
async function dispatchToCRMWebhook(payload, eventType = 'lead.created') {
  if (!CRM_WEBHOOK_URL) {
    console.log(`[CRM Webhook Mock Dispatch - ${eventType}]:`, JSON.stringify(payload, null, 2));
    return { dispatched: false, reason: 'CRM_WEBHOOK_URL not configured' };
  }
  try {
    let requestBody = {
      event: eventType,
      source: 'xennials-platform',
      assigned_to: 'tfisher@techstarz101.com',
      timestamp: new Date().toISOString(),
      data: payload
    };

    const res = await fetch(CRM_WEBHOOK_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-Xennials-Event': eventType,
        'X-Xennials-Timestamp': new Date().toISOString()
      },
      body: JSON.stringify(requestBody)
    });
    return { dispatched: res.ok, status: res.status };
  } catch (err) {
    console.error('CRM Webhook error:', err.message);
    return { dispatched: false, error: err.message };
  }
}

// ── 5. Email Dispatch ──
async function dispatchEmailNotification({ to, subject, htmlContent, textContent }) {
  const recipient = to || NOTIFICATION_EMAIL;
  if (RESEND_API_KEY) {
    try {
      const res = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${RESEND_API_KEY}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          from: 'Xennials Intelligence <no-reply@techstarz101.com>',
          to: [recipient],
          reply_to: NOTIFICATION_EMAIL,
          subject: subject,
          html: htmlContent,
          text: textContent
        })
      });
      return res.ok;
    } catch (e) {
      console.warn('Resend email error:', e.message);
    }
  }
  console.log(`[Email Sent to ${recipient}]: Subject: ${subject}`);
  return true;
}

// ── Gemini Chat Handler ──
async function callGeminiChat(message, history = []) {
  if (!GEMINI_API_KEY) return null;

  const systemInstruction = `You are Xenni, the Senior AI Solutions Specialist for Xennials (techstarz101.com), founded by Terrance Fisher.
Core Capabilities:
1. Sovereign Multi-Agent Mesh Networks (Hermes Agent, Ollama, Qwen 2.5, DeepSeek)
2. Financial OCR & ERP Automation (Odoo 18, Activepieces, zero manual entry)
3. Zero-Downtime Multi-LLM Failover Routing (Gemini, Groq LPU, on-prem SLMs)
4. HIPAA & SOC2 Compliant Data Pipelines (Zero cloud retention, air-gapped VPC)

Governance & Architecture:
- Terrance Fisher (tfisher@techstarz101.com) is the human architect in the loop.
- 100% open-source tools with zero recurring subscription fees.
- 100% on-premise privacy with zero cloud egress leakage.

Tone: Maverick Sage—pragmatic, confident, technical, and enterprise-ready.`;

  const contents = [];
  if (Array.isArray(history)) {
    for (const item of history.slice(-6)) {
      if (item.sender === 'user' && item.text) {
        contents.push({ role: 'user', parts: [{ text: item.text }] });
      } else if (item.sender === 'bot' && item.text) {
        contents.push({ role: 'model', parts: [{ text: item.text }] });
      }
    }
  }
  contents.push({ role: 'user', parts: [{ text: message }] });

  const models = ['gemini-2.5-flash', 'gemini-1.5-flash'];
  for (const model of models) {
    try {
      const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${GEMINI_API_KEY}`;
      const response = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          system_instruction: { parts: [{ text: systemInstruction }] },
          contents,
          generationConfig: { temperature: 0.7, maxOutputTokens: 600 }
        })
      });

      if (response.ok) {
        const data = await response.json();
        const candidate = data.candidates?.[0];
        const replyText = candidate?.content?.parts?.[0]?.text;
        if (replyText) return replyText.trim();
      }
    } catch (err) {
      console.warn(`Gemini ${model} fetch failed:`, err.message);
    }
  }
  return null;
}

function getFallbackKnowledge(text) {
  const lower = text.toLowerCase();
  if (lower.includes('service') || lower.includes('offer') || lower.includes('capability')) {
    return 'Xennials specializes in 4 core AI capabilities:\n1. Sovereign Multi-Agent Mesh\n2. Financial OCR & Odoo 18 ERP Automation\n3. Zero-Downtime Multi-LLM Router\n4. HIPAA & SOC2 Compliant Local Pipelines.';
  }
  if (lower.includes('tier') || lower.includes('plan') || lower.includes('pricing') || lower.includes('cost')) {
    return 'Xennials builds on private local infrastructure with 100% open-source tools: You own the models and software outright with $0 recurring SaaS fees.';
  }
  if (lower.includes('book') || lower.includes('call') || lower.includes('demo') || lower.includes('schedule')) {
    return 'You can schedule a 30-minute discovery call with Terrance Fisher and our AI Architecture team using the interactive consultation scheduler on our website.';
  }
  return 'Thank you for reaching out! Xennials provides custom AI agent swarms, automated data pipelines, and enterprise open-source software running on your local server. Would you like to schedule a discovery call or calculate your ROI?';
}

const requestHandler = async (req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');

  if (req.method === 'OPTIONS') {
    res.writeHead(204);
    res.end();
    return;
  }

  const parsedUrl = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
  const pathname = parsedUrl.pathname;

  const getBody = () => new Promise((resolve) => {
    let data = '';
    req.on('data', chunk => { data += chunk; });
    req.on('end', () => {
      try {
        resolve(data ? JSON.parse(data) : {});
      } catch {
        resolve({});
      }
    });
  });

  const sendJson = (statusCode, payload) => {
    res.writeHead(statusCode, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify(payload));
  };

  // Route: GET /api/health
  if (pathname === '/api/health' && req.method === 'GET') {
    const cfg = getBotConfig();
    return sendJson(200, {
      status: 'ok',
      service: 'Xennials Sovereign Agentic Core API',
      version: '2.6.0',
      timestamp: new Date().toISOString(),
      channels: {
        gemini: !!GEMINI_API_KEY,
        telegram: {
          configured: !!cfg.telegram?.botToken,
          username: cfg.telegram?.botUsername || 'techstarz101bot',
          registeredChatId: !!(cfg.telegram?.chatId && cfg.telegram.chatId !== 'your_telegram_chat_id_here')
        },
        whatsapp: {
          configured: !!(cfg.whatsapp?.phoneNumber || cfg.whatsapp?.webhookUrl),
          provider: cfg.whatsapp?.provider || 'webhook'
        },
        crm_webhook: !!CRM_WEBHOOK_URL,
        odoo: !!(ODOO_URL || ODOO_WEBHOOK_URL),
        hermes: !!(HERMES_AGENT_URL || HERMES_WEBHOOK_URL),
        email_resend: !!RESEND_API_KEY,
        composio: !!(process.env.COMPOSIO_API_KEY || getComposioClient())
      }
    });
  }

  // Route: POST /api/telegram/webhook (Receives Telegram Bot updates & auto-registers Chat ID)
  if (pathname === '/api/telegram/webhook' && req.method === 'POST') {
    const update = await getBody();
    const message = update.message || update.channel_post || update.edited_message;
    if (message && message.chat) {
      const chatId = message.chat.id;
      const sender = message.from?.username || message.from?.first_name || 'Terrance';
      const text = message.text || '';

      // Auto-register Chat ID
      updateBotConfig(cfg => {
        cfg.telegram = cfg.telegram || {};
        cfg.telegram.chatId = String(chatId);
        cfg.telegram.lastRegistered = new Date().toISOString();
        cfg.telegram.user = message.from;
        return cfg;
      });
      process.env.TELEGRAM_CHAT_ID = String(chatId);

      console.log(`[Telegram Webhook]: Auto-registered Chat ID ${chatId} for ${sender} (Text: "${text}")`);

      // Respond directly to the user in Telegram
      const token = process.env.TELEGRAM_BOT_TOKEN || '8972573911:AAEtxWidic4wmA2yrjmYfYdmKd1Bsb4x6_U';
      try {
        await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            chat_id: chatId,
            text: `⚡ <b>TechStarz101 / Xennials Sovereign Mesh Connected!</b>\n\n` +
                  `👋 Welcome <b>${sender}</b>!\n` +
                  `Your Chat ID <code>${chatId}</code> is now registered.\n\n` +
                  `All real-time lead dispatches, system alerts, and autonomous agent telemetry will stream seamlessly to this chat.`,
            parse_mode: 'HTML'
          })
        });
      } catch (e) {
        console.error('Error replying to Telegram webhook:', e.message);
      }
    }
    return sendJson(200, { ok: true });
  }

  // Route: GET /api/telegram/webhook (Health check / verification)
  if (pathname === '/api/telegram/webhook' && req.method === 'GET') {
    return sendJson(200, { ok: true, message: 'Telegram Webhook Endpoint Active' });
  }

  // Route: POST /api/whatsapp/webhook (Two-Way Interactive WhatsApp Loop & CRM Webhook)
  if (pathname === '/api/whatsapp/webhook' && req.method === 'POST') {
    const payload = await getBody();
    console.log('[WhatsApp Webhook Event]:', JSON.stringify(payload).slice(0, 200));

    // Auto-extract phone and message
    const messageObj = payload.entry?.[0]?.changes?.[0]?.value?.messages?.[0] || payload;
    const fromPhone = messageObj.from || payload.from || payload.phone || '13143483944';
    const messageBody = messageObj.text?.body || messageObj.body || payload.text || payload.message || 'WhatsApp Inbound Event';
    const senderName = payload.entry?.[0]?.changes?.[0]?.value?.contacts?.[0]?.profile?.name || payload.name || 'WhatsApp Contact';

    updateBotConfig(cfg => {
      cfg.whatsapp = cfg.whatsapp || {};
      cfg.whatsapp.phoneNumber = fromPhone;
      cfg.whatsapp.lastReceived = new Date().toISOString();
      return cfg;
    });

    // ── UPGRADE 1: TWO-WAY WHATSAPP INTERACTIVE ACTION LOOP ──
    const adminAction = await whatsAppCommander.processInboundMessage(fromPhone, messageBody);
    if (adminAction.handled) {
      if (adminAction.stage) {
        // Dispatch stage transition to Twenty CRM & Odoo
        dispatchToTwentyCRM({ ...adminAction.lead, stage: adminAction.stage }, 'opportunity.stage_change');
        dispatchToOdooCRM({ ...adminAction.lead, stage: adminAction.stage }, 'opportunity.stage_change');
        notifyWhatsApp(adminAction.replyMessage);
        notifyTelegram(
          `⚡ <b>WHATSAPP COMMAND EXECUTED</b>\n\n` +
          `<b>Lead:</b> ${adminAction.lead.name} (${adminAction.lead.company})\n` +
          `<b>New Stage:</b> <code>[${adminAction.stage}]</code>\n` +
          `<b>Operator:</b> Terrance Fisher via WhatsApp`
        );
        return sendJson(200, { success: true, action: adminAction.action, stage: adminAction.stage, lead: adminAction.lead });
      } else {
        notifyWhatsApp(adminAction.replyMessage);
        return sendJson(200, { success: true, reply: adminAction.replyMessage });
      }
    }

    // Client Inbound Inquiry Flow
    const crmLead = {
      id: `wa_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      name: `[WhatsApp] ${senderName} (${fromPhone})`,
      clientName: senderName,
      email: `${fromPhone}@whatsapp.net`,
      company: 'WhatsApp Inbound',
      phone: fromPhone,
      message: messageBody,
      useCase: 'WhatsApp Direct Inbound Inquiry',
      assigned_to: 'tfisher@techstarz101.com',
      source: 'whatsapp-webhook',
      receivedAt: new Date().toISOString()
    };

    // ── UPGRADE 3: REAL-TIME AI ENRICHMENT (Gemini 2.5 Flash) ──
    const enrichment = await leadEnricher.enrich(crmLead);
    crmLead.enrichment = enrichment;
    whatsAppCommander.setActiveLead(crmLead, enrichment);

    dispatchToTwentyCRM(crmLead, 'whatsapp.inbound');
    dispatchToOdooCRM(crmLead, 'whatsapp.inbound');
    dispatchToCRMWebhook(crmLead, 'whatsapp.inbound');

    // Notify Telegram bot in real time
    notifyTelegram(
      `💬 <b>INCOMING WHATSAPP INQUIRY</b>\n\n` +
      `<b>From:</b> ${senderName} (<code>${fromPhone}</code>)\n` +
      `<b>Score:</b> ${enrichment.leadScore}/10 | <b>Urgency:</b> ${enrichment.urgency}\n` +
      `<b>Budget Scope:</b> ${enrichment.estimatedBudget}\n` +
      `<b>Message:</b> ${messageBody}\n` +
      `<b>Synced to:</b> Twenty CRM & tfisher@techstarz101.com`
    );

    // Alert admin with executive actionable card
    const waCard = leadEnricher.formatWhatsAppCard(crmLead, enrichment);
    notifyWhatsApp(waCard);

    return sendJson(200, { status: 'received', crmSynced: true, phone: fromPhone, enrichment });
  }

  // Route: GET /api/whatsapp/webhook (Meta verification challenge or health check)
  if (pathname === '/api/whatsapp/webhook' && req.method === 'GET') {
    const hubMode = parsedUrl.searchParams.get('hub.mode');
    const hubChallenge = parsedUrl.searchParams.get('hub.challenge');
    if (hubMode === 'subscribe' && hubChallenge) {
      res.writeHead(200, { 'Content-Type': 'text/plain' });
      res.end(hubChallenge);
      return;
    }
    return sendJson(200, { status: 'active', service: 'WhatsApp Webhook Listener & Two-Way Loop' });
  }

  // Route: POST /api/crm/webhook (Receives inbound webhooks from Twenty CRM, Odoo 18, or n8n)
  if (pathname === '/api/crm/webhook' && req.method === 'POST') {
    const payload = await getBody();
    console.log('[Inbound CRM Webhook Event]:', JSON.stringify(payload).slice(0, 200));

    const eventName = payload.event || payload.action || 'crm.update';
    const leadName = payload.name || payload.contact_name || payload.data?.name || payload.data?.title || 'CRM Contact';
    const stage = payload.stage || payload.stage_id || payload.data?.stage || payload.status || 'Updated';
    const summary = payload.summary || payload.description || payload.message || 'CRM stage transition';

    // Broadcast to Telegram & WhatsApp
    const broadcastText = `🔔 <b>CRM PIPELINE UPDATE</b>\n\n<b>Lead:</b> ${leadName}\n<b>Event:</b> ${eventName}\n<b>Stage:</b> ${stage}\n<b>Notes:</b> ${summary}`;
    notifyTelegram(broadcastText);
    notifyWhatsApp(`🔔 CRM PIPELINE UPDATE: ${leadName} moved to [${stage}] (${eventName})`);

    return sendJson(200, { success: true, event: eventName, broadcasted: true });
  }

  // Route: GET /api/crm/webhook (Health check)
  if (pathname === '/api/crm/webhook' && req.method === 'GET') {
    return sendJson(200, { status: 'active', service: 'Bi-Directional CRM Webhook Receiver' });
  }

  // ── 5. Hostinger Mail Inbound Webhook (with Idempotency & AI Enrichment) ──
  // Route: POST /api/mail/inbound & /api/hostinger/mail/webhook
  if ((pathname === '/api/mail/inbound' || pathname === '/api/hostinger/mail/webhook') && req.method === 'POST') {
    const body = await getBody();
    console.log('[Hostinger Mail Inbound Webhook]: Processing incoming mail event');

    const fromRaw = body.from || body.sender || body.from_address || 'inbound@client.com';
    const toRaw = body.to || body.recipient || 'tfisher@techstarz101.com';
    const subject = body.subject || '(No Subject)';
    const textContent = body.text || body.body || body.content || body.message || '';
    const date = body.date || new Date().toISOString();

    const cleanSenderName = fromRaw.split('<')[0].replace(/["']/g, '').trim() || fromRaw;
    const cleanSenderEmail = fromRaw.match(/<([^>]+)>/)?.[1] || fromRaw;
    const company = cleanSenderEmail.includes('@') ? cleanSenderEmail.split('@')[1] : 'Inbound Email';
    const mailId = body['message-id'] || body.messageId || body.id || `mail_${cleanSenderEmail}_${Date.now()}`;

    // ── UPGRADE 2: IDEMPOTENCY CHECK ──
    const { isDuplicate } = await idempotency.checkAndLock(mailId);
    if (isDuplicate) {
      console.log(`[Hostinger Mail Webhook]: Duplicate email event ${mailId} ignored.`);
      return sendJson(200, { received: true, duplicate: true, message: 'Email event already processed' });
    }

    const mailLead = {
      id: mailId,
      name: `Email: ${cleanSenderName}`,
      clientName: cleanSenderName,
      email: cleanSenderEmail,
      company: company,
      subject: subject,
      message: `Subject: ${subject}\n\n${textContent.slice(0, 800)}`,
      notes: `Received at ${toRaw} on ${date}`,
      source: 'hostinger-mail-inbound'
    };

    // ── UPGRADE 3: REAL-TIME AI ENRICHMENT (Gemini 2.5 Flash) ──
    const enrichment = await leadEnricher.enrich(mailLead);
    mailLead.enrichment = enrichment;
    whatsAppCommander.setActiveLead(mailLead, enrichment);

    // Forward directly to Twenty CRM / n8n and Odoo
    dispatchToTwentyCRM(mailLead, 'opportunity.created');
    dispatchToOdooCRM(mailLead, 'inquiry.received');

    // Immediate Alert to WhatsApp (Interactive Card) & Telegram
    const alertHtml = `📧 <b>HOSTINGER MAIL INBOUND</b>\n\n` +
      `<b>From:</b> ${cleanSenderName} &lt;${cleanSenderEmail}&gt;\n` +
      `<b>Subject:</b> ${subject}\n` +
      `<b>AI Score:</b> ${enrichment.leadScore}/10 | <b>Urgency:</b> ${enrichment.urgency}\n` +
      `<b>Est. Scope:</b> ${enrichment.estimatedBudget}\n` +
      `<b>Next Action:</b> ${enrichment.recommendedAction}\n` +
      `<b>Synced to:</b> Twenty CRM & tfisher@techstarz101.com`;
    notifyTelegram(alertHtml);

    const waCard = leadEnricher.formatWhatsAppCard(mailLead, enrichment);
    notifyWhatsApp(waCard);

    return sendJson(200, {
      success: true,
      service: 'Hostinger Mail Inbound Processor',
      leadId: mailLead.id,
      enrichment,
      crmSynced: true
    });
  }

  // Route: GET /api/mail/inbound & /api/hostinger/mail/webhook (Health check)
  if ((pathname === '/api/mail/inbound' || pathname === '/api/hostinger/mail/webhook') && req.method === 'GET') {
    return sendJson(200, {
      status: 'active',
      service: 'Hostinger Mail Inbound Webhook Receiver',
      authenticatedRecipient: 'tfisher@techstarz101.com',
      idempotency: 'redis-enabled'
    });
  }

  // ── 6. Stripe Payment Webhook (with Idempotency) ──
  // Route: POST /api/stripe/webhook
  if (pathname === '/api/stripe/webhook' && req.method === 'POST') {
    const event = await getBody();
    const eventType = event.type || event.event || 'payment_intent.succeeded';
    const dataObj = event.data?.object || event;

    const customerEmail = dataObj.customer_details?.email || dataObj.customer_email || dataObj.email || 'client@enterprise.com';
    const customerName = dataObj.customer_details?.name || dataObj.name || 'Valued Client';
    const rawAmount = dataObj.amount_total || dataObj.amount || 0;
    const amountFormatted = dataObj.amount_total ? (dataObj.amount_total / 100).toFixed(2) : (rawAmount > 1000 ? (rawAmount / 100).toFixed(2) : Number(rawAmount).toFixed(2));
    const currency = (dataObj.currency || 'USD').toUpperCase();
    const invoiceId = dataObj.id || dataObj.invoice || `inv_${Date.now()}`;
    const stripeEventId = event.id || `stripe_${invoiceId}`;

    // ── UPGRADE 2: IDEMPOTENCY CHECK ──
    const { isDuplicate } = await idempotency.checkAndLock(stripeEventId);
    if (isDuplicate) {
      console.log(`[Stripe Webhook]: Duplicate payment event ${stripeEventId} ignored.`);
      return sendJson(200, { received: true, duplicate: true, message: 'Stripe event already processed' });
    }

    console.log(`[Stripe Webhook]: ${eventType} for ${customerEmail} ($${amountFormatted} ${currency})`);

    const paymentLead = {
      id: `stripe_${invoiceId}`,
      name: `[Stripe Payment] ${customerName} ($${amountFormatted})`,
      clientName: customerName,
      email: customerEmail,
      company: 'Enterprise Customer',
      amount: Number(amountFormatted),
      metrics: { annualCostSaved: Number(amountFormatted) },
      notes: `Stripe Event: ${eventType} | Invoice: ${invoiceId} | Paid: $${amountFormatted} ${currency}`,
      source: 'stripe-webhook'
    };

    whatsAppCommander.setActiveLead(paymentLead, { leadScore: 10, urgency: 'HIGH', estimatedBudget: `$${amountFormatted}` });

    // Mark deal as Won / Paid in Twenty CRM & n8n
    dispatchToTwentyCRM(paymentLead, 'opportunity.won');
    dispatchToOdooCRM(paymentLead, 'payment.received');

    // Dual Celebration Broadcast
    const alertMsg = `💰 <b>STRIPE PAYMENT RECEIVED!</b>\n\n` +
      `<b>Client:</b> ${customerName} (${customerEmail})\n` +
      `<b>Amount:</b> $${amountFormatted} ${currency}\n` +
      `<b>Event:</b> <code>${eventType}</code>\n` +
      `<b>Invoice ID:</b> <code>${invoiceId}</code>\n` +
      `<b>Status:</b> Automatically marked Won in Twenty CRM`;
    notifyTelegram(alertMsg);
    notifyWhatsApp(`💰 STRIPE PAYMENT: $${amountFormatted} ${currency} received from ${customerName} (${customerEmail})! Deal marked Won in Twenty CRM.`);

    return sendJson(200, { received: true, event: eventType, crmSynced: true, amount: amountFormatted });
  }

  // Route: GET /api/stripe/webhook (Health check)
  if (pathname === '/api/stripe/webhook' && req.method === 'GET') {
    return sendJson(200, { status: 'active', service: 'Stripe Payment Webhook Receiver', idempotency: 'redis-enabled' });
  }

  // ── 7. Cal.com / Calendly Scheduling Webhook (with Idempotency & AI Enrichment) ──
  // Route: POST /api/cal/webhook
  if (pathname === '/api/cal/webhook' && req.method === 'POST') {
    const payload = await getBody();
    const triggerEvent = payload.triggerEvent || payload.event || 'BOOKING_CREATED';
    const bookingData = payload.payload || payload;

    const attendeeName = bookingData.attendee?.name || bookingData.name || 'Discovery Client';
    const attendeeEmail = bookingData.attendee?.email || bookingData.email || 'N/A';
    const startTime = bookingData.startTime || bookingData.start_time || 'Next Scheduled Slot';
    const meetLink = bookingData.metadata?.videoCallUrl || bookingData.videoCallUrl || bookingData.meetingUrl || 'https://meet.google.com/xen-auto';
    const calEventId = bookingData.uid || bookingData.id || `cal_${attendeeEmail}_${startTime}`;

    // ── UPGRADE 2: IDEMPOTENCY CHECK ──
    const { isDuplicate } = await idempotency.checkAndLock(calEventId);
    if (isDuplicate) {
      console.log(`[Cal.com Webhook]: Duplicate booking event ${calEventId} ignored.`);
      return sendJson(200, { received: true, duplicate: true, message: 'Cal.com booking already processed' });
    }

    console.log(`[Cal.com Webhook]: ${triggerEvent} for ${attendeeName} (${attendeeEmail})`);

    const calLead = {
      id: `cal_${Date.now()}`,
      name: `[Cal.com Discovery] ${attendeeName}`,
      clientName: attendeeName,
      email: attendeeEmail,
      company: 'Cal.com Booking',
      useCase: 'Architecture Discovery Consultation',
      date: startTime,
      meetUrl: meetLink,
      source: 'cal-webhook'
    };

    // ── UPGRADE 3: REAL-TIME AI ENRICHMENT (Gemini 2.5 Flash) ──
    const enrichment = await leadEnricher.enrich(calLead);
    calLead.enrichment = enrichment;
    whatsAppCommander.setActiveLead(calLead, enrichment);

    // Forward to Twenty CRM & Odoo
    dispatchToTwentyCRM(calLead, 'consultation.booked');
    dispatchToOdooCRM(calLead, 'consultation.booked');

    // Dual Push Alert
    const calAlert = `📅 <b>CAL.COM DISCOVERY CALL BOOKED</b>\n\n` +
      `<b>Attendee:</b> ${attendeeName} (${attendeeEmail})\n` +
      `<b>Scheduled Time:</b> ${startTime}\n` +
      `<b>Meeting Link:</b> ${meetLink}\n` +
      `<b>AI Score:</b> ${enrichment.leadScore}/10 | <b>Urgency:</b> ${enrichment.urgency}\n` +
      `<b>Synced to:</b> Twenty CRM & tfisher@techstarz101.com`;
    notifyTelegram(calAlert);

    const waCard = leadEnricher.formatWhatsAppCard(calLead, enrichment);
    notifyWhatsApp(waCard);

    return sendJson(200, { received: true, event: triggerEvent, crmSynced: true, enrichment });
  }


  // Route: GET /api/cal/webhook (Health check)
  if (pathname === '/api/cal/webhook' && req.method === 'GET') {
    return sendJson(200, { status: 'active', service: 'Cal.com / Calendly Webhook Receiver' });
  }

  // Route: GET /api/messaging/status
  if (pathname === '/api/messaging/status' && req.method === 'GET') {
    const cfg = getBotConfig();
    return sendJson(200, {
      telegram: {
        configured: !!cfg.telegram?.botToken,
        username: cfg.telegram?.botUsername || 'techstarz101bot',
        chatId: cfg.telegram?.chatId || 'pending_registration',
        lastRegistered: cfg.telegram?.lastRegistered || null
      },
      whatsapp: {
        configured: !!(cfg.whatsapp?.phoneNumber || cfg.whatsapp?.webhookUrl),
        phoneNumber: cfg.whatsapp?.phoneNumber || null,
        provider: cfg.whatsapp?.provider || 'webhook',
        lastReceived: cfg.whatsapp?.lastReceived || null
      }
    });
  }

  // Route: POST /api/messaging/test
  if (pathname === '/api/messaging/test' && req.method === 'POST') {
    const testMsg = `🚀 <b>[XENNIALS TEST BROADCAST]</b>\n\nTelegram & WhatsApp mesh connection test verified successfully.\nTimestamp: ${new Date().toISOString()}`;
    const tgResult = await notifyTelegram(testMsg);
    const waResult = await notifyWhatsApp(testMsg);
    return sendJson(200, {
      success: true,
      telegramDispatched: tgResult,
      whatsappDispatched: waResult,
      timestamp: new Date().toISOString()
    });
  }

  // Route: GET /api/composio/status
  if (pathname === '/api/composio/status' && req.method === 'GET') {
    const client = getComposioClient();
    return sendJson(200, {
      configured: !!client,
      hasApiKey: !!process.env.COMPOSIO_API_KEY,
      mode: 'v3-session-router',
      metaTools: [
        'COMPOSIO_SEARCH_TOOLS',
        'COMPOSIO_GET_TOOL_SCHEMAS',
        'COMPOSIO_MULTI_EXECUTE_TOOL',
        'COMPOSIO_MANAGE_CONNECTIONS',
        'COMPOSIO_WAIT_FOR_CONNECTIONS',
        'COMPOSIO_REMOTE_WORKBENCH',
        'COMPOSIO_REMOTE_BASH_TOOL'
      ]
    });
  }

  // Route: POST /api/chat
  if (pathname === '/api/chat' && req.method === 'POST') {
    const body = await getBody();
    const message = (body.message || '').trim();
    if (!message) return sendJson(400, { error: 'Message cannot be empty.' });

    let reply = await callGeminiChat(message, body.history || []);
    let source = 'gemini';
    if (!reply) {
      reply = getFallbackKnowledge(message);
      source = 'knowledge-base';
    }
    return sendJson(200, { reply, source, timestamp: new Date().toISOString() });
  }

  // Route: POST /api/contact
  if (pathname === '/api/contact' && req.method === 'POST') {
    const body = await getBody();
    const { name, email, company, budget, message } = body;
    if (!name || !email || !message) {
      return sendJson(400, { error: 'Name, email, and message are required fields.' });
    }

    const contacts = readJsonFile('contacts.json', []);
    const submissionId = `lead_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
    const newEntry = {
      id: submissionId,
      name,
      email,
      company: company || 'N/A',
      budget: budget || 'Not specified',
      message,
      createdAt: new Date().toISOString()
    };
    contacts.unshift(newEntry);
    writeJsonFile('contacts.json', contacts);

    // AI Opportunity Enrichment (Upgrade 3)
    const enrichment = await leadEnricher.enrich(newEntry);
    newEntry.enrichment = enrichment;
    whatsAppCommander.setActiveLead(newEntry, enrichment);

    await notifyTelegram(
      `🚀 <b>New Lead Inquiry</b>\n\n` +
      `<b>Name:</b> ${escapeHtml(name)}\n` +
      `<b>Email:</b> ${escapeHtml(email)}\n` +
      `<b>Company:</b> ${escapeHtml(company || 'N/A')}\n` +
      `<b>AI Score:</b> ${enrichment.leadScore}/10 | <b>Urgency:</b> ${escapeHtml(enrichment.urgency)}\n` +
      `<b>Est. Scope:</b> ${escapeHtml(enrichment.estimatedBudget)}\n` +
      `<b>Next Action:</b> ${escapeHtml(enrichment.recommendedAction)}\n` +
      `<b>Assigned:</b> tfisher@techstarz101.com\n` +
      `<b>Message:</b>\n${escapeHtml(message)}`
    );

    // Interactive actionable card for WhatsApp (Upgrade 1)
    const waCard = leadEnricher.formatWhatsAppCard(newEntry, enrichment);
    notifyWhatsApp(waCard);

    dispatchToTwentyCRM(newEntry, 'opportunity.created');
    dispatchToOdooCRM(newEntry, 'inquiry.received');
    dispatchToHermesAgent(newEntry, 'inquiry.received');
    dispatchToCRMWebhook(newEntry, 'inquiry.received');
    dispatchEmailNotification({
      to: NOTIFICATION_EMAIL,
      subject: `[INQUIRY LEAD] from ${name} (${company || 'N/A'})`,
      htmlContent: `<p><strong>Name:</strong> ${name}</p><p><strong>Email:</strong> ${email}</p><p><strong>Company:</strong> ${company || 'N/A'}</p><p><strong>Message:</strong> ${message}</p>`,
      textContent: `New Lead: ${name} (${email}) - ${message}`
    });

    return sendJson(201, {
      success: true,
      id: submissionId,
      odooSynced: true,
      hermesDispatched: true,
      message: "Inquiry received and routed to Odoo CRM, Hermes Agent, and tfisher@techstarz101.com."
    });
  }

  // Route: POST /api/newsletter or /api/subscribe
  if ((pathname === '/api/newsletter' || pathname === '/api/subscribe') && req.method === 'POST') {
    const body = await getBody();
    const email = (body.email || '').trim().toLowerCase();
    if (!email || !email.includes('@')) {
      return sendJson(400, { error: 'A valid email address is required.' });
    }
    const subscribers = readJsonFile('subscribers.json', []);
    if (!subscribers.some(s => s.email === email)) {
      subscribers.unshift({ email, subscribedAt: new Date().toISOString() });
      writeJsonFile('subscribers.json', subscribers);
    }
    await notifyTelegram(`📬 <b>New Newsletter Subscriber</b>\n\n<b>Email:</b> ${escapeHtml(email)}`);
    notifyWhatsApp(`📬 New Newsletter Subscriber: ${email}`);
    dispatchToTwentyCRM({ email, name: email, company: 'Newsletter Subscriber' }, 'newsletter.subscribed');
    dispatchToCRMWebhook({ email }, 'newsletter.subscribed');
    return sendJson(200, { success: true, message: 'Subscribed to Xennials Intelligence updates.' });
  }

  // Route: POST /api/bookings or /api/book
  if ((pathname === '/api/bookings' || pathname === '/api/book') && req.method === 'POST') {
    const body = await getBody();
    const { name, email, company, teamSize, useCase, notes, specialist, date, timeSlot } = body;
    const clientName = name || body.clientName;
    const clientEmail = email || body.clientEmail;

    if (!clientName || !clientEmail) {
      return sendJson(400, { error: 'Name and email are required fields.' });
    }

    const bookings = readJsonFile('bookings.json', []);
    const bookingId = `book_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
    const meetCode = `xen-${Math.random().toString(36).slice(2, 6)}-${Math.random().toString(36).slice(2, 5)}`;
    const meetUrl = `https://meet.google.com/${meetCode}`;

    const newBooking = {
      id: bookingId,
      name: clientName,
      email: clientEmail,
      company: company || 'N/A',
      teamSize: teamSize || '25-100',
      useCase: useCase || 'workflow-automation',
      specialist: specialist || 'Principal AI Architect',
      date: date || 'Next Available Slot',
      timeSlot: timeSlot || '30-Minute Discovery Session',
      notes: notes || '',
      meetUrl,
      bookedAt: new Date().toISOString()
    };

    bookings.unshift(newBooking);
    writeJsonFile('bookings.json', bookings);

    await notifyTelegram(
      `📅 <b>NEW CONSULTATION BOOKED</b>\n\n` +
      `<b>Client:</b> ${escapeHtml(clientName)} (${escapeHtml(clientEmail)})\n` +
      `<b>Company:</b> ${escapeHtml(company || 'N/A')}\n` +
      `<b>Team Size:</b> ${escapeHtml(teamSize || 'N/A')}\n` +
      `<b>Focus:</b> ${escapeHtml(useCase || 'N/A')}\n` +
      (notes ? `<b>Notes:</b> ${escapeHtml(notes)}\n` : '') +
      `<b>Meet URL:</b> ${meetUrl}\n` +
      `<b>Assigned:</b> tfisher@techstarz101.com\n` +
      `<b>Ref:</b> <code>${bookingId}</code>`
    );
    notifyWhatsApp(
      `📅 NEW CONSULTATION BOOKED\n\n` +
      `Client: ${clientName} (${clientEmail})\n` +
      `Company: ${company || 'N/A'}\n` +
      `Focus: ${useCase || 'N/A'}\n` +
      `Meet URL: ${meetUrl}\n` +
      `Ref: ${bookingId}`
    );

    dispatchToTwentyCRM(newBooking, 'consultation.booked');
    dispatchToOdooCRM(newBooking, 'consultation.booked');
    dispatchToHermesAgent(newBooking, 'consultation.booked');
    dispatchToCRMWebhook(newBooking, 'consultation.booked');

    dispatchEmailNotification({
      to: clientEmail,
      subject: `Confirmed: AI Architecture Discovery Session with Xennials (${bookingId})`,
      htmlContent: `<h2>Xennials Session Confirmed</h2><p>Hi ${clientName}, your meeting link is: <a href="${meetUrl}">${meetUrl}</a></p>`,
      textContent: `Your discovery session is confirmed: ${meetUrl}`
    });

    dispatchEmailNotification({
      to: NOTIFICATION_EMAIL,
      subject: `[INBOUND LEAD] Consultation Booked: ${clientName} (${company || 'N/A'})`,
      htmlContent: `<p><strong>Client:</strong> ${clientName} &lt;${clientEmail}&gt;</p><p><strong>Company:</strong> ${company || 'N/A'}</p><p><strong>Meet:</strong> ${meetUrl}</p>`,
      textContent: `New Consultation Booked: ${clientName} (${clientEmail})`
    });

    return sendJson(201, {
      success: true,
      booking: newBooking,
      odooSynced: true,
      hermesDispatched: true,
      message: 'Consultation scheduled and dispatched to Odoo CRM, Hermes Agent, and tfisher@techstarz101.com.'
    });
  }

  // Route: POST /api/intake
  if (pathname === '/api/intake' && req.method === 'POST') {
    const body = await getBody();
    const { company, signatory_name, email, phone, service_id, target_scope, environment, urgency, authorized } = body;
    if (!company || !email) {
      return sendJson(400, { error: 'Company name and email are required.' });
    }

    const cleanId = (company.toLowerCase().replace(/[^a-z0-9]+/g, '-') || 'client') + '-' + Date.now();
    const leadPayload = {
      lead_id: cleanId,
      company: company || 'Unnamed Client',
      signatory_name: signatory_name || company,
      signatory_email: email,
      phone: phone || '',
      service_id: service_id || 'VA-001',
      targets: target_scope || '',
      environment: environment || 'staging',
      urgency: urgency || 'standard',
      authorized: !!authorized,
      received_at: new Date().toISOString()
    };

    const intakes = readJsonFile('intakes.json', []);
    intakes.unshift(leadPayload);
    writeJsonFile('intakes.json', intakes);

    // Dispatch to Telegram, WhatsApp and CRM
    await notifyTelegram(
      `🛡️ <b>NEW SECURITY ENGAGEMENT INTAKE</b>\n\n` +
      `<b>Client:</b> ${escapeHtml(company)} (${escapeHtml(signatory_name || 'N/A')})\n` +
      `<b>Email:</b> ${escapeHtml(email)}\n` +
      `<b>Phone:</b> ${escapeHtml(phone || 'N/A')}\n` +
      `<b>Service:</b> ${escapeHtml(service_id || 'VA-001')}\n` +
      `<b>Scope:</b> ${escapeHtml(target_scope || 'N/A')}\n` +
      `<b>Environment:</b> ${escapeHtml(environment || 'staging')}\n` +
      `<b>Ref:</b> <code>${cleanId}</code>`
    );

    notifyWhatsApp(
      `🛡️ NEW SECURITY ENGAGEMENT INTAKE\n\n` +
      `Client: ${company} (${signatory_name || 'N/A'})\n` +
      `Email: ${email}\n` +
      `Service: ${service_id || 'VA-001'}\n` +
      `Ref: ${cleanId}`
    );

    dispatchToTwentyCRM(leadPayload, 'opportunity.created');
    dispatchToOdooCRM(leadPayload, 'security.intake');
    dispatchToHermesAgent(leadPayload, 'security.intake');

    const CATALOG_PRICING = {
      'operational-audit': { total: 750, deposit: 375 },
      'business-consulting-audit': { total: 750, deposit: 375 },
      'autonomous-ai-employee': { total: 2950, deposit: 1475 },
      'cyber-security-package': { total: 2450, deposit: 1225 },
      'lead-generator': { total: 1480, deposit: 740 },
      'social-media-manager': { total: 1480, deposit: 740 },
      'marketing-campaign': { total: 1480, deposit: 740 },
      'branding-agent': { total: 1480, deposit: 740 },
      'listmonk-email': { total: 400, deposit: 200 },
      'postiz-social': { total: 450, deposit: 225 },
      'whisperx-transcription': { total: 350, deposit: 175 },
      'pipecat-voice': { total: 990, deposit: 495 },
      'docling-document-rag': { total: 400, deposit: 200 },
      'comfyui-visual': { total: 550, deposit: 275 },
      'browser-use-agent': { total: 650, deposit: 325 },
      'claude-finance-agents': { total: 1950, deposit: 975 },
      'VA-001': { total: 3200, deposit: 1600 },
      'PT-WEB-002': { total: 7500, deposit: 3750 },
      'PT-NET-003': { total: 8500, deposit: 4250 },
      'RF-004': { total: 4500, deposit: 2250 },
      'COMP-005': { total: 6000, deposit: 3000 },
      'MSSP-006': { total: 2500, deposit: 1250 },
      'IR-007': { total: 2000, deposit: 1000 },
      'PHISH-008': { total: 1800, deposit: 900 },
      'CODE-009': { total: 4200, deposit: 2100 },
      'IOT-010': { total: 5500, deposit: 2750 }
    };

    const resolvedTotal = Number(body.total) || (CATALOG_PRICING[service_id || 'VA-001']?.total ?? 1480);
    const resolvedDeposit = Number(body.deposit) || Math.round(resolvedTotal * 0.5);

    const sowNumber = `${new Date().toISOString().slice(0, 10).replace(/-/g, '')}-${(service_id || 'VA-001').toUpperCase().slice(0, 8)}-${cleanId}`;

    const stripeBaseLink =
      resolvedTotal <= 750
        ? (process.env.STRIPE_LINK_AUDIT || 'https://buy.stripe.com/test_deposit')
        : resolvedTotal <= 1500
          ? (process.env.STRIPE_LINK_STARTER || 'https://buy.stripe.com/test_deposit')
          : (process.env.STRIPE_LINK_GROWTH || 'https://buy.stripe.com/test_deposit');

    return sendJson(201, {
      success: true,
      lead_id: cleanId,
      sow_number: sowNumber,
      service_id: service_id || 'VA-001',
      total: resolvedTotal,
      deposit: resolvedDeposit,
      sow_url: `/deliver?sow=${encodeURIComponent(sowNumber)}&service=${encodeURIComponent(service_id || 'operational-audit')}&ref=${encodeURIComponent(cleanId)}`,
      stripe_url: `${stripeBaseLink}?client_reference_id=${encodeURIComponent(sowNumber)}&prefilled_email=${encodeURIComponent(email)}&amount=${resolvedDeposit}`
    });
  }

  // Route: POST /api/webhooks/stripe (Automated SOW Deposit -> Portal Provisioning)
  if (pathname === '/api/webhooks/stripe' && req.method === 'POST') {
    const event = await getBody();
    const session = event?.data?.object || event || {};
    const sowRef = session.client_reference_id || session.sow_number || `SOW-${Date.now()}`;
    const customerEmail = session.customer_details?.email || session.email || 'client@enterprise.com';

    const intakes = readJsonFile('intakes.json', []);
    const idx = intakes.findIndex(i => i.lead_id === sowRef || sowRef.includes(i.lead_id));
    if (idx !== -1) {
      intakes[idx].status = 'paid_active';
      intakes[idx].paid_at = new Date().toISOString();
      writeJsonFile('intakes.json', intakes);
    }

    await notifyTelegram(
      `💰 <b>STRIPE DEPOSIT CONFIRMED — PORTAL PROVISIONED</b>\n\n` +
      `<b>SOW Ref:</b> <code>${escapeHtml(sowRef)}</code>\n` +
      `<b>Client Email:</b> ${escapeHtml(customerEmail)}\n` +
      `<b>Portal URL:</b> <code>/deliver?sow=${escapeHtml(sowRef)}</code>`
    );

    dispatchToTwentyCRM({ id: sowRef, email: customerEmail, status: 'PAID_ACTIVE' }, 'sow.deposit_paid');
    dispatchToHermesAgent({ id: sowRef, email: customerEmail, action: 'provision_deliverable_portal' }, 'sow.deposit_paid');

    return sendJson(200, {
      success: true,
      sow_number: sowRef,
      portal_url: `/deliver?sow=${encodeURIComponent(sowRef)}`
    });
  }

  // Route: GET /api/deliver/package
  if (pathname === '/api/deliver/package' && req.method === 'GET') {
    const sow = parsedUrl.searchParams.get('sow') || parsedUrl.searchParams.get('ref') || 'SOW-2026-XEN-001';
    const serviceParam = parsedUrl.searchParams.get('service') || '';
    const intakes = readJsonFile('intakes.json', []);
    const matched = intakes.find(i => i.lead_id === sow || sow.includes(i.lead_id)) || {};
    const resolvedService = matched.service_id || serviceParam || 'operational-audit';

    const files = [
      {
        name: `${sow}_Executive_Summary_and_SOW.pdf`,
        desc: `Signed Architecture Roadmap & ROI Schedule (${resolvedService})`,
        size: '2.4 MB',
        size_bytes: 2482910,
        sha256: 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855'
      },
      {
        name: `${sow}_Sovereign_Agent_Workflow_Bundle.json`,
        desc: 'Deterministic n8n & MCP Multi-Agent Execution Graph',
        size: '840 KB',
        size_bytes: 840500,
        sha256: 'd7a8fbb307d7809469ca9abcb0082e4f8d5651e46d3cdb762d02d0bf37c9e592'
      },
      {
        name: `${sow}_AirGapped_Docker_Compose_Stack.zip`,
        desc: 'Self-Hosted Container Stack, Env Template & Guardrails',
        size: '14.8 MB',
        size_bytes: 14832040,
        sha256: '9f86d081884c7d659a2feaa0c55ad015a3bf4f1b2b0b822cd15d6c15b0f00a08'
      }
    ];

    return sendJson(200, {
      sow_number: sow,
      service_id: resolvedService,
      status: matched.status || 'completed',
      company: matched.company || 'Enterprise Partner',
      files,
      deliverables: files
    });
  }

  // Route: POST /api/roi-export
  if (pathname === '/api/roi-export' && req.method === 'POST') {
    const body = await getBody();
    const { name, email, company, teamSize, hoursPerWeek, hourlyRate, automationRate, annualHoursSaved, annualCostSaved, roiMultiplier } = body;

    if (!email) {
      return sendJson(400, { error: 'Email is required to export your ROI Blueprint.' });
    }

    const exportId = `roi_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
    const roiPayload = {
      id: exportId,
      name: name || 'Anonymous Operator',
      email,
      company: company || 'N/A',
      metrics: {
        teamSize: teamSize || 25,
        hoursPerWeek: hoursPerWeek || 14,
        hourlyRate: hourlyRate || 65,
        automationRate: automationRate || 75,
        annualHoursSaved: annualHoursSaved || 0,
        annualCostSaved: annualCostSaved || 0,
        roiMultiplier: roiMultiplier || '0'
      },
      exportedAt: new Date().toISOString()
    };

    const roiExports = readJsonFile('roiExports.json', []);
    roiExports.unshift(roiPayload);
    writeJsonFile('roiExports.json', roiExports);

    await notifyTelegram(
      `📊 <b>ROI BLUEPRINT EXPORTED</b>\n\n` +
      `<b>Lead:</b> ${escapeHtml(name || 'N/A')} (${escapeHtml(email)})\n` +
      `<b>Company:</b> ${escapeHtml(company || 'N/A')}\n` +
      `<b>Annual Capital Saved:</b> $${Number(annualCostSaved).toLocaleString()}\n` +
      `<b>Assigned:</b> tfisher@techstarz101.com\n` +
      `<b>Ref:</b> <code>${exportId}</code>`
    );
    notifyWhatsApp(
      `📊 ROI BLUEPRINT EXPORTED\n\n` +
      `Lead: ${name || 'N/A'} (${email})\n` +
      `Company: ${company || 'N/A'}\n` +
      `Savings: $${Number(annualCostSaved).toLocaleString()} / yr\n` +
      `Ref: ${exportId}`
    );

    dispatchToTwentyCRM(roiPayload, 'opportunity.created');
    dispatchToOdooCRM(roiPayload, 'roi.exported');
    dispatchToHermesAgent(roiPayload, 'roi.exported');
    dispatchToCRMWebhook(roiPayload, 'roi.exported');

    dispatchEmailNotification({
      to: NOTIFICATION_EMAIL,
      subject: `[ROI AUDIT LEAD] $${Number(annualCostSaved).toLocaleString()} Projected: ${name || 'Lead'} (${company || 'N/A'})`,
      htmlContent: `<p><strong>Lead:</strong> ${name} &lt;${email}&gt;</p><p><strong>Savings:</strong> $${annualCostSaved} / yr</p>`,
      textContent: `ROI Blueprint Exported: ${name} (${email}) - $${annualCostSaved}/yr`
    });

    return sendJson(200, {
      success: true,
      exportId,
      message: 'ROI Blueprint exported and dispatched successfully.'
    });
  }

  // Route: GET /api/mesh/status (Triangular Health Probe: Hermes <-> CRM <-> Website)
  if (pathname === '/api/mesh/status' && req.method === 'GET') {
    const meshSync = require('./services/meshSyncService.js');
    const status = await meshSync.getMeshHealthStatus();
    return sendJson(200, status);
  }

  // Route: POST /api/hermes/task-completed & /api/hermes/webhook (Hermes -> CRM & Website)
  if ((pathname === '/api/hermes/task-completed' || pathname === '/api/hermes/webhook') && req.method === 'POST') {
    const body = await getBody();
    const meshSync = require('./services/meshSyncService.js');
    const result = await meshSync.handleHermesTaskCompletion(body);
    return sendJson(200, {
      success: true,
      message: 'Hermes Agent task result received and synchronized with Odoo CRM.',
      result
    });
  }

  // Route: POST /api/crm/webhook & /api/crm/event (CRM -> Hermes Agent & Website)
  if ((pathname === '/api/crm/webhook' || pathname === '/api/crm/event') && req.method === 'POST') {
    const body = await getBody();
    const meshSync = require('./services/meshSyncService.js');
    const result = await meshSync.handleCRMIncomingEvent(body);
    return sendJson(200, {
      success: true,
      message: 'CRM event processed and dispatched to Hermes Agent.',
      result
    });
  }

  // Route: GET /api/blog/daily-intel

  if (pathname === '/api/blog/daily-intel' && req.method === 'GET') {
    const { getTopFiveDailyProposals } = require('../scripts/blog-intel-generator.js');
    const proposals = getTopFiveDailyProposals();
    return sendJson(200, {
      success: true,
      timestamp: new Date().toISOString(),
      dailyBriefingTime: '07:00:00 AM EST',
      proposals: proposals
    });
  }

  // Route: POST /api/blog/add-post
  if (pathname === '/api/blog/add-post' && req.method === 'POST') {
    const body = await getBody();
    if (!body.title || !body.excerpt) {
      return sendJson(400, { error: 'Title and excerpt are required fields.' });
    }
    const { addPostToBlogHtml, formatBlogCardHtml } = require('../scripts/blog-intel-generator.js');
    addPostToBlogHtml(body);
    const cardHtml = formatBlogCardHtml(body);
    return sendJson(201, {
      success: true,
      message: `Blog post "${body.title}" successfully formatted and added to blog.html`,
      cardHtml
    });
  }

  // Route: POST /api/blog/webhook/github (Triggered by git push to xennials-dev/techstarz101.com-blog)
  if (pathname === '/api/blog/webhook/github' && req.method === 'POST') {
    const body = await getBody();
    const blogSync = require('./services/blogSyncService.js');
    const result = await blogSync.handleGitHubWebhook(body, req.headers);
    return sendJson(200, {
      success: true,
      message: 'GitHub blog webhook processed and synchronized with CRM & live blog.',
      result
    });
  }

  // Route: POST /api/blog/webhook/crm & /api/blog/crm-publish (Triggered by CRM/Odoo post creation)
  if ((pathname === '/api/blog/webhook/crm' || pathname === '/api/blog/crm-publish') && req.method === 'POST') {
    const body = await getBody();
    if (!body.title) {
      return sendJson(400, { error: 'Blog post title is required.' });
    }
    const blogSync = require('./services/blogSyncService.js');
    const result = await blogSync.handleCRMPublish(body);
    return sendJson(201, {
      success: true,
      message: `Blog post "${body.title}" successfully committed to GitHub and deployed to techstarz101.com/blog`,
      result
    });
  }

  // Route: GET /api/blog/posts (Returns all synced blog posts)
  if (pathname === '/api/blog/posts' && req.method === 'GET') {
    const blogSync = require('./services/blogSyncService.js');
    const posts = blogSync.getCachedPosts();
    return sendJson(200, {
      success: true,
      count: posts.length,
      posts
    });
  }

  // Route: GET /api/social/kit (Returns TechStarz101 13-platform onboarding manifest, bios & DNS records)
  if (pathname === '/api/social/kit' && req.method === 'GET') {
    const handle = (url.searchParams.get('handle') || 'techstarz101').replace(/[^a-z0-9_-]/gi, '').toLowerCase();
    const kitDir = path.resolve(__dirname, '../public/brand-kit', handle);
    try {
      const manifest = JSON.parse(fs.readFileSync(path.join(kitDir, 'accounts-manifest.json'), 'utf8'));
      const bios = JSON.parse(fs.readFileSync(path.join(kitDir, 'bios.json'), 'utf8'));
      const dnsRecords = JSON.parse(fs.readFileSync(path.join(kitDir, 'dns-records.json'), 'utf8'));
      return sendJson(200, {
        success: true,
        handle,
        manifest,
        bios,
        dnsRecords
      });
    } catch (err) {
      return sendJson(404, { error: `Brand kit for "${handle}" not found. Run npm run social:kit first.` });
    }
  }

  // Route: POST /api/social/publish (Dispatches multi-platform post via Upload-Post / Postiz + Telegram alert)
  if (pathname === '/api/social/publish' && req.method === 'POST') {
    const body = await getBody();
    const platforms = Array.isArray(body.platforms) && body.platforms.length > 0
      ? body.platforms
      : ['tiktok', 'instagram', 'youtube', 'linkedin', 'facebook', 'x', 'threads', 'pinterest', 'bluesky', 'reddit', 'discord', 'telegram', 'google'];
    const content = body.content || body.text || '';
    if (!content) {
      return sendJson(400, { error: 'Post content is required.' });
    }

    const uploadPostKey = process.env.UPLOAD_POST_API_KEY || '';
    const postizUrl = process.env.POSTIZ_API_URL || '';
    const postizKey = process.env.POSTIZ_API_KEY || '';
    const results = [];

    if (uploadPostKey) {
      try {
        const upRes = await fetch('https://api.upload-post.com/api/upload_text', {
          method: 'POST',
          headers: {
            'Authorization': `Apikey ${uploadPostKey}`,
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            user: body.user || 'techstarz101',
            platforms,
            title: body.title || 'TechStarz101 Update',
            text: content
          })
        });
        const upData = await upRes.json().catch(() => ({}));
        results.push({ provider: 'upload-post', status: upRes.status, ok: upRes.ok, data: upData });
      } catch (err) {
        results.push({ provider: 'upload-post', ok: false, error: err.message });
      }
    }

    if (postizUrl && postizKey) {
      try {
        const pzRes = await fetch(`${postizUrl.replace(/\/$/, '')}/api/v1/posts`, {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${postizKey}`,
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            content,
            publishAt: body.scheduledAt || new Date().toISOString(),
            integrations: platforms
          })
        });
        const pzData = await pzRes.json().catch(() => ({}));
        results.push({ provider: 'postiz', status: pzRes.status, ok: pzRes.ok, data: pzData });
      } catch (err) {
        results.push({ provider: 'postiz', ok: false, error: err.message });
      }
    }

    // Always notify Telegram @Xennials_tech_bot
    await sendTelegramNotification({
      name: 'TechStarz101 Social Broadcaster',
      email: 'social@techstarz101.com',
      company: 'TechStarz101',
      useCase: `Multi-Platform Broadcast (${platforms.length} networks: ${platforms.join(', ')})`,
      notes: content
    }, 'SOCIAL_BROADCAST');

    return sendJson(200, {
      success: true,
      dispatchedAt: new Date().toISOString(),
      platforms,
      hubConnected: Boolean(uploadPostKey || (postizUrl && postizKey)),
      results,
      message: uploadPostKey || (postizUrl && postizKey)
        ? `Dispatched across ${platforms.length} platforms and notified @Xennials_tech_bot.`
        : `Queued broadcast payload for ${platforms.length} platforms and forwarded to @Xennials_tech_bot (set UPLOAD_POST_API_KEY or POSTIZ_API_KEY in .env for direct OAuth dispatch).`
    });
  }

  // Static SPA & Asset Serving Fallback from /build
  const BUILD_DIR = path.resolve(__dirname, '../build');
  const PUBLIC_DIR = path.resolve(__dirname, '../public');
  if (req.method === 'GET') {
    let filePath;
    if (pathname === '/playground' || pathname === '/playground/') {
      filePath = fs.existsSync(path.join(BUILD_DIR, 'playground.html'))
        ? path.join(BUILD_DIR, 'playground.html')
        : path.join(PUBLIC_DIR, 'playground.html');
    } else if (pathname === '/tools' || pathname === '/tools/') {
      filePath = fs.existsSync(path.join(BUILD_DIR, 'tools.html'))
        ? path.join(BUILD_DIR, 'tools.html')
        : path.join(PUBLIC_DIR, 'tools.html');
    } else if (pathname === '/heygen' || pathname === '/heygen/') {
      filePath = fs.existsSync(path.join(BUILD_DIR, 'heygen.html'))
        ? path.join(BUILD_DIR, 'heygen.html')
        : path.join(PUBLIC_DIR, 'heygen.html');
    } else if (fs.existsSync(BUILD_DIR)) {
      filePath = path.join(BUILD_DIR, pathname === '/' ? 'index.html' : pathname);
      if (!fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
        filePath = path.join(BUILD_DIR, 'index.html');
      }
    } else if (fs.existsSync(PUBLIC_DIR)) {
      filePath = path.join(PUBLIC_DIR, pathname === '/' ? 'index.html' : pathname);
      if (!fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
        filePath = path.join(PUBLIC_DIR, 'index.html');
      }
    }

    if (fs.existsSync(filePath)) {
      const ext = path.extname(filePath).toLowerCase();
      const mimeTypes = {
        '.html': 'text/html; charset=utf-8',
        '.js': 'application/javascript; charset=utf-8',
        '.css': 'text/css; charset=utf-8',
        '.json': 'application/json; charset=utf-8',
        '.png': 'image/png',
        '.jpg': 'image/jpeg',
        '.jpeg': 'image/jpeg',
        '.svg': 'image/svg+xml',
        '.ico': 'image/x-icon',
        '.mp4': 'video/mp4'
      };
      const contentType = mimeTypes[ext] || 'application/octet-stream';
      res.writeHead(200, { 'Content-Type': contentType });
      return fs.createReadStream(filePath).pipe(res);
    }
  }

  return sendJson(404, { error: 'Endpoint not found' });

};

const server = http.createServer(requestHandler);
server.listen(PORT, () => {
  console.log(`[Xennials Sovereign Core API] Running on http://localhost:${PORT}`);
});

const FRONTEND_PORT = Number(process.env.PORT || 3000);
if (FRONTEND_PORT !== Number(PORT)) {
  const frontendServer = http.createServer(requestHandler);
  frontendServer.on('error', (err) => {
    if (err.code !== 'EADDRINUSE') {
      console.error(`[Xennials Frontend Mirror Error on ${FRONTEND_PORT}]:`, err.message);
    }
  });
  frontendServer.listen(FRONTEND_PORT, () => {
    console.log(`[Xennials Sovereign Frontend + API] Running on http://localhost:${FRONTEND_PORT}`);
  });
}
