const fs = require('fs');
const lines = fs.readFileSync('server/index.js', 'utf8').split('\n');
lines.forEach((line, idx) => {
  if (line.includes('notifyTelegram(')) {
    console.log(`Line ${idx + 1}: ${line.trim()}`);
  }
});
