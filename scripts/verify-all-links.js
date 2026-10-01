const fs = require('fs');
const path = require('path');

// Extract routes from App.jsx dynamically
const appJsxContent = fs.readFileSync(path.join(__dirname, '../src/App.jsx'), 'utf-8');
const routeRegex = /<Route\s+path=["']([^"']+)["']/g;
const validRoutePatterns = [];
let routeMatch;
while ((routeMatch = routeRegex.exec(appJsxContent)) !== null) {
  validRoutePatterns.push(routeMatch[1]);
}

function matchRoute(routePath) {
  return validRoutePatterns.some(pattern => {
    if (pattern === routePath) return true;
    if (pattern.includes(':')) {
      const regex = new RegExp('^' + pattern.replace(/:[a-zA-Z0-9_-]+/g, '[a-zA-Z0-9_-]+') + '$');
      return regex.test(routePath);
    }
    return false;
  });
}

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

console.log('--- Checking all navigation links, routes, and hrefs in src/ ---');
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
    
    const isValidRoute = matchRoute(cleanLink);
    const isStaticFile = fs.existsSync(path.join(__dirname, '../public', cleanLink));

    if (!isValidRoute && !isStaticFile) {
      issues.push({ file: path.relative(path.join(__dirname, '..'), file), link });
    }
  }
});

if (issues.length === 0) {
  console.log('✅ All internal links, routes, and static assets verified successfully! 0 broken links found.');
} else {
  console.log(`Found ${issues.length} potential link issue(s):`);
  issues.forEach(iss => console.log(`  - In ${iss.file}: "${iss.link}"`));
}
