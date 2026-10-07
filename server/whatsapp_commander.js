/**
 * Two-Way WhatsApp Interactive Action Loop
 * Allows Terrance Fisher to manage Twenty CRM leads & opportunities directly via WhatsApp replies.
 */

const fs = require('fs');
const path = require('path');

const CONTEXT_FILE = path.join(__dirname, 'data', 'active_lead_context.json');
const ADMIN_PHONE = (process.env.WHATSAPP_PHONE_NUMBER || '13143483944').replace(/\D/g, '');

class WhatsAppCommander {
  constructor() {
    this.activeLead = null;
    this.loadContext();
  }

  loadContext() {
    try {
      if (fs.existsSync(CONTEXT_FILE)) {
        this.activeLead = JSON.parse(fs.readFileSync(CONTEXT_FILE, 'utf8'));
      }
    } catch (e) {
      this.activeLead = null;
    }
  }

  saveContext(lead) {
    this.activeLead = lead;
    try {
      const dataDir = path.dirname(CONTEXT_FILE);
      if (!fs.existsSync(dataDir)) fs.mkdirSync(dataDir, { recursive: true });
      fs.writeFileSync(CONTEXT_FILE, JSON.stringify(lead, null, 2), 'utf8');
    } catch (e) {}
  }

  /**
   * Sets the most recent lead context so quick replies (1, 2, 3, 4) operate on it.
   */
  setActiveLead(lead, enrichment = null) {
    const context = {
      id: lead.id || `lead_${Date.now()}`,
      name: lead.clientName || lead.name || 'Anonymous Lead',
      email: lead.email || '',
      company: lead.company || 'Enterprise',
      stage: 'NEW',
      notes: lead.notes || lead.message || '',
      enrichment: enrichment || null,
      updatedAt: new Date().toISOString()
    };
    this.saveContext(context);
    return context;
  }

  getActiveLead() {
    if (!this.activeLead) this.loadContext();
    return this.activeLead;
  }

  isAdmin(senderPhone) {
    if (!senderPhone) return false;
    const clean = String(senderPhone).replace(/\D/g, '');
    return clean === ADMIN_PHONE || clean.endsWith(ADMIN_PHONE) || ADMIN_PHONE.endsWith(clean);
  }

  /**
   * Processes an incoming message from WhatsApp.
   * If sender is admin and sends an action command (1, 2, 3, 4, QUALIFY, etc.), handles it.
   * @returns {{ handled: boolean, action?: string, stage?: string, replyMessage?: string, lead?: object }}
   */
  async processInboundMessage(fromPhone, text) {
    if (!this.isAdmin(fromPhone)) {
      return { handled: false, reason: 'Sender is not configured admin' };
    }

    const trimmed = (text || '').trim();
    const upper = trimmed.toUpperCase();
    const lead = this.getActiveLead();

    if (!lead) {
      return {
        handled: true,
        replyMessage: '⚠️ No active lead found in memory. When a new inquiry arrives, reply 1, 2, 3, or 4 to advance it.'
      };
    }

    let targetStage = null;
    let actionLabel = '';

    if (upper === '1' || upper === 'QUALIFY' || upper === 'QUALIFIED') {
      targetStage = 'QUALIFIED';
      actionLabel = 'Lead Qualified';
    } else if (upper === '2' || upper === 'MEETING' || upper === 'BOOK' || upper === 'SCHEDULE') {
      targetStage = 'MEETING_SCHEDULED';
      actionLabel = 'Meeting Scheduled';
    } else if (upper === '3' || upper === 'WON' || upper === 'CLOSE' || upper === 'CLOSED_WON') {
      targetStage = 'CLOSED_WON';
      actionLabel = 'Deal Marked Won';
    } else if (upper === '4' || upper === 'LOST' || upper === 'ARCHIVE' || upper === 'CLOSED_LOST') {
      targetStage = 'CLOSED_LOST';
      actionLabel = 'Deal Archived / Lost';
    } else if (upper === 'STATUS') {
      return {
        handled: true,
        replyMessage: `📌 Active Lead: ${lead.name} (${lead.company})\nCurrent Stage: [${lead.stage}]\nEmail: ${lead.email}\nRef: ${lead.id}`
      };
    } else if (upper.startsWith('NOTE ')) {
      const newNote = trimmed.slice(5).trim();
      lead.notes = `${lead.notes}\n[Admin Note ${new Date().toLocaleTimeString()}]: ${newNote}`;
      this.saveContext(lead);
      return {
        handled: true,
        action: 'NOTE_ADDED',
        replyMessage: `📝 Note attached to ${lead.name}: "${newNote}"`,
        lead
      };
    }

    if (!targetStage) {
      // Not a recognized admin command; let regular flow process it
      return { handled: false };
    }

    lead.stage = targetStage;
    lead.updatedAt = new Date().toISOString();
    this.saveContext(lead);

    const confirmationMsg = `✅ Twenty CRM Updated: "${lead.name} (${lead.company})" moved to [${targetStage}]!`;

    return {
      handled: true,
      action: actionLabel,
      stage: targetStage,
      replyMessage: confirmationMsg,
      lead
    };
  }
}

module.exports = new WhatsAppCommander();
