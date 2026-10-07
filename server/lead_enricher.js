/**
 * Real-Time AI Opportunity Enrichment & Executive Summaries
 * Uses Gemini 2.5 Flash to synthesize raw inbound leads/emails into actionable deal intelligence.
 */

const fs = require('fs');
const path = require('path');

class LeadEnricher {
  constructor() {
    this.apiKey = process.env.GEMINI_API_KEY || '';
  }

  async enrich(lead) {
    const rawText = [
      `Sender / Name: ${lead.clientName || lead.name || 'Unknown'}`,
      `Email: ${lead.email || 'N/A'}`,
      `Company: ${lead.company || 'N/A'}`,
      `Subject / Context: ${lead.subject || lead.useCase || ''}`,
      `Message Body: ${lead.message || lead.notes || lead.body || 'No message body provided.'}`
    ].join('\n');

    // Default heuristic fallback if Gemini is offline or unkeyed
    const fallback = {
      leadScore: 7,
      urgency: 'MEDIUM',
      estimatedBudget: '$5,000 - $12,000',
      keyNeeds: [
        'Automated workflow & multi-agent mesh architecture',
        'ERP/CRM bi-directional data synchronization',
        'Zero-downtime high-reliability infrastructure'
      ],
      recommendedAction: 'Schedule 15-minute discovery consultation with Terrance Fisher'
    };

    if (!this.apiKey) {
      return fallback;
    }

    const prompt = `You are the Executive Intelligence Qualifier for Xennials (techstarz101.com) & Terrance Fisher.
Analyze this raw inbound lead inquiry and produce a strict JSON assessment for instant CRM & WhatsApp briefing:

RAW INBOUND INQUIRY:
"""
${rawText}
"""

Respond ONLY with valid JSON in this exact structure:
{
  "leadScore": <number between 1 and 10, where 10 is immediate enterprise enterprise buyer>,
  "urgency": "<HIGH|MEDIUM|LOW>",
  "estimatedBudget": "<e.g. '$10,000+' or '$3,000 - $7,000' or 'Custom Enterprise'>",
  "keyNeeds": [
    "<Concise bullet 1 (max 8 words)>",
    "<Concise bullet 2 (max 8 words)>",
    "<Concise bullet 3 (max 8 words)>"
  ],
  "recommendedAction": "<immediate next step for Terrance (max 10 words)>"
}`;

    const models = ['gemini-2.5-flash', 'gemini-1.5-flash'];
    for (const model of models) {
      try {
        const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${this.apiKey}`;
        const controller = new AbortController();
        const timeout = setTimeout(() => controller.abort(), 6000);

        const response = await fetch(url, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [{ role: 'user', parts: [{ text: prompt }] }],
            generationConfig: {
              temperature: 0.2,
              response_mime_type: 'application/json',
              maxOutputTokens: 500
            }
          }),
          signal: controller.signal
        });
        clearTimeout(timeout);

        if (response.ok) {
          const data = await response.json();
          const jsonText = data.candidates?.[0]?.content?.parts?.[0]?.text;
          if (jsonText) {
            const parsed = JSON.parse(jsonText.trim());
            return {
              leadScore: Number(parsed.leadScore) || fallback.leadScore,
              urgency: parsed.urgency || fallback.urgency,
              estimatedBudget: parsed.estimatedBudget || fallback.estimatedBudget,
              keyNeeds: Array.isArray(parsed.keyNeeds) && parsed.keyNeeds.length > 0 ? parsed.keyNeeds.slice(0, 3) : fallback.keyNeeds,
              recommendedAction: parsed.recommendedAction || fallback.recommendedAction
            };
          }
        }
      } catch (err) {
        console.warn(`[LeadEnricher]: Gemini ${model} error:`, err.message);
      }
    }

    return fallback;
  }

  /**
   * Formats a clean executive WhatsApp notification block
   */
  formatWhatsAppCard(lead, enrichment) {
    const bullets = (enrichment.keyNeeds || []).map(b => `• ${b}`).join('\n');
    return (
      `🔥 <b>AI ENRICHED INBOUND LEAD</b>\n\n` +
      `<b>Client:</b> ${lead.clientName || lead.name} (${lead.company || 'Enterprise'})\n` +
      `<b>Score:</b> ${enrichment.leadScore}/10 | <b>Urgency:</b> ${enrichment.urgency}\n` +
      `<b>Budget Scope:</b> ${enrichment.estimatedBudget}\n\n` +
      `<b>Executive Summary:</b>\n${bullets}\n\n` +
      `<b>Next Step:</b> ${enrichment.recommendedAction}\n\n` +
      `───────────────\n` +
      `⚡ <b>Quick Actions:</b>\n` +
      `Reply <b>1</b>: Qualify Lead\n` +
      `Reply <b>2</b>: Book Discovery Call\n` +
      `Reply <b>3</b>: Mark Deal Won\n` +
      `Reply <b>4</b>: Archive / Lost`
    );
  }
}

module.exports = new LeadEnricher();
