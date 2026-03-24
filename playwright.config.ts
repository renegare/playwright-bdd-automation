import { defineConfig } from '@playwright/test';
import { defineBddConfig } from 'playwright-bdd';

const testDir = defineBddConfig({
  outputDir: '.features-gen',
  featuresRoot: './features',
  paths: ['./features/**/*.feature'],
  require: ['./steps/**/*.steps.ts'],
});

export default defineConfig({
  testDir,
  timeout: 30_000,
  use: {
    baseURL: process.env.BASE_URL ?? 'https://playwright.dev',
    headless: true,
    screenshot: 'only-on-failure',
    trace: 'on-first-retry',
  },
  projects: [
    {
      name: 'chromium',
      use: { browserName: 'chromium' },
    },
  ],
  reporter: [['html', { open: 'never' }]],
});
