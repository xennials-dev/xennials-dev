import fs from 'fs';
import path from 'path';
import http from 'http';
import { fileURLToPath } from 'url';
import { normalizeVoiceText, formatSpokenBriefToTicket } from './voice-formatter.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = path.resolve(__dirname, '../..');
const agentTasksPath = path.join(projectRoot, 'agent-tasks.md');
const voiceInboxDir = path.join(projectRoot, 'voice-inbox');
const logsDir = path.join(projectRoot, 'logs/voice');

// Ensure working directories exist
if (!fs.existsSync(voiceInboxDir)) fs.mkdirSync(voiceInboxDir, { recursive: true });
if (!fs.existsSync(logsDir)) fs.mkdirSync(logsDir, { recursive: true });

const PORT = process.env.WISPR_HOOK_PORT || 4455;

/**
 * Appends a formatted ticket directly into agent-tasks.md
 * @param {string} ticketMarkdown 
 */
export function injectTicketIntoBacklog(ticketMarkdown) {
  if (!fs.existsSync(agentTasksPath)) {
    fs.writeFileSync(agentTasksPath, '# Agent Execution Backlog\n\n', 'utf8');
  }

  const existingContent = fs.readFileSync(agentTasksPath, 'utf8');
  const sectionHeader = '## Voice-Dictated Backlog Queue';

  let updatedContent;
  if (existingContent.includes(sectionHeader)) {
    updatedContent = existingContent.replace(
      sectionHeader,
      `${sectionHeader}\n\n${ticketMarkdown}\n`
    );
  } else {
    updatedContent = `${existingContent.trim()}\n\n---\n\n${sectionHeader}\n\n${ticketMarkdown}\n`;
  }

  fs.writeFileSync(agentTasksPath, updatedContent, 'utf8');
  console.log(`[WisprHook] Injected ticket into agent-tasks.md`);
}

/**
 * Processes incoming raw voice transcript text
 * @param {string} rawInput 
 * @param {string} [source] 
 */
export function processRawVoiceInput(rawInput, source = 'Wispr Flow Hook') {
  if (!rawInput || !rawInput.trim()) return null;

  const timestamp = new Date().toISOString();
  // 1. Log raw transcript
  const logFile = path.join(logsDir, 'raw-transcripts.log');
  fs.appendFileSync(logFile, `[${timestamp}] [${source}]\n${rawInput.trim()}\n\n`, 'utf8');

  // 2. Format ticket
  const ticket = formatSpokenBriefToTicket(rawInput, {
    reporter: source,
    timestamp: timestamp.replace('T', ' ').substring(0, 19)
  });

  // 3. Inject into backlog
  injectTicketIntoBacklog(ticket.formattedMarkdown);

  return ticket;
}

/**
 * Starts directory file-watcher for drop-in transcription files
 */
export function startDirectoryWatcher() {
  console.log(`[WisprHook] Monitoring directory: ${voiceInboxDir}`);
  fs.watch(voiceInboxDir, (eventType, filename) => {
    if (!filename || !filename.endsWith('.txt') && !filename.endsWith('.md')) return;
    const filePath = path.join(voiceInboxDir, filename);
    if (!fs.existsSync(filePath)) return;

    try {
      const rawText = fs.readFileSync(filePath, 'utf8');
      if (rawText.trim()) {
        console.log(`[WisprHook] Detected incoming voice file: ${filename}`);
        processRawVoiceInput(rawText, `File: ${filename}`);
        // Archive processed file
        const processedPath = path.join(voiceInboxDir, `processed-${filename}`);
        fs.renameSync(filePath, processedPath);
      }
    } catch (err) {
      console.error(`[WisprHook] Error processing file ${filename}:`, err.message);
    }
  });
}

/**
 * Starts HTTP webhook server for direct STT / Wispr Flow API calls
 */
export function startHttpServer() {
  const server = http.createServer((req, res) => {
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'POST, GET, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

    if (req.method === 'OPTIONS') {
      res.writeHead(200);
      res.end();
      return;
    }

    if (req.method === 'POST' && (req.url === '/dictate' || req.url === '/webhook')) {
      let body = '';
      req.on('data', chunk => { body += chunk.toString(); });
      req.on('end', () => {
        try {
          let text = '';
          if (req.headers['content-type']?.includes('application/json')) {
            const data = JSON.parse(body);
            text = data.text || data.prompt || data.transcript || '';
          } else {
            text = body;
          }

          if (!text.trim()) {
            res.writeHead(400, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({ error: 'Empty text payload' }));
            return;
          }

          const ticket = processRawVoiceInput(text, 'HTTP Webhook');
          res.writeHead(200, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({ success: true, ticket }));
        } catch (err) {
          res.writeHead(500, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({ error: err.message }));
        }
      });
      return;
    }

    if (req.method === 'GET' && req.url === '/health') {
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ status: 'ok', port: PORT, inbox: voiceInboxDir }));
      return;
    }

    res.writeHead(404, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ error: 'Not found' }));
  });

  server.listen(PORT, '127.0.0.1', () => {
    console.log(`[WisprHook] Voice ingestion webhook active on http://127.0.0.1:${PORT}/dictate`);
  });

  return server;
}

// If executed directly, run standalone daemon
if (process.argv[1] && process.argv[1].endsWith('wispr-hook.js')) {
  console.log('=== Wispr Flow & Voice Integration Hook ===');
  startDirectoryWatcher();
  startHttpServer();
}

export default {
  injectTicketIntoBacklog,
  processRawVoiceInput,
  startDirectoryWatcher,
  startHttpServer
};
