const fs = require('fs');
const path = require('path');

const htmlFiles = [
  'public/index.html',
  'public/blog.html',
  'public/playground.html',
  'public/tools.html'
];

const validAppRoutes = [
  '/', '/about', '/services', '/pricing', '/faq', '/contact',
  '/agents', '/gigs', '/audit', '/roi', '/roi-calculator',
  '/book', '/booking', '/resume', '/cv', '/founder', '/blog',
  '/guide', '/blueprint', '/infographics'
];

function isMatch(pathStr) {
  if (validAppRoutes.includes(pathStr)) return true;
  if (pathStr.startsWith('/agents/') || pathStr.startsWith('/gigs/')) return true;
  if (pathStr.startsWith('/blog/')) return true;
  return false;
}

let issues = 0;

htmlFiles.forEach(file => {
  const filePath = path.join(__dirname, '..', file);
  if (!fs.existsSync(filePath)) return;
  const content = fs.readFileSync(filePath, 'utf8');

  console.log(`Auditing ${file}...`);
  const hrefRegex = /href=["']([^"']+)["']/g;
  let match;
  while ((match = hrefRegex.exec(content)) !== null) {
    const link = match[1];
    if (
      link.startsWith('http://') ||
      link.startsWith('https://') ||
      link.startsWith('mailto:') ||
      link.startsWith('tel:') ||
      link.startsWith('#') ||
      link.startsWith('javascript:')
    ) {
      continue;
    }

    const clean = link.split('?')[0].split('#')[0];
    if (!clean) continue;

    // Check if it's a known React route
    if (isMatch(clean)) continue;

    // Check if it's a static file in public/
    const staticRel = clean.startsWith('/') ? clean.slice(1) : clean;
    const staticPath = path.join(__dirname, '../public', staticRel);
    if (!fs.existsSync(staticPath)) {
      console.log(`  [MISSING] ${file} -> "${link}" (Resolved: ${clean})`);
      issues++;
    }
  }
});

console.log(`\nLink audit completed. Total missing links found: ${issues}`);
