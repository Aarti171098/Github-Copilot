# Invalid Login Error Validation

## Application Overview

Test plan for verifying invalid login behavior on https://aartitest.prioxifi.com/. The plan validates that submitting invalid credentials shows the expected error message.

## Test Scenarios

### 1. Login Validation

**Seed:** `seed.spec.ts`

#### 1.1. Invalid username and password shows error message

**File:** `specs/invalid-login-plan.md`

**Steps:**
  1. Navigate to https://aartitest.prioxifi.com/
    - expect: The login page loads successfully
    - expect: Username and password input fields are visible
    - expect: The login button is visible
  2. Enter an invalid username into the username field
    - expect: The invalid username is entered into the username field
  3. Enter an invalid password into the password field
    - expect: The invalid password is entered into the password field
  4. Click the login button
    - expect: The login request is submitted
    - expect: The page remains on or returns to the login screen
  5. Verify that an error message is displayed for invalid credentials
    - expect: An error message is shown
    - expect: The error message clearly indicates invalid username or password
    - expect: No successful login or dashboard access occurs
