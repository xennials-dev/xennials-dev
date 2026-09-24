const fs = require('fs');
const path = require('path');
const { ESLint } = require('eslint');

async function checkFiles() {
  const eslint = new ESLint({
    overrideConfig: {
      env: {
        browser: true,
        es2021: true,
        node: true,
      },
      parserOptions: {
        ecmaFeatures: { jsx: true },
        ecmaVersion: 12,
        sourceType: 'module',
      },
      plugins: ['react'],
      rules: {
        'no-undef': 'error',
      },
      settings: {
        react: { version: 'detect' },
      },
    },
  });

  const results = await eslint.lintFiles(['src/**/*.{js,jsx}']);
  
  let hasErrors = false;
  results.forEach(result => {
    const undefErrors = result.messages.filter(msg => msg.ruleId === 'no-undef');
    if (undefErrors.length > 0) {
      hasErrors = true;
      console.log(`\n❌ In ${result.filePath}:`);
      undefErrors.forEach(msg => {
        console.log(`  Line ${msg.line}:${msg.column} - ${msg.message}`);
      });
    }
  });

  if (!hasErrors) {
    console.log('\n✅ All files in src/ passed: 0 undefined variables or missing imports found!');
  } else {
    process.exit(1);
  }
}

checkFiles().catch(err => {
  console.error('Lint check failed:', err);
  process.exit(1);
});
