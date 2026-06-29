#!/usr/bin/env node
const { execSync } = require('child_process');
const path = require('path');

const testFile = path.join(__dirname, 'login.test.ts');
console.log('Running test:', testFile);

try {
  execSync(`npx playwright test "${testFile}" --headed`, {
    stdio: 'inherit',
    cwd: __dirname
  });
} catch (e) {
  process.exit(1);
}
