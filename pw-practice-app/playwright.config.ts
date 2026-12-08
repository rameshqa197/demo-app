import { defineConfig, devices } from '@playwright/test';
import type { TestOPtions } from './test-Options'; 
import dotenv from 'dotenv';
dotenv.config();

console.log('URL => ', process.env.BASE_URL);


/**
 * Playwright Configuration
 * Playwright Configuration
 */
export default defineConfig<TestOPtions>({

  // Global timeout for complete suite
  globalTimeout: 60000,

  // Timeout per test
  timeout: 10000,

  // Expect assertion timeout
  expect: {
    timeout: 3000,
  },

  // Test folder
  testDir: './tests',

  // Run tests in parallel
  fullyParallel: true,

  // Prevent accidental test.only in CI
  forbidOnly: !!process.env.CI,

  // Retry failed tests in CI
  retries: process.env.CI ? 2 : 0,

  // Sequential execution in CI
  workers: process.env.CI ? 1 : undefined,

  // Reporters
  reporter: [
    ['html'],
    ['list']
  ],

  // Shared settings
  use: {

    // Base URL (optional)
    baseURL: "http://localhost:4200/",
    globalQaUrl :"https://www.globalsqa.com/demo-site/draganddrop/",
    //baseURL : process.env.Dev == '1' ? "http://localhost:4200/"
    //        :process.env.Stage =='1' ? "http://localhost:4200/"
      //      :"http://localhost:4200/",

    // Browser visibility
    headless: false,

    // Trace collection
    trace: 'on-first-retry',

    // Screenshot on failure
    screenshot: 'only-on-failure',

    // Video on failure
    video: 'retain-on-failure',

    // Optional timeouts
    // actionTimeout: 10000,
    // navigationTimeout: 15000,
  },

  // Browser projects
  projects: [

    {
      name: 'chromium',
      use: {
        ...devices['Desktop Chrome'],
      },
    },
  ],

});