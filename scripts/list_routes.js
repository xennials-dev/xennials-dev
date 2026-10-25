const fs = require('fs');

const content = fs.readFileSync('server/index.js', 'utf8');
const regex = /pathname\s*===?\s*['"]([^'"]+)['"]/g;
let match;
const routes = new Set();
while ((match = regex.exec(content)) !== null) {
  routes.add(match[1]);
}
console.log('Routes in server/index.js:');
Array.from(routes).sort().forEach(r => console.log('  ', r));
