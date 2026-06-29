import { defineConfig } from '@playwright/test';

export default defineConfig({
  timeout: 90000,
  use: {
    headless: false,
    baseURL: 'https://aartitest.prioxifi.com',
    navigationTimeout: 60000,
    actionTimeout: 30000,
  },
  reporter: 'html',
});

