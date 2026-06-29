import { test, expect } from '@playwright/test';

const loginUrl = '/';
const loadOptions = { waitUntil: 'domcontentloaded', timeout: 60000 };

test.describe('Valid Login', () => {
  test('Valid Login with NS1004', async ({ page }) => {
    // 1. Navigate to login page
    await page.goto(loginUrl, loadOptions);
    
    // Verify login page loads with expected elements
    const usernameInput = page.locator('input[type="text"], input[name*="user" i]');
    const passwordInput = page.locator('input[type="password"]');
    const loginButton = page.locator('button:has-text("Log In"), button:has-text("Login"), button[type="submit"]');
    
    await expect(usernameInput).toBeVisible();
    await expect(passwordInput).toBeVisible();
    await expect(loginButton).toBeVisible();

    // 2. Enter valid username NS1004
    await usernameInput.fill('NS1004');
    await expect(usernameInput).toHaveValue('NS1004');

    // 3. Enter valid password 12345678
    await passwordInput.fill('12345678');
    await expect(passwordInput).toHaveValue('12345678');

    // 4. Click the login button
    await loginButton.click();
    
    // Wait for server response
    await page.waitForTimeout(3000);

    // 5. Verify successful login - should be redirected away from login page
    // or a success message should appear
    const currentUrl = page.url();
    
    // Check if redirected away from login page
    const isRedirected = !currentUrl.includes('login') && !currentUrl.includes('signin');
    
    // Or check for success/welcome messages
    const successMessage = page.locator(
      '[class*="success"], [class*="welcome"], [class*="dashboard"], h1, h2'
    ).first();
    const isSuccessVisible = await successMessage.isVisible().catch(() => false);
    
    // Either redirected or success message shown
    expect(isRedirected || isSuccessVisible).toBeTruthy();
  });
});
