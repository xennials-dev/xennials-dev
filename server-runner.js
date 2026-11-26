const cp = require('child_process');
const fs = require('fs');
const path = require('path');

const logFile = path.join(__dirname, 'server-runtime.log');
const logStream = fs.createWriteStream(logFile, { flags: 'a' });

function log(msg) {
  const line = `[${new Date().toISOString()}] ${msg}\n`;
  process.stdout.write(line);
  logStream.write(line);
}

log('Starting child server process...');
const child = cp.spawn(process.execPath, ['server/index.js'], {
  cwd: __dirname,
  stdio: ['pipe', 'pipe', 'pipe']
});

child.stdout.on('data', (d) => log(`[STDOUT] ${d.toString().trim()}`));
child.stderr.on('data', (d) => log(`[STDERR] ${d.toString().trim()}`));
child.on('error', (err) => log(`[ERROR] ${err.message}`));
child.on('exit', (code, sig) => {
  log(`[CHILD EXIT] code=${code} signal=${sig}`);
  process.exit(code || 0);
});
