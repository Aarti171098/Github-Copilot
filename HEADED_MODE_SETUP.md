# Running Playwright Tests in Headed Mode

Your Playwright test suite is now configured to run in headed mode (with visible browser window).

## Configuration Files Created

1. **playwright.config.ts** - Main Playwright configuration with:
   - `headless: false` to show the browser window
   - Screenshot capture on failure
   - Video recording on failure
   - HTML test report generation

2. **package.json** - Updated with test scripts:
   - `npm run test` - Run tests in headless mode
   - `npm run test:headed` - Run tests with visible browser
   - `npm run test:debug` - Run tests in debug mode

3. **run-headed-tests.js** - Node.js script to easily run tests

## How to Run Tests in Headed Mode

### Option 1: Using npm script (RECOMMENDED)
```bash
cd "c:\Users\AartiKantariya\Github copilot"
npm run test:headed
```

### Option 2: Using npx directly
```bash
cd "c:\Users\AartiKantariya\Github copilot"
npx playwright test invalid-login.spec.ts --headed
```

### Option 3: Using Node script
```bash
cd "c:\Users\AartiKantariya\Github copilot"
node run-headed-tests.js
```

## Test Scenarios Included

The test suite covers the following invalid login scenarios:
1. Invalid username and password
2. Empty username field
3. Empty password field
4. Both fields empty
5. Special characters in username
6. SQL injection attempt
7. Whitespace-only credentials

## Test Results

After running the tests, you'll find:
- **HTML Report**: `playwright-report/index.html`
- **Test Results**: `test-results/` directory with detailed logs
- **Videos/Screenshots**: Captured for failed tests in `test-results/`

## What to Expect

When running in headed mode:
- Browser window will open automatically
- Tests will execute with visible actions
- You can observe the actual behavior in real-time
- Failed tests will capture screenshots and videos
