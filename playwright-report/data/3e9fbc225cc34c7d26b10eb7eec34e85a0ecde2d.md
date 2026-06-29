# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: dashboard.spec.ts >> Dashboard Page - After Successful Login >> Dashboard should have functional logout button
- Location: dashboard.spec.ts:99:7

# Error details

```
Error: expect(received).toBeTruthy()

Received: false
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
        - generic [ref=e203]:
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
          - generic:
            - generic:
              - generic: ■
              - generic:
                - generic: Week-5
            - generic:
              - generic: ■
              - generic:
                - generic:
                  - generic: Adviser Commission
                  - generic: £ 0.00
            - generic:
              - generic: ■
              - generic:
                - generic:
                  - generic: Margin
                  - generic: £ 0.00
```

# Test source

```ts
  8   | // Helper function to login before each test
  9   | async function loginToDashboard(page) {
  10  |   await page.goto(loginUrl, loadOptions);
  11  |   const usernameInput = page.locator('input[type="text"], input[name*="user" i]');
  12  |   const passwordInput = page.locator('input[type="password"]');
  13  |   const loginButton = page.locator('button:has-text("Log In"), button:has-text("Login"), button[type="submit"]');
  14  |   
  15  |   await usernameInput.fill(validUsername);
  16  |   await passwordInput.fill(validPassword);
  17  |   await loginButton.click();
  18  |   
  19  |   // Wait for dashboard to load
  20  |   await page.waitForTimeout(3000);
  21  | }
  22  | 
  23  | test.describe('Dashboard Page - After Successful Login', () => {
  24  |   
  25  |   test('Dashboard should load successfully after valid login', async ({ page }) => {
  26  |     // Login
  27  |     await loginToDashboard(page);
  28  |     
  29  |     // Verify not on login page anymore
  30  |     const currentUrl = page.url();
  31  |     expect(!currentUrl.includes('login') && !currentUrl.includes('signin')).toBeTruthy();
  32  |     
  33  |     // Verify dashboard page title
  34  |     const pageTitle = page.locator('h1, h2, [class*="dashboard-title"], [class*="page-title"]').first();
  35  |     const isTitleVisible = await pageTitle.isVisible().catch(() => false);
  36  |     expect(isTitleVisible || currentUrl.includes('dashboard') || currentUrl.includes('home')).toBeTruthy();
  37  |   });
  38  | 
  39  |   test('Dashboard header should be visible and contain user information', async ({ page }) => {
  40  |     await loginToDashboard(page);
  41  |     
  42  |     // Check for header/nav bar
  43  |     const header = page.locator('header, nav, [role="navigation"], [class*="header"], [class*="navbar"]').first();
  44  |     await expect(header).toBeVisible({ timeout: 10000 });
  45  |     
  46  |     // Check for user name/profile information
  47  |     const userProfile = page.locator(
  48  |       '[class*="user"], [class*="profile"], [class*="account"], text="' + validUsername + '"'
  49  |     ).first();
  50  |     const isUserInfoVisible = await userProfile.isVisible().catch(() => false);
  51  |     expect(isUserInfoVisible).toBeTruthy();
  52  |   });
  53  | 
  54  |   test('Dashboard sidebar/navigation menu should be present', async ({ page }) => {
  55  |     await loginToDashboard(page);
  56  |     
  57  |     // Check for sidebar or navigation menu
  58  |     const sidebar = page.locator(
  59  |       'aside, nav, [role="complementary"], [class*="sidebar"], [class*="menu"], [class*="nav-panel"]'
  60  |     ).first();
  61  |     const isSidebarVisible = await sidebar.isVisible().catch(() => false);
  62  |     
  63  |     if (isSidebarVisible) {
  64  |       await expect(sidebar).toBeVisible();
  65  |       
  66  |       // Verify navigation items exist
  67  |       const navItems = page.locator('[class*="menu"] a, [class*="nav"] a, aside a, nav a').first();
  68  |       expect(await navItems.count()).toBeGreaterThan(0);
  69  |     }
  70  |   });
  71  | 
  72  |   test('Dashboard main content area should display', async ({ page }) => {
  73  |     await loginToDashboard(page);
  74  |     
  75  |     // Check for main content area
  76  |     const mainContent = page.locator(
  77  |       'main, [role="main"], [class*="content"], [class*="dashboard-content"], [class*="main-panel"]'
  78  |     ).first();
  79  |     await expect(mainContent).toBeVisible({ timeout: 10000 });
  80  |   });
  81  | 
  82  |   test('Dashboard cards/widgets should be visible', async ({ page }) => {
  83  |     await loginToDashboard(page);
  84  |     
  85  |     // Look for dashboard cards, panels, or widgets
  86  |     const cards = page.locator(
  87  |       '[class*="card"], [class*="widget"], [class*="panel"], [class*="box"], [role="region"]'
  88  |     );
  89  |     
  90  |     const cardCount = await cards.count();
  91  |     expect(cardCount).toBeGreaterThan(0);
  92  |     
  93  |     // Verify first card is visible
  94  |     if (cardCount > 0) {
  95  |       await expect(cards.first()).toBeVisible();
  96  |     }
  97  |   });
  98  | 
  99  |   test('Dashboard should have functional logout button', async ({ page }) => {
  100 |     await loginToDashboard(page);
  101 |     
  102 |     // Look for logout button
  103 |     const logoutButton = page.locator(
  104 |       'button:has-text("Logout"), button:has-text("Log Out"), button:has-text("Sign Out"), a:has-text("Logout"), [class*="logout"]'
  105 |     ).first();
  106 |     
  107 |     const isLogoutVisible = await logoutButton.isVisible().catch(() => false);
> 108 |     expect(isLogoutVisible).toBeTruthy();
      |                             ^ Error: expect(received).toBeTruthy()
  109 |   });
  110 | 
  111 |   test('Dashboard search functionality should work', async ({ page }) => {
  112 |     await loginToDashboard(page);
  113 |     
  114 |     // Look for search input
  115 |     const searchInput = page.locator(
  116 |       'input[type="search"], input[placeholder*="Search" i], [class*="search"] input'
  117 |     ).first();
  118 |     
  119 |     const isSearchVisible = await searchInput.isVisible().catch(() => false);
  120 |     
  121 |     if (isSearchVisible) {
  122 |       // Test search input
  123 |       await searchInput.fill('test');
  124 |       await expect(searchInput).toHaveValue('test');
  125 |       
  126 |       // Clear search
  127 |       await searchInput.clear();
  128 |       await expect(searchInput).toHaveValue('');
  129 |     }
  130 |   });
  131 | 
  132 |   test('Dashboard filter/sort options should be functional', async ({ page }) => {
  133 |     await loginToDashboard(page);
  134 |     
  135 |     // Look for filter buttons/dropdowns
  136 |     const filterButton = page.locator(
  137 |       'button:has-text("Filter"), button[class*="filter"], select, [class*="filter"]'
  138 |     ).first();
  139 |     
  140 |     const isFilterVisible = await filterButton.isVisible().catch(() => false);
  141 |     expect(isFilterVisible).toBeTruthy();
  142 |   });
  143 | 
  144 |   test('Dashboard table/list should display data if present', async ({ page }) => {
  145 |     await loginToDashboard(page);
  146 |     
  147 |     // Look for table or list
  148 |     const table = page.locator('table, [role="table"], [class*="table"], [class*="list"]').first();
  149 |     
  150 |     const isTableVisible = await table.isVisible().catch(() => false);
  151 |     
  152 |     if (isTableVisible) {
  153 |       // Verify table has rows
  154 |       const rows = page.locator('tr, [role="row"]');
  155 |       const rowCount = await rows.count();
  156 |       expect(rowCount).toBeGreaterThanOrEqual(1);
  157 |     }
  158 |   });
  159 | 
  160 |   test('Dashboard should be responsive and display correctly', async ({ page }) => {
  161 |     await loginToDashboard(page);
  162 |     
  163 |     // Get page viewport size
  164 |     const viewportSize = page.viewportSize();
  165 |     expect(viewportSize?.width).toBeGreaterThan(0);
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
```