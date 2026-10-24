#!/usr/bin/env node
/**
 * ==============================================================================
 * XENNIALS B2B AGENT FLEET ORCHESTRATOR
 * CLI entrypoint to invoke, test, and run the 7 core open-source workflows
 * ==============================================================================
 */

const { execSync, spawn } = require('child_process');
const path = require('path');
const fs = require('fs');

const SERVICES = {
  listmonk: {
    name: 'Listmonk Zero-Tax Email Engine',
    category: 'email-marketing',
    script: 'listmonk_relay.js',
    runtime: 'node',
    env: ['LISTMONK_URL', 'LISTMONK_USER', 'LISTMONK_PASSWORD'],
    description: 'Dispatches campaign or syncs subscriber via Listmonk REST API.'
  },
  postiz: {
    name: 'Postiz Multi-Channel Social Scheduler',
    category: 'social-marketing',
    script: 'postiz_scheduler.js',
    runtime: 'node',
    env: ['POSTIZ_URL', 'POSTIZ_API_KEY'],
    description: 'Schedules cross-platform posts across X, LinkedIn, Instagram, and Threads.'
  },
  whisperx: {
    name: 'WhisperX GPU Audio Diarization & Transcription',
    category: 'voice-speech',
    script: 'whisperx_transcribe.py',
    runtime: 'python',
    env: ['HF_TOKEN'],
    description: 'Batched inference transcription with word-level timestamps & pyannote speaker splits.'
  },
  pipecat: {
    name: 'Pipecat Real-Time Voice Telephony Agent',
    category: 'voice-speech',
    script: 'pipecat_voice_agent.py',
    runtime: 'python',
    env: ['DEEPGRAM_API_KEY', 'OPENAI_API_KEY', 'CARTESIA_API_KEY'],
    description: 'Starts sub-800ms WebRTC or Twilio SIP voice answering pipeline.'
  },
  docling: {
    name: 'Docling Layout-Aware Document & Table Parser',
    category: 'document-rag',
    script: 'docling_rag_parser.py',
    runtime: 'python',
    env: [],
    description: 'Converts complex PDFs/scans into structured Markdown and JSON using TableFormer.'
  },
  comfyui: {
    name: 'ComfyUI Programmatic Diffusion Studio',
    category: 'creative-media',
    script: 'comfyui_renderer.py',
    runtime: 'python',
    env: ['COMFYUI_URL'],
    description: 'Submits batch product photography or ad creative workflow to headless ComfyUI.'
  },
  liveportrait: {
    name: 'LivePortrait Neural Avatar Retargeting',
    category: 'creative-media',
    script: 'liveportrait_adapter.py',
    runtime: 'python',
    env: ['AUDIO_INPUT'],
    description: '12ms/frame neural avatar animation & facial landmark motion stitching.'
  },
  fooocus: {
    name: 'Fooocus Cinematic Prompt & Image Prompt Engine',
    category: 'creative-media',
    script: 'fooocus_prompt_expander.py',
    runtime: 'python',
    env: [],
    description: 'Calculates FaceSwap and CPDS Image Prompt weights and cinematic positive/negative expansions.'
  },
  ollama: {
    name: 'Ollama Sovereign Local LLM Runner',
    category: 'local-llm',
    script: 'ollama_client.py',
    runtime: 'python',
    env: ['OLLAMA_HOST'],
    description: 'Runs Qwen 2.5 Coder, DeepSeek R1, and Llama 3 on local hardware with zero API costs.'
  },
  pocketbase: {
    name: 'PocketBase Sovereign SQLite State Engine',
    category: 'data-persistence',
    script: 'pocketbase_sync.py',
    runtime: 'python',
    env: ['POCKETBASE_URL'],
    description: 'Sub-millisecond local agent state caching, task audit trails, and asset metadata.'
  },
  activepieces: {
    name: 'Activepieces Self-Hosted Automation Relay',
    category: 'workflow-automation',
    script: 'activepieces_relay.js',
    runtime: 'node',
    env: ['ACTIVEPIECES_WEBHOOK_URL'],
    description: 'Triggers multi-step workflow automations and notifications replacing Zapier/Make.'
  },
  twenty: {
    name: 'Twenty CRM Sovereign Lead Synchronization',
    category: 'b2b-crm',
    script: 'twenty_crm_sync.py',
    runtime: 'python',
    env: ['TWENTY_URL', 'TWENTY_API_KEY'],
    description: 'Synchronizes B2B client leads, consultation proposals, and deal pipelines via GraphQL.'
  },
  'browser-use': {
    name: 'Browser-Use Autonomous Vision Browser RPA',
    category: 'browser-automation',
    script: 'browser_use_scraper.py',
    runtime: 'python',
    env: ['OPENAI_API_KEY'],
    description: 'Drives human-like Chrome sessions to navigate supplier portals without APIs.'
  }
};

