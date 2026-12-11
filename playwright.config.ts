import { defineConfig, devices } from "@playwright/test"

const port = 3917
const cms = "http://localhost:3919"
const env = { CMS_API_URL: cms, CMS_API_KEY: "test", RESEND_API_KEY: "", FORM_REPLY_FROM: "" }

// Tests build the site against a stand-in CMS that only has blog posts, so
// every other page is the built-in copy.
export default defineConfig({
  testDir: "tests",
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  retries: process.env.CI ? 1 : 0,
  use: {
    baseURL: `http://localhost:${port}`,
    contextOptions: { reducedMotion: "reduce" },
    // Set CHROMIUM_PATH to use an installed browser instead of Playwright's.
    launchOptions: { executablePath: process.env.CHROMIUM_PATH || undefined },
  },
  projects: [
    { name: "desktop", use: { ...devices["Desktop Chrome"] } },
    { name: "mobile", use: { ...devices["Pixel 7"] } },
  ],
  webServer: [
    { command: "node tests/mock-cms.mjs", url: `${cms}/health`, reuseExistingServer: false },
    {
      command: `npx next build && npx next start -p ${port}`,
      url: `http://localhost:${port}`,
      reuseExistingServer: false,
      timeout: 240_000,
      env,
    },
  ],
})
