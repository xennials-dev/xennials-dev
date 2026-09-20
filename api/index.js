// Vercel Serverless Function Handler for Xennials API
// Endpoints: /api/health, /api/chat, /api/contact, /api/newsletter, /api/bookings, /api/roi-export

const fs = require('fs');
const path = require('path');

const GEMINI_API_KEY = process.env.GEMINI_API_KEY || '';
const TELEGRAM_BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN || '';
const TELEGRAM_CHAT_ID = process.env.TELEGRAM_CHAT_ID || '';
const CRM_WEBHOOK_URL = process.env.CRM_WEBHOOK_URL || '';
const NOTIFICATION_EMAIL = process.env.NOTIFICATION_EMAIL || 'terrence@xennials.tech';
const RESEND_API_KEY = process.env.RESEND_API_KEY || '';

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

// ── 2. CRM / Slack / Discord / Webhook Dispatch ──
async function dispatchToCRMWebhook(payload, eventType = 'lead.created') {
  if (!CRM_WEBHOOK_URL) {
    console.log(`[CRM Webhook Mock Dispatch - ${eventType}]:`, JSON.stringify(payload, null, 2));
    return { dispatched: false, reason: 'CRM_WEBHOOK_URL not configured' };
  }
  try {
    let requestBody = {
      event: eventType,
      source: 'xennials-platform',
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
        avatar_url: 'https://xennials.tech/assets/images/xennials_logo.jpg',
        embeds: [{
          title: `${title}: ${payload.name || payload.clientName || 'Lead'}`,
          color: 0x4f46e5,
          fields: [
            { name: 'Email', value: payload.email || payload.clientEmail || 'N/A', inline: true },
            { name: 'Company', value: payload.company || 'N/A', inline: true },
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
        text: `*Xennials Alert [${eventType}]*\n*Lead:* ${payload.name || payload.email}\n*Company:* ${payload.company || 'N/A'}\n*Ref:* ${payload.id || 'N/A'}`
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

// ── 3. Email Notification Dispatch (Resend or Generic Webhook) ──
async function dispatchEmailNotification({ to, subject, htmlContent, textContent }) {
  if (RESEND_API_KEY) {
    try {
      const res = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${RESEND_API_KEY}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          from: 'Xennials Intelligence <no-reply@xennials.tech>',
          to: [to || NOTIFICATION_EMAIL],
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
  console.log(`[Email Mock Sent to ${to || NOTIFICATION_EMAIL}]: Subject: ${subject}`);
  return true;
}

// ── 4. Gemini AI Chat ──
async function callGeminiChat(message, history = []) {
  if (!GEMINI_API_KEY) return null;

  const systemInstruction = `You are Xenni, the Senior AI Solutions Specialist and interactive agent for Xennials (xennials.tech / xennials.dev), founded by Terrence Fisher.
Core Capabilities:
1. Sovereign Multi-Agent Mesh Networks (Hermes Agent, Ollama, Qwen 2.5, DeepSeek)
2. Financial OCR & ERP Automation (Odoo 18, Activepieces, zero manual entry)
3. Zero-Downtime Multi-LLM Failover Routing (Gemini 1.5 Flash, Groq LPU, on-prem SLMs)
4. HIPAA & SOC2 Compliant Data Pipelines (Zero data retention, air-gapped VPC)

Governance & Architecture:
- Terrence Fisher is the human architect in the loop.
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
    return 'You can schedule a 30-minute discovery call with Terrence Fisher and our AI Architecture team using the interactive consultation scheduler on our website.';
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
      `<b>Ref:</b> <code>${bookingId}</code>`
    );

    // 2. CRM Webhook Dispatch
    dispatchToCRMWebhook(newBooking, 'consultation.booked');

    // 3. Email Dispatch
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
          <p>Best regards,<br/><strong>Terrence Fisher & The Xennials Architecture Team</strong></p>
        </div>
      `,
      textContent: `Hi ${clientName}, your discovery session is confirmed: ${meetUrl}. Reference: ${bookingId}`
    });

    return send(201, {
      success: true,
      booking: newBooking,
      message: 'Consultation scheduled and dispatched across channels.'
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
      `<b>Export Ref:</b> <code>${exportId}</code>`
    );

    // 2. CRM Webhook Dispatch
    dispatchToCRMWebhook(roiPayload, 'roi.exported');

    // 3. Email Dispatch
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
          <p>Ready to deploy your sovereign agent fleet? <a href="https://xennials.tech/#booking" style="color: #6366f1; font-weight: bold;">Schedule your architecture session here.</a></p>
          <p>Best regards,<br/><strong>The Xennials AI Team</strong></p>
        </div>
      `,
      textContent: `Your projected annual savings: $${Number(annualCostSaved).toLocaleString()} across ${annualHoursSaved} hours.`
    });

    return send(201, {
      success: true,
      exportId,
      payload: roiPayload,
      message: 'ROI Blueprint exported and dispatched successfully.'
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

    // Tri-Dispatch
    notifyTelegram(`🚀 <b>New Lead Inquiry</b>\n\n<b>Name:</b> ${name}\n<b>Email:</b> ${email}\n<b>Company:</b> ${company || 'N/A'}\n<b>Budget:</b> ${budget || 'N/A'}\n<b>Ref ID:</b> ${submissionId}\n<b>Message:</b>\n${message}`);
    dispatchToCRMWebhook(newEntry, 'inquiry.received');
    dispatchEmailNotification({
      to: NOTIFICATION_EMAIL,
      subject: `New Lead Inquiry from ${name} (${company || 'N/A'})`,
      htmlContent: `<p><strong>Name:</strong> ${name}</p><p><strong>Email:</strong> ${email}</p><p><strong>Company:</strong> ${company || 'N/A'}</p><p><strong>Message:</strong> ${message}</p>`,
      textContent: `New Lead: ${name} (${email}) - ${message}`
    });

    return send(201, {
      success: true,
      message: 'Inquiry received successfully.',
      referenceId: submissionId,
      timestamp: newEntry.submittedAt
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
      return send(200, { success: true, message: 'You are already subscribed to Xennials Intelligence updates.' });
    }

    const newSub = { email, subscribedAt: new Date().toISOString() };
    subscribers.unshift(newSub);
    writeData('subscribers.json', subscribers);

    notifyTelegram(`📬 <b>New Newsletter Subscriber</b>\n\n<b>Email:</b> ${email}`);
    dispatchToCRMWebhook(newSub, 'newsletter.subscribed');

    return send(201, { success: true, message: 'Thank you for subscribing to Xennials Intelligence updates.' });
  }

  return send(404, { error: 'Endpoint not found', pathname });
};
