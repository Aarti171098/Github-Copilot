#!/usr/bin/env node

const { execSync } = require('child_process');
const path = require('path');
const fs = require('fs');

// Repository root is at c:\Users\AartiKantariya
const repoRoot = path.resolve('C:', 'Users', 'AartiKantariya');
const projectDir = path.join(repoRoot, 'Github copilot');

console.log('🚀 GitHub Push Script\n');
console.log('Repository Root:', repoRoot);
console.log('Project Directory:', projectDir);

try {
  // Change to repo root
  process.chdir(repoRoot);
  console.log('\n📍 Changed to repository root\n');
  
  // Check if .git exists
  if (!fs.existsSync(path.join(repoRoot, '.git'))) {
    console.error('❌ Error: .git directory not found at', repoRoot);
    process.exit(1);
  }
  
  console.log('1️⃣  Checking git status...');
  try {
    const status = execSync('git status --short', { encoding: 'utf-8' });
    console.log(status || '✅ Working directory is clean');
  } catch (e) {
    console.log('⚠️  Status check returned:', e.message);
  }
  
  console.log('\n2️⃣  Adding files...');
  execSync('git add -A', { stdio: 'inherit', shell: true });
  
  console.log('\n3️⃣  Creating commit...');
  const commitMessage = `Add Playwright test configuration for headed mode execution

- Added playwright.config.ts with headed mode enabled (headless: false)
- Updated package.json with test scripts (test, test:headed, test:debug)
- Created run-headed-tests.js Node.js script for easy test execution
- Created HEADED_MODE_SETUP.md documentation for running tests
- Created run-tests-headed.bat batch file for Windows environment

Features:
- Tests run with visible browser window in headed mode
- Screenshot capture on test failures
- Video recording for failed tests
- HTML test report generation
- Support for Chromium, Firefox, and WebKit browsers

Co-authored-by: Copilot <223556219+Copilot@users.noreply.github.com>`;

  execSync(`git commit -m "${commitMessage.replace(/"/g, '\\"')}"`, { 
    stdio: 'inherit',
    shell: true
  });
  
  console.log('\n4️⃣  Pushing to remote repository...');
  execSync('git push origin', { stdio: 'inherit', shell: true });
  
  console.log('\n✅ Successfully pushed to GitHub!');
  console.log('📍 Repository: https://github.com/Aarti171098/playwrightAIAgents');
  console.log('📂 Project: Github copilot\n');
  
} catch (error) {
  console.error('\n❌ Error:', error.message);
  if (error.status) {
    console.error('Exit Code:', error.status);
  }
  process.exit(1);
}
