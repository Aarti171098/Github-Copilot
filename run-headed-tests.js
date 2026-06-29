const { execSync } = require('child_process');
const path = require('path');

const testDir = path.resolve(__dirname);
process.chdir(testDir);

try {
  console.log('Running Playwright tests in headed mode...\n');
  execSync('npx playwright test invalid-login.spec.ts --headed --project=chromium', {
    stdio: 'inherit',
    shell: true
  });
} catch (error) {
  console.error('Error running tests:', error.message);
  process.exit(1);
}
