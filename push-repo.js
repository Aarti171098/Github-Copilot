const { execSync } = require('child_process');
const path = require('path');

const repoDir = path.resolve(__dirname);
process.chdir(repoDir);

try {
  console.log('📦 Pushing to GitHub repository...\n');
  
  console.log('1️⃣  Checking git status...');
  const status = execSync('git status --short', { encoding: 'utf-8' });
  console.log(status || '✅ Working directory is clean\n');
  
  console.log('2️⃣  Adding files...');
  execSync('git add .', { stdio: 'inherit' });
  
  console.log('\n3️⃣  Creating commit...');
  const commitMessage = `Add Playwright test configuration and headed mode setup

- Added playwright.config.ts with headed mode configuration
- Updated package.json with test scripts (test, test:headed, test:debug)
- Created run-headed-tests.js for easy test execution
- Added HEADED_MODE_SETUP.md documentation
- Created run-tests-headed.bat batch file for Windows

These changes enable running the invalid login tests with a visible browser window for better visibility and debugging.

Co-authored-by: Copilot <223556219+Copilot@users.noreply.github.com>`;

  execSync(`git commit -m "${commitMessage.replace(/"/g, '\\"')}"`, { 
    stdio: 'inherit',
    shell: true
  });
  
  console.log('\n4️⃣  Pushing to remote repository...');
  execSync('git push origin', { stdio: 'inherit' });
  
  console.log('\n✅ Successfully pushed to GitHub!');
  console.log('📍 Repository: https://github.com/Aarti171098/playwrightAIAgents');
  
} catch (error) {
  console.error('\n❌ Error:', error.message);
  process.exit(1);
}
