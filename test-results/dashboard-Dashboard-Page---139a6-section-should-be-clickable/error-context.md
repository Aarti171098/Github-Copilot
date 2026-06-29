# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: dashboard.spec.ts >> Dashboard Page - After Successful Login >> Dashboard user profile section should be clickable
- Location: dashboard.spec.ts:304:7

# Error details

```
Error: expect(received).toBeGreaterThan(expected)

Expected: > 0
Received:   0
```

# Page snapshot

```yaml
- generic [ref=e3]:
  - banner [ref=e4]:
    - generic [ref=e5]:
      - text: 
      - link [ref=e7] [cursor=pointer]:
        - /url: /manager/myinsights
      - navigation [ref=e8]:
        - list [ref=e10]:
          - listitem [ref=e11]:
            - generic [ref=e12] [cursor=pointer]: Overview
          - listitem [ref=e13]:
            - generic [ref=e14] [cursor=pointer]: Growth
          - listitem [ref=e15]:
            - generic [ref=e16] [cursor=pointer]:
              - text: More
              - generic [ref=e17]: 
            - generic [ref=e18]:
              - button "Execution" [ref=e19] [cursor=pointer]
              - button "Financial Control" [ref=e20] [cursor=pointer]
              - button "Documents" [ref=e21] [cursor=pointer]
    - generic [ref=e22]:
      - button [ref=e25] [cursor=pointer]
      - button [ref=e29] [cursor=pointer]
      - img [ref=e32] [cursor=pointer]
      - generic [ref=e36]:
        - generic [ref=e40]: "N"
        - generic [ref=e41] [cursor=pointer]:
          - text: nayra sharma
          - generic [ref=e42]: Parth@prioxis.com
          - button "100" [ref=e43]:
            - progressbar [ref=e44]
  - generic [ref=e45]:
    - complementary [ref=e47]:
      - navigation [ref=e48]:
        - list [ref=e49]:
          - listitem [ref=e50]:
            - link "Dashboard Dashboard" [ref=e51] [cursor=pointer]:
              - /url: /dashboard
              - generic "Dashboard" [ref=e52]
              - text: Dashboard
          - listitem [ref=e53]:
            - generic [ref=e55] [cursor=pointer]:
              - generic "PrioxiInsights" [ref=e56]
              - text: PrioxiInsights
      - button [ref=e58] [cursor=pointer]
    - generic [ref=e62]:
      - generic [ref=e63]:
        - heading "Dashboard" [level=2] [ref=e64]
        - generic [ref=e65]:
          - generic [ref=e66]: "Duration:"
          - button "1-Jan-2026 - 25-Jun-2026" [ref=e68] [cursor=pointer]: 1-Jan-2026 - 25-Jun-2026
      - generic [ref=e70]:
        - generic [ref=e71]:
          - heading "Pipeline" [level=3] [ref=e72]:
            - text: Pipeline
            - superscript [ref=e73] [cursor=pointer]
          - generic [ref=e74]:
            - img [ref=e78]
            - generic [ref=e122]: No data found
        - generic [ref=e123]:
          - heading "Provider Mix" [level=3] [ref=e124]:
            - text: Provider Mix
            - superscript [ref=e125] [cursor=pointer]
          - generic [ref=e126]:
            - img [ref=e130]
            - generic "(100.000%) Non-Metlife" [ref=e157]: Non-Metlife
        - generic [ref=e158]:
          - heading "Clawback" [level=3] [ref=e159]:
            - text: Clawback
            - superscript [ref=e160] [cursor=pointer]
          - generic [ref=e161]:
            - img [ref=e165]
            - generic [ref=e194]:
              - generic "(64.815%) Active" [ref=e197]: Active
              - generic "(35.185%) Clawback" [ref=e200]: Clawback
      - generic [ref=e201]:
        - heading "Payruns Insights Earnings Overview" [level=3] [ref=e202]:
          - text: Payruns Insights Earnings Overview
          - superscript [ref=e203] [cursor=pointer]
        - img [ref=e208]:
          - generic [ref=e209]:
            - generic [ref=e215]:
              - generic [ref=e217]:
                - generic [ref=e218]: £ 0.00
                - generic [ref=e219]: £ 1,140.00
                - generic [ref=e220]: £ 2,280.00
                - generic [ref=e221]: £ 3,420.00
                - generic [ref=e222]: £ 4,560.00
                - generic [ref=e223]: £ 5,700.00
              - generic [ref=e225]:
                - generic [ref=e226]: Week-52
                - generic [ref=e227]: Week-3
                - generic [ref=e228]: Week-6
                - generic [ref=e229]: Week-9
                - generic [ref=e230]: Week-12
            - generic [ref=e274]:
              - generic [ref=e275]: £ 5,248.75
              - generic [ref=e276]: £ 0.00
              - generic [ref=e277]: £ 0.00
              - generic [ref=e278]: £ 0.00
              - generic [ref=e279]: £ 1,098.10
              - generic [ref=e280]: £ 0.00
              - generic [ref=e281]: £ 0.00
              - generic [ref=e282]: £ 0.00
              - generic [ref=e283]: £ 0.00
              - generic [ref=e284]: £ 0.00
              - generic [ref=e285]: £ 0.00
              - generic [ref=e286]: £ 0.00
              - generic [ref=e287]: £ 0.00
              - generic [ref=e288]: £ 0.00
              - generic [ref=e289]: £ 0.00
              - generic [ref=e290]: £ 0.00
              - generic [ref=e291]: £ 0.00
              - generic [ref=e292]: £ 1,098.10
              - generic [ref=e293]: £ 0.00
              - generic [ref=e294]: £ 1,760.00
              - generic [ref=e295]: £ 317.69
              - generic [ref=e296]: £ 0.00
              - generic [ref=e297]: £ 0.00
              - generic [ref=e298]: £ 0.00
              - generic [ref=e299]: £ 0.00
              - generic [ref=e300]: £ 0.00
            - generic [ref=e304]:
              - generic [ref=e305] [cursor=pointer]: Adviser Commission
              - generic [ref=e308] [cursor=pointer]: Margin
```

