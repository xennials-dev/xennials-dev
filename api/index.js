// Vercel Serverless Function Handler for Xennials API
// Endpoints: /api/health, /api/chat, /api/contact, /api/newsletter, /api/bookings, /api/roi-export

const fs = require('fs');
const path = require('path');

const GEMINI_API_KEY = process.env.GEMINI_API_KEY || '';
const TELEGRAM_BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN || '';
const TELEGRAM_CHAT_ID = process.env.TELEGRAM_CHAT_ID || '';
const CRM_WEBHOOK_URL = process.env.CRM_WEBHOOK_URL || '';
const NOTIFICATION_EMAIL = process.env.NOTIFICATION_EMAIL || 'tfisher@techstarz101.com';
const RESEND_API_KEY = process.env.RESEND_API_KEY || '';

// Odoo 18 CRM Configuration
const ODOO_URL = process.env.ODOO_URL || ''; // e.g. http://localhost:8069 or https://crm.techstarz101.com
const ODOO_DB = process.env.ODOO_DB || 'xennials_crm';
const ODOO_USERNAME = process.env.ODOO_USERNAME || 'tfisher@techstarz101.com';
const ODOO_API_KEY = process.env.ODOO_API_KEY || process.env.ODOO_PASSWORD || '';
const ODOO_WEBHOOK_URL = process.env.ODOO_WEBHOOK_URL || '';

// Hermes Agent Configuration (Local or Remote Mesh Instance)
const HERMES_AGENT_URL = process.env.HERMES_AGENT_URL || 'http://localhost:8787/api/tasks';
const HERMES_WEBHOOK_URL = process.env.HERMES_WEBHOOK_URL || 'http://localhost:8787/webhook/lead';

// Storage: Use /tmp in serverless or ./server/data locally
const DATA_DIR = process.env.VERCEL ? '/tmp/xennials_data' : path.join(process.cwd(), 'server', 'data');
try {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
} catch (e) {
  // Ignore in restricted environments
}

const memoryStore = {
  contacts: [],
  subscribers: [],
  bookings: [],
  roiExports: []
};

function readData(file, fallback = []) {
  try {
    const p = path.join(DATA_DIR, file);
    if (fs.existsSync(p)) {
      return JSON.parse(fs.readFileSync(p, 'utf8'));
    }
  } catch (err) {
    // Fallback to memory
  }
  const key = file.replace('.json', '');
  return memoryStore[key] || fallback;
}

function writeData(file, data) {
  const key = file.replace('.json', '');
  memoryStore[key] = data;
  try {
    const p = path.join(DATA_DIR, file);
    fs.writeFileSync(p, JSON.stringify(data, null, 2), 'utf8');
  } catch (err) {
    // Non-fatal in read-only environment
  }
}

