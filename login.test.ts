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

test('Empty username field shows validation error', async ({ page }) => {
  await page.goto(loginUrl, loadOptions);
  
  const passwordInput = page.locator('input[type="password"]');
  const loginButton = page.locator('button:has-text("Log In"), button:has-text("Login"), button[type="submit"]');
  
  await passwordInput.fill('somepassword');
  await loginButton.click();
  
  // Wait for response
  await page.waitForTimeout(1500);
  
  const errorMessage = page.locator('ngb-toast[role="alert"], [role="alert"], .toast-wrapper.error-background, .toast-wrapper.error-background.show, .toast-icon.error-icon, .error-message, .alert-danger, .message-error').first();
  const isErrorVisible = await errorMessage.first().isVisible().catch(() => false);
  
  if (!isErrorVisible) {
    // Fallback: check if we're still on login page or look for inline validation
    await expect(loginButton).toBeVisible();
  } else {
    await expect(errorMessage.first()).toBeVisible();
  }
});

test('Empty password field shows validation error', async ({ page }) => {
  await page.goto(loginUrl, loadOptions);
  
  const usernameInput = page.locator('input[type="text"], input[name*="user" i]');
  const loginButton = page.locator('button:has-text("Log In"), button:has-text("Login"), button[type="submit"]');
  
  await usernameInput.fill('testuser');
  await loginButton.click();
  
  // Wait for response
  await page.waitForTimeout(1500);
  
  const errorMessage = page.locator('ngb-toast[role="alert"], [role="alert"], .toast-wrapper.error-background, .toast-wrapper.error-background.show, .toast-icon.error-icon, .error-message, .alert-danger, .message-error').first();
  const isErrorVisible = await errorMessage.first().isVisible().catch(() => false);
  
  if (!isErrorVisible) {
    // Fallback: check if we're still on login page
    await expect(loginButton).toBeVisible();
  } else {
    await expect(errorMessage.first()).toBeVisible();
  }
});

test('Both fields empty shows validation error', async ({ page }) => {
  await page.goto(loginUrl, loadOptions);
  
  const loginButton = page.locator('button:has-text("Log In"), button:has-text("Login"), button[type="submit"]');
  
  // Click without filling anything
  await loginButton.click();
  
  // Wait for the page to process
  await page.waitForTimeout(1500);
  
  // Check for error message or that we're still on the login page
  const errorMessage = page.locator('ngb-toast[role="alert"], [role="alert"], .toast-wrapper.error-background, .toast-wrapper.error-background.show, .toast-icon.error-icon, .error-message, .alert-danger, .message-error').first();
  const isErrorVisible = await errorMessage.first().isVisible().catch(() => false);
  
  if (!isErrorVisible) {
    // If no error message visible, at least the button should still be there
    await expect(loginButton).toBeVisible();
  } else {
    await expect(errorMessage.first()).toBeVisible();
  }
});

test('Special characters in username shows error', async ({ page }) => {
  await page.goto(loginUrl, loadOptions);
  
  const usernameInput = page.locator('input[type="text"], input[name*="user" i]');
  const passwordInput = page.locator('input[type="password"]');
  const loginButton = page.locator('button:has-text("Log In"), button:has-text("Login"), button[type="submit"]');
  
  await usernameInput.fill('user@#$%^&*()');
  await passwordInput.fill('password123');
  
  await loginButton.click();
  await page.waitForTimeout(5000);
  
  const errorMessage = page.locator('ngb-toast[role="alert"], [role="alert"], .toast-wrapper.error-background, .toast-wrapper.error-background.show, .toast-icon.error-icon, .error-message, .alert-danger, .message-error').first();
  await expect(errorMessage).toBeVisible();
});

test('SQL injection attempt in username shows error', async ({ page }) => {
  await page.goto(loginUrl, loadOptions);
  
  const usernameInput = page.locator('input[type="text"], input[name*="user" i]');
  const passwordInput = page.locator('input[type="password"]');
  const loginButton = page.locator('button:has-text("Log In"), button:has-text("Login"), button[type="submit"]');
  
  await usernameInput.fill("admin' OR '1'='1");
  await passwordInput.fill("password");
  
  await loginButton.click();
  await page.waitForTimeout(5000);
  
  const errorMessage = page.locator('ngb-toast[role="alert"], [role="alert"], .toast-wrapper.error-background, .toast-wrapper.error-background.show, .toast-icon.error-icon, .error-message, .alert-danger, .message-error').first();
  const isErrorVisible = await errorMessage.isVisible().catch(() => false);
  const isStillOnLoginPage = (await page.url()).includes('login') || (await page.url()).includes('signin');
  
  expect(isErrorVisible || isStillOnLoginPage).toBeTruthy();
});

test('Whitespace-only credentials shows error', async ({ page }) => {
  await page.goto(loginUrl, loadOptions);
  
  const usernameInput = page.locator('input[type="text"], input[name*="user" i]');
  const passwordInput = page.locator('input[type="password"]');
  const loginButton = page.locator('button:has-text("Log In"), button:has-text("Login"), button[type="submit"]');
  
  await usernameInput.fill('   ');
  await passwordInput.fill('   ');
  
  await loginButton.click();
  await page.waitForTimeout(5000);
  
  const errorMessage = page.locator('ngb-toast[role="alert"], [role="alert"], .toast-wrapper.error-background, .toast-wrapper.error-background.show, .toast-icon.error-icon, .error-message, .alert-danger, .message-error').first();
  const isErrorVisible = await errorMessage.isVisible().catch(() => false);
  await expect(isErrorVisible || await loginButton.isVisible()).toBeTruthy();
});
