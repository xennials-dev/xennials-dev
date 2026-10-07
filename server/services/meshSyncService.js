/**
 * Sovereign Tri-Directional Mesh Sync Service:
 * Hermes Agent <---> Odoo 18 CRM <---> Techstarz 101 Website
 * 
 * Provides:
 * 1. Website -> Hermes & CRM (Lead dispatch, audit booking, ROI analysis)
 * 2. Hermes -> CRM & Website (Autonomous task completion, audit report delivery)
 * 3. CRM -> Hermes & Website (Stage triggers, automated agent assignment)
 * 4. Real-time Telemetry & Telegram Alerts (@Xennials_tech_bot)
 */

const fs = require('fs');
const path = require('path');

const ODOO_URL = process.env.ODOO_URL || '';
const ODOO_DB = process.env.ODOO_DB || 'xennials_crm';
const ODOO_USERNAME = process.env.ODOO_USERNAME || 'tfisher@techstarz101.com';
const ODOO_API_KEY = process.env.ODOO_API_KEY || process.env.ODOO_PASSWORD || '';
const ODOO_WEBHOOK_URL = process.env.ODOO_WEBHOOK_URL || '';

const HERMES_AGENT_URL = process.env.HERMES_AGENT_URL || 'http://localhost:8787/api/tasks';
const HERMES_WEBHOOK_URL = process.env.HERMES_WEBHOOK_URL || 'http://localhost:8787/webhook/lead';

const CRM_WEBHOOK_URL = process.env.CRM_WEBHOOK_URL || '';
const TELEGRAM_BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN || '8972573911:AAEtxWidic4wmA2yrjmYfYdmKd1Bsb4x6_U';
const TELEGRAM_CHAT_ID = process.env.TELEGRAM_CHAT_ID || '';

const DATA_DIR = process.env.VERCEL ? '/tmp/xennials_data' : path.resolve(__dirname, '../data');
const BOT_CONFIG_FILE = path.join(DATA_DIR, 'bot_config.json');
try {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
} catch (e) {}

const STATE_FILE = path.join(DATA_DIR, 'mesh_sync_state.json');

function getMeshState() {
  try {
    if (fs.existsSync(STATE_FILE)) {
      return JSON.parse(fs.readFileSync(STATE_FILE, 'utf8'));
    }
  } catch (err) {}
  return {
    tasks: [],
    crmEvents: [],
    lastSync: null
  };
}

function saveMeshState(state) {
  try {
    fs.writeFileSync(STATE_FILE, JSON.stringify(state, null, 2), 'utf8');
  } catch (err) {
    console.error('[MeshSync]: Error writing state:', err.message);
  }
}

/**
 * Telegram Dispatcher
 */
async function alertTelegram(htmlMessage) {
  let token = process.env.TELEGRAM_BOT_TOKEN || TELEGRAM_BOT_TOKEN;
  let chatId = process.env.TELEGRAM_CHAT_ID || TELEGRAM_CHAT_ID;

  if (fs.existsSync(BOT_CONFIG_FILE)) {
    try {
      const cfg = JSON.parse(fs.readFileSync(BOT_CONFIG_FILE, 'utf8'));
      if (cfg.telegram?.botToken) token = cfg.telegram.botToken;
      if (cfg.telegram?.chatId) chatId = cfg.telegram.chatId;
    } catch (e) {}
  }

  if (!token || !chatId || chatId === 'your_telegram_chat_id_here') {
    console.log('[Telegram Alert]:', htmlMessage.replace(/<[^>]*>?/gm, ' '));
    return false;
  }
  try {
    const url = `https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`;
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        chat_id: TELEGRAM_CHAT_ID,
        text: htmlMessage,
        parse_mode: 'HTML'
      })
    });
    return res.ok;
  } catch (err) {
    console.error('[Telegram]: Notification failed:', err.message);
    return false;
  }
}

/**
 * 1. WEBSITE -> HERMES AGENT DISPATCH
 */