function printHelp() {
  console.log(`
╔═══════════════════════════════════════════════════════════════════════╗
║               XENNIALS AGENT FLEET WORKFLOW ORCHESTRATOR              ║
╚═══════════════════════════════════════════════════════════════════════╝

Usage:
  node scripts/workflows/fleet_orchestrator.js --list
  node scripts/workflows/fleet_orchestrator.js --run <service> [options]
  node scripts/workflows/fleet_orchestrator.js --dry-run <service>
  node scripts/workflows/fleet_orchestrator.js --diagnostics

Available Services:
${Object.entries(SERVICES).map(([key, s]) => `  • ${key.padEnd(14)} : ${s.name}`).join('\n')}

Examples:
  node scripts/workflows/fleet_orchestrator.js --run listmonk --dry-run
  node scripts/workflows/fleet_orchestrator.js --run docling --input ./docs/sample.pdf
  node scripts/workflows/fleet_orchestrator.js --run whisperx --input ./audio/interview.mp3
  node scripts/workflows/fleet_orchestrator.js --run pipecat --port 8765
`);
}

const args = process.argv.slice(2);
if (args.length === 0 || args.includes('--help') || args.includes('-h')) {
  printHelp();
  process.exit(0);
}

if (args.includes('--list')) {
  console.log('\n[+] Registered B2B Service Workflows:');
  console.table(
    Object.entries(SERVICES).map(([id, s]) => ({
      ID: id,
      Service: s.name,
      Category: s.category,
      Script: s.script,
      Runtime: s.runtime
    }))
  );
  process.exit(0);
}

if (args.includes('--diagnostics')) {
  console.log('\n[🔍] Performing System Diagnostics for All 7 Services...\n');
  Object.entries(SERVICES).forEach(([id, s]) => {
    const scriptPath = path.join(__dirname, s.script);
    const scriptExists = fs.existsSync(scriptPath);
    const missingEnv = s.env.filter(e => !process.env[e]);
    console.log(`[${scriptExists ? '✅' : '❌'}] ${id.padEnd(14)}: script=${s.script} (Env Missing: ${missingEnv.length ? missingEnv.join(', ') : 'None'})`);
  });
  process.exit(0);
}

const runIndex = args.indexOf('--run');
const dryRun = args.includes('--dry-run');

if (runIndex !== -1 && args[runIndex + 1]) {
  const serviceKey = args[runIndex + 1].toLowerCase();
  const service = SERVICES[serviceKey];

  if (!service) {
    console.error(`[!] Unknown service: "${serviceKey}". Run with --list to see available services.`);
    process.exit(1);
  }

  console.log(`\n🚀 Initializing Service: ${service.name}`);
  console.log(`   Category : ${service.category}`);
  console.log(`   Script   : ${service.script}`);
  console.log(`   Mode     : ${dryRun ? 'DRY-RUN SIMULATION' : 'LIVE EXECUTION'}\n`);

  const scriptPath = path.join(__dirname, service.script);
  if (!fs.existsSync(scriptPath)) {
    console.error(`[!] Workflow script not found at: ${scriptPath}`);
    process.exit(1);
  }

  const extraArgs = args.filter((arg, i) => i !== runIndex && i !== runIndex + 1 && arg !== '--dry-run');
  if (dryRun) extraArgs.push('--dry-run');

  const cmd = service.runtime === 'python' ? (process.platform === 'win32' ? 'python' : 'python3') : 'node';
  const child = spawn(cmd, [scriptPath, ...extraArgs], { stdio: 'inherit' });

  child.on('close', (code) => {
    console.log(`\n[✔] Workflow execution terminated with exit code: ${code}`);
    process.exit(code);
  });
} else {
  printHelp();
}