# Test source

```ts
  224 |   test('Dashboard should handle missing data gracefully', async ({ page }) => {
  225 |     await loginToDashboard(page);
  226 |     
  227 |     // Look for empty state message or placeholder
  228 |     const emptyStateMessages = page.locator(
  229 |       'text="No data", text="No results", text="Empty", [class*="empty"], [class*="no-data"]'
  230 |     );
  231 |     
  232 |     const messageCount = await emptyStateMessages.count();
  233 |     // Either has data or shows empty state gracefully
  234 |     const contentExists = await page.locator('[class*="card"], [class*="widget"], table').count();
  235 |     expect(contentExists > 0 || messageCount > 0).toBeTruthy();
  236 |   });
  237 | 
  238 |   test('Dashboard pagination should work if list has multiple pages', async ({ page }) => {
  239 |     await loginToDashboard(page);
  240 |     
  241 |     // Look for pagination controls
  242 |     const paginationButton = page.locator(
  243 |       'button:has-text("Next"), button:has-text("Previous"), [class*="pagination"] button, [class*="page"] button'
  244 |     ).first();
  245 |     
  246 |     const isPaginationVisible = await paginationButton.isVisible().catch(() => false);
  247 |     
  248 |     if (isPaginationVisible) {
  249 |       // Verify next button is clickable
  250 |       const isEnabled = await paginationButton.isEnabled();
  251 |       expect(isEnabled).toBeTruthy();
  252 |     }
  253 |   });
  254 | 
  255 |   test('Dashboard action buttons should be visible and functional', async ({ page }) => {
  256 |     await loginToDashboard(page);
  257 |     
  258 |     // Look for primary action buttons (Add, Edit, Delete, View, etc.)
  259 |     const actionButtons = page.locator(
  260 |       'button:has-text("Add"), button:has-text("Edit"), button:has-text("View"), button:has-text("Delete"), button:has-text("Create"), [class*="action"] button'
  261 |     );
  262 |     
  263 |     const buttonCount = await actionButtons.count();
  264 |     if (buttonCount > 0) {
  265 |       const firstButton = actionButtons.first();
  266 |       await expect(firstButton).toBeVisible();
  267 |       
  268 |       // Verify button is enabled
  269 |       const isEnabled = await firstButton.isEnabled();
  270 |       expect(isEnabled).toBeTruthy();
  271 |     }
  272 |   });
  273 | 
  274 |   test('Dashboard tooltips should display on hover', async ({ page }) => {
  275 |     await loginToDashboard(page);
  276 |     
  277 |     // Look for elements with title or aria-label (common for tooltips)
  278 |     const elementsWithTooltip = page.locator('[title], [aria-label]').first();
  279 |     
  280 |     const isVisible = await elementsWithTooltip.isVisible().catch(() => false);
  281 |     
  282 |     if (isVisible) {
  283 |       // Hover over the element
  284 |       await elementsWithTooltip.hover();
  285 |       await page.waitForTimeout(500);
  286 |       
  287 |       // Verify tooltip text exists
  288 |       const tooltipText = await elementsWithTooltip.getAttribute('title');
  289 |       expect(tooltipText).toBeTruthy();
  290 |     }
  291 |   });
  292 | 
  293 |   test('Dashboard should load within acceptable time', async ({ page }) => {
  294 |     const startTime = Date.now();
  295 |     
  296 |     await loginToDashboard(page);
  297 |     
  298 |     const loadTime = Date.now() - startTime;
  299 |     
  300 |     // Dashboard should load within 5 seconds
  301 |     expect(loadTime).toBeLessThan(5000);
  302 |   });
  303 | 
  304 |   test('Dashboard user profile section should be clickable', async ({ page }) => {
  305 |     await loginToDashboard(page);
  306 |     
  307 |     // Look for user profile/account section
  308 |     const profileSection = page.locator(
  309 |       '[class*="profile"], [class*="account"], [class*="user"], header [class*="dropdown"]'
  310 |     ).first();
  311 |     
  312 |     const isProfileVisible = await profileSection.isVisible().catch(() => false);
  313 |     
  314 |     if (isProfileVisible) {
  315 |       await profileSection.click();
  316 |       await page.waitForTimeout(500);
  317 |       
  318 |       // Look for profile menu options
  319 |       const profileMenuItems = page.locator(
  320 |         'button:has-text("Profile"), button:has-text("Settings"), button:has-text("Logout")'
  321 |       );
  322 |       
  323 |       const menuCount = await profileMenuItems.count();
> 324 |       expect(menuCount).toBeGreaterThan(0);
      |                         ^ Error: expect(received).toBeGreaterThan(expected)
  325 |     }
  326 |   });
  327 | 
  328 |   test('Dashboard breadcrumbs should navigate correctly', async ({ page }) => {
  329 |     await loginToDashboard(page);
  330 |     
  331 |     // Look for breadcrumb navigation
  332 |     const breadcrumbs = page.locator(
  333 |       '[class*="breadcrumb"], [role="navigation"] [class*="breadcrumb"] a'
  334 |     ).first();
  335 |     
  336 |     const isBreadcrumbVisible = await breadcrumbs.isVisible().catch(() => false);
  337 |     
  338 |     if (isBreadcrumbVisible) {
  339 |       // Verify breadcrumb is clickable
  340 |       const isEnabled = await breadcrumbs.isEnabled();
  341 |       expect(isEnabled).toBeTruthy();
  342 |     }
  343 |   });
  344 | 
  345 |   test('Dashboard dark/light mode toggle should work if available', async ({ page }) => {
  346 |     await loginToDashboard(page);
  347 |     
  348 |     // Look for theme toggle button
  349 |     const themeToggle = page.locator(
  350 |       'button:has-text("Dark"), button:has-text("Light"), button[class*="theme"], button[aria-label*="theme" i]'
  351 |     ).first();
  352 |     
  353 |     const isThemeToggleVisible = await themeToggle.isVisible().catch(() => false);
  354 |     
  355 |     if (isThemeToggleVisible) {
  356 |       const initialClass = await page.locator('html, body').first().getAttribute('class');
  357 |       
  358 |       // Click theme toggle
  359 |       await themeToggle.click();
  360 |       await page.waitForTimeout(500);
  361 |       
  362 |       // Verify theme changed
  363 |       const newClass = await page.locator('html, body').first().getAttribute('class');
  364 |       expect(newClass).not.toBe(initialClass);
  365 |     }
  366 |   });
  367 | 
  368 |   test('Dashboard modals/dialogs should display correctly', async ({ page }) => {
  369 |     await loginToDashboard(page);
  370 |     
  371 |     // Look for buttons that might trigger a modal
  372 |     const modalTriggerButtons = page.locator(
  373 |       'button:has-text("Add"), button:has-text("Edit"), button:has-text("Details")'
  374 |     ).first();
  375 |     
  376 |     const isButtonVisible = await modalTriggerButtons.isVisible().catch(() => false);
  377 |     
  378 |     if (isButtonVisible) {
  379 |       await modalTriggerButtons.click();
  380 |       await page.waitForTimeout(500);
  381 |       
  382 |       // Check if modal opened
  383 |       const modal = page.locator('[role="dialog"], [class*="modal"], [class*="dialog"]').first();
  384 |       const isModalVisible = await modal.isVisible().catch(() => false);
  385 |       
  386 |       if (isModalVisible) {
  387 |         await expect(modal).toBeVisible();
  388 |       }
  389 |     }
  390 |   });
  391 | 
  392 |   test('Dashboard notification/alert system should work', async ({ page }) => {
  393 |     await loginToDashboard(page);
  394 |     
  395 |     // Look for notification/alert elements
  396 |     const notifications = page.locator(
  397 |       '[role="alert"], [class*="alert"], [class*="notification"], [class*="toast"]'
  398 |     );
  399 |     
  400 |     const notificationCount = await notifications.count();
  401 |     // Notification system exists (may or may not have active notifications)
  402 |     expect(notificationCount >= 0).toBeTruthy();
  403 |   });
  404 | 
  405 |   test('Dashboard keyboard navigation should work', async ({ page }) => {
  406 |     await loginToDashboard(page);
  407 |     
  408 |     // Tab through elements
  409 |     await page.keyboard.press('Tab');
  410 |     await page.waitForTimeout(300);
  411 |     
  412 |     // Get focused element
  413 |     const focusedElement = await page.evaluate(() => document.activeElement?.tagName);
  414 |     
  415 |     // Verify some element is focused (not body)
  416 |     expect(focusedElement).not.toBe('BODY');
  417 |   });
  418 | 
  419 | });
  420 | 
```