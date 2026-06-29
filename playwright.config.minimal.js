const { defineConfig } = require('@playwright/test');

module.exports = defineConfig({
  testDir: '.',
  testMatch: '**/invalid-login.spec.ts',
  use: { headless: false },
});
