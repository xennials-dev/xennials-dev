const https = require('https');

const botToken = '8791964069:AAFP7Bqa9hjpq1WrJbpAxTrC4nfiSePPIB8';
const chatId = '8235294152';

const message = `📋 *TECHSTARZ 101 — ARCHITECTURE SESSION AUDIT SUMMARY*

Terrance, both of your submissions sent from the live site were safely preserved in the production database:

━━━━━━━━━━━━━━━━━━━━
📌 *Session #1 (15:03 UTC)*
• *Company:* Xenn
• *Focus:* Lead Generator & Invoice Automation
• *Notes:* "We want to automate invoice and create and automation platform for our construction business"
• *Google Meet:* https://meet.google.com/xen-m0bj-0zc

━━━━━━━━━━━━━━━━━━━━
📌 *Session #2 (15:25 UTC)*
• *Company:* Ret
• *Focus:* Workflow Automation (Principal AI Architect)
• *Google Meet:* https://meet.google.com/xen-79qi-2i5

━━━━━━━━━━━━━━━━━━━━
🔍 *Why the bot didn't notify you earlier:*
The production VPS at 2.25.238.185 was still running an older process with an unassigned Telegram Chat ID (\`chatId: ""\`). The server captured your submission into \`bookings.json\` and logged:
\`[Telegram Alert (Pending /start activation)]\`

⚡ *Current Status:*
1. Production environment updated with Bot Token \`8791964069:...\` and Chat ID \`8235294152\`.
2. Live test sent through \`https://techstarz101.com/api/bookings\` verified with \`200 OK\` and confirmed in systemd logs:
   \`[Telegram alert successfully dispatched to 8235294152]\`.
3. All future bookings and contact submissions on techstarz101.com will now ping you instantly!`;

const payload = JSON.stringify({
  chat_id: chatId,
  text: message,
  parse_mode: 'Markdown'
});

const req = https.request(`https://api.telegram.org/bot${botToken}/sendMessage`, {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Content-Length': Buffer.byteLength(payload)
  }
}, (res) => {
  let body = '';
  res.on('data', chunk => body += chunk);
  res.on('end', () => {
    console.log('TELEGRAM_AUDIT_SUMMARY_RESULT:', body);
  });
});

req.on('error', (err) => {
  console.error('Error sending message:', err);
});

req.write(payload);
req.end();
