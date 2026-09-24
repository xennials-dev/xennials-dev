const fs = require('fs');
const path = require('path');

const validRoutes = [
  '/',
  '/about',
  '/services',
  '/pricing',
  '/faq',
  '/contact'
];

const validStaticFiles = [
  '/blog.html',
  '/playground.html',
  '/tools.html',
  '/favicon.png',
  '/assets/images/xennials_logo.png',
  '/assets/images/xennials_leadership_trio.png',
  '/assets/images/leader_engineering.png',
  '/assets/images/leader_solutions.png',
  '/assets/images/leader_strategy.png'
];

function getFiles(dir, files = []) {
  const list = fs.readdirSync(dir);
  for (const file of list) {
    const fullPath = path.join(dir, file);
    if (fs.statSync(fullPath).isDirectory()) {
      getFiles(fullPath, files);
    } else if (file.endsWith('.js') || file.endsWith('.jsx')) {
      files.push(fullPath);
    }
  }
  return files;
}

const allSrcFiles = getFiles(path.join(__dirname, '../src'));
const hrefRegex = /(?:href|to)=["']([^"']+)["']/g;

console.log('--- Checking all navigation links and hrefs in src/ ---');
let issues = [];

allSrcFiles.forEach(file => {
  const content = fs.readFileSync(file, 'utf-8');
  let match;
  while ((match = hrefRegex.exec(content)) !== null) {
    const link = match[1];
    if (link.startsWith('http://') || link.startsWith('https://') || link.startsWith('mailto:') || link.startsWith('tel:') || link.startsWith('#')) {
      continue;
    }
    
    // Split hash/query
    const cleanLink = link.split('#')[0].split('?')[0];
    if (!cleanLink) continue; // Just anchor like #projects
    
    const isValidRoute = validRoutes.includes(cleanLink);
    const isStaticFile = fs.existsSync(path.join(__dirname, '../public', cleanLink));

    if (!isValidRoute && !isStaticFile) {
      issues.push({ file: path.relative(path.join(__dirname, '..'), file), link });
    }
  }
});

if (issues.length === 0) {
  console.log('✅ All internal links, routes, and static assets verified successfully! 0 broken links found.');
} else {
  console.log('Found potential link issues:');
  issues.forEach(iss => console.log(`  - In ${iss.file}: "${iss.link}"`));
}
