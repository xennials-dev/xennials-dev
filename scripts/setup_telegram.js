#!/usr/bin/env node

/**
 * Telegram Bot Connector & Diagnostics Utility
 * Usage:
 *   node scripts/setup_telegram.js [BOT_TOKEN] [CHAT_ID]
 */

const fs = require('fs');
const path = require('path');

const envPath = path.resolve(__dirname, '../.env');
const configPath = path.resolve(__dirname, '../server/data/bot_config.json');

// Read existing .env
function getEnvValue(key) {
  if (fs.existsSync(envPath)) {
    const lines = fs.readFileSync(envPath, 'utf8').split('\n');
    for (const line of lines) {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith('#')) continue;
      const idx = trimmed.indexOf('=');
      if (idx !== -1 && trimmed.slice(0, idx).trim() === key) {
        return trimmed.slice(idx + 1).trim();
      }
    }
  }
  return '';
}

function updateEnv(key, value) {
  let content = fs.existsSync(envPath) ? fs.readFileSync(envPath, 'utf8') : '';
  const regex = new RegExp(`^${key}=.*$`, 'm');
  if (regex.test(content)) {
    content = content.replace(regex, `${key}=${value}`);
  } else {
    content += `\n${key}=${value}\n`;
  }
  fs.writeFileSync(envPath, content, 'utf8');
}

function updateConfig(token, chatId, username) {
  let cfg = {};
  if (fs.existsSync(configPath)) {
    try {
      cfg = JSON.parse(fs.readFileSync(configPath, 'utf8'));
    } catch (e) {}
  }
  cfg.telegram = cfg.telegram || {};
  if (token) cfg.telegram.botToken = token;
  if (chatId) cfg.telegram.chatId = String(chatId);
  if (username) cfg.telegram.botUsername = username;
  cfg.telegram.lastUpdated = new Date().toISOString();

  const dir = path.dirname(configPath);
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(configPath, JSON.stringify(cfg, null, 2), 'utf8');
}

async function main() {
  const argToken = process.argv[2];
  const argChatId = process.argv[3];

  let token = argToken || getEnvValue('TELEGRAM_BOT_TOKEN') || process.env.TELEGRAM_BOT_TOKEN;
  let chatId = argChatId || getEnvValue('TELEGRAM_CHAT_ID') || process.env.TELEGRAM_CHAT_ID;

  if (chatId === 'your_telegram_chat_id_here') chatId = '';

  console.log('\n======================================================');
  console.log('⚡ TechStarz101 / Xennials Telegram Lead Dispatch Setup');
  console.log('======================================================\n');

  if (!token) {
    console.error('❌ No Telegram Bot Token found in .env or arguments.');
    console.log('To set up a Telegram Bot:');
    console.log('  1. Open Telegram and search for @BotFather');
    console.log('  2. Send /newbot and follow prompts to name your bot');
    console.log('  3. Copy the HTTP API token provided by BotFather');
    console.log('  4. Run: node scripts/setup_telegram.js <YOUR_BOT_TOKEN>\n');
    process.exit(1);
  }

  // 1. Verify Bot Token
  console.log(`[1/3] Validating Bot Token: ${token.slice(0, 10)}...`);
  let botUser = null;
  try {
    const res = await fetch(`https://api.telegram.org/bot${token}/getMe`);
    const data = await res.json();
    if (!res.ok || !data.ok) {
      console.error(`❌ Telegram Token Invalid: ${data.description || 'Unauthorized'}`);
      console.log('\nPlease ensure you have copied the full, active token from @BotFather.');
      console.log('Run: node scripts/setup_telegram.js <NEW_ACTIVE_TOKEN>\n');
      process.exit(1);
    }
    botUser = data.result;
    console.log(`✅ Bot Authenticated: @${botUser.username} (${botUser.first_name})`);
    updateEnv('TELEGRAM_BOT_USERNAME', botUser.username);
  } catch (err) {
    console.error(`❌ Network error contacting Telegram API: ${err.message}`);
    process.exit(1);
  }

  // 2. Discover or Verify Chat ID
  if (!chatId) {
    console.log(`\n[2/3] Chat ID not configured.`);
    console.log(`👉 Please open Telegram, search for @${botUser.username}, and click START or send any message.`);
    console.log('Listening for incoming messages (waiting 30 seconds)...');

    let detectedChatId = null;
    let detectedSender = '';
    const startTime = Date.now();

    while (Date.now() - startTime < 30000) {
      process.stdout.write('.');
      try {
        const updateRes = await fetch(`https://api.telegram.org/bot${token}/getUpdates?offset=-5`);
        const updateData = await updateRes.json();
        if (updateData.ok && updateData.result.length > 0) {
          const lastMsg = updateData.result[updateData.result.length - 1];
          const msgObj = lastMsg.message || lastMsg.channel_post || lastMsg.edited_message;
          if (msgObj && msgObj.chat) {
            detectedChatId = String(msgObj.chat.id);
            detectedSender = msgObj.from?.first_name || msgObj.from?.username || 'User';
            break;
          }
        }
      } catch (e) {}
      await new Promise(r => setTimeout(r, 2000));
    }
    console.log('');

    if (detectedChatId) {
      chatId = detectedChatId;
      console.log(`🎉 Detected Chat ID ${chatId} from ${detectedSender}!`);
    } else {
      console.log(`⚠️ No message detected within 30s.`);
      console.log(`You can find your Chat ID anytime by messaging @userinfobot on Telegram, then run:`);
      console.log(`node scripts/setup_telegram.js ${token} <YOUR_CHAT_ID>\n`);
      updateEnv('TELEGRAM_BOT_TOKEN', token);
      updateConfig(token, '', botUser.username);
      process.exit(0);
    }
  } else {
    console.log(`[2/3] Using Chat ID: ${chatId}`);
  }

  // Save to .env and bot_config.json
  updateEnv('TELEGRAM_BOT_TOKEN', token);
  updateEnv('TELEGRAM_CHAT_ID', chatId);
  updateConfig(token, chatId, botUser.username);

  // 3. Send Test Verification Message
  console.log(`\n[3/3] Sending Live Test Alert to Chat ${chatId}...`);
  try {
    const testMsg = 
      `⚡ <b>TechStarz101 / Xennials Live Telegram Dispatch Connected!</b>\n\n` +
      `✅ <b>Status:</b> Active & Verified\n` +
      `🤖 <b>Bot:</b> @${botUser.username}\n` +
      `🆔 <b>Chat ID:</b> <code>${chatId}</code>\n` +
      `🕒 <b>Timestamp:</b> ${new Date().toLocaleString()}\n\n` +
      `All web bookings, consultation inquiries, security scopes, and ROI blueprint exports from <b>techstarz101.com</b> will now stream instantly to this chat!`;

    const sendRes = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        chat_id: chatId,
        text: testMsg,
        parse_mode: 'HTML'
      })
    });
    const sendData = await sendRes.json();
    if (sendData.ok) {
      console.log('🚀 Test message sent successfully! Check your Telegram app.');
      console.log('✅ Configuration saved to .env and server/data/bot_config.json.\n');
    } else {
      console.error(`⚠️ Telegram accepted bot token, but sendMessage failed: ${sendData.description}`);
      console.log(`Make sure you have started a conversation with @${botUser.username} first.\n`);
    }
  } catch (err) {
    console.error(`❌ Error sending test message: ${err.message}`);
  }
}

main();
