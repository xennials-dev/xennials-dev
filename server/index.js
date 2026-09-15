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

const PORT = process.env.SERVER_PORT || 5000;
const GEMINI_API_KEY = process.env.GEMINI_API_KEY || '';
const TELEGRAM_BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN || '';
const TELEGRAM_CHAT_ID = process.env.TELEGRAM_CHAT_ID || '';

const DATA_DIR = path.join(__dirname, 'data');
if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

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

// Telegram notifier helper
async function notifyTelegram(messageText) {
  if (!TELEGRAM_BOT_TOKEN || !TELEGRAM_CHAT_ID) {
    console.log('[Telegram Notification (Mocked)]: ', messageText.replace(/\n/g, ' '));
    return false;
  }
  try {
    const url = `https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`;
    const res = await fetch(url, {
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

// Gemini chat handler
async function callGeminiChat(message, history = []) {
  if (!GEMINI_API_KEY) {
    return null;
  }

  const systemInstruction = `You are Xenni, the Senior AI Solutions Specialist and interactive agent for Xennials (xennials.tech / xennials.ai), founded by Terrance Fisher.
Core Capabilities:
1. Autonomous AI Agent Swarms (Hermes Agent, private orchestration)
2. Financial OCR & ERP Automation (Doc processing, zero manual entry)
3. Custom LLM Fine-Tuning & Local Infrastructure (Llama, DeepSeek, Nemotron)
4. HIPAA & SOC2 Compliant Data Pipelines (Airflow, BigQuery, privacy-first)

Pricing Tiers:
• Starter Swarm: $2,499/mo (up to 5 swarms, 10k runs)
• Professional Swarm: $5,999/mo (up to 25 swarms, custom fine-tuning)
• Enterprise Swarm: Custom ($9,999+/mo, dedicated GPU VPC)

Tone: Highly knowledgeable, polite, concise, professional, and forward-looking. Format key points with clean bullet points when helpful. Always offer to schedule a 30-minute discovery session with the AI architecture team if appropriate.`;

  // Build contents array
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

  const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.6-flash:generateContent?key=${GEMINI_API_KEY}`;
  
  try {
    const response = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        system_instruction: { parts: [{ text: systemInstruction }] },
        contents: contents,
        generationConfig: {
          temperature: 0.7,
          maxOutputTokens: 600
        }
      })
    });

    if (!response.ok) {
      const errText = await response.text();
      console.warn(`Gemini API HTTP ${response.status}:`, errText);
      return null;
    }

    const data = await response.json();
    const candidate = data.candidates?.[0];
    const replyText = candidate?.content?.parts?.[0]?.text;
    return replyText || null;
  } catch (err) {
    console.error('Gemini chat error:', err.message);
    return null;
  }
}

// Knowledge fallback if offline or no key
function getFallbackKnowledge(text) {
  const lower = text.toLowerCase();
  if (lower.includes('service') || lower.includes('offer') || lower.includes('capability')) {
    return 'Xennials specializes in 4 core AI capabilities:\n1. Autonomous AI Agent Swarms\n2. Financial OCR & ERP Automation\n3. Custom LLM Fine-Tuning (Llama 3, Mistral, Gemini)\n4. HIPAA & SOC2 Compliant Data Pipelines.';
  }
  if (lower.includes('tier') || lower.includes('plan') || lower.includes('pricing') || lower.includes('cost')) {
    return 'Our pricing tiers are fully synchronized:\n• Starter Swarm: $2,499/mo - Up to 5 Agent Swarms, 10,000 runs/mo.\n• Professional Swarm: $5,999/mo - Up to 25 Agent Swarms + Custom Fine-Tuning & 24/7 SLA.\n• Enterprise Swarm: Custom ($9,999+/mo) - Unlimited swarms, dedicated GPU VPC & SOC2 compliance.';
  }
  if (lower.includes('book') || lower.includes('call') || lower.includes('demo') || lower.includes('schedule')) {
    return 'You can schedule a 30-minute discovery call with our AI Architecture team using the interactive consultation scheduler on our Contact page.';
  }
  return 'Thank you for reaching out! Xennials provides custom AI agent swarms, automated data pipelines, and enterprise LLM integration. Would you like to schedule a discovery call or explore our pricing tiers?';
}

const server = http.createServer(async (req, res) => {
  // CORS Headers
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

  // Helper to parse JSON body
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
    return sendJson(200, {
      status: 'ok',
      service: 'Xennials AI Core API',
      timestamp: new Date().toISOString(),
      integrations: {
        gemini: !!GEMINI_API_KEY,
        telegram: !!TELEGRAM_BOT_TOKEN
      }
    });
  }

  // Route: POST /api/chat
  if (pathname === '/api/chat' && req.method === 'POST') {
    const body = await getBody();
    const message = (body.message || '').trim();
    if (!message) {
      return sendJson(400, { error: 'Message cannot be empty.' });
    }

    let reply = await callGeminiChat(message, body.history || []);
    let source = 'gemini';

    if (!reply) {
      reply = getFallbackKnowledge(message);
      source = 'knowledge-base';
    }

    return sendJson(200, {
      reply,
      source,
      timestamp: new Date().toISOString()
    });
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

    contacts.push(newEntry);
    writeJsonFile('contacts.json', contacts);

    // Notify Telegram if configured
    const tgMessage = `🚀 <b>[XENNIALS LEAD INTAKE]</b>\n` +
      `<b>Name:</b> ${name}\n` +
      `<b>Email:</b> ${email}\n` +
      `<b>Company:</b> ${company || 'N/A'}\n` +
      `<b>Budget:</b> ${budget || 'N/A'}\n` +
      `<b>Message:</b> ${message}\n` +
      `<b>Lead ID:</b> ${submissionId}`;
    notifyTelegram(tgMessage);

    return sendJson(201, {
      success: true,
      id: submissionId,
      message: "Inquiry received. A specialist will follow up within 2 hours."
    });
  }

  // Route: GET /api/contacts
  if (pathname === '/api/contacts' && req.method === 'GET') {
    const contacts = readJsonFile('contacts.json', []);
    return sendJson(200, { contacts });
  }

  // Route: POST /api/newsletter
  if (pathname === '/api/newsletter' && req.method === 'POST') {
    const body = await getBody();
    const email = (body.email || '').trim().toLowerCase();

    if (!email || !email.includes('@')) {
      return sendJson(400, { error: 'A valid email address is required.' });
    }

    const subscribers = readJsonFile('subscribers.json', []);
    const exists = subscribers.some(s => s.email === email);

    if (!exists) {
      subscribers.push({
        email,
        subscribedAt: new Date().toISOString()
      });
      writeJsonFile('subscribers.json', subscribers);
    }

    return sendJson(200, {
      success: true,
      message: 'Successfully subscribed to Xennials AI Research Briefings.'
    });
  }

  // Route: POST /api/bookings
  if (pathname === '/api/bookings' && req.method === 'POST') {
    const body = await getBody();
    const { name, email, specialist, date, time, notes } = body;

    if (!name || !email || !date || !time) {
      return sendJson(400, { error: 'Name, email, date, and time are required.' });
    }

    const bookings = readJsonFile('bookings.json', []);
    const bookingId = `bk_${Date.now()}`;
    const code1 = Math.random().toString(36).slice(2, 5);
    const code2 = Math.random().toString(36).slice(2, 5);
    const meetLink = `https://meet.google.com/xen-${code1}-${code2}`;

    const newBooking = {
      id: bookingId,
      name,
      email,
      specialist: specialist || { name: 'AI Architecture Lead', role: 'Enterprise Architect' },
      date,
      time,
      notes: notes || '',
      meetLink,
      createdAt: new Date().toISOString()
    };

    bookings.push(newBooking);
    writeJsonFile('bookings.json', bookings);

    const tgBookingMsg = `📅 <b>[XENNIALS CONSULTATION BOOKED]</b>\n` +
      `<b>Client:</b> ${name} (${email})\n` +
      `<b>Specialist:</b> ${newBooking.specialist.name}\n` +
      `<b>Schedule:</b> September ${date}, 2026 @ ${time}\n` +
      `<b>Meet:</b> ${meetLink}`;
    notifyTelegram(tgBookingMsg);

    return sendJson(201, {
      success: true,
      id: bookingId,
      booking: newBooking
    });
  }

  // Route: GET /api/bookings
  if (pathname === '/api/bookings' && req.method === 'GET') {
    const bookings = readJsonFile('bookings.json', []);
    return sendJson(200, { bookings });
  }

  // Fallback 404
  return sendJson(404, { error: 'Endpoint not found' });
});

server.listen(PORT, () => {
  console.log(`[Xennials AI Core API] Running on http://localhost:${PORT}`);
});
