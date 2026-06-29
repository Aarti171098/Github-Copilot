# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: dashboard.spec.ts >> Dashboard Page - After Successful Login >> Dashboard action buttons should be visible and functional
- Location: dashboard.spec.ts:255:7

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator:  locator('button:has-text("Add"), button:has-text("Edit"), button:has-text("View"), button:has-text("Delete"), button:has-text("Create"), [class*="action"] button').first()
Expected: visible
Received: hidden
Timeout:  5000ms

Call log:
  - Expect "toBeVisible" with timeout 5000ms
  - waiting for locator('button:has-text("Add"), button:has-text("Edit"), button:has-text("View"), button:has-text("Delete"), button:has-text("Create"), [class*="action"] button').first()
    9 × locator resolved to <button tabindex="" _ngcontent-ng-c2741932762="" class="noti_content bg-transparent border-0 p-0 text-start">…</button>
      - unexpected value "hidden"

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
      - button [ref=e21] [cursor=pointer]
      - button [ref=e25] [cursor=pointer]
      - img [ref=e28] [cursor=pointer]
      - generic [ref=e32]:
        - generic [ref=e36]: "N"
        - generic [ref=e37] [cursor=pointer]:
          - text: nayra sharma
          - generic [ref=e38]: Parth@prioxis.com
          - button "100" [ref=e39]:
            - progressbar [ref=e40]
  - generic [ref=e41]:
    - complementary [ref=e43]:
      - navigation [ref=e44]:
        - list [ref=e45]:
          - listitem [ref=e46]:
            - link "Dashboard Dashboard" [ref=e47] [cursor=pointer]:
              - /url: /dashboard
              - generic "Dashboard" [ref=e48]
              - text: Dashboard
          - listitem [ref=e49]:
            - generic [ref=e51] [cursor=pointer]:
              - generic "PrioxiInsights" [ref=e52]
              - text: PrioxiInsights
      - button [ref=e54] [cursor=pointer]
    - generic [ref=e58]:
      - generic [ref=e59]:
        - heading "Dashboard" [level=2] [ref=e60]
        - generic [ref=e61]:
          - generic [ref=e62]: "Duration:"
          - button "1-Jan-2026 - 25-Jun-2026" [ref=e64] [cursor=pointer]: 1-Jan-2026 - 25-Jun-2026
      - generic [ref=e66]:
        - generic [ref=e67]:
          - heading "Pipeline" [level=3] [ref=e68]:
            - text: Pipeline
            - superscript [ref=e69] [cursor=pointer]
          - generic [ref=e70]:
            - img [ref=e74]
            - generic [ref=e118]: No data found
        - generic [ref=e119]:
          - heading "Provider Mix" [level=3] [ref=e120]:
            - text: Provider Mix
            - superscript [ref=e121] [cursor=pointer]
          - generic [ref=e122]:
            - img [ref=e126]
            - generic "(100.000%) Non-Metlife" [ref=e153]: Non-Metlife
        - generic [ref=e154]:
          - heading "Clawback" [level=3] [ref=e155]:
            - text: Clawback
            - superscript [ref=e156] [cursor=pointer]
          - generic [ref=e157]:
            - img [ref=e161]
            - generic [ref=e190]:
              - generic "(64.815%) Active" [ref=e193]: Active
              - generic "(35.185%) Clawback" [ref=e196]: Clawback
      - generic [ref=e197]:
        - heading "Payruns Insights Earnings Overview" [level=3] [ref=e198]:
          - text: Payruns Insights Earnings Overview
          - superscript [ref=e199] [cursor=pointer]
        - img [ref=e204]:
          - generic [ref=e205]:
            - generic [ref=e211]:
              - generic [ref=e213]:
                - generic [ref=e214]: £ 0.00
                - generic [ref=e215]: £ 1,140.00
                - generic [ref=e216]: £ 2,280.00
                - generic [ref=e217]: £ 3,420.00
                - generic [ref=e218]: £ 4,560.00
                - generic [ref=e219]: £ 5,700.00
              - generic [ref=e221]:
                - generic [ref=e222]: Week-52
                - generic [ref=e223]: Week-3
                - generic [ref=e224]: Week-6
                - generic [ref=e225]: Week-9
                - generic [ref=e226]: Week-12
            - generic [ref=e270]:
              - generic [ref=e271]: £ 5,248.75
              - generic [ref=e272]: £ 0.00
              - generic [ref=e273]: £ 0.00
              - generic [ref=e274]: £ 0.00
              - generic [ref=e275]: £ 1,098.10
              - generic [ref=e276]: £ 0.00
              - generic [ref=e277]: £ 0.00
              - generic [ref=e278]: £ 0.00
              - generic [ref=e279]: £ 0.00
              - generic [ref=e280]: £ 0.00
              - generic [ref=e281]: £ 0.00
              - generic [ref=e282]: £ 0.00
              - generic [ref=e283]: £ 0.00
              - generic [ref=e284]: £ 0.00
              - generic [ref=e285]: £ 0.00
              - generic [ref=e286]: £ 0.00
              - generic [ref=e287]: £ 0.00
              - generic [ref=e288]: £ 1,098.10
              - generic [ref=e289]: £ 0.00
              - generic [ref=e290]: £ 1,760.00
              - generic [ref=e291]: £ 317.69
              - generic [ref=e292]: £ 0.00
              - generic [ref=e293]: £ 0.00
              - generic [ref=e294]: £ 0.00
              - generic [ref=e295]: £ 0.00
              - generic [ref=e296]: £ 0.00
            - generic [ref=e300]:
              - generic [ref=e301] [cursor=pointer]: Adviser Commission
              - generic [ref=e304] [cursor=pointer]: Margin
