# Playwright BDD Automation

E2E test automation using [Playwright](https://playwright.dev) + [playwright-bdd](https://github.com/nicktorba/playwright-bdd) for Gherkin/BDD support.

---

## Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Install the browser
npx playwright install chromium

# 3. Run all tests
npm test
```

---

## Run Tests

| Command                    | What it does                    |
| -------------------------- | ------------------------------- |
| `npm test`                 | Run the full test suite         |
| `npm run test:smoke`       | Run `@smoke` scenarios only     |
| `npm run test:regression`  | Run `@regression` scenarios     |
| `npm run test:report`      | Open the HTML test report       |
| `npm run codegen`          | Launch Playwright codegen tool  |

### Run with a visible browser (non-headless)

Tests run headless by default. To see the browser window:

```bash
npx playwright test --headed
npx playwright test --grep @smoke --headed
```

### Run with a different browser

Only Chromium is configured by default. To use Firefox or WebKit, first add them to `playwright.config.ts`:

```ts
projects: [
  { name: 'chromium', use: { browserName: 'chromium' } },
  { name: 'firefox', use: { browserName: 'firefox' } },
  { name: 'webkit', use: { browserName: 'webkit' } },
],
```

Then install the browsers and run:

```bash
npx playwright install firefox webkit

npx playwright test --project=firefox
npx playwright test --project=webkit
npx playwright test --project=firefox --headed   # combine flags
```

### Filter by tag

Feature files use Gherkin tags (`@smoke`, `@regression`, `@slow`). Playwright's `--grep` flag maps directly to them:

```bash
npx playwright test --grep @smoke          # only smoke
npx playwright test --grep @regression     # only regression
npx playwright test --grep-invert @slow    # everything except slow
```

---

## Project Structure

```
playwright-bdd-automation/
├── features/              Gherkin .feature files — scenarios live here
│   └── example.feature
├── steps/                 Step definitions — map Gherkin to Playwright code
│   └── example.steps.ts
├── pages/                 Page Objects — reusable locators and actions
│   └── example.page.ts
├── .features-gen/         Auto-generated test files (gitignored, do not edit)
├── playwright.config.ts   Playwright + BDD configuration
├── tsconfig.json          TypeScript config (strict mode)
├── .env.example           Environment variable template
└── package.json
```

---

## Writing Tests

### For QA — adding scenarios

1. Create or edit a `.feature` file inside `features/`.
2. Use existing step definitions — check `steps/` for what's available.
3. Tag your scenario: `@smoke`, `@regression`, or `@slow`.
4. Run `npm test`. Missing steps will produce a clear error telling you what to add.

Example feature:

```gherkin
@smoke
Scenario: User sees the welcome heading
  Given I am on the homepage
  Then the page heading should say "Welcome"
```

### For engineers — adding step definitions

1. Create a new `*.steps.ts` file in `steps/`, or add to an existing one.
2. Use `createBdd()` from `playwright-bdd` for `Given` / `When` / `Then`.
3. Use Playwright locators (`getByRole`, `getByText`) — avoid raw CSS selectors.

```ts
import { createBdd } from 'playwright-bdd';
import { expect } from '@playwright/test';

const { When, Then } = createBdd();

When('I search for {string}', async ({ page }, query: string) => {
  await page.getByRole('searchbox').fill(query);
  await page.getByRole('searchbox').press('Enter');
});

Then('I should see results for {string}', async ({ page }, query: string) => {
  await expect(page.getByText(query)).toBeVisible();
});
```

### Page Objects

Page objects in `pages/` encapsulate locators and navigation for a single page.

```ts
import { PlaywrightHomePage } from '../pages/example.page';

Given('I am on the homepage', async ({ page }) => {
  const homePage = new PlaywrightHomePage(page);
  await homePage.goto();
});
```

---

## Using Claude Code

Claude Code can scaffold new step files from a feature description:

> "Read `features/login.feature` and create matching step definitions in `steps/login.steps.ts`."

It will parse the Gherkin steps, generate TypeScript definitions, and follow the project's `createBdd()` + `getByRole` conventions.

---

## Configuration

| Setting    | Value                              | Where                  |
| ---------- | ---------------------------------- | ---------------------- |
| Base URL   | `process.env.BASE_URL` or fallback | `playwright.config.ts` |
| Browser    | Chromium only                      | `playwright.config.ts` |
| Timeout    | 30 seconds                         | `playwright.config.ts` |
| Headless   | `true`                             | `playwright.config.ts` |
| Reporter   | HTML (open with `npm run test:report`) | `playwright.config.ts` |

Set `BASE_URL` in a `.env` file (see `.env.example`) or pass it inline:

```bash
BASE_URL=https://example.com npm test
```

---

## Prerequisites

- Node.js 18+
- npm 9+
