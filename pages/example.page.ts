import type { Page, Locator } from '@playwright/test';

export class PlaywrightHomePage {
  readonly heading: Locator;
  readonly getStartedLink: Locator;

  constructor(private readonly page: Page) {
    this.heading = page.getByRole('heading', { name: /Playwright/i });
    this.getStartedLink = page.getByRole('link', { name: 'Get started' });
  }

  async goto() {
    await this.page.goto('/');
  }

  async isLoaded(): Promise<boolean> {
    return this.heading.isVisible();
  }
}
