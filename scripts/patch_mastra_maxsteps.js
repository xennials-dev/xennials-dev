const fs = require('fs');

const files = [
  '/app/node_modules/@ag-ui/mastra/dist/mastra-rf0e6giz.js',
  '/app/node_modules/@ag-ui/mastra/dist/mastra-Bw4VO09B.mjs'
];

for (const file of files) {
  if (fs.existsSync(file)) {
    let content = fs.readFileSync(file, 'utf8');
    if (content.includes('clientTools:D,requestContext:M,maxSteps:25')) {
      console.log(`Already patched: ${file}`);
    } else if (content.includes('clientTools:D,requestContext:M')) {
      content = content.replace(/clientTools:D,requestContext:M/g, 'clientTools:D,requestContext:M,maxSteps:25');
      fs.writeFileSync(file, content);
      console.log(`Successfully patched: ${file}`);
    } else {
      console.log(`Target string not found in: ${file}`);
    }
  } else {
    console.log(`File does not exist: ${file}`);
  }
}