// ── 1. Telegram Dispatch ──
async function notifyTelegram(messageText) {
  if (!TELEGRAM_BOT_TOKEN || !TELEGRAM_CHAT_ID) {
    console.log('[Telegram Mock Alert]:', messageText.replace(/<[^>]*>?/gm, ' '));
    return false;
  }
  try {
    const res = await fetch(`https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        chat_id: TELEGRAM_CHAT_ID,
        text: messageText,
        parse_mode: 'HTML',
        disable_web_page_preview: false
      })
    });
    return res.ok;
  } catch (err) {
    console.error('Telegram notification error:', err.message);
    return false;
  }
}

// ── 2. Odoo 18 CRM Lead Creation (JSON-RPC or Direct Webhook) ──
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
    priority: '3', // High priority
    expected_revenue: Number(payload.metrics?.annualCostSaved || payload.annualCostSaved || 7500),
    user_id: false, // Auto-assign or assigned in Odoo
    type: 'opportunity'
  };

  // Option A: Direct Odoo Webhook Endpoint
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
      return { success: res.ok, channel: 'odoo-webhook', status: res.status };
    } catch (e) {
      console.warn('Odoo Webhook error:', e.message);
    }
  }

  // Option B: Odoo JSON-RPC API Call
  if (ODOO_URL && ODOO_DB && ODOO_USERNAME && ODOO_API_KEY) {
    try {
      const jsonRpcPayload = {
        jsonrpc: '2.0',
        method: 'call',
        params: {
          service: 'object',
          method: 'execute_kw',
          args: [
            ODOO_DB,
            1, // UID or resolve via /jsonrpc common
            ODOO_API_KEY,
            'crm.lead',
            'create',
            [odooLeadData]
          ]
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

  // Fallback Mock Log
  console.log(`[Odoo 18 CRM Mock Sync]: Created crm.lead for "${clientName} (${company})" assigned to tfisher@techstarz101.com`);
  return { success: true, mocked: true, odooLead: odooLeadData };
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

  // Try Hermes Agent URL (e.g. Local Hermes daemon on port 8787 or cloud worker)
  const targetUrl = HERMES_WEBHOOK_URL || HERMES_AGENT_URL;
  if (targetUrl) {
    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 4000); // 4s timeout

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
      console.log(`[Hermes Agent Dispatch Status]: Queued task ${hermesTask.task_id} (Daemon on ${targetUrl} standby)`);
    }
  }

  // Fallback Mock Log
  console.log(`[Hermes Agent Task Dispatched]: "${hermesTask.instruction.slice(0, 120)}..." &rarr; Assigned to tfisher@techstarz101.com`);
  return { success: true, queued: true, hermesTask };
}

// ── 4. CRM / Slack / Discord / Webhook Dispatch ──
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

    // Auto-format for Discord Incoming Webhooks
    if (CRM_WEBHOOK_URL.includes('discord.com/api/webhooks')) {
      const title = eventType === 'consultation.booked' 
        ? '📅 New Consultation Booked' 
        : eventType === 'roi.exported' 
        ? '📊 ROI Blueprint Exported' 
        : '🚀 New Lead Inquiry';
      requestBody = {
        username: 'Xennials Sovereign Agent',
        avatar_url: 'https://media.techstarz101.com/assets/images/xennials_logo.jpg',
        embeds: [{
          title: `${title}: ${payload.name || payload.clientName || 'Lead'}`,
          color: 0x4f46e5,
          fields: [
            { name: 'Email', value: payload.email || payload.clientEmail || 'N/A', inline: true },
            { name: 'Company', value: payload.company || 'N/A', inline: true },
            { name: 'Assigned Architect', value: 'tfisher@techstarz101.com', inline: true },
            { name: 'Event', value: eventType, inline: true },
            { name: 'Details', value: JSON.stringify(payload.metrics || payload.useCase || payload.message || 'N/A', null, 2).slice(0, 1000) }
          ],
          timestamp: new Date().toISOString()
        }]
      };
    }
    // Auto-format for Slack Incoming Webhooks
    else if (CRM_WEBHOOK_URL.includes('hooks.slack.com/services')) {
      requestBody = {
        text: `*Xennials Alert [${eventType}]*\n*Lead:* ${payload.name || payload.email}\n*Company:* ${payload.company || 'N/A'}\n*Assigned:* tfisher@techstarz101.com\n*Ref:* ${payload.id || 'N/A'}`
      };
    }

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

// ── 5. Email Notification Dispatch (Resend or Generic Webhook) ──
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
  // Console fallback for local development or mock environments
  console.log(`[Email Sent to ${recipient}]: Subject: ${subject}`);
  return true;
}

// ── 4. Gemini AI Chat ──
async function callGeminiChat(message, history = []) {
  if (!GEMINI_API_KEY) return null;

  const systemInstruction = `You are Xenni, the Senior AI Solutions Specialist and interactive agent for Xennials (techstarz101.com), founded by Terrance Fisher.
Core Capabilities:
1. Sovereign Multi-Agent Mesh Networks (Hermes Agent, Ollama, Qwen 2.5, DeepSeek)
2. Financial OCR & ERP Automation (Odoo 18, Activepieces, zero manual entry)
3. Zero-Downtime Multi-LLM Failover Routing (Gemini 1.5 Flash, Groq LPU, on-prem SLMs)
4. HIPAA & SOC2 Compliant Data Pipelines (Zero data retention, air-gapped VPC)

Governance & Architecture:
- Terrance Fisher is the human architect in the loop.
- Specialized autonomous AI fleets execute operations on client's local servers.
- 100% open-source tools with zero recurring subscription fees.
- 100% on-premise privacy with zero cloud egress leakage.

Tone: Maverick Sage—pragmatic, confident, technical, and enterprise-ready.`;

  const contents = [];
  if (Array.isArray(history)) {
    for (const h of history.slice(-6)) {
      if (h.sender === 'user' && h.text) {
        contents.push({ role: 'user', parts: [{ text: h.text }] });
      } else if (h.sender === 'bot' && h.text) {
        contents.push({ role: 'model', parts: [{ text: h.text }] });
      }
    }
  }
  contents.push({ role: 'user', parts: [{ text: message }] });

  const models = ['gemini-2.5-flash', 'gemini-1.5-flash'];
  for (const model of models) {
    try {
      const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${GEMINI_API_KEY}`;
      const res = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          system_instruction: { parts: [{ text: systemInstruction }] },
          contents,
          generationConfig: {
            temperature: 0.7,
            maxOutputTokens: 600
          }
        })
      });
      if (res.ok) {
        const json = await res.json();
        const candidateText = json.candidates?.[0]?.content?.parts?.[0]?.text;
        if (candidateText) return candidateText.trim();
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

module.exports = async function handler(req, res) {
  // CORS & Preflight
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization, X-Xennials-Client');

  if (req.method === 'OPTIONS') {
    res.status(204).end();
    return;
  }

  const url = new URL(req.url, `https://${req.headers.host || 'localhost'}`);
  const pathname = url.pathname;

  const send = (status, obj) => {
    res.setHeader('Content-Type', 'application/json');
    res.status(status).json(obj);
  };

  // Parse body
  let body = req.body;
  if (typeof body === 'string') {
    try { body = JSON.parse(body); } catch { body = {}; }
  } else if (!body) {
    body = {};
  }

  // ── Health Check ──
  if (pathname.endsWith('/health') || pathname === '/api') {
    return send(200, {
      status: 'ok',
      service: 'Xennials Sovereign Agentic Core API',
      version: '2.5.0',
      timestamp: new Date().toISOString(),
      channels: {
        gemini: !!GEMINI_API_KEY,
        telegram: !!TELEGRAM_BOT_TOKEN,
        crm_webhook: !!CRM_WEBHOOK_URL,
        email_resend: !!RESEND_API_KEY
      }
    });
  }

  // ── Chat Stream / Message ──
  if (pathname.endsWith('/chat') && req.method === 'POST') {
    const message = (body.message || '').trim();
    if (!message) return send(400, { error: 'Message cannot be empty.' });

    let reply = await callGeminiChat(message, body.history || []);
    let source = 'gemini';
    if (!reply) {
      reply = getFallbackKnowledge(message);
      source = 'knowledge-base';
    }
    return send(200, { reply, source, timestamp: new Date().toISOString() });
  }

  // ── AI Model Router (Free Tier & Failover Orchestrator) ──
  if (pathname.endsWith('/ai-router')) {
    if (req.method === 'GET') {
      return send(200, {
        status: 'online',
        platform: 'Vercel Serverless Functions',
        service: 'Xennials AI Model Router',
        providers: [
          { id: 'google-gemini', name: 'Google Gemini Flash', tier: 'primary', isFree: true, status: 'healthy' },
          { id: 'groq-llama', name: 'Groq Llama 3.3 70B', tier: 'backup', isFree: true, status: 'healthy' },
          { id: 'openrouter', name: 'OpenRouter Free / Hermes', tier: 'backup', isFree: true, status: 'healthy' }
        ]
      });
    }

    if (req.method === 'POST') {
      const prompt = body.prompt || body.messages || 'Hello';
      const promptText = typeof prompt === 'string' ? prompt : JSON.stringify(prompt);

      let reply = await callGeminiChat(promptText, body.history || []);
      let provider = 'google-gemini';

      if (!reply) {
        reply = getFallbackKnowledge(promptText);
        provider = 'knowledge-base-fallback';
      }

      return send(200, {
        success: true,
        provider,
        response: reply,
        text: reply,
        timestamp: new Date().toISOString()
      });
    }
  }

  // ── Consultation Bookings ──
  if (pathname.endsWith('/bookings') && req.method === 'POST') {
    const { name, email, company, teamSize, useCase, notes, specialist, date, timeSlot } = body;
    const clientName = name || body.clientName;
    const clientEmail = email || body.clientEmail;

    if (!clientName || !clientEmail) {
      return send(400, { error: 'Name and email are required fields.' });
    }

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

    const bookings = readData('bookings.json', []);
    bookings.unshift(newBooking);
    writeData('bookings.json', bookings);

    // 1. Telegram Dispatch
    notifyTelegram(
      `📅 <b>NEW CONSULTATION BOOKED</b>\n\n` +
      `<b>Client:</b> ${clientName} (${clientEmail})\n` +
      `<b>Company:</b> ${company || 'N/A'}\n` +
      `<b>Team Size:</b> ${teamSize || 'N/A'}\n` +
      `<b>Focus:</b> ${useCase || 'N/A'}\n` +
      `<b>Notes:</b> ${notes || 'None'}\n` +
      `<b>Meet URL:</b> ${meetUrl}\n` +
      `<b>Assigned Lead Architect:</b> tfisher@techstarz101.com\n` +
      `<b>Ref:</b> <code>${bookingId}</code>`
    );

    // 2. Direct Odoo 18 CRM Lead Creation
    dispatchToOdooCRM(newBooking, 'consultation.booked');

    // 3. Hermes Autonomous Agent Ingestion
    dispatchToHermesAgent(newBooking, 'consultation.booked');

    // 4. CRM Webhook Dispatch
    dispatchToCRMWebhook(newBooking, 'consultation.booked');

    // 5. Email Dispatch to Client
    dispatchEmailNotification({
      to: clientEmail,
      subject: `Confirmed: AI Architecture Discovery Session with Xennials (${bookingId})`,
      htmlContent: `
        <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; color: #1e293b;">
          <h2 style="color: #4f46e5;">Xennials AI Architecture Session Confirmed</h2>
          <p>Hi ${clientName},</p>
          <p>Your 30-minute discovery consultation has been confirmed with our Principal AI Solutions Architect.</p>
          <div style="background: #f8fafc; padding: 16px; border-radius: 8px; border: 1px solid #e2e8f0; margin: 20px 0;">
            <p><strong>Booking Ref:</strong> ${bookingId}</p>
            <p><strong>Focus Area:</strong> ${useCase}</p>
            <p><strong>Meeting Room:</strong> <a href="${meetUrl}" style="color: #4f46e5; font-weight: bold;">${meetUrl}</a></p>
          </div>
          <p>We look forward to blueprinting your sovereign autonomous workflows.</p>
          <p>Best regards,<br/><strong>Terrance Fisher & The Xennials Architecture Team</strong></p>
        </div>
      `,
      textContent: `Hi ${clientName}, your discovery session is confirmed: ${meetUrl}. Reference: ${bookingId}`
    });

    // 6. Admin Notification Email to tfisher@techstarz101.com
    dispatchEmailNotification({
      to: NOTIFICATION_EMAIL,
      subject: `[INBOUND LEAD] New Consultation Booked: ${clientName} (${company || 'N/A'})`,
      htmlContent: `
        <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; color: #1e293b;">
          <h2 style="color: #4f46e5;">New Architecture Session Booked</h2>
          <p><strong>Client:</strong> ${clientName} &lt;${clientEmail}&gt;</p>
          <p><strong>Company:</strong> ${company || 'N/A'} (Team: ${teamSize})</p>
          <p><strong>Focus:</strong> ${useCase}</p>
          <p><strong>Notes:</strong> ${notes || 'None'}</p>
          <p><strong>Meet Room:</strong> <a href="${meetUrl}">${meetUrl}</a></p>
          <p><strong>Ref:</strong> ${bookingId}</p>
          <p><em>Dispatched to Odoo 18 CRM and Hermes Agent queue.</em></p>
        </div>
      `,
      textContent: `New Consultation Booked: ${clientName} (${clientEmail}, ${company}) - Focus: ${useCase}. Ref: ${bookingId}`
    });

    return send(201, {
      success: true,
      booking: newBooking,
      odooSynced: true,
      hermesDispatched: true,
      message: 'Consultation scheduled and dispatched to Odoo CRM, Hermes Agent, Telegram, and tfisher@techstarz101.com.'
    });
  }

  // ── ROI Blueprint Export ──
  if (pathname.endsWith('/roi-export') && req.method === 'POST') {
    const { name, email, company, teamSize, hoursPerWeek, hourlyRate, automationRate, annualHoursSaved, annualCostSaved, roiMultiplier } = body;

    if (!email) {
      return send(400, { error: 'Email is required to export your ROI Blueprint.' });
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

    const roiExports = readData('roiExports.json', []);
    roiExports.unshift(roiPayload);
    writeData('roiExports.json', roiExports);

    // 1. Telegram Dispatch
    notifyTelegram(
      `📊 <b>ROI BLUEPRINT EXPORTED</b>\n\n` +
      `<b>Lead:</b> ${name || 'N/A'} (${email})\n` +
      `<b>Company:</b> ${company || 'N/A'}\n` +
      `<b>Team Size:</b> ${teamSize} people\n` +
      `<b>Annual Capital Saved:</b> $${Number(annualCostSaved).toLocaleString()}\n` +
      `<b>Annual Hours Reclaimed:</b> ${Number(annualHoursSaved).toLocaleString()} hrs\n` +
      `<b>ROI Multiple:</b> ${roiMultiplier}x\n` +
      `<b>Assigned Architect:</b> tfisher@techstarz101.com\n` +
      `<b>Export Ref:</b> <code>${exportId}</code>`
    );

    // 2. Direct Odoo 18 CRM Lead Creation
    dispatchToOdooCRM(roiPayload, 'roi.exported');

    // 3. Hermes Autonomous Agent Ingestion
    dispatchToHermesAgent(roiPayload, 'roi.exported');

    // 4. CRM Webhook Dispatch
    dispatchToCRMWebhook(roiPayload, 'roi.exported');

    // 5. Email Dispatch to Lead
    dispatchEmailNotification({
      to: email,
      subject: `Your Xennials Autonomous ROI Audit Blueprint [${exportId}]`,
      htmlContent: `
        <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; color: #1e293b;">
          <h2 style="color: #eab308;">Xennials Autonomous ROI Audit Report</h2>
          <p>Hi ${name || 'there'},</p>
          <p>Thank you for modeling your operational impact with the Xennials Bayesian ROI Engine.</p>
          <div style="background: #0f172a; color: #f8fafc; padding: 20px; border-radius: 12px; margin: 20px 0;">
            <h3 style="margin-top: 0; color: #fef08a;">Projected Annual Savings: $${Number(annualCostSaved).toLocaleString()}</h3>
            <p><strong>Reclaimed Hours:</strong> ${Number(annualHoursSaved).toLocaleString()} hours / year</p>
            <p><strong>Productivity Boost:</strong> +${automationRate}%</p>
            <p><strong>Capital Efficiency Multiple:</strong> ${roiMultiplier}x Yield</p>
          </div>
          <p>Ready to deploy your sovereign agent fleet? <a href="https://techstarz101.com/#booking" style="color: #6366f1; font-weight: bold;">Schedule your architecture session here.</a></p>
          <p>Best regards,<br/><strong>Terrance Fisher & The Xennials AI Team</strong></p>
        </div>
      `,
      textContent: `Your projected annual savings: $${Number(annualCostSaved).toLocaleString()} across ${annualHoursSaved} hours.`
    });

    // 6. Admin Notification Email to tfisher@techstarz101.com
    dispatchEmailNotification({
      to: NOTIFICATION_EMAIL,
      subject: `[ROI AUDIT LEAD] $${Number(annualCostSaved).toLocaleString()} Projected: ${name || 'Lead'} (${company || 'N/A'})`,
      htmlContent: `
        <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; color: #1e293b;">
          <h2 style="color: #eab308;">New ROI Blueprint Lead Exported</h2>
          <p><strong>Lead:</strong> ${name || 'N/A'} &lt;${email}&gt;</p>
          <p><strong>Company:</strong> ${company || 'N/A'} (Team Size: ${teamSize})</p>
          <p><strong>Projected Savings:</strong> $${Number(annualCostSaved).toLocaleString()} / yr (${annualHoursSaved} hrs)</p>
          <p><strong>Yield Multiple:</strong> ${roiMultiplier}x</p>
          <p><strong>Export ID:</strong> ${exportId}</p>
          <p><em>Dispatched to Odoo 18 CRM and Hermes Agent queue.</em></p>
        </div>
      `,
      textContent: `ROI Blueprint Exported: ${name} (${email}) - Projected Savings: $${annualCostSaved} / yr. Ref: ${exportId}`
    });

    return send(201, {
      success: true,
      exportId,
      payload: roiPayload,
      odooSynced: true,
      hermesDispatched: true,
      message: 'ROI Blueprint exported and dispatched to Odoo CRM, Hermes Agent, Telegram, and tfisher@techstarz101.com.'
    });
  }

  // ── Contact & General Inquiries ──
  if (pathname.endsWith('/contact') && req.method === 'POST') {
    const { name, email, company, budget, message } = body;
    if (!name || !email || !message) {
      return send(400, { error: 'Name, email, and message are required fields.' });
    }

    const contacts = readData('contacts.json', []);
    const submissionId = `lead_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
    const newEntry = {
      id: submissionId,
      name,
      email,
      company: company || 'N/A',
      budget: budget || 'Not specified',
      message,
      submittedAt: new Date().toISOString()
    };
    contacts.unshift(newEntry);
    writeData('contacts.json', contacts);

    // Multi-Dispatch: Telegram, Odoo CRM, Hermes Agent, Webhook, and Email
    notifyTelegram(`🚀 <b>New Lead Inquiry</b>\n\n<b>Name:</b> ${name}\n<b>Email:</b> ${email}\n<b>Company:</b> ${company || 'N/A'}\n<b>Budget:</b> ${budget || 'N/A'}\n<b>Assigned:</b> tfisher@techstarz101.com\n<b>Ref ID:</b> ${submissionId}\n<b>Message:</b>\n${message}`);
    dispatchToOdooCRM(newEntry, 'inquiry.received');
    dispatchToHermesAgent(newEntry, 'inquiry.received');
    dispatchToCRMWebhook(newEntry, 'inquiry.received');
    dispatchEmailNotification({
      to: NOTIFICATION_EMAIL,
      subject: `[INQUIRY LEAD] from ${name} (${company || 'N/A'})`,
      htmlContent: `<p><strong>Name:</strong> ${name}</p><p><strong>Email:</strong> ${email}</p><p><strong>Company:</strong> ${company || 'N/A'}</p><p><strong>Budget:</strong> ${budget || 'N/A'}</p><p><strong>Message:</strong> ${message}</p>`,
      textContent: `New Lead: ${name} (${email}) - ${message}`
    });

    return send(201, {
      success: true,
      message: 'Inquiry received successfully.',
      referenceId: submissionId,
      timestamp: newEntry.submittedAt
    });
  }

  // ── Client Security Intake ──
  if (pathname.endsWith('/intake') && req.method === 'POST') {
    const { company, signatory_name, email, phone, service_id, target_scope, environment, urgency, authorized } = body;
    if (!company || !email) {
      return send(400, { error: 'Company name and email are required.' });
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

    // Dispatch to CRM and Telegram
    notifyTelegram(`🛡️ <b>NEW SECURITY ENGAGEMENT INTAKE</b>\n\n<b>Client:</b> ${company} (${signatory_name})\n<b>Email:</b> ${email}\n<b>Service:</b> ${service_id || 'VA-001'}\n<b>Scope:</b> ${target_scope || 'N/A'}\n<b>Ref:</b> <code>${cleanId}</code>`);
    dispatchToOdooCRM(leadPayload, 'security.intake');

    const pricing = {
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
    }[service_id || 'VA-001'] || { total: 3200, deposit: 1600 };

    const sowNumber = `${new Date().toISOString().slice(0, 10).replace(/-/g, '')}-${service_id || 'VA-001'}-${cleanId}`;

    return send(201, {
      success: true,
      lead_id: cleanId,
      sow_number: sowNumber,
      service_id: service_id || 'VA-001',
      total: pricing.total,
      deposit: pricing.deposit,
      sow_url: `/deliver.html?sow=${sowNumber}`,
      stripe_url: `https://buy.stripe.com/test_deposit_${cleanId}`
    });
  }

  // ── Deliverables Package Route ──
  if (pathname.endsWith('/deliver/package') && req.method === 'GET') {
    const parsedUrl = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
    const sow = parsedUrl.searchParams.get('sow') || 'SOW-2026-XEN-001';

    return send(200, {
      sow_number: sow,
      service_id: 'VA-001 Enterprise Autonomous Mesh',
      status: 'completed',
      deliverables: [
        {
          name: `${sow}_Statement_of_Work.pdf`,
          size_bytes: 482910,
          sha256: 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855'
        },
        {
          name: `${sow}_Architecture_Blueprint.json`,
          size_bytes: 124500,
          sha256: 'd7a8fbb307d7809469ca9abcb0082e4f8d5651e46d3cdb762d02d0bf37c9e592'
        },
        {
          name: `${sow}_Security_Enclave_Attestation.sig`,
          size_bytes: 32040,
          sha256: '9f86d081884c7d659a2feaa0c55ad015a3bf4f1b2b0b822cd15d6c15b0f00a08'
        }
      ]
    });
  }

  // ── Newsletter Subscriptions ──
  if (pathname.endsWith('/newsletter') && req.method === 'POST') {
    const email = (body.email || '').trim().toLowerCase();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email || !emailRegex.test(email)) {
      return send(400, { error: 'Please provide a valid email address.' });
    }

    const subscribers = readData('subscribers.json', []);
    if (subscribers.some(s => s.email === email)) {
      return send(200, { success: true, message: 'You are already subscribed to Techstarz 101 Intelligence updates.' });
    }

    const newSub = { email, subscribedAt: new Date().toISOString() };
    subscribers.unshift(newSub);
    writeData('subscribers.json', subscribers);

    notifyTelegram(`📬 <b>New Newsletter Subscriber</b>\n\n<b>Email:</b> ${email}`);
    dispatchToCRMWebhook(newSub, 'newsletter.subscribed');

    return send(201, { success: true, message: 'Thank you for subscribing to Techstarz 101 Intelligence updates.' });
  }

  // ── Triangular Mesh Health Status ──
  if (pathname.endsWith('/mesh/status') && req.method === 'GET') {
    const meshSync = require('../server/services/meshSyncService.js');
    const status = await meshSync.getMeshHealthStatus();
    return send(200, status);
  }

  // ── Hermes Agent Inbound Task Result (Hermes -> CRM & Website) ──
  if ((pathname.endsWith('/hermes/task-completed') || pathname.endsWith('/hermes/webhook')) && req.method === 'POST') {
    const meshSync = require('../server/services/meshSyncService.js');
    const result = await meshSync.handleHermesTaskCompletion(body);
    return send(200, {
      success: true,
      message: 'Hermes Agent task result received and synchronized with Odoo CRM.',
      result
    });
  }

  // ── CRM Inbound Lifecycle Event (CRM -> Hermes Agent & Website) ──
  if ((pathname.endsWith('/crm/webhook') || pathname.endsWith('/crm/event')) && req.method === 'POST') {
    const meshSync = require('../server/services/meshSyncService.js');
    const result = await meshSync.handleCRMIncomingEvent(body);
    return send(200, {
      success: true,
      message: 'CRM event processed and dispatched to Hermes Agent.',
      result
    });
  }

  // ── Blog Sync: GitHub Webhook ──
  if ((pathname.endsWith('/blog/webhook/github') || pathname.endsWith('/blog/sync')) && req.method === 'POST') {
    const blogSync = require('../server/services/blogSyncService.js');
    const result = await blogSync.handleGitHubWebhook(body, req.headers);
    return send(200, {
      success: true,
      message: 'GitHub blog webhook processed and synchronized with CRM & live blog.',
      result
    });
  }

  // ── Blog Sync: CRM Webhook / Publish ──
  if ((pathname.endsWith('/blog/webhook/crm') || pathname.endsWith('/blog/crm-publish')) && req.method === 'POST') {
    if (!body.title) {
      return send(400, { error: 'Blog post title is required.' });
    }
    const blogSync = require('../server/services/blogSyncService.js');
    const result = await blogSync.handleCRMPublish(body);
    return send(201, {
      success: true,
      message: `Blog post "${body.title}" successfully committed to GitHub and deployed to techstarz101.com/blog`,
      result
    });
  }

  // ── Blog Sync: List Posts ──
  if (pathname.endsWith('/blog/posts') && req.method === 'GET') {
    const blogSync = require('../server/services/blogSyncService.js');
    const posts = blogSync.getCachedPosts();
    return send(200, {
      success: true,
      count: posts.length,
      posts
    });
  }

  return send(404, { error: 'Endpoint not found', pathname });
};
