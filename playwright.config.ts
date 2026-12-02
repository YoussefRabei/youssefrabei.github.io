import { defineConfig, devices } from '@playwright/test'

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  workers: 2,
  use: {
    baseURL: 'http://127.0.0.1:4190',
    launchOptions: { executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH },
    trace: 'retain-on-failure',
  },
  projects: [
    { name: 'desktop', use: { ...devices['Desktop Chrome'], viewport: { width:1440,height:900 } } },
    { name: 'tablet', use: { ...devices['iPad Mini'], defaultBrowserType: 'chromium' } },
    { name: 'mobile', use: { ...devices['Pixel 7'], viewport: { width:390,height:844 } } },
  ],
  webServer: {
    command: 'npm run preview -- --host 127.0.0.1 --port 4190 --bypass-lock',
    url: 'http://127.0.0.1:4190',
    reuseExistingServer: !process.env.CI,
  },
})
