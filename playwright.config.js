const { defineConfig } = require('@playwright/test');

module.exports = defineConfig({
  testDir: '.',
  testMatch: '**/login.test.ts',
  use: { 
    headless: false,
    baseURL: 'https://aartitest.prioxifi.com/',
  },
  reporter: 'html',
  projects: [{ name: 'chromium' }],
});