```

# Test source

```ts
  166 |     expect(viewportSize?.height).toBeGreaterThan(0);
  167 |     
  168 |     // Verify no horizontal scroll needed
  169 |     const bodyWidth = await page.evaluate(() => document.body.scrollWidth);
  170 |     const windowWidth = await page.evaluate(() => window.innerWidth);
  171 |     expect(bodyWidth).toBeLessThanOrEqual(windowWidth + 5); // Allow small margin
  172 |   });
  173 | 
  174 |   test('Dashboard navigation links should be clickable', async ({ page }) => {
  175 |     await loginToDashboard(page);
  176 |     
  177 |     // Get first navigation link
  178 |     const navLinks = page.locator(
  179 |       'nav a, aside a, [class*="sidebar"] a, [class*="menu"] a'
  180 |     );
  181 |     
  182 |     const linkCount = await navLinks.count();
  183 |     if (linkCount > 0) {
  184 |       const firstLink = navLinks.first();
  185 |       await expect(firstLink).toBeEnabled();
  186 |       
  187 |       // Get the href to verify it's a valid link
  188 |       const href = await firstLink.getAttribute('href');
  189 |       expect(href).toBeTruthy();
  190 |     }
  191 |   });
  192 | 
  193 |   test('Dashboard page should load without JavaScript errors', async ({ page }) => {
  194 |     const pageErrors: string[] = [];
  195 |     
  196 |     // Listen for page errors
  197 |     page.on('pageerror', error => {
  198 |       pageErrors.push(error.message);
  199 |     });
  200 |     
  201 |     await loginToDashboard(page);
  202 |     
  203 |     // Wait to catch any delayed errors
  204 |     await page.waitForTimeout(2000);
  205 |     
  206 |     // Verify no critical errors (warnings are acceptable)
  207 |     expect(pageErrors.length).toBe(0);
  208 |   });
  209 | 
  210 |   test('Dashboard should persist after page refresh', async ({ page }) => {
  211 |     await loginToDashboard(page);
  212 |     
  213 |     const initialUrl = page.url();
  214 |     
  215 |     // Refresh the page
  216 |     await page.reload();
  217 |     await page.waitForTimeout(2000);
  218 |     
  219 |     // Verify still on dashboard (or same page)
  220 |     const afterRefreshUrl = page.url();
  221 |     expect(afterRefreshUrl).toContain(initialUrl.split('?')[0]); // Compare without query params
  222 |   });
  223 | 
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
> 266 |       await expect(firstButton).toBeVisible();
      |                                 ^ Error: expect(locator).toBeVisible() failed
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
  324 |       expect(menuCount).toBeGreaterThan(0);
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
```