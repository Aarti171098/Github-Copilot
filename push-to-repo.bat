@echo off
cd /d "c:\Users\AartiKantariya\Github copilot"

echo Checking git status...
git status

echo.
echo Adding files...
git add .

echo.
echo Committing changes...
git commit -m "Add Playwright test configuration and headed mode setup

- Added playwright.config.ts with headed mode configuration
- Updated package.json with test scripts (test, test:headed, test:debug)
- Created run-headed-tests.js for easy test execution
- Added HEADED_MODE_SETUP.md documentation
- Created run-tests-headed.bat batch file for Windows

These changes enable running the invalid login tests with a visible browser window for better visibility and debugging.

Co-authored-by: Copilot <223556219+Copilot@users.noreply.github.com>"

echo.
echo Pushing to remote repository...
git push origin

echo.
echo Push complete!
pause