async function dispatchToHermes(leadPayload, eventType = 'lead.created') {
  const taskId = `hermes_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
  const clientName = leadPayload.name || leadPayload.clientName || 'Anonymous';
  const clientEmail = leadPayload.email || leadPayload.clientEmail || 'N/A';
  const company = leadPayload.company || 'N/A';

  const hermesPayload = {
    agent: 'Hermes-Lead-Architect',
    task_id: taskId,
    event: eventType,
    source: 'techstarz101-website',
    lead: {
      name: clientName,
      email: clientEmail,
      company: company,
      target_admin_email: 'tfisher@techstarz101.com',
      useCase: leadPayload.useCase || leadPayload.focus || 'workflow-automation',
      metrics: leadPayload.metrics || {},
      notes: leadPayload.notes || leadPayload.message || '',
      meetUrl: leadPayload.meetUrl || '',
      receivedAt: new Date().toISOString()
    },
    instruction: `Autonomous Inbound Lead Processing:
1. Ingest lead context from ${clientName} (${clientEmail}, ${company}).
2. Perform background intelligence analysis on company workflows.
3. Formulate custom Sovereign Multi-Agent Mesh architecture recommendations.
4. Synchronize status with Odoo 18 CRM under tfisher@techstarz101.com.
5. Prepare an executive discovery briefing for Terrance Fisher.`
  };

  // Record task in local state
  const state = getMeshState();
  state.tasks.unshift({
    taskId,
    eventType,
    clientName,
    clientEmail,
    company,
    status: 'dispatched_to_hermes',
    dispatchedAt: new Date().toISOString()
  });
  if (state.tasks.length > 100) state.tasks.pop();
  saveMeshState(state);

  const targetUrl = HERMES_WEBHOOK_URL || HERMES_AGENT_URL;
  let dispatched = false;
  if (targetUrl) {
    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 4000);
      const res = await fetch(targetUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-Hermes-Source': 'techstarz101-platform',
          'X-Lead-Architect': 'tfisher@techstarz101.com'
        },
        body: JSON.stringify(hermesPayload),
        signal: controller.signal
      });
      clearTimeout(timeoutId);
      dispatched = res.ok;
    } catch (e) {
      console.log(`[Hermes Dispatch]: Task ${taskId} queued locally (Daemon standby).`);
    }
  }

  return { success: true, taskId, dispatched, payload: hermesPayload };
}

/**
 * 2. HERMES AGENT -> CRM & WEBSITE SYNC
 * Called when Hermes Agent completes an analysis, audit, or background research task
 */
async function handleHermesTaskCompletion(completionPayload) {
  const { taskId, leadEmail, report, recommendations, status = 'completed' } = completionPayload;

  console.log(`[Hermes -> CRM Sync]: Ingesting completed task ${taskId || 'N/A'}`);

  // Update mesh state
  const state = getMeshState();
  const existingTask = state.tasks.find(t => t.taskId === taskId);
  if (existingTask) {
    existingTask.status = status;
    existingTask.completedAt = new Date().toISOString();
    existingTask.report = report;
    existingTask.recommendations = recommendations;
  } else {
    state.tasks.unshift({
      taskId: taskId || `hermes_comp_${Date.now()}`,
      leadEmail,
      status,
      report,
      recommendations,
      completedAt: new Date().toISOString()
    });
  }
  state.lastSync = new Date().toISOString();
  saveMeshState(state);

  // Sync to Odoo 18 CRM as a Lead Note / Stage Update
  let crmSynced = false;
  if (ODOO_WEBHOOK_URL) {
    try {
      const odooPayload = {
        event: 'hermes.task.completed',
        task_id: taskId,
        partner_email: leadEmail,
        notes: `[Hermes Agent Autonomous Audit Report]:\n${report || 'Analysis complete'}\n\nRecommendations:\n${Array.isArray(recommendations) ? recommendations.join('\n- ') : recommendations || 'Standard 3-Agent Mesh'}`,
        updated_by: 'Hermes-Lead-Architect'
      };
      const res = await fetch(ODOO_WEBHOOK_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(odooPayload)
      });
      crmSynced = res.ok;
    } catch (err) {
      console.error('[Hermes -> Odoo Error]:', err.message);
    }
  }

  // Also broadcast to Telegram
  await alertTelegram(
    `🤖 <b>HERMES AGENT: TASK COMPLETED</b>\n\n` +
    `<b>Task ID:</b> <code>${taskId || 'N/A'}</code>\n` +
    `<b>Client / Lead:</b> ${leadEmail || 'N/A'}\n` +
    `<b>Status:</b> ${status.toUpperCase()}\n` +
    `<b>Odoo CRM Synced:</b> ${crmSynced ? '✅ Yes' : '⚠️ Queued'}\n` +
    `<b>Summary:</b>\n${(report || 'Analysis completed and saved to CRM.').slice(0, 300)}...`
  );

  return {
    success: true,
    taskId,
    crmSynced,
    stateRecorded: true
  };
}

/**
 * 3. CRM -> HERMES AGENT & WEBSITE SYNC
 * Called when Odoo 18 / CRM sends an event (stage changed, won, notes added)
 */
async function handleCRMIncomingEvent(crmPayload) {
  const { event = 'lead.updated', lead_id, email, name, stage, revenue } = crmPayload;

  console.log(`[CRM -> Hermes Sync]: Received CRM event "${event}" for ${email || name || 'lead'}`);

  // Record in state
  const state = getMeshState();
  state.crmEvents.unshift({
    event,
    lead_id,
    email,
    name,
    stage,
    revenue,
    receivedAt: new Date().toISOString()
  });
  if (state.crmEvents.length > 50) state.crmEvents.pop();
  saveMeshState(state);

  // Trigger Hermes Agent automated follow-up
  let hermesTriggered = false;
  const targetUrl = HERMES_WEBHOOK_URL || HERMES_AGENT_URL;
  if (targetUrl) {
    try {
      const followUpTask = {
        agent: 'Hermes-Lifecycle-Manager',
        task_id: `crm_event_${Date.now()}`,
        event,
        lead: { id: lead_id, email, name, stage, revenue },
        instruction: `CRM Trigger [${event}]: Lead stage is now "${stage || 'In Progress'}". Prepare next-phase architectural deliverables, client provisioning checklist, and notify Terrance Fisher.`
      };

      const res = await fetch(targetUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(followUpTask)
      });
      hermesTriggered = res.ok;
    } catch (e) {
      console.log(`[CRM -> Hermes]: Follow-up queued for daemon`);
    }
  }

  // Alert Telegram
  await alertTelegram(
    `💼 <b>CRM STAGE EVENT DETECTED</b>\n\n` +
    `<b>Event:</b> <code>${event}</code>\n` +
    `<b>Lead:</b> ${name || 'N/A'} (${email || 'N/A'})\n` +
    `<b>Stage:</b> ${stage || 'Updated'}\n` +
    `<b>Hermes Triggered:</b> ${hermesTriggered ? '✅ Yes' : '⚠️ Queued'}`
  );

  return {
    success: true,
    event,
    hermesTriggered
  };
}

/**
 * 4. MESH HEALTH STATUS CHECK
 */
async function getMeshHealthStatus() {
  const state = getMeshState();
  return {
    mesh: 'Hermes <---> CRM <---> Website',
    status: 'operational',
    timestamp: new Date().toISOString(),
    nodes: {
      website: { active: true, domain: 'https://techstarz101.com' },
      crm: {
        configured: !!(ODOO_URL || ODOO_WEBHOOK_URL || CRM_WEBHOOK_URL),
        url: ODOO_URL || CRM_WEBHOOK_URL || 'standby-mock'
      },
      hermes: {
        configured: !!(HERMES_AGENT_URL || HERMES_WEBHOOK_URL),
        url: HERMES_AGENT_URL || HERMES_WEBHOOK_URL
      },
      telegram: {
        configured: !!(TELEGRAM_BOT_TOKEN && TELEGRAM_CHAT_ID),
        channel: '@Xennials_tech_bot'
      }
    },
    metrics: {
      totalDispatchedTasks: state.tasks.length,
      totalCRMEvents: state.crmEvents.length,
      lastSync: state.lastSync || 'Active'
    }
  };
}

module.exports = {
  dispatchToHermes,
  handleHermesTaskCompletion,
  handleCRMIncomingEvent,
  getMeshHealthStatus,
  getMeshState
};
