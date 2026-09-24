const http = require('http');

const routes = ['/', '/about', '/services', '/pricing', '/faq', '/contact'];

async function checkRoute(path) {
  return new Promise((resolve) => {
    const req = http.request({
      hostname: 'localhost',
      port: 3005,
      path: path,
      method: 'GET',
      headers: {
        'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)'
      }
    }, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        resolve({
          path,
          status: res.statusCode,
          hasRoot: data.includes('id="root"'),
          length: data.length
        });
      });
    });
    req.on('error', (err) => resolve({ path, error: err.message }));
    req.end();
  });
}

async function run() {
  console.log('Verifying SPA routes on http://localhost:3005...');
  for (const route of routes) {
    const res = await checkRoute(route);
    console.log(`Route [${route}]: Status=${res.status} | Has <div id="root">: ${res.hasRoot} | ContentLength=${res.length}`);
  }
}

run();
