@echo off
REM Navigate to the repository root
cd /d "c:\Users\AartiKantariya"

echo Checking current branch...
git branch

echo.
echo Checking remote URL...
git remote -v

echo.
echo Navigating to project directory...
cd /d "c:\Users\AartiKantariya\Github copilot"

echo.
echo Current directory: %cd%
echo.
echo Checking git status from repo root...
cd /d "c:\Users\AartiKantariya"
git status

echo.
echo Adding all changes...
git add -A

echo.
echo Creating commit...
git commit -m "Add Playwright test configuration for headed mode execution

- Added playwright.config.ts with headed mode enabled (headless: false)
- Updated package.json with test scripts (test, test:headed, test:debug)
- Created run-headed-tests.js Node.js script for easy test execution
- Created HEADED_MODE_SETUP.md documentation for running tests
- Created run-tests-headed.bat batch file for Windows environment
- Created push-repo.js for automated GitHub push

Features:
- Tests run with visible browser window in headed mode
- Screenshot capture on test failures
- Video recording for failed tests
- HTML test report generation
- Support for Chromium, Firefox, and WebKit browsers

Co-authored-by: Copilot ^<223556219+Copilot@users.noreply.github.com^>"

echo.
echo Pushing to GitHub...
git push origin

echo.
echo Push complete! Checking status...
git status

pause
