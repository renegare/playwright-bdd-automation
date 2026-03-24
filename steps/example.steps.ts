import { expect } from '@playwright/test';
import { createBdd } from 'playwright-bdd';

const { Given, When, Then } = createBdd();

/** ---- Given steps ---- */

Given('I am on the Playwright homepage', async ({ page, baseURL }) => {
  await page.goto(baseURL ?? 'https://playwright.dev');
});

/** ---- When steps ---- */

When('I click the {string} link', async ({ page }, linkText: string) => {
  await page.getByRole('link', { name: linkText }).click();
});

/** ---- Then steps ---- */

Then('the page title should contain {string}', async ({ page }, expected: string) => {
  await expect(page).toHaveTitle(new RegExp(expected));
});

Then('the {string} link should be visible', async ({ page }, linkText: string) => {
  await expect(page.getByRole('link', { name: linkText })).toBeVisible();
});

Then('the URL should contain {string}', async ({ page }, expected: string) => {
  await expect(page).toHaveURL(new RegExp(expected));
});
