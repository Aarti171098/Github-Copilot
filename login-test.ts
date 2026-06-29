import { test, expect } from '@playwright/test';

const loginUrl = '/';
const loadOptions = { waitUntil: 'domcontentloaded', timeout: 60000 };

test('Login with invalid credentials', async ({ page }) => {
  await page.goto(loginUrl, loadOptions);
  
  const usernameInput = page.locator('input[type="text"], input[name*="user" i]');
  const passwordInput = page.locator('input[type="password"]');
  const loginButton = page.locator('button:has-text("Log In"), button:has-text("Login"), button[type="submit"]');
  
  await expect(usernameInput).toBeVisible();
  await expect(passwordInput).toBeVisible();
  await expect(loginButton).toBeVisible();

  await usernameInput.fill('invaliduser123');
  await passwordInput.fill('invalidpass123');
  await loginButton.click();
  
  await page.waitForTimeout(5000);

  const errorMessage = page.locator('ngb-toast[role="alert"], [role="alert"], .toast-wrapper.error-background, .toast-wrapper.error-background.show, .toast-icon.error-icon, .error-message, .alert-danger, .message-error').first();
  await expect(errorMessage).toBeVisible();
});
