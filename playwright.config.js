// Playwright-configuratie: test de statische site lokaal (geen externe diensten).
const { defineConfig, devices } = require('@playwright/test');
const launchOptions = process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {};
module.exports = defineConfig({
  testDir: './tests',
  reporter: 'list',
  use: { baseURL: 'http://localhost:8000', trace: 'off' },
  webServer: { command: 'python3 -m http.server 8000', url: 'http://localhost:8000', reuseExistingServer: true },
  projects: [
    { name: 'mobiel', use: { ...devices['Pixel 7'], launchOptions } },
    { name: 'desktop', use: { viewport: { width: 1440, height: 900 }, launchOptions } }
  ]
});
