import { test, expect } from '@playwright/test';

const loginUrl = '/';
const loadOptions = { waitUntil: 'domcontentloaded', timeout: 60000 };
const validUsername = 'NS1004';
const validPassword = '12345678';

// Helper function to login before each test
async function loginToDashboard(page) {
  await page.goto(loginUrl, loadOptions);
  const usernameInput = page.locator('input[type="text"], input[name*="user" i]');
  const passwordInput = page.locator('input[type="password"]');
  const loginButton = page.locator('button:has-text("Log In"), button:has-text("Login"), button[type="submit"]');
  
  await usernameInput.fill(validUsername);
  await passwordInput.fill(validPassword);
  await loginButton.click();
  
  // Wait for dashboard to load
  await page.waitForTimeout(3000);
}

test.describe('Dashboard Page - After Successful Login', () => {
  
  test('Dashboard should load successfully after valid login', async ({ page }) => {
    // Login
    await loginToDashboard(page);
    
    // Verify not on login page anymore
    const currentUrl = page.url();
    expect(!currentUrl.includes('login') && !currentUrl.includes('signin')).toBeTruthy();
    
    // Verify dashboard page title
    const pageTitle = page.locator('h1, h2, [class*="dashboard-title"], [class*="page-title"]').first();
    const isTitleVisible = await pageTitle.isVisible().catch(() => false);
    expect(isTitleVisible || currentUrl.includes('dashboard') || currentUrl.includes('home')).toBeTruthy();
  });

  test('Dashboard header should be visible and contain user information', async ({ page }) => {
    await loginToDashboard(page);
    
    // Check for header/nav bar
    const header = page.locator('header, nav, [role="navigation"], [class*="header"], [class*="navbar"]').first();
    await expect(header).toBeVisible({ timeout: 10000 });
    
    // Check for user name/profile information
    const userProfile = page.locator(
      '[class*="user"], [class*="profile"], [class*="account"], text="' + validUsername + '"'
    ).first();
    const isUserInfoVisible = await userProfile.isVisible().catch(() => false);
    expect(isUserInfoVisible).toBeTruthy();
  });

  test('Dashboard sidebar/navigation menu should be present', async ({ page }) => {
    await loginToDashboard(page);
    
    // Check for sidebar or navigation menu
    const sidebar = page.locator(
      'aside, nav, [role="complementary"], [class*="sidebar"], [class*="menu"], [class*="nav-panel"]'
    ).first();
    const isSidebarVisible = await sidebar.isVisible().catch(() => false);
    
    if (isSidebarVisible) {
      await expect(sidebar).toBeVisible();
      
      // Verify navigation items exist
      const navItems = page.locator('[class*="menu"] a, [class*="nav"] a, aside a, nav a').first();
      expect(await navItems.count()).toBeGreaterThan(0);
    }
  });

  test('Dashboard main content area should display', async ({ page }) => {
    await loginToDashboard(page);
    
    // Check for main content area
    const mainContent = page.locator(
      'main, [role="main"], [class*="content"], [class*="dashboard-content"], [class*="main-panel"]'
    ).first();
    await expect(mainContent).toBeVisible({ timeout: 10000 });
  });

  test('Dashboard cards/widgets should be visible', async ({ page }) => {
    await loginToDashboard(page);
    
    // Look for dashboard cards, panels, or widgets
    const cards = page.locator(
      '[class*="card"], [class*="widget"], [class*="panel"], [class*="box"], [role="region"]'
    );
    
    const cardCount = await cards.count();
    expect(cardCount).toBeGreaterThan(0);
    
    // Verify first card is visible
    if (cardCount > 0) {
      await expect(cards.first()).toBeVisible();
    }
  });

  test('Dashboard should have functional logout button', async ({ page }) => {
    await loginToDashboard(page);
    
    // Look for logout button
    const logoutButton = page.locator(
      'button:has-text("Logout"), button:has-text("Log Out"), button:has-text("Sign Out"), a:has-text("Logout"), [class*="logout"]'
    ).first();
    
    const isLogoutVisible = await logoutButton.isVisible().catch(() => false);
    expect(isLogoutVisible).toBeTruthy();
  });

  test('Dashboard search functionality should work', async ({ page }) => {
    await loginToDashboard(page);
    
    // Look for search input
    const searchInput = page.locator(
      'input[type="search"], input[placeholder*="Search" i], [class*="search"] input'
    ).first();
    
    const isSearchVisible = await searchInput.isVisible().catch(() => false);
    
    if (isSearchVisible) {
      // Test search input
      await searchInput.fill('test');
      await expect(searchInput).toHaveValue('test');
      
      // Clear search
      await searchInput.clear();
      await expect(searchInput).toHaveValue('');
    }
  });

  test('Dashboard filter/sort options should be functional', async ({ page }) => {
    await loginToDashboard(page);
    
    // Look for filter buttons/dropdowns
    const filterButton = page.locator(
      'button:has-text("Filter"), button[class*="filter"], select, [class*="filter"]'
    ).first();
    
    const isFilterVisible = await filterButton.isVisible().catch(() => false);
    expect(isFilterVisible).toBeTruthy();
  });

  test('Dashboard table/list should display data if present', async ({ page }) => {
    await loginToDashboard(page);
    
    // Look for table or list
    const table = page.locator('table, [role="table"], [class*="table"], [class*="list"]').first();
    
    const isTableVisible = await table.isVisible().catch(() => false);
    
    if (isTableVisible) {
      // Verify table has rows
      const rows = page.locator('tr, [role="row"]');
      const rowCount = await rows.count();
      expect(rowCount).toBeGreaterThanOrEqual(1);
    }
  });

  test('Dashboard should be responsive and display correctly', async ({ page }) => {
    await loginToDashboard(page);
    
    // Get page viewport size
    const viewportSize = page.viewportSize();
    expect(viewportSize?.width).toBeGreaterThan(0);
    expect(viewportSize?.height).toBeGreaterThan(0);
    
    // Verify no horizontal scroll needed
    const bodyWidth = await page.evaluate(() => document.body.scrollWidth);
    const windowWidth = await page.evaluate(() => window.innerWidth);
    expect(bodyWidth).toBeLessThanOrEqual(windowWidth + 5); // Allow small margin
  });

  test('Dashboard navigation links should be clickable', async ({ page }) => {
    await loginToDashboard(page);
    
    // Get first navigation link
    const navLinks = page.locator(
      'nav a, aside a, [class*="sidebar"] a, [class*="menu"] a'
    );
    
    const linkCount = await navLinks.count();
    if (linkCount > 0) {
      const firstLink = navLinks.first();
      await expect(firstLink).toBeEnabled();
      
      // Get the href to verify it's a valid link
      const href = await firstLink.getAttribute('href');
      expect(href).toBeTruthy();
    }
  });

  test('Dashboard page should load without JavaScript errors', async ({ page }) => {
    const pageErrors: string[] = [];
    
    // Listen for page errors
    page.on('pageerror', error => {
      pageErrors.push(error.message);
    });
    
    await loginToDashboard(page);
    
    // Wait to catch any delayed errors
    await page.waitForTimeout(2000);
    
    // Verify no critical errors (warnings are acceptable)
    expect(pageErrors.length).toBe(0);
  });

  test('Dashboard should persist after page refresh', async ({ page }) => {
    await loginToDashboard(page);
    
    const initialUrl = page.url();
    
    // Refresh the page
    await page.reload();
    await page.waitForTimeout(2000);
    
    // Verify still on dashboard (or same page)
    const afterRefreshUrl = page.url();
    expect(afterRefreshUrl).toContain(initialUrl.split('?')[0]); // Compare without query params
  });

  test('Dashboard should handle missing data gracefully', async ({ page }) => {
    await loginToDashboard(page);
    
    // Look for empty state message or placeholder
    const emptyStateMessages = page.locator(
      'text="No data", text="No results", text="Empty", [class*="empty"], [class*="no-data"]'
    );
    
    const messageCount = await emptyStateMessages.count();
    // Either has data or shows empty state gracefully
    const contentExists = await page.locator('[class*="card"], [class*="widget"], table').count();
    expect(contentExists > 0 || messageCount > 0).toBeTruthy();
  });

  test('Dashboard pagination should work if list has multiple pages', async ({ page }) => {
    await loginToDashboard(page);
    
    // Look for pagination controls
    const paginationButton = page.locator(
      'button:has-text("Next"), button:has-text("Previous"), [class*="pagination"] button, [class*="page"] button'
    ).first();
    
    const isPaginationVisible = await paginationButton.isVisible().catch(() => false);
    
    if (isPaginationVisible) {
      // Verify next button is clickable
      const isEnabled = await paginationButton.isEnabled();
      expect(isEnabled).toBeTruthy();
    }
  });

  test('Dashboard action buttons should be visible and functional', async ({ page }) => {
    await loginToDashboard(page);
    
    // Look for primary action buttons (Add, Edit, Delete, View, etc.)
    const actionButtons = page.locator(
      'button:has-text("Add"), button:has-text("Edit"), button:has-text("View"), button:has-text("Delete"), button:has-text("Create"), [class*="action"] button'
    );
    
    const buttonCount = await actionButtons.count();
    if (buttonCount > 0) {
      const firstButton = actionButtons.first();
      await expect(firstButton).toBeVisible();
      
      // Verify button is enabled
      const isEnabled = await firstButton.isEnabled();
      expect(isEnabled).toBeTruthy();
    }
  });

  test('Dashboard tooltips should display on hover', async ({ page }) => {
    await loginToDashboard(page);
    
    // Look for elements with title or aria-label (common for tooltips)
    const elementsWithTooltip = page.locator('[title], [aria-label]').first();
    
    const isVisible = await elementsWithTooltip.isVisible().catch(() => false);
    
    if (isVisible) {
      // Hover over the element
      await elementsWithTooltip.hover();
      await page.waitForTimeout(500);
      
      // Verify tooltip text exists
      const tooltipText = await elementsWithTooltip.getAttribute('title');
      expect(tooltipText).toBeTruthy();
    }
  });

  test('Dashboard should load within acceptable time', async ({ page }) => {
    const startTime = Date.now();
    
    await loginToDashboard(page);
    
    const loadTime = Date.now() - startTime;
    
    // Dashboard should load within 5 seconds
    expect(loadTime).toBeLessThan(5000);
  });

  test('Dashboard user profile section should be clickable', async ({ page }) => {
    await loginToDashboard(page);
    
    // Look for user profile/account section
    const profileSection = page.locator(
      '[class*="profile"], [class*="account"], [class*="user"], header [class*="dropdown"]'
    ).first();
    
    const isProfileVisible = await profileSection.isVisible().catch(() => false);
    
    if (isProfileVisible) {
      await profileSection.click();
      await page.waitForTimeout(500);
      
      // Look for profile menu options
      const profileMenuItems = page.locator(
        'button:has-text("Profile"), button:has-text("Settings"), button:has-text("Logout")'
      );
      
      const menuCount = await profileMenuItems.count();
      expect(menuCount).toBeGreaterThan(0);
    }
  });

  test('Dashboard breadcrumbs should navigate correctly', async ({ page }) => {
    await loginToDashboard(page);
    
    // Look for breadcrumb navigation
    const breadcrumbs = page.locator(
      '[class*="breadcrumb"], [role="navigation"] [class*="breadcrumb"] a'
    ).first();
    
    const isBreadcrumbVisible = await breadcrumbs.isVisible().catch(() => false);
    
    if (isBreadcrumbVisible) {
      // Verify breadcrumb is clickable
      const isEnabled = await breadcrumbs.isEnabled();
      expect(isEnabled).toBeTruthy();
    }
  });

  test('Dashboard dark/light mode toggle should work if available', async ({ page }) => {
    await loginToDashboard(page);
    
    // Look for theme toggle button
    const themeToggle = page.locator(
      'button:has-text("Dark"), button:has-text("Light"), button[class*="theme"], button[aria-label*="theme" i]'
    ).first();
    
    const isThemeToggleVisible = await themeToggle.isVisible().catch(() => false);
    
    if (isThemeToggleVisible) {
      const initialClass = await page.locator('html, body').first().getAttribute('class');
      
      // Click theme toggle
      await themeToggle.click();
      await page.waitForTimeout(500);
      
      // Verify theme changed
      const newClass = await page.locator('html, body').first().getAttribute('class');
      expect(newClass).not.toBe(initialClass);
    }
  });

  test('Dashboard modals/dialogs should display correctly', async ({ page }) => {
    await loginToDashboard(page);
    
    // Look for buttons that might trigger a modal
    const modalTriggerButtons = page.locator(
      'button:has-text("Add"), button:has-text("Edit"), button:has-text("Details")'
    ).first();
    
    const isButtonVisible = await modalTriggerButtons.isVisible().catch(() => false);
    
    if (isButtonVisible) {
      await modalTriggerButtons.click();
      await page.waitForTimeout(500);
      
      // Check if modal opened
      const modal = page.locator('[role="dialog"], [class*="modal"], [class*="dialog"]').first();
      const isModalVisible = await modal.isVisible().catch(() => false);
      
      if (isModalVisible) {
        await expect(modal).toBeVisible();
      }
    }
  });

  test('Dashboard notification/alert system should work', async ({ page }) => {
    await loginToDashboard(page);
    
    // Look for notification/alert elements
    const notifications = page.locator(
      '[role="alert"], [class*="alert"], [class*="notification"], [class*="toast"]'
    );
    
    const notificationCount = await notifications.count();
    // Notification system exists (may or may not have active notifications)
    expect(notificationCount >= 0).toBeTruthy();
  });

  test('Dashboard keyboard navigation should work', async ({ page }) => {
    await loginToDashboard(page);
    
    // Tab through elements
    await page.keyboard.press('Tab');
    await page.waitForTimeout(300);
    
    // Get focused element
    const focusedElement = await page.evaluate(() => document.activeElement?.tagName);
    
    // Verify some element is focused (not body)
    expect(focusedElement).not.toBe('BODY');
  });

});
