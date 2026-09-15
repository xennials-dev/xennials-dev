// Vercel Serverless Function Handler for Xennials API
// Exposes /api/health, /api/chat, /api/contact, /api/newsletter, /api/bookings

const fs = require('fs');
const path = require('path');

const GEMINI_API_KEY = process.env.GEMINI_API_KEY || '';
const TELEGRAM_BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN || '';
const TELEGRAM_CHAT_ID = process.env.TELEGRAM_CHAT_ID || '';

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
  bookings: []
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

async function notifyTelegram(messageText) {
  if (!TELEGRAM_BOT_TOKEN || !TELEGRAM_CHAT_ID) {
    return false;
  }
  try {
    const res = await fetch(`https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        chat_id: TELEGRAM_CHAT_ID,
        text: messageText,
        parse_mode: 'HTML'
      })
    });
    return res.ok;
  } catch (err) {
    console.error('Telegram notification error:', err.message);
    return false;
  }
}

async function callGeminiChat(message, history = []) {
  if (!GEMINI_API_KEY) return null;

  const systemInstruction = `You are Xenni, the Senior AI Solutions Specialist and interactive agent for Xennials (xennials.tech / xennials.ai), founded by Terrence Fisher.
Core Capabilities:
1. Autonomous AI Agent Swarms (Hermes Agent, private orchestration)
2. Financial OCR & ERP Automation (Doc processing, zero manual entry)
3. Custom LLM Fine-Tuning & Local Infrastructure (Llama, DeepSeek, Nemotron)
4. HIPAA & SOC2 Compliant Data Pipelines (Airflow, BigQuery, privacy-first)

Governance & Architecture:
- Terrence Fisher is the human mastermind in the loop.
- Specialized autonomous AI clones execute operations on client's local servers.
- 100% open-source tools with zero recurring subscription fees.
- 100% on-premise privacy with zero cloud egress leakage.

Tone: Professional, innovative, helpful, enterprise-ready.`;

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
    return 'Xennials specializes in 4 core AI capabilities:\n1. Autonomous AI Agent Swarms\n2. Financial OCR & ERP Automation\n3. Custom LLM Fine-Tuning & Quantization\n4. HIPAA & SOC2 Compliant Local Pipelines.';
  }
  if (lower.includes('tier') || lower.includes('plan') || lower.includes('pricing') || lower.includes('cost')) {
    return 'Xennials builds on private local infrastructure with 100% open-source tools: You own the models and software outright with $0 recurring SaaS fees.';
  }
  if (lower.includes('book') || lower.includes('call') || lower.includes('demo') || lower.includes('schedule')) {
    return 'You can schedule a 30-minute discovery call with Terrence Fisher and our AI Architecture team using the interactive consultation scheduler on our Contact page.';
  }
  return 'Thank you for reaching out! Xennials provides custom AI agent swarms, automated data pipelines, and enterprise open-source software running on your local server. Would you like to schedule a discovery call or learn about our architecture?';
}

module.exports = async function handler(req, res) {
  // CORS
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');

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

  // Parse body if not parsed
  let body = req.body;
  if (typeof body === 'string') {
    try { body = JSON.parse(body); } catch { body = {}; }
  } else if (!body) {
    body = {};
  }

  // Routes
  if (pathname.endsWith('/health') || pathname === '/api') {
    return send(200, {
      status: 'ok',
      service: 'Xennials AI Core Vercel Serverless API',
      timestamp: new Date().toISOString(),
      integrations: {
        gemini: !!GEMINI_API_KEY,
        telegram: !!TELEGRAM_BOT_TOKEN
      }
    });
  }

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

    notifyTelegram(`🚀 <b>New Lead Inquiry</b>\n\n<b>Name:</b> ${name}\n<b>Email:</b> ${email}\n<b>Company:</b> ${company || 'N/A'}\n<b>Budget:</b> ${budget || 'N/A'}\n<b>Ref ID:</b> ${submissionId}\n<b>Message:</b>\n${message}`);

    return send(201, {
      success: true,
      message: 'Inquiry received successfully.',
      referenceId: submissionId,
      timestamp: newEntry.submittedAt
    });
  }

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

    subscribers.unshift({ email, subscribedAt: new Date().toISOString() });
    writeData('subscribers.json', subscribers);

    notifyTelegram(`📬 <b>New Newsletter Subscriber</b>\n\n<b>Email:</b> ${email}`);

    return send(201, { success: true, message: 'Thank you for subscribing to Xennials Intelligence updates.' });
  }

  if (pathname.endsWith('/bookings') && req.method === 'POST') {
    const { specialist, date, timeSlot, clientName, clientEmail, notes } = body;
    if (!specialist || !date || !timeSlot || !clientName || !clientEmail) {
      return send(400, { error: 'Specialist, date, time slot, name, and email are required.' });
    }

    const bookings = readData('bookings.json', []);
    const bookingId = `book_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
    const meetCode = `xen-${Math.random().toString(36).slice(2, 6)}-${Math.random().toString(36).slice(2, 5)}`;
    const meetUrl = `https://meet.google.com/${meetCode}`;

    const newBooking = {
      id: bookingId,
      specialist,
      date,
      timeSlot,
      clientName,
      clientEmail,
      notes: notes || '',
      meetUrl,
      bookedAt: new Date().toISOString()
    };
    bookings.unshift(newBooking);
    writeData('bookings.json', bookings);

    notifyTelegram(`📅 <b>New Consultation Booked</b>\n\n<b>Specialist:</b> ${specialist}\n<b>Date:</b> ${date} at ${timeSlot}\n<b>Client:</b> ${clientName} (${clientEmail})\n<b>Meet Link:</b> ${meetUrl}`);

    return send(201, {
      success: true,
      booking: newBooking,
      message: 'Consultation scheduled successfully.'
    });
  }

  return send(404, { error: 'Endpoint not found', pathname });
};
