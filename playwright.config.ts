import { defineConfig, devices } from "@playwright/test";
import dotenv from 'dotenv';
import path from 'path';
import { AUTH_FILE } from './utils/paths';

const testEnv = process.env.TEST_ENV ?? 'default';
dotenv.config({ path: path.resolve(__dirname, `.env.${testEnv}`)});
dotenv.config({ path: path.resolve(__dirname, '.env')});

const browsers = [
  {name: 'chromium', device: devices['Desktop Chrome']},
  {name: 'firefox', device: devices['Desktop Firefox']},
  {name: 'webkit', device: devices['Desktop Safari']},
];

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI? 2 : 1,
  workers:3,
  timeout: 30_000,
  expect: { timeout: 4_000 },
  reporter: [['html', {open: 'never'}], ['list'] ],
  use:{
    baseURL: "https://www.saucedemo.com",
    testIdAttribute: 'data-test',
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
  },
  projects: [
    {name: "setup", testMatch: /.*\.setup\.ts/},
    ... browsers.map(({ name, device})=> ({
      name: `${name}-auth`,
      use: { ...device, storageState: AUTH_FILE },
      dependencies: ['setup'],
      testIgnore: /login\.spec\.ts/,
    })),

    ...browsers.map(({name, device})=>({
      name: `${name}-unauth`,
      use: {...device},
      testMatch: /login\.spec\.ts/
    })),
  ],
});