const fs = require('fs');

const file = '/app/apps/backend/dist/libraries/nestjs-libraries/src/chat/load.tools.service.js';
if (fs.existsSync(file)) {
  let content = fs.readFileSync(file, 'utf8');
  if (content.includes('defaultStreamOptionsLegacy: { maxSteps: 25 }')) {
    console.log('Already patched load.tools.service.js');
  } else if (content.includes("model: (0, openai_1.openai)('gpt-5.2'),")) {
    content = content.replace(
      "model: (0, openai_1.openai)('gpt-5.2'),",
      "model: (0, openai_1.openai)('gpt-5.2'), defaultStreamOptionsLegacy: { maxSteps: 25 }, defaultGenerateOptionsLegacy: { maxSteps: 25 },"
    );
    fs.writeFileSync(file, content);
    console.log('Successfully patched load.tools.service.js');
  } else {
    console.log('Target model pattern not found in load.tools.service.js');
  }
}
