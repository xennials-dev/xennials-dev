const https = require('https');

const botToken = '8791964069:AAFP7Bqa9hjpq1WrJbpAxTrC4nfiSePPIB8';
const chatId = '8235294152';

const message = `🚀 *LEAD BOT ALERT: Architecture Session Confirmed*

👤 *Client:* Terrance Fisher
📧 *Email:* teefisher314@gmail.com
🏢 *Company:* Ret / Xenn
👥 *Team Size:* 25-100
🎯 *Use Case:* Workflow Automation & Lead Generator
📝 *Client Notes:* "We want to automate invoice and create an automation platform for our construction business"
📅 *Session:* 30-Minute Discovery Session (Next Available Slot)
🔗 *Google Meet:* https://meet.google.com/xen-79qi-2i5
⏰ *Submitted At:* 2026-10-25 15:25 UTC

✅ *System Note:* Both pending requests submitted on techstarz101.com were safely captured in the server database. The live VPS environment is being updated with your bot token and chat ID now.`;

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
    console.log('TELEGRAM_DISPATCH_RESULT:', body);
  });
});

req.on('error', (err) => {
  console.error('Error sending message:', err);
});

req.write(payload);
req.end();
