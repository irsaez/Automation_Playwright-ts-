import { defineConfig, devices } from '@playwright/test';
import dotenv from 'dotenv';

dotenv.config({ quiet: true });

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: [['html', { open: 'never' }], ['list']],
  use: {
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
  },
  projects: [
    ...[
      { name: 'chromium', device: 'Desktop Chrome' },
      { name: 'firefox', device: 'Desktop Firefox' },
      { name: 'webkit', device: 'Desktop Safari' },
    ].map(({ name, device }) => ({
      name,
      testDir: './tests/ui',
      use: {
        ...devices[device],
        baseURL: process.env.BASE_URL || 'https://www.saucedemo.com',
        testIdAttribute: 'data-test',
      },
    })),
    {
      name: 'api',
      testDir: './tests/api',
      use: { baseURL: process.env.API_URL || 'https://jsonplaceholder.typicode.com' },
    },
  ],
});
