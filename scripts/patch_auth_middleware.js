const fs = require('fs');

const file = '/app/apps/backend/dist/apps/backend/src/services/auth/public.auth.middleware.js';
if (fs.existsSync(file)) {
  let content = fs.readFileSync(file, 'utf8');
  if (content.includes("auth.slice(7).trim()")) {
    console.log('Already patched public.auth.middleware.js');
  } else {
    content = content.replace(
      "const auth = (req.headers.authorization ||\n            req.headers.Authorization);",
      "let auth = (req.headers.authorization ||\n            req.headers.Authorization);\n        if (auth && auth.startsWith('Bearer ')) { auth = auth.slice(7).trim(); }"
    );
    fs.writeFileSync(file, content);
    console.log('Successfully patched public.auth.middleware.js');
  }
}
