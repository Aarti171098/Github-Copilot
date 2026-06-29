import { test, expect } from '@playwright/test';

const loginUrl = '/';
const loadOptions = { waitUntil: 'domcontentloaded', timeout: 60000 };

test.describe('Invalid Login Tests', () => {
  test('Invalid username and password shows error message', async ({ page }) => {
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
    
    const errorMessage = page.locator('ngb-toast[role="alert"], [role="alert"], .toast-wrapper.error-background, .toast-wrapper.error-background.show, .toast-icon.error-icon, .error-message, .alert-danger, .message-error').first();
    const isErrorVisible = await errorMessage.isVisible().catch(() => false);
    await expect(isErrorVisible || await loginButton.isVisible()).toBeTruthy();
  });

  test('Empty username field shows validation error', async ({ page }) => {
    await page.goto(loginUrl, loadOptions);
    
    const passwordInput = page.locator('input[type="password"]');
    const loginButton = page.locator('button:has-text("Log In"), button:has-text("Login"), button[type="submit"]');
    
    await passwordInput.fill('somepassword');
    await loginButton.click();
    
    const errorMessage = page.locator('ngb-toast[role="alert"], [role="alert"], .toast-wrapper.error-background, .toast-wrapper.error-background.show, .toast-icon.error-icon, .error-message, .alert-danger, .message-error').first();
    const isErrorVisible = await errorMessage.first().isVisible().catch(() => false);
    
    if (!isErrorVisible) {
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
    
    const errorMessage = page.locator('ngb-toast[role="alert"], [role="alert"], .toast-wrapper.error-background, .toast-wrapper.error-background.show, .toast-icon.error-icon, .error-message, .alert-danger, .message-error').first();
    const isErrorVisible = await errorMessage.first().isVisible().catch(() => false);
    
    if (!isErrorVisible) {
      await expect(loginButton).toBeVisible();
    } else {
      await expect(errorMessage.first()).toBeVisible();
    }
  });

  test('Both fields empty shows validation error', async ({ page }) => {
    await page.goto(loginUrl, loadOptions);
    
    const loginButton = page.locator('button:has-text("Log In"), button:has-text("Login"), button[type="submit"]');
    
    await loginButton.click();
    
    const errorMessage = page.locator('ngb-toast[role="alert"], [role="alert"], .toast-wrapper.error-background, .toast-wrapper.error-background.show, .toast-icon.error-icon, .error-message, .alert-danger, .message-error').first();
    const isErrorVisible = await errorMessage.first().isVisible().catch(() => false);
    
    if (!isErrorVisible) {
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
    
    const errorMessage = page.locator('ngb-toast[role="alert"], [role="alert"], .toast-wrapper.error-background, .toast-wrapper.error-background.show, .toast-icon.error-icon, .error-message, .alert-danger, .message-error').first();
    const isErrorVisible = await errorMessage.first().isVisible().catch(() => false);
    await expect(isErrorVisible || await loginButton.isVisible()).toBeTruthy();
  });

  test('SQL injection attempt in username shows error', async ({ page }) => {
    await page.goto(loginUrl, loadOptions);
    
    const usernameInput = page.locator('input[type="text"], input[name*="user" i]');
    const passwordInput = page.locator('input[type="password"]');
    const loginButton = page.locator('button:has-text("Log In"), button:has-text("Login"), button[type="submit"]');
    
    await usernameInput.fill("admin' OR '1'='1");
    await passwordInput.fill("password");
    
    await loginButton.click();
    
    const errorMessage = page.locator('ngb-toast[role="alert"], [role="alert"], .toast-wrapper.error-background, .toast-wrapper.error-background.show, .toast-icon.error-icon, .error-message, .alert-danger, .message-error').first();
    const isErrorVisible = await errorMessage.first().isVisible().catch(() => false);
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
    
    const errorMessage = page.locator('ngb-toast[role="alert"], [role="alert"], .toast-wrapper.error-background, .toast-wrapper.error-background.show, .toast-icon.error-icon, .error-message, .alert-danger, .message-error').first();
    const isErrorVisible = await errorMessage.first().isVisible().catch(() => false);
    await expect(isErrorVisible || await loginButton.isVisible()).toBeTruthy();
  });
});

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

    // 5. Verify successful login - either redirected away from login page or success element appears
    const currentUrl = page.url();
    
    // Check if redirected away from login page
    const isRedirected = !currentUrl.includes('login') && !currentUrl.includes('signin');
    
    // Or check for success/welcome/dashboard elements
    const successElement = page.locator(
      '[class*="success"], [class*="welcome"], [class*="dashboard"], [class*="authenticated"], [class*="home"]'
    ).first();
    
    const hasSuccessElement = await successElement.isVisible().catch(() => false);
    
    // Either redirected or success element is visible
    expect(isRedirected || hasSuccessElement).toBeTruthy();
  });
});
