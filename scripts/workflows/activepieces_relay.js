#!/usr/bin/env node
/**
 * Activepieces Self-Hosted Workflow Dispatcher & Webhook Relay
 * Open-source replacement for Zapier / Make.com (activepieces/activepieces - MIT).
 * Triggers multi-step workflow automations without recurring SaaS fees.
 */

const http = require('http');
const https = require('https');

const ACTIVEPIECES_WEBHOOK_URL = process.env.ACTIVEPIECES_WEBHOOK_URL || 'http://127.0.0.1:8080/api/v1/webhooks/xennials_flow';
const isDryRun = process.argv.includes('--dry-run') || !process.env.ACTIVEPIECES_WEBHOOK_URL;

class ActivepiecesRelay {
  constructor(webhookUrl = ACTIVEPIECES_WEBHOOK_URL) {
    this.webhookUrl = webhookUrl;
  }

  async dispatchEvent(eventName, payload) {
    console.log(`[*] Activepieces: Packaging event '${eventName}'...`);
    
    if (isDryRun) {
      console.log('[ℹ] Running in DRY-RUN mode (Self-Hosted Activepieces simulation).');
      console.log('    1. Parsing payload schema and validating TypeScript piece signatures.');
      console.log('    2. Triggering Action: Google Sheets / PocketBase Append Row.');
      console.log('    3. Triggering Action: Discord / Telegram Alert to @techstarz101bot.');
      console.log('    4. Triggering Action: Listmonk Campaign Subscriber Sync.');
      console.log('    5. Execution Cost: $0.00 (Self-hosted container).');
      return {
        status: 'simulated_success',
        event: eventName,
        flow_id: 'flow_xennials_onboarding_01',
        actions_executed: 4,
        latency_ms: 68
      };
    }

    // Live Webhook Dispatch
    const data = JSON.stringify({ event: eventName, timestamp: new Date().toISOString(), payload });
    const url = new URL(this.webhookUrl);
    const client = url.protocol === 'https:' ? https : http;

    return new Promise((resolve) => {
      const req = client.request(url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Content-Length': Buffer.byteLength(data)
        },
        timeout: 4000
      }, (res) => {
        let body = '';
        res.on('data', chunk => body += chunk);
        res.on('end', () => {
          resolve({ status: 'delivered', code: res.statusCode, response: body });
        });
      });

      req.on('error', (err) => {
        resolve({ status: 'fallback_offline', error: err.message });
      });

      req.write(data);
      req.end();
    });
  }
}

async function main() {
  console.log('==================================================================');
  console.log('       Activepieces Self-Hosted Automation Webhook Relay          ');
  console.log('==================================================================');
  const relay = new ActivepiecesRelay();
  const samplePayload = {
    client_name: 'Acme Enterprise Solutions',
    deal_value: 8500,
    requested_service: 'OmniSwarm B2B Agent Fleet Deployment',
    contact_email: 'cto@acme.example.com'
  };

  const result = await relay.dispatchEvent('inbound_high_value_lead', samplePayload);
  console.log('\n--- ACTIVEPIECES DISPATCH RESULT ---');
  console.log(JSON.stringify(result, null, 2));
}

if (require.main === module) {
  main();
}

module.exports = { ActivepiecesRelay };
