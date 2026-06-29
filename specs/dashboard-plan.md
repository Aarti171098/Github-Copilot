# Dashboard Test Plan

## Overview
Comprehensive test coverage for the Dashboard page after successful user login, covering all UI functional scenarios.

## Test Credentials
- **Username:** NS1004
- **Password:** 12345678

## Test Scenarios

### 1. Dashboard Load and Navigation
- **Scenario:** Dashboard should load successfully after valid login
- **Steps:**
  1. Navigate to login page
  2. Enter valid credentials (NS1004 / 12345678)
  3. Click login button
  4. Wait for dashboard to load
- **Expected:** User is redirected from login page and dashboard displays

### 2. Header and User Information
- **Scenario:** Dashboard header should be visible and contain user information
- **Steps:**
  1. Login successfully
  2. Verify header/navbar is visible
  3. Check for user profile/account information
- **Expected:** Header displays with user name or profile indicator visible

### 3. Sidebar Navigation
- **Scenario:** Dashboard sidebar/navigation menu should be present
- **Steps:**
  1. Login successfully
  2. Verify sidebar is visible
  3. Check for navigation menu items
- **Expected:** Sidebar displays with clickable navigation items

### 4. Main Content Area
- **Scenario:** Dashboard main content area should display
- **Steps:**
  1. Login successfully
  2. Locate main content section
- **Expected:** Main content area is visible and accessible

### 5. Cards and Widgets
- **Scenario:** Dashboard cards/widgets should be visible
- **Steps:**
  1. Login successfully
  2. Check for dashboard cards, panels, or widgets
- **Expected:** At least one card/widget is visible on the dashboard

### 6. Logout Functionality
- **Scenario:** Dashboard should have functional logout button
- **Steps:**
  1. Login successfully
  2. Look for logout button
  3. Verify button is visible
- **Expected:** Logout button is visible and clickable

### 7. Search Feature
- **Scenario:** Dashboard search functionality should work
- **Steps:**
  1. Login successfully
  2. Find search input field
  3. Enter test search term
  4. Clear search field
- **Expected:** Search input accepts text and can be cleared

### 8. Filter and Sort Options
- **Scenario:** Dashboard filter/sort options should be functional
- **Steps:**
  1. Login successfully
  2. Locate filter buttons or dropdowns
- **Expected:** Filter options are visible and accessible

### 9. Table/List Display
- **Scenario:** Dashboard table/list should display data if present
- **Steps:**
  1. Login successfully
  2. Check for table or list elements
  3. Verify rows are displayed
- **Expected:** Table displays data or shows empty state

### 10. Responsive Design
- **Scenario:** Dashboard should be responsive and display correctly
- **Steps:**
  1. Login successfully
  2. Verify viewport size
  3. Check for horizontal scrolling
- **Expected:** Content fits within viewport without unwanted scrolling

### 11. Navigation Links
- **Scenario:** Dashboard navigation links should be clickable
- **Steps:**
  1. Login successfully
  2. Locate navigation links
  3. Verify links are enabled
- **Expected:** Navigation links are clickable with valid href attributes

### 12. Error Handling
- **Scenario:** Dashboard page should load without JavaScript errors
- **Steps:**
  1. Login successfully
  2. Monitor page for JavaScript errors
  3. Wait for delayed errors
- **Expected:** No critical JavaScript errors occur

### 13. Page Persistence
- **Scenario:** Dashboard should persist after page refresh
- **Steps:**
  1. Login successfully
  2. Note current URL
  3. Refresh the page
- **Expected:** Page remains on dashboard after refresh

### 14. Empty State Handling
- **Scenario:** Dashboard should handle missing data gracefully
- **Steps:**
  1. Login successfully
  2. Look for empty state messages or content
- **Expected:** Either data displays or empty state is shown appropriately

### 15. Pagination
- **Scenario:** Dashboard pagination should work if list has multiple pages
- **Steps:**
  1. Login successfully
  2. Check for pagination controls
  3. Verify next/previous buttons are clickable
- **Expected:** Pagination controls are available if needed

### 16. Action Buttons
- **Scenario:** Dashboard action buttons should be visible and functional
- **Steps:**
  1. Login successfully
  2. Locate action buttons (Add, Edit, View, Delete)
  3. Verify buttons are enabled
- **Expected:** Action buttons are visible and enabled

### 17. Tooltips
- **Scenario:** Dashboard tooltips should display on hover
- **Steps:**
  1. Login successfully
  2. Find elements with tooltips
  3. Hover over elements
- **Expected:** Tooltips display with appropriate text

### 18. Load Performance
- **Scenario:** Dashboard should load within acceptable time
- **Steps:**
  1. Login successfully
  2. Measure load time
- **Expected:** Dashboard loads within 5 seconds

### 19. User Profile Section
- **Scenario:** Dashboard user profile section should be clickable
- **Steps:**
  1. Login successfully
  2. Locate user profile section
  3. Click on profile
  4. Verify profile menu options appear
- **Expected:** Profile menu displays with options like Settings, Profile, Logout

### 20. Breadcrumb Navigation
- **Scenario:** Dashboard breadcrumbs should navigate correctly
- **Steps:**
  1. Login successfully
  2. Check for breadcrumb navigation
  3. Verify breadcrumbs are clickable
- **Expected:** Breadcrumbs are visible and functional

### 21. Dark/Light Mode Toggle
- **Scenario:** Dashboard dark/light mode toggle should work if available
- **Steps:**
  1. Login successfully
  2. Find theme toggle button
  3. Click to toggle theme
  4. Verify theme changed
- **Expected:** Theme toggles successfully if feature is available

### 22. Modals and Dialogs
- **Scenario:** Dashboard modals/dialogs should display correctly
- **Steps:**
  1. Login successfully
  2. Click buttons that trigger modals
  3. Verify modal opens
- **Expected:** Modals display correctly and can be interacted with

### 23. Notifications
- **Scenario:** Dashboard notification/alert system should work
- **Steps:**
  1. Login successfully
  2. Check for notification elements
- **Expected:** Notification system is present and functional

### 24. Keyboard Navigation
- **Scenario:** Dashboard keyboard navigation should work
- **Steps:**
  1. Login successfully
  2. Press Tab to navigate
  3. Verify elements receive focus
- **Expected:** Tab navigation works and elements are focusable

## Test Execution
Run all dashboard tests with:
```bash
npx playwright test dashboard.spec.ts
```

Run specific test:
```bash
npx playwright test dashboard.spec.ts -g "test name"
```

Run with headed mode:
```bash
npx playwright test dashboard.spec.ts --headed
```

## Coverage Summary
- **Total Scenarios:** 24
- **UI Components Tested:** Header, Navigation, Main Content, Cards, Tables, Forms
- **Functional Areas:** Navigation, Search, Filters, Pagination, Actions, Authentication, Performance
- **UX Areas:** Responsiveness, Error Handling, Accessibility, Dark Mode, Tooltips
